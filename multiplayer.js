// ============================================================================
// ZONA MORTA 3D — CLIENTE MULTIPLAYER & AVATARES 3D (multiplayer.js)
// ============================================================================
(function () {
  'use strict';

  const MODE_META = {
    story: {
      label: '📖 História Co-op',
      short: 'HISTÓRIA CO-OP',
      desc: 'Campanha completa em 4 capítulos com livro, checkpoints e chefões jogando juntos.',
      isCoop: true,
      isPvp: false,
      hasZombies: true,
    },
    endless: {
      label: '♾️ Infinito Co-op',
      short: 'INFINITO CO-OP',
      desc: 'Sobreviva a ondas infinitas de zumbis, use a loja [B] e enfrente o Titã Alfa em equipe.',
      isCoop: true,
      isPvp: false,
      hasZombies: true,
    },
    test: {
      label: '🧪 Teste Co-op ($∞)',
      short: 'TESTE CO-OP',
      desc: 'Sandbox cooperativo com sucata infinita para testar todas as armas e chefes com amigos.',
      isCoop: true,
      isPvp: false,
      hasZombies: true,
    },
    pvp_ffa: {
      label: '⚔️ PvP Arena (FFA)',
      short: 'PVP ARENA',
      desc: 'Todos contra todos! Arsenal completo liberado, headshots 2x e respawn rápido.',
      isCoop: false,
      isPvp: true,
      hasZombies: false,
    },
    pvp_tdm: {
      label: '🛡️ PvP Equipes (TDM)',
      short: 'PVP EQUIPES',
      desc: 'Time Azul vs Time Vermelho! Trabalho em equipe, sem fogo amigo e placar por time.',
      isCoop: false,
      isPvp: true,
      hasZombies: false,
    },
    pvp_zombies: {
      label: '☣️ PvPvE Caos',
      short: 'PVPVE CAOS',
      desc: 'Sobreviva às hordas de zumbis ENQUANTO elimina outros jogadores pelo controle da arena!',
      isCoop: false,
      isPvp: true,
      hasZombies: true,
    },
  };

  function getDefaultServerUrl() {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      return `${proto}//${window.location.host}`;
    }
    return 'ws://localhost:3000';
  }

  function hexToInt(hex, fallback = 0x38bdf8) {
    if (typeof hex !== 'string') return fallback;
    const cleaned = hex.replace('#', '');
    const n = parseInt(cleaned, 16);
    return Number.isFinite(n) ? n : fallback;
  }

  // ============================================================================
  // 3D NAMETAG & HP BAR SPRITE
  // ============================================================================
  function createNametagSprite(name, colorHex, teamTag) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 72;
    const ctx = canvas.getContext('2d');
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(2.15, 0.6, 1);
    sprite.position.y = 2.38;
    sprite.renderOrder = 20;

    const api = {
      sprite,
      canvas,
      ctx,
      tex,
      lastKey: '',
      redraw(displayName, hp, maxHp, color, downed, teamLabel) {
        const pct = Math.max(0, Math.min(1, maxHp > 0 ? hp / maxHp : 0));
        const key = `${displayName}|${Math.round(pct * 100)}|${color}|${downed ? 1 : 0}|${teamLabel}`;
        if (key === this.lastKey) return;
        this.lastKey = key;

        ctx.clearRect(0, 0, 256, 72);

        // Background pill
        ctx.fillStyle = downed ? 'rgba(153, 27, 27, 0.85)' : 'rgba(10, 15, 28, 0.78)';
        ctx.strokeStyle = downed ? '#f87171' : color;
        ctx.lineWidth = 3;
        roundRect(ctx, 10, 6, 236, 58, 12);
        ctx.fill();
        ctx.stroke();

        // Player name
        ctx.font = 'bold 21px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = downed ? '#fef08a' : '#f8fafc';
        const prefix = teamLabel ? `[${teamLabel}] ` : '';
        const text = downed ? `✚ ${displayName} (CAÍDO)` : `${prefix}${displayName}`;
        ctx.fillText(text.slice(0, 22), 128, 26);

        // HP bar track
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        roundRect(ctx, 26, 44, 204, 11, 5);
        ctx.fill();

        // HP bar fill
        if (!downed && pct > 0) {
          ctx.fillStyle = pct > 0.5 ? '#22c55e' : (pct > 0.25 ? '#f59e0b' : '#ef4444');
          roundRect(ctx, 26, 44, Math.max(8, 204 * pct), 11, 5);
          ctx.fill();
        }

        tex.needsUpdate = true;
      },
    };
    api.redraw(name, 100, 100, colorHex, false, teamTag);
    return api;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // ============================================================================
  // 3D ARTICULATED REMOTE SURVIVOR MODEL
  // ============================================================================
  function createRemotePlayerMesh(playerInfo, isTdm) {
    const group = new THREE.Group();

    const teamColorHex = isTdm
      ? (playerInfo.team === 'red' ? '#ef4444' : '#3b82f6')
      : (playerInfo.color || '#38bdf8');
    const accentInt = hexToInt(teamColorHex, 0x38bdf8);

    const armorMat = new THREE.MeshStandardMaterial({ color: accentInt, roughness: 0.45, metalness: 0.25 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72, metalness: 0.2 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd6a887, roughness: 0.8 });
    const visorMat = new THREE.MeshBasicMaterial({ color: accentInt });
    const gunMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.75 });
    const materials = [armorMat, darkMat, skinMat];

    // Body rig (allows crouch / downed transform easily)
    const bodyRig = new THREE.Group();
    group.add(bodyRig);

    // Legs
    const legGeo = new THREE.BoxGeometry(0.22, 0.78, 0.24);
    const leftLeg = new THREE.Mesh(legGeo, darkMat);
    leftLeg.position.set(-0.16, 0.39, 0);
    leftLeg.castShadow = true;

    const rightLeg = new THREE.Mesh(legGeo, darkMat);
    rightLeg.position.set(0.16, 0.39, 0);
    rightLeg.castShadow = true;

    // Torso + tactical vest
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.74, 0.32), armorMat);
    torso.position.set(0, 1.15, 0);
    torso.castShadow = true;

    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.16), darkMat);
    backpack.position.set(0, 1.16, 0.22);
    backpack.castShadow = true;

    // Head + helmet + glowing visor
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.68, 0);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.36), skinMat);
    head.castShadow = true;
    const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.4), darkMat);
    helmet.position.set(0, 0.13, 0);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.06), visorMat);
    visor.position.set(0, 0.02, -0.19);
    headPivot.add(head, helmet, visor);

    // Arms + Weapon
    const armGeo = new THREE.BoxGeometry(0.17, 0.62, 0.17);
    const leftArm = new THREE.Mesh(armGeo, darkMat);
    leftArm.position.set(-0.38, 1.16, -0.06);
    leftArm.rotation.x = 0.55;
    leftArm.castShadow = true;

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.34, 1.35, -0.06);
    const rightArm = new THREE.Mesh(armGeo, darkMat);
    rightArm.position.set(0, -0.22, -0.12);
    rightArm.rotation.x = 1.25;
    rightArm.castShadow = true;

    const weaponMesh = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.68), gunMat);
    weaponMesh.position.set(-0.04, -0.22, -0.52);
    const muzzleFlash = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.9 })
    );
    muzzleFlash.position.set(-0.04, -0.22, -0.9);
    muzzleFlash.visible = false;

    const flashGlow = new THREE.Mesh(
      new THREE.ConeGeometry(0.45, 2.2, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xfff4d6, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false })
    );
    flashGlow.rotation.x = -Math.PI / 2;
    flashGlow.position.set(-0.04, -0.22, -1.95);
    flashGlow.visible = false;

    rightArmPivot.add(rightArm, weaponMesh, muzzleFlash, flashGlow);

    bodyRig.add(leftLeg, rightLeg, torso, backpack, headPivot, leftArm, rightArmPivot);

    // Downed revive beacon ring
    const reviveRing = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 1.05, 24),
      new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    reviveRing.rotation.x = -Math.PI / 2;
    reviveRing.position.y = 0.06;
    reviveRing.visible = false;
    group.add(reviveRing);

    // Nametag sprite
    const teamTag = isTdm ? (playerInfo.team === 'red' ? 'VERM' : 'AZUL') : '';
    const nametag = createNametagSprite(playerInfo.name, teamColorHex, teamTag);
    group.add(nametag.sprite);

    const hitMeshes = [head, torso, leftArm, rightArm, leftLeg, rightLeg];
    return {
      group,
      bodyRig,
      parts: { leftLeg, rightLeg, torso, headPivot, head, leftArm, rightArmPivot, weaponMesh, muzzleFlash, flashGlow, reviveRing },
      armorMat,
      visorMat,
      materials,
      hitMeshes,
      nametag,
      colorHex: teamColorHex,
    };
  }

  // ============================================================================
  // MPClient SINGLETON
  // ============================================================================
  class MPClient {
    constructor() {
      this.ws = null;
      this.connected = false;
      this.connecting = false;
      this.serverUrl = getDefaultServerUrl();
      this.myId = null;
      this.myName = this._loadName();
      this.room = null;
      this.publicRooms = [];
      this.pingMs = 0;
      this.active = false; // true while inside an active multiplayer match
      this.listeners = new Map();
      this._pingTimer = null;
    }

    _loadName() {
      try {
        const saved = localStorage.getItem('zona_morta_mp_name');
        if (saved && saved.trim()) return saved.trim().slice(0, 18);
      } catch (_) {}
      return `Soldado${Math.floor(100 + Math.random() * 899)}`;
    }

    saveName(name) {
      const clean = String(name || '').replace(/[<>]/g, '').trim().slice(0, 18);
      if (!clean) return;
      this.myName = clean;
      try {
        localStorage.setItem('zona_morta_mp_name', clean);
      } catch (_) {}
      if (this.connected) {
        this.send({ type: 'set_name', name: clean });
      }
    }

    on(event, fn) {
      if (!this.listeners.has(event)) this.listeners.set(event, []);
      this.listeners.get(event).push(fn);
    }

    emit(event, payload) {
      const list = this.listeners.get(event);
      if (!list) return;
      for (const fn of list) {
        try {
          fn(payload);
        } catch (err) {
          console.error('[MPClient listener error]', event, err);
        }
      }
    }

    get isHost() {
      return !!(this.room && this.myId && this.room.hostId === this.myId);
    }

    get mode() {
      return this.room ? this.room.settings.mode : null;
    }

    get modeMeta() {
      return this.mode ? (MODE_META[this.mode] || MODE_META.endless) : null;
    }

    get myPlayer() {
      if (!this.room || !this.myId) return null;
      return this.room.players.find((p) => p.id === this.myId) || null;
    }

    connect(url) {
      if (url) this.serverUrl = url.trim();
      if (this.ws) {
        try { this.ws.close(); } catch (_) {}
        this.ws = null;
      }
      this.connecting = true;
      this.connected = false;
      this.emit('status', { state: 'connecting', url: this.serverUrl });

      let ws;
      try {
        ws = new WebSocket(this.serverUrl);
      } catch (err) {
        this.connecting = false;
        this.emit('status', { state: 'error', message: 'Endereço WebSocket inválido.' });
        return;
      }

      this.ws = ws;
      ws.onopen = () => {
        if (this.ws !== ws) return;
        this.connected = true;
        this.connecting = false;
        this.send({ type: 'hello', name: this.myName });
        this.emit('status', { state: 'connected', url: this.serverUrl });

        if (this._pingTimer) clearInterval(this._pingTimer);
        this._pingTimer = setInterval(() => {
          if (this.connected) this.send({ type: 'ping', t: performance.now() });
        }, 3000);
      };

      ws.onmessage = (ev) => {
        if (this.ws !== ws) return;
        let msg;
        try {
          msg = JSON.parse(ev.data);
        } catch (_) {
          return;
        }
        this._handleMessage(msg);
      };

      ws.onerror = () => {
        if (this.ws !== ws) return;
        this.emit('status', { state: 'error', message: 'Não foi possível conectar ao servidor.' });
      };

      ws.onclose = () => {
        if (this.ws !== ws) return;
        const wasActive = this.active;
        this.connected = false;
        this.connecting = false;
        this.room = null;
        this.active = false;
        if (this._pingTimer) {
          clearInterval(this._pingTimer);
          this._pingTimer = null;
        }
        this.emit('status', { state: 'disconnected', wasActive });
      };
    }

    disconnect() {
      if (this._pingTimer) {
        clearInterval(this._pingTimer);
        this._pingTimer = null;
      }
      if (this.ws) {
        try { this.ws.close(); } catch (_) {}
        this.ws = null;
      }
      this.connected = false;
      this.connecting = false;
      this.room = null;
      this.active = false;
    }

    send(obj) {
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
      try {
        this.ws.send(JSON.stringify(obj));
      } catch (_) {}
    }

    listRooms() {
      this.send({ type: 'list_rooms' });
    }

    createRoom(opts) {
      this.send({ type: 'create_room', playerName: this.myName, ...opts });
    }

    joinRoom(code) {
      this.send({ type: 'join_room', playerName: this.myName, code });
    }

    leaveRoom() {
      this.active = false;
      this.send({ type: 'leave_room' });
      this.room = null;
    }

    updateSettings(patch) {
      this.send({ type: 'update_settings', ...patch });
    }

    setReady(ready) {
      this.send({ type: 'set_ready', ready: !!ready });
    }

    setTeam(team) {
      this.send({ type: 'set_team', team });
    }

    startMatch() {
      this.send({ type: 'start_match' });
    }

    returnToLobby() {
      this.send({ type: 'return_lobby' });
    }

    sendChat(text) {
      this.send({ type: 'chat', text });
    }

    _handleMessage(msg) {
      switch (msg.type) {
        case 'welcome':
          this.myId = msg.id;
          this.myName = msg.name;
          this.publicRooms = msg.rooms || [];
          this.emit('welcome', msg);
          return;
        case 'pong':
          if (typeof msg.t === 'number') {
            this.pingMs = Math.max(1, Math.round(performance.now() - msg.t));
          }
          return;
        case 'room_list':
          this.publicRooms = msg.rooms || [];
          this.emit('room_list', this.publicRooms);
          return;
        case 'room_joined':
          this.room = msg.room;
          this.emit('room_joined', msg.room);
          return;
        case 'room_update':
          this.room = msg.room;
          this.emit('room_update', msg.room);
          return;
        case 'room_left':
          this.room = null;
          this.active = false;
          this.publicRooms = msg.rooms || [];
          this.emit('room_left', this.publicRooms);
          return;
        case 'error':
          this.emit('error', msg.message || 'Erro de rede');
          return;
        case 'match_start':
          this.room = msg.room;
          this.active = true;
          this.emit('match_start', msg);
          return;
        case 'return_lobby':
          this.room = msg.room;
          this.active = false;
          this.emit('return_lobby', msg.room);
          return;
        case 'match_end':
          if (msg.room) this.room = msg.room;
          this.emit('match_end', msg);
          return;
        default:
          this.emit(msg.type, msg);
          return;
      }
    }
  }

  window.MP_MODES = MODE_META;
  window.createRemotePlayerMesh = createRemotePlayerMesh;
  window.mpClient = new MPClient();
})();
