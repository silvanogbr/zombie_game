// ============================================================================
// ZONA MORTA 3D — SERVIDOR MULTIPLAYER (HTTP + WebSocket RFC 6455 nativo)
// Zero dependências externas! Basta executar: node server.js
// ============================================================================
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = __dirname;
const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

const VALID_MODES = new Set([
  'story',        // Campanha História Co-op (4 capítulos + livro)
  'endless',      // Sobrevivência Infinita Co-op (ondas + chefões + loja)
  'test',         // Modo Teste Co-op ($ infinito)
  'pvp_ffa',      // PvP Arena (Todos contra Todos)
  'pvp_tdm',      // PvP Equipes (Time Azul vs Time Vermelho)
  'pvp_zombies',  // PvPvE Caos (Jogadores vs Jogadores + Hordas de Zumbis)
]);

const PLAYER_COLORS = [
  '#38bdf8', // Azul claro
  '#4ade80', // Verde
  '#fbbf24', // Âmbar
  '#c084fc', // Roxo
  '#fb7185', // Rosa
  '#2dd4bf', // Turquesa
  '#fb923c', // Laranja
  '#a3e635', // Lima
];

// ============================================================================
// MINIMAL RFC 6455 WEBSOCKET CONNECTION WRAPPER
// ============================================================================
class WSClient {
  constructor(socket, id) {
    this.socket = socket;
    this.id = id;
    this.name = `Sobrevivente_${id.slice(-3)}`;
    this.roomCode = null;
    this.alive = true;
    this.closed = false;
    this._buffer = Buffer.alloc(0);
    this._fragments = [];
    this._fragOpcode = 0;

    socket.on('data', (chunk) => this._onData(chunk));
    socket.on('close', () => this._handleClose());
    socket.on('error', () => this._handleClose());
  }

  send(obj) {
    if (this.closed || !this.socket.writable) return;
    try {
      const payload = Buffer.from(JSON.stringify(obj), 'utf8');
      this._sendFrame(0x1, payload);
    } catch (_) {}
  }

  sendPing() {
    if (this.closed || !this.socket.writable) return;
    try {
      this._sendFrame(0x9, Buffer.alloc(0));
    } catch (_) {}
  }

  close(code = 1000) {
    if (this.closed) return;
    try {
      const buf = Buffer.alloc(2);
      buf.writeUInt16BE(code, 0);
      this._sendFrame(0x8, buf);
    } catch (_) {}
    this.socket.end();
    this._handleClose();
  }

  _sendFrame(opcode, payload) {
    const len = payload.length;
    let header;
    if (len < 126) {
      header = Buffer.alloc(2);
      header[0] = 0x80 | (opcode & 0x0f);
      header[1] = len;
    } else if (len < 65536) {
      header = Buffer.alloc(4);
      header[0] = 0x80 | (opcode & 0x0f);
      header[1] = 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10);
      header[0] = 0x80 | (opcode & 0x0f);
      header[1] = 127;
      header.writeUInt32BE(0, 2);
      header.writeUInt32BE(len, 6);
    }
    this.socket.write(Buffer.concat([header, payload]));
  }

  _onData(chunk) {
    this._buffer = Buffer.concat([this._buffer, chunk]);
    while (this._buffer.length >= 2) {
      const b0 = this._buffer[0];
      const b1 = this._buffer[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let payloadLen = b1 & 0x7f;
      let offset = 2;

      if (payloadLen === 126) {
        if (this._buffer.length < 4) return;
        payloadLen = this._buffer.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (this._buffer.length < 10) return;
        const hi = this._buffer.readUInt32BE(2);
        const lo = this._buffer.readUInt32BE(6);
        payloadLen = hi * 4294967296 + lo;
        offset = 10;
      }

      // Guard against abusive frames (> 2MB)
      if (payloadLen > 2 * 1024 * 1024) {
        this.close(1009);
        return;
      }

      const maskLen = masked ? 4 : 0;
      if (this._buffer.length < offset + maskLen + payloadLen) return;

      let maskKey = null;
      if (masked) {
        maskKey = this._buffer.subarray(offset, offset + 4);
        offset += 4;
      }

      const raw = this._buffer.subarray(offset, offset + payloadLen);
      this._buffer = this._buffer.subarray(offset + payloadLen);

      let data = Buffer.allocUnsafe(payloadLen);
      if (masked) {
        for (let i = 0; i < payloadLen; i++) {
          data[i] = raw[i] ^ maskKey[i & 3];
        }
      } else {
        raw.copy(data);
      }

      // Control frames
      if (opcode === 0x8) {
        this._handleClose();
        return;
      } else if (opcode === 0x9) {
        this._sendFrame(0xa, data); // Pong
        continue;
      } else if (opcode === 0xa) {
        this.alive = true;
        continue;
      }

      // Data frames (support fragmentation)
      if (opcode !== 0x0) {
        this._fragOpcode = opcode;
        this._fragments = [data];
      } else {
        this._fragments.push(data);
      }

      if (fin) {
        const full = this._fragments.length === 1 ? this._fragments[0] : Buffer.concat(this._fragments);
        this._fragments = [];
        if (this._fragOpcode === 0x1) {
          try {
            const msg = JSON.parse(full.toString('utf8'));
            handleMessage(this, msg);
          } catch (_) {}
        }
      }
    }
  }

  _handleClose() {
    if (this.closed) return;
    this.closed = true;
    handleDisconnect(this);
  }
}

// ============================================================================
// ROOMS & MULTIPLAYER STATE
// ============================================================================
const clients = new Map(); // id -> WSClient
const rooms = new Map();   // code -> Room

function genId() {
  return 'p_' + crypto.randomBytes(4).toString('hex');
}

function genRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let tries = 0; tries < 50; tries++) {
    let code = '';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    if (!rooms.has(code)) return code;
  }
  return crypto.randomBytes(3).toString('hex').toUpperCase();
}

function sanitizeName(name, fallback) {
  const clean = String(name || '').replace(/[<>]/g, '').trim().slice(0, 18);
  return clean || fallback;
}

function serializeRoom(room) {
  const players = [];
  for (const p of room.players.values()) {
    players.push({
      id: p.id,
      name: p.name,
      color: p.color,
      team: p.team,
      ready: p.ready,
      isHost: p.id === room.hostId,
      kills: p.kills,
      deaths: p.deaths,
      headshots: p.headshots,
      score: p.score,
      alive: p.alive,
      downed: p.downed,
      hp: p.hp,
      maxHp: p.maxHp,
    });
  }
  return {
    code: room.code,
    name: room.name,
    hostId: room.hostId,
    status: room.status, // 'lobby' | 'playing' | 'ended'
    isPublic: room.isPublic,
    maxPlayers: room.maxPlayers,
    settings: { ...room.settings },
    teamScores: { ...room.teamScores },
    players,
  };
}

function broadcastRoom(room, msg, excludeId = null) {
  for (const p of room.players.values()) {
    if (p.id === excludeId) continue;
    const c = clients.get(p.id);
    if (c) c.send(msg);
  }
}

function broadcastRoomUpdate(room) {
  broadcastRoom(room, { type: 'room_update', room: serializeRoom(room) });
}

function assignTeamAuto(room) {
  let blue = 0;
  let red = 0;
  for (const p of room.players.values()) {
    if (p.team === 'red') red++;
    else blue++;
  }
  return blue <= red ? 'blue' : 'red';
}

function pickPlayerColor(room) {
  const used = new Set();
  for (const p of room.players.values()) used.add(p.color);
  for (const c of PLAYER_COLORS) {
    if (!used.has(c)) return c;
  }
  return PLAYER_COLORS[room.players.size % PLAYER_COLORS.length];
}

function createRoom(client, data) {
  leaveRoom(client);
  const code = genRoomCode();
  const mode = VALID_MODES.has(data.mode) ? data.mode : 'endless';
  const maxPlayers = Math.max(2, Math.min(8, Number(data.maxPlayers) || 6));

  const room = {
    code,
    name: sanitizeName(data.roomName, `Sala de ${client.name}`),
    hostId: client.id,
    status: 'lobby',
    isPublic: data.isPublic !== false,
    maxPlayers,
    settings: {
      mode,
      difficulty: ['easy', 'normal', 'hard'].includes(data.difficulty) ? data.difficulty : 'normal',
      startMap: Math.max(0, Math.min(3, Number(data.startMap) || 0)),
      startChapter: Math.max(0, Math.min(3, Number(data.startChapter) || 0)),
      friendlyFire: !!data.friendlyFire,
      killLimit: Math.max(5, Math.min(100, Number(data.killLimit) || 15)),
    },
    teamScores: { blue: 0, red: 0 },
    players: new Map(),
    createdAt: Date.now(),
  };

  room.players.set(client.id, {
    id: client.id,
    name: client.name,
    color: PLAYER_COLORS[0],
    team: 'blue',
    ready: true,
    kills: 0,
    deaths: 0,
    headshots: 0,
    score: 0,
    alive: true,
    downed: false,
    hp: 100,
    maxHp: 100,
  });

  rooms.set(code, room);
  client.roomCode = code;
  client.send({ type: 'room_joined', room: serializeRoom(room) });
}

function joinRoom(client, codeRaw) {
  const code = String(codeRaw || '').trim().toUpperCase();
  const room = rooms.get(code);
  if (!room) {
    client.send({ type: 'error', message: `Sala "${code}" não encontrada.` });
    return;
  }
  if (room.players.size >= room.maxPlayers) {
    client.send({ type: 'error', message: `A sala ${code} está lotada (${room.maxPlayers}/${room.maxPlayers}).` });
    return;
  }

  leaveRoom(client);

  const pEntry = {
    id: client.id,
    name: client.name,
    color: pickPlayerColor(room),
    team: assignTeamAuto(room),
    ready: false,
    kills: 0,
    deaths: 0,
    headshots: 0,
    score: 0,
    alive: true,
    downed: false,
    hp: 100,
    maxHp: 100,
  };
  room.players.set(client.id, pEntry);
  client.roomCode = code;

  client.send({ type: 'room_joined', room: serializeRoom(room) });
  broadcastRoom(room, {
    type: 'chat',
    system: true,
    text: `${client.name} entrou na sala.`,
    ts: Date.now(),
  });
  broadcastRoomUpdate(room);

  // If match is already running, let late-joiner spawn right in!
  if (room.status === 'playing') {
    client.send({
      type: 'match_start',
      room: serializeRoom(room),
      lateJoin: true,
    });
    const hostClient = clients.get(room.hostId);
    if (hostClient) {
      hostClient.send({ type: 'late_join_sync_req', targetId: client.id });
    }
  }
}

function leaveRoom(client) {
  if (!client.roomCode) return;
  const room = rooms.get(client.roomCode);
  client.roomCode = null;
  if (!room) return;

  room.players.delete(client.id);
  broadcastRoom(room, { type: 'player_left', id: client.id, name: client.name });

  if (room.players.size === 0) {
    rooms.delete(room.code);
    return;
  }

  // Host migration if host left
  if (room.hostId === client.id) {
    const nextHost = room.players.values().next().value;
    room.hostId = nextHost.id;
    nextHost.ready = true;
    broadcastRoom(room, {
      type: 'chat',
      system: true,
      text: `👑 ${nextHost.name} agora é o novo Host da sala!`,
      ts: Date.now(),
    });
    broadcastRoom(room, { type: 'host_changed', hostId: room.hostId });
  } else {
    broadcastRoom(room, {
      type: 'chat',
      system: true,
      text: `${client.name} saiu da sala.`,
      ts: Date.now(),
    });
  }

  broadcastRoomUpdate(room);
  checkCoopWipe(room);
}

function getPublicRoomList() {
  const list = [];
  for (const r of rooms.values()) {
    if (!r.isPublic) continue;
    list.push({
      code: r.code,
      name: r.name,
      mode: r.settings.mode,
      difficulty: r.settings.difficulty,
      status: r.status,
      players: r.players.size,
      maxPlayers: r.maxPlayers,
    });
  }
  return list;
}

function resetRoomScores(room) {
  room.teamScores = { blue: 0, red: 0 };
  for (const p of room.players.values()) {
    p.kills = 0;
    p.deaths = 0;
    p.headshots = 0;
    p.score = 0;
    p.alive = true;
    p.downed = false;
    p.hp = 100;
    p.maxHp = 100;
  }
}

function isCoopMode(mode) {
  return mode === 'story' || mode === 'endless' || mode === 'test';
}

function isPvpMode(mode) {
  return mode === 'pvp_ffa' || mode === 'pvp_tdm' || mode === 'pvp_zombies';
}

function checkCoopWipe(room) {
  if (room.status !== 'playing' || !isCoopMode(room.settings.mode)) return;
  if (room.players.size === 0) return;
  let anyStanding = false;
  for (const p of room.players.values()) {
    if (p.alive && !p.downed) {
      anyStanding = true;
      break;
    }
  }
  if (!anyStanding) {
    room.status = 'ended';
    broadcastRoom(room, {
      type: 'match_end',
      reason: 'wipe',
      winnerName: null,
      winnerTeam: null,
      room: serializeRoom(room),
    });
    broadcastRoomUpdate(room);
  }
}

function checkPvpWin(room) {
  if (room.status !== 'playing' || !isPvpMode(room.settings.mode)) return;
  const limit = room.settings.killLimit || 15;
  if (room.settings.mode === 'pvp_tdm') {
    if (room.teamScores.blue >= limit || room.teamScores.red >= limit) {
      const winnerTeam = room.teamScores.blue >= room.teamScores.red ? 'blue' : 'red';
      room.status = 'ended';
      broadcastRoom(room, {
        type: 'match_end',
        reason: 'score_limit',
        winnerTeam,
        winnerName: winnerTeam === 'blue' ? 'TIME AZUL' : 'TIME VERMELHO',
        room: serializeRoom(room),
      });
      broadcastRoomUpdate(room);
    }
  } else {
    for (const p of room.players.values()) {
      if (p.kills >= limit) {
        room.status = 'ended';
        broadcastRoom(room, {
          type: 'match_end',
          reason: 'score_limit',
          winnerId: p.id,
          winnerName: p.name,
          winnerTeam: null,
          room: serializeRoom(room),
        });
        broadcastRoomUpdate(room);
        break;
      }
    }
  }
}

// ============================================================================
// MESSAGE ROUTER
// ============================================================================
function handleMessage(client, msg) {
  if (!msg || typeof msg.type !== 'string') return;

  switch (msg.type) {
    case 'hello': {
      client.name = sanitizeName(msg.name, client.name);
      client.send({
        type: 'welcome',
        id: client.id,
        name: client.name,
        rooms: getPublicRoomList(),
      });
      return;
    }

    case 'set_name': {
      client.name = sanitizeName(msg.name, client.name);
      if (client.roomCode) {
        const room = rooms.get(client.roomCode);
        if (room && room.players.has(client.id)) {
          room.players.get(client.id).name = client.name;
          broadcastRoomUpdate(room);
        }
      }
      return;
    }

    case 'list_rooms': {
      client.send({ type: 'room_list', rooms: getPublicRoomList() });
      return;
    }

    case 'create_room': {
      if (msg.playerName) client.name = sanitizeName(msg.playerName, client.name);
      createRoom(client, msg);
      return;
    }

    case 'join_room': {
      if (msg.playerName) client.name = sanitizeName(msg.playerName, client.name);
      joinRoom(client, msg.code);
      return;
    }

    case 'leave_room': {
      leaveRoom(client);
      client.send({ type: 'room_left', rooms: getPublicRoomList() });
      return;
    }

    case 'ping': {
      client.send({ type: 'pong', t: msg.t });
      return;
    }
  }

  // Room-scoped messages below
  const room = client.roomCode ? rooms.get(client.roomCode) : null;
  if (!room) return;
  const player = room.players.get(client.id);
  if (!player) return;

  switch (msg.type) {
    case 'update_settings': {
      if (room.hostId !== client.id) return;
      if (msg.mode && VALID_MODES.has(msg.mode)) room.settings.mode = msg.mode;
      if (msg.difficulty && ['easy', 'normal', 'hard'].includes(msg.difficulty)) {
        room.settings.difficulty = msg.difficulty;
      }
      if (msg.startMap !== undefined) {
        room.settings.startMap = Math.max(0, Math.min(3, Number(msg.startMap) || 0));
      }
      if (msg.startChapter !== undefined) {
        room.settings.startChapter = Math.max(0, Math.min(3, Number(msg.startChapter) || 0));
      }
      if (msg.friendlyFire !== undefined) room.settings.friendlyFire = !!msg.friendlyFire;
      if (msg.killLimit !== undefined) {
        room.settings.killLimit = Math.max(5, Math.min(100, Number(msg.killLimit) || 15));
      }
      if (msg.isPublic !== undefined) room.isPublic = !!msg.isPublic;
      if (msg.maxPlayers !== undefined) {
        room.maxPlayers = Math.max(2, Math.min(8, Number(msg.maxPlayers) || 6));
      }
      broadcastRoomUpdate(room);
      return;
    }

    case 'set_ready': {
      player.ready = !!msg.ready;
      broadcastRoomUpdate(room);
      return;
    }

    case 'set_team': {
      if (msg.team === 'blue' || msg.team === 'red') {
        player.team = msg.team;
        broadcastRoomUpdate(room);
      }
      return;
    }

    case 'start_match': {
      if (room.hostId !== client.id) return;
      room.status = 'playing';
      resetRoomScores(room);
      broadcastRoom(room, {
        type: 'match_start',
        room: serializeRoom(room),
        lateJoin: false,
      });
      return;
    }

    case 'return_lobby': {
      if (room.hostId !== client.id) return;
      room.status = 'lobby';
      resetRoomScores(room);
      for (const p of room.players.values()) {
        p.ready = p.id === room.hostId;
      }
      broadcastRoom(room, {
        type: 'return_lobby',
        room: serializeRoom(room),
      });
      return;
    }

    case 'chat': {
      const text = String(msg.text || '').replace(/[<>]/g, '').trim().slice(0, 180);
      if (!text) return;
      broadcastRoom(room, {
        type: 'chat',
        fromId: client.id,
        fromName: player.name,
        color: player.color,
        team: player.team,
        text,
        ts: Date.now(),
      });
      return;
    }

    // High-frequency player state broadcast
    case 'p_state': {
      player.hp = Number(msg.hp) || 0;
      player.maxHp = Number(msg.maxHp) || 100;
      player.alive = msg.alive !== false;
      player.downed = !!msg.downed;
      if (typeof msg.score === 'number') player.score = msg.score;
      if (typeof msg.kills === 'number' && isCoopMode(room.settings.mode)) player.kills = msg.kills;
      if (typeof msg.headshots === 'number' && isCoopMode(room.settings.mode)) player.headshots = msg.headshots;

      broadcastRoom(room, {
        type: 'p_state',
        id: client.id,
        x: msg.x,
        y: msg.y,
        z: msg.z,
        vx: msg.vx,
        vz: msg.vz,
        yaw: msg.yaw,
        pitch: msg.pitch,
        hp: player.hp,
        maxHp: player.maxHp,
        weaponId: msg.weaponId,
        ads: !!msg.ads,
        crouching: !!msg.crouching,
        flashlightOn: !!msg.flashlightOn,
        alive: player.alive,
        downed: player.downed,
        team: player.team,
        score: player.score,
        kills: player.kills,
        deaths: player.deaths,
      }, client.id);
      return;
    }

    // Combat & visual relays
    case 'shot':
    case 'grenade':
    case 'turret':
    case 'explosion': {
      broadcastRoom(room, { ...msg, fromId: client.id }, client.id);
      return;
    }

    // PvP / Friendly Fire player hit
    case 'p_hit': {
      const target = clients.get(msg.targetId);
      const targetEntry = room.players.get(msg.targetId);
      if (!target || !targetEntry) return;
      // Enforce team / friendly fire rules
      if (room.settings.mode === 'pvp_tdm' && targetEntry.team === player.team) return;
      if (isCoopMode(room.settings.mode) && !room.settings.friendlyFire) return;
      target.send({
        type: 'p_hit',
        fromId: client.id,
        fromName: player.name,
        damage: Math.max(1, Math.min(500, Number(msg.damage) || 10)),
        isHead: !!msg.isHead,
        weaponId: msg.weaponId || 'pistol',
        knockX: Number(msg.knockX) || 0,
        knockZ: Number(msg.knockZ) || 0,
      });
      return;
    }

    // Player died (PvP or Co-op)
    case 'p_died': {
      player.deaths++;
      const killerId = msg.killerId || null;
      const killer = killerId ? room.players.get(killerId) : null;

      if (isPvpMode(room.settings.mode)) {
        player.alive = false;
        player.downed = false;
        player.hp = 0;

        if (killer && killer.id !== player.id) {
          killer.kills++;
          if (msg.isHead) killer.headshots++;
          killer.score += msg.isHead ? 150 : 100;
          if (room.settings.mode === 'pvp_tdm') {
            if (killer.team === 'red') room.teamScores.red++;
            else room.teamScores.blue++;
          }
        }
        broadcastRoom(room, {
          type: 'p_killed',
          victimId: player.id,
          victimName: player.name,
          killerId: killer ? killer.id : null,
          killerName: killer ? killer.name : (msg.cause || 'Zumbi'),
          weaponId: msg.weaponId || '',
          isHead: !!msg.isHead,
          teamScores: { ...room.teamScores },
          room: serializeRoom(room),
        });
        checkPvpWin(room);
      } else {
        // Co-op: downed vs bled out
        if (msg.downed) {
          player.downed = true;
          player.alive = true;
          player.hp = 0;
        } else {
          player.downed = false;
          player.alive = false;
          player.hp = 0;
        }
        broadcastRoom(room, {
          type: 'p_status',
          id: player.id,
          name: player.name,
          alive: player.alive,
          downed: player.downed,
        });
        broadcastRoomUpdate(room);
        checkCoopWipe(room);
      }
      return;
    }

    case 'p_respawned': {
      player.alive = true;
      player.downed = false;
      player.hp = Number(msg.hp) || 100;
      broadcastRoom(room, {
        type: 'p_status',
        id: player.id,
        name: player.name,
        alive: true,
        downed: false,
      });
      broadcastRoomUpdate(room);
      return;
    }

    case 'revive_player': {
      const targetId = msg.targetId;
      const target = clients.get(targetId);
      const targetEntry = room.players.get(targetId);
      if (!target || !targetEntry || !targetEntry.downed) return;
      targetEntry.downed = false;
      targetEntry.alive = true;
      targetEntry.hp = Math.round((targetEntry.maxHp || 100) * 0.55);
      broadcastRoom(room, {
        type: 'player_revived',
        targetId,
        targetName: targetEntry.name,
        byId: client.id,
        byName: player.name,
      });
      broadcastRoomUpdate(room);
      return;
    }

    // Host-authoritative PvE sync messages (Host -> all clients or specific target)
    case 'z_sync':
    case 'world_sync':
    case 'wave_event':
    case 'portal_event':
    case 'story_event':
    case 'pickup_sync':
    case 'boss_fx':
    case 'z_kill_credit': {
      if (room.hostId !== client.id) return;
      if (msg.targetId) {
        const t = clients.get(msg.targetId);
        if (t) t.send({ ...msg, fromId: client.id });
      } else {
        broadcastRoom(room, { ...msg, fromId: client.id }, client.id);
      }
      return;
    }

    // Client -> Host PvE requests
    case 'z_hit':
    case 'pickup_take':
    case 'portal_enter':
    case 'checkpoint_enter':
    case 'book_action': {
      const hostClient = clients.get(room.hostId);
      if (hostClient) {
        hostClient.send({ ...msg, fromId: client.id, fromName: player.name });
      }
      return;
    }

    // Host notifies story victory for all players
    case 'coop_victory': {
      if (room.hostId !== client.id) return;
      broadcastRoom(room, { ...msg, fromId: client.id }, client.id);
      return;
    }
  }
}

function handleDisconnect(client) {
  leaveRoom(client);
  clients.delete(client.id);
}

// ============================================================================
// HTTP STATIC SERVER + WEBSOCKET UPGRADE
// ============================================================================
const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/rooms') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    });
    res.end(JSON.stringify({ rooms: getPublicRoomList(), online: clients.size }));
    return;
  }

  const safeRel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const resolved = path.resolve(PUBLIC_DIR, safeRel);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(resolved, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(resolved).pipe(res);
  });
});

server.on('upgrade', (req, socket) => {
  const key = req.headers['sec-websocket-key'];
  if (!key) {
    socket.destroy();
    return;
  }
  const accept = crypto
    .createHash('sha1')
    .update(key + WS_GUID)
    .digest('base64');

  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    `Sec-WebSocket-Accept: ${accept}\r\n` +
    '\r\n'
  );
  socket.setNoDelay(true);

  const id = genId();
  const wsClient = new WSClient(socket, id);
  clients.set(id, wsClient);
});

// Keepalive heartbeat every 25s
setInterval(() => {
  for (const c of clients.values()) {
    if (!c.alive) {
      c.close(1001);
      continue;
    }
    c.alive = false;
    c.sendPing();
  }
}, 25000);

function getLanAddresses() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) ips.push(net.address);
    }
  }
  return ips;
}

server.listen(PORT, HOST, () => {
  const ips = getLanAddresses();
  console.log('');
  console.log('==============================================================');
  console.log('  ZONA MORTA 3D — SERVIDOR MULTIPLAYER ONLINE');
  console.log('==============================================================');
  console.log(`  Local (neste PC):   http://localhost:${PORT}`);
  if (ips.length > 0) {
    ips.forEach((ip) => {
      console.log(`  Rede Local (Wi-Fi): http://${ip}:${PORT}`);
    });
  }
  console.log('==============================================================');
  console.log('  Modos disponíveis: História Co-op, Infinito Co-op,');
  console.log('  Teste Co-op, PvP Arena (FFA), PvP Equipes (TDM), PvPvE Caos!');
  console.log('  Pressione Ctrl+C para encerrar o servidor.');
  console.log('');
});
