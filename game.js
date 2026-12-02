/* ============================================================================
   ZONA MORTA 3D — FPS de Sobrevivência Zumbi Local (Three.js + WebGL)
   ============================================================================ */

(() => {
  'use strict';

  // ==================== DOM REFERENCES ====================
  const viewport = document.getElementById('viewport3d');
  const radarCanvas = document.getElementById('radarCanvas');
  const radarCtx = radarCanvas.getContext('2d');

  const ui = {
    hud: document.getElementById('hud'),
    vignette: document.getElementById('vignette'),
    crosshair: document.getElementById('crosshair'),
    hitmarker: document.getElementById('hitmarker'),
    killFeed: document.getElementById('kill-feed'),
    lockHint: document.getElementById('lock-hint'),
    startScreen: document.getElementById('start-screen'),
    shopModal: document.getElementById('shop-modal'),
    pauseModal: document.getElementById('pause-modal'),
    gameoverModal: document.getElementById('gameover-modal'),
    p1HpText: document.getElementById('p1-hp-text'),
    p1HpBar: document.getElementById('p1-hp-bar'),
    p1DashBar: document.getElementById('p1-dash-bar'),
    flashlightStatus: document.getElementById('flashlight-status'),
    hudWave: document.getElementById('hud-wave'),
    hudZombies: document.getElementById('hud-zombies'),
    hudKills: document.getElementById('hud-kills'),
    hudHeadshots: document.getElementById('hud-headshots'),
    hudScore: document.getElementById('hud-score'),
    hudCash: document.getElementById('hud-cash'),
    bossBarContainer: document.getElementById('boss-bar-container'),
    bossName: document.getElementById('boss-name'),
    bossHpBar: document.getElementById('boss-hp-bar'),
    comboBadge: document.getElementById('combo-badge'),
    comboCount: document.getElementById('combo-count'),
    buffsContainer: document.getElementById('buffs-container'),
    reloadBarWrap: document.getElementById('reload-bar-wrap'),
    reloadBarFill: document.getElementById('reload-bar-fill'),
    weaponSlots: document.getElementById('weapon-slots'),
    hudWeaponName: document.getElementById('hud-weapon-name'),
    hudAmmo: document.getElementById('hud-ammo'),
    hudGrenades: document.getElementById('hud-grenades'),
    hudTurrets: document.getElementById('hud-turrets'),
    bannerToast: document.getElementById('banner-toast'),
    bannerTitle: document.getElementById('banner-title'),
    bannerSubtitle: document.getElementById('banner-subtitle'),
    shopCash: document.getElementById('shop-cash'),
    shopWeaponsList: document.getElementById('shop-weapons-list'),
    shopUpgradesList: document.getElementById('shop-upgrades-list'),
    bestScore: document.getElementById('best-score'),
    bestWave: document.getElementById('best-wave'),
    totalKills: document.getElementById('total-kills'),
    goScore: document.getElementById('go-score'),
    goWave: document.getElementById('go-wave'),
    goKills: document.getElementById('go-kills'),
    goTime: document.getElementById('go-time'),
    goRecordMsg: document.getElementById('gameover-record-msg'),
    btnMute: document.getElementById('btn-mute'),
    sensSlider: document.getElementById('sens-slider'),
    sensValue: document.getElementById('sens-value'),
  };

  // ==================== CONSTANTS ====================
  const ARENA_HALF = 44; // 88m x 88m arena
  const EYE_HEIGHT = 1.72;
  const STORAGE_KEY = 'zona_morta_3d_records_v1';

  const DIFFICULTIES = {
    easy:   { label: 'Fácil',    hpMult: 0.78, dmgMult: 0.72, speedMult: 0.9,  cashMult: 1.25 },
    normal: { label: 'Normal',   hpMult: 1.0,  dmgMult: 1.0,  speedMult: 1.0,  cashMult: 1.0 },
    hard:   { label: 'Pesadelo', hpMult: 1.38, dmgMult: 1.35, speedMult: 1.15, cashMult: 1.15 },
  };

  const WEAPONS = [
    {
      id: 'pistol',
      name: 'Pistola 9mm',
      shortName: 'Pistola',
      icon: '🔫',
      damage: 30,
      fireRate: 0.24,
      magSize: 12,
      reloadTime: 1.05,
      pellets: 1,
      spread: 0.009,
      adsSpread: 0.002,
      pierce: 0,
      explosive: 0,
      recoilKick: 0.045,
      recoilPitch: 0.02,
      range: 85,
      infinite: true,
      unlockCost: 0,
      ammoCost: 0,
      ammoPack: 0,
      tracerColor: 0xfde047,
      desc: 'Arma confiável com munição reserva infinita.',
    },
    {
      id: 'shotgun',
      name: 'Escopeta 12',
      shortName: 'Escopeta',
      icon: '💥',
      damage: 22,
      fireRate: 0.75,
      magSize: 6,
      reloadTime: 1.65,
      pellets: 8,
      spread: 0.075,
      adsSpread: 0.045,
      pierce: 0,
      explosive: 0,
      recoilKick: 0.14,
      recoilPitch: 0.06,
      range: 40,
      infinite: false,
      unlockCost: 130,
      ammoCost: 40,
      ammoPack: 24,
      startAmmo: 30,
      tracerColor: 0xfb923c,
      desc: 'Dispara 8 projéteis de uma vez. Devastadora de perto.',
    },
    {
      id: 'smg',
      name: 'Submetralhadora',
      shortName: 'SMG',
      icon: '⚡',
      damage: 18,
      fireRate: 0.085,
      magSize: 32,
      reloadTime: 1.25,
      pellets: 1,
      spread: 0.028,
      adsSpread: 0.011,
      pierce: 0,
      explosive: 0,
      recoilKick: 0.032,
      recoilPitch: 0.013,
      range: 65,
      infinite: false,
      unlockCost: 210,
      ammoCost: 50,
      ammoPack: 96,
      startAmmo: 128,
      tracerColor: 0x38bdf8,
      desc: 'Cadência altíssima para varrer hordas rapidamente.',
    },
    {
      id: 'rifle',
      name: 'Rifle Tático',
      shortName: 'Rifle',
      icon: '🎯',
      damage: 58,
      fireRate: 0.19,
      magSize: 24,
      reloadTime: 1.45,
      pellets: 1,
      spread: 0.008,
      adsSpread: 0.0015,
      pierce: 1,
      explosive: 0,
      recoilKick: 0.068,
      recoilPitch: 0.028,
      range: 120,
      infinite: false,
      unlockCost: 340,
      ammoCost: 65,
      ammoPack: 72,
      startAmmo: 96,
      tracerColor: 0xa3e635,
      desc: 'Alta precisão, dano letal na cabeça e perfura 2 zumbis.',
    },
    {
      id: 'launcher',
      name: 'Lança-Granadas',
      shortName: 'Lança-Gr.',
      icon: '🚀',
      damage: 175,
      fireRate: 0.95,
      magSize: 4,
      reloadTime: 2.0,
      pellets: 1,
      spread: 0.006,
      adsSpread: 0.003,
      pierce: 0,
      explosive: 7.5,
      recoilKick: 0.16,
      recoilPitch: 0.075,
      range: 95,
      infinite: false,
      unlockCost: 480,
      ammoCost: 85,
      ammoPack: 12,
      startAmmo: 16,
      tracerColor: 0xf43f5e,
      desc: 'Projétil explosivo em área 3D. Destrói grupos e chefes.',
    },
  ];

  const ZOMBIE_TYPES = {
    walker: {
      name: 'Andarilho',
      scale: 1.0,
      radius: 0.62,
      hp: 62,
      speed: 3.4,
      damage: 14,
      score: 100,
      cash: 15,
      skinColor: 0x5c7c2f,
      shirtColor: 0x334155,
      pantsColor: 0x1e293b,
      eyeColor: 0xfde047,
    },
    runner: {
      name: 'Corredor',
      scale: 0.92,
      radius: 0.55,
      hp: 38,
      speed: 6.4,
      damage: 12,
      score: 140,
      cash: 18,
      skinColor: 0x991b1b,
      shirtColor: 0x450a0a,
      pantsColor: 0x1c1917,
      eyeColor: 0xffffff,
    },
    brute: {
      name: 'Brutamontes',
      scale: 1.48,
      radius: 0.96,
      hp: 230,
      speed: 2.5,
      damage: 28,
      score: 280,
      cash: 38,
      skinColor: 0x52525b,
      shirtColor: 0x27272a,
      pantsColor: 0x18181b,
      eyeColor: 0xf97316,
    },
    spitter: {
      name: 'Cuspideira',
      scale: 0.98,
      radius: 0.6,
      hp: 70,
      speed: 3.8,
      damage: 13,
      score: 200,
      cash: 26,
      skinColor: 0x22c55e,
      shirtColor: 0x14532d,
      pantsColor: 0x052e16,
      eyeColor: 0xd9f99d,
      ranged: true,
    },
    bloater: {
      name: 'Explosivo',
      scale: 1.32,
      radius: 0.86,
      hp: 100,
      speed: 3.1,
      damage: 20,
      score: 230,
      cash: 32,
      skinColor: 0x84cc16,
      shirtColor: 0x3f6212,
      pantsColor: 0x1a2e05,
      eyeColor: 0xfef08a,
      explodesOnDeath: true,
    },
    boss: {
      name: 'TITÃ ALFA',
      scale: 2.05,
      radius: 1.35,
      hp: 1250,
      speed: 3.2,
      damage: 38,
      score: 1600,
      cash: 190,
      skinColor: 0x7e22ce,
      shirtColor: 0x3b0764,
      pantsColor: 0x1e1b4b,
      eyeColor: 0xff2e63,
      isBoss: true,
    },
  };

  // ==================== THREE.JS SCENE SETUP ====================
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070b14);
  scene.fog = new THREE.FogExp2(0x070b14, 0.022);

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 220);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  viewport.appendChild(renderer.domElement);

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0x3a527a, 0x141923, 0.62);
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight(0x8fb4ff, 0.55);
  moonLight.position.set(35, 55, -30);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.width = 1024;
  moonLight.shadow.mapSize.height = 1024;
  moonLight.shadow.camera.near = 5;
  moonLight.shadow.camera.far = 150;
  const sd = 52;
  moonLight.shadow.camera.left = -sd;
  moonLight.shadow.camera.right = sd;
  moonLight.shadow.camera.top = sd;
  moonLight.shadow.camera.bottom = -sd;
  scene.add(moonLight);

  // Player Tactical Flashlight attached to camera
  const flashlight = new THREE.SpotLight(0xfff4d6, 2.8, 46, Math.PI / 5.2, 0.5, 1.3);
  flashlight.position.set(0.18, -0.1, 0);
  const flashTarget = new THREE.Object3D();
  flashTarget.position.set(0, 0, -15);
  camera.add(flashTarget);
  flashlight.target = flashTarget;
  camera.add(flashlight);

  // Dynamic Muzzle Flash PointLight attached to camera
  const muzzleLight = new THREE.PointLight(0xffb74d, 0, 14, 2);
  muzzleLight.position.set(0.24, -0.14, -1.1);
  camera.add(muzzleLight);

  // ==================== PROCEDURAL TEXTURES ====================
  function makeAsphaltTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#1b212c';
    g.fillRect(0, 0, 512, 512);

    // Asphalt grain
    for (let i = 0; i < 6500; i++) {
      const v = 20 + Math.floor(Math.random() * 28);
      g.fillStyle = `rgb(${v},${v + 4},${v + 10})`;
      g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }

    // Concrete tile lines
    g.strokeStyle = 'rgba(255,255,255,0.06)';
    g.lineWidth = 2;
    g.strokeRect(0, 0, 256, 256);
    g.strokeRect(256, 256, 256, 256);

    // Cracks
    g.strokeStyle = 'rgba(0,0,0,0.45)';
    g.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      let x = Math.random() * 512;
      let y = Math.random() * 512;
      g.beginPath();
      g.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += (Math.random() - 0.5) * 45;
        y += (Math.random() - 0.5) * 45;
        g.lineTo(x, y);
      }
      g.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 16);
    return tex;
  }

  function makeWallTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#252e3d';
    g.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 2000; i++) {
      const v = 30 + Math.floor(Math.random() * 25);
      g.fillStyle = `rgb(${v},${v + 5},${v + 12})`;
      g.fillRect(Math.random() * 256, Math.random() * 256, 3, 2);
    }

    // Red/yellow hazard strip at bottom
    g.fillStyle = '#d97706';
    g.fillRect(0, 212, 256, 24);
    g.fillStyle = '#111827';
    for (let x = -32; x < 288; x += 32) {
      g.beginPath();
      g.moveTo(x, 212);
      g.lineTo(x + 16, 212);
      g.lineTo(x + 4, 236);
      g.lineTo(x - 12, 236);
      g.closePath();
      g.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(18, 1);
    return tex;
  }

  function makeCrateTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#713f12';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#a16207';
    g.lineWidth = 8;
    g.strokeRect(4, 4, 120, 120);
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(8, 8);
    g.lineTo(120, 120);
    g.moveTo(120, 8);
    g.lineTo(8, 120);
    g.stroke();
    return new THREE.CanvasTexture(c);
  }

  const textures = {
    asphalt: makeAsphaltTexture(),
    wall: makeWallTexture(),
    crate: makeCrateTexture(),
  };

  // ==================== BUILD 3D ARENA ====================
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const dynamicGroup = new THREE.Group();
  scene.add(dynamicGroup);

  let obstacleBoxes = [];   // { minX, maxX, minZ, maxZ, height }
  let obstacleMeshes = [];  // meshes that block bullets

  function buildArena3D() {
    // Clear previous static world if any
    while (worldGroup.children.length > 0) {
      worldGroup.remove(worldGroup.children[0]);
    }
    obstacleBoxes = [];
    obstacleMeshes = [];

    // Ground floor
    const floorGeo = new THREE.PlaneGeometry(ARENA_HALF * 2 + 10, ARENA_HALF * 2 + 10);
    const floorMat = new THREE.MeshStandardMaterial({
      map: textures.asphalt,
      roughness: 0.92,
      metalness: 0.08,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    worldGroup.add(floor);
    obstacleMeshes.push(floor);

    // Center helipad warning ring
    const ringGeo = new THREE.RingGeometry(4.4, 4.85, 48);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.35 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    worldGroup.add(ring);

    // Road cross markings
    const roadMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.25 });
    for (let i = -36; i <= 36; i += 6) {
      if (Math.abs(i) < 6) continue;
      const dash1 = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 2.8), roadMat);
      dash1.rotation.x = -Math.PI / 2;
      dash1.position.set(0, 0.015, i);
      worldGroup.add(dash1);

      const dash2 = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.4), roadMat);
      dash2.rotation.x = -Math.PI / 2;
      dash2.position.set(i, 0.015, 0);
      worldGroup.add(dash2);
    }

    // Perimeter containment walls
    const wallMat = new THREE.MeshStandardMaterial({ map: textures.wall, roughness: 0.85 });
    const wallH = 5.5;
    const wallT = 2.0;
    const span = ARENA_HALF * 2 + wallT;

    const walls = [
      { x: 0, z: -ARENA_HALF - wallT / 2, w: span, d: wallT },
      { x: 0, z: ARENA_HALF + wallT / 2, w: span, d: wallT },
      { x: -ARENA_HALF - wallT / 2, z: 0, w: wallT, d: span },
      { x: ARENA_HALF + wallT / 2, z: 0, w: wallT, d: span },
    ];
    walls.forEach((w) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w.w, wallH, w.d), wallMat);
      m.position.set(w.x, wallH / 2, w.z);
      m.receiveShadow = true;
      worldGroup.add(m);
      obstacleMeshes.push(m);
    });

    // Distant City Skyline silhouettes + Blood Moon + Stars
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(7.5, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xffd7c2, fog: false })
    );
    moon.position.set(55, 68, -95);
    worldGroup.add(moon);

    const starGeo = new THREE.BufferGeometry();
    const starPts = [];
    for (let i = 0; i < 240; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.42;
      const r = 135;
      starPts.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) + 12, r * Math.sin(phi) * Math.sin(theta));
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcbd5e1, size: 0.9, fog: false }));
    worldGroup.add(stars);

    const buildingMat = new THREE.MeshStandardMaterial({ color: 0x0b101b, roughness: 0.95 });
    for (let i = 0; i < 32; i++) {
      const angle = (i / 32) * Math.PI * 2;
      const distOut = ARENA_HALF + 16 + Math.random() * 24;
      const bw = 8 + Math.random() * 14;
      const bh = 16 + Math.random() * 34;
      const bd = 8 + Math.random() * 14;
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), buildingMat);
      b.position.set(Math.cos(angle) * distOut, bh / 2, Math.sin(angle) * distOut);
      worldGroup.add(b);
    }

    // Streetlights (4 corners of the inner yard for eerie amber glow)
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffd280 });
    const lightCoords = [
      [-18, -18], [18, -18], [-18, 18], [18, 18],
    ];
    lightCoords.forEach(([lx, lz]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 7.2, 8), poleMat);
      pole.position.set(lx, 3.6, lz);
      pole.castShadow = true;
      worldGroup.add(pole);

      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), bulbMat);
      bulb.position.set(lx, 7.2, lz);
      worldGroup.add(bulb);

      const pt = new THREE.PointLight(0xffa94d, 1.35, 30, 1.7);
      pt.position.set(lx, 6.8, lz);
      worldGroup.add(pt);

      obstacleBoxes.push({ minX: lx - 0.35, maxX: lx + 0.35, minZ: lz - 0.35, maxZ: lz + 0.35, height: 7.2 });
    });

    // Helper to add solid obstacle box
    function addCrateStack(x, z, w, h, d) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ map: textures.crate, roughness: 0.88 })
      );
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      worldGroup.add(mesh);
      obstacleMeshes.push(mesh);
      obstacleBoxes.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h });
    }

    function addBarrier(x, z, w, d) {
      const h = 1.35;
      const mat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      worldGroup.add(mesh);
      obstacleMeshes.push(mesh);

      // Amber top warning strip
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.04, 0.22, d + 0.04),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.7 })
      );
      stripe.position.set(x, h - 0.16, z);
      worldGroup.add(stripe);

      obstacleBoxes.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h });
    }

    function addCar(x, z, rotY, bodyHex) {
      const group = new THREE.Group();
      group.position.set(x, 0, z);
      group.rotation.y = rotY;

      const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.55, metalness: 0.35 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.7 });
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.95 });

      const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.95, 2.2), bodyMat);
      chassis.position.y = 0.78;
      chassis.castShadow = true;
      chassis.receiveShadow = true;
      group.add(chassis);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.78, 1.92), glassMat);
      cabin.position.set(-0.2, 1.56, 0);
      cabin.castShadow = true;
      group.add(cabin);

      // Headlights & taillights
      const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      [-0.75, 0.75].forEach((oz) => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.38), headMat);
        hl.position.set(2.31, 0.84, oz);
        group.add(hl);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.42), tailMat);
        tl.position.set(-2.31, 0.84, oz);
        group.add(tl);
      });

      // Wheels
      [[-1.4, -1.1], [1.4, -1.1], [-1.4, 1.1], [1.4, 1.1]].forEach(([wx, wz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 12), wheelMat);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.42, wz);
        group.add(wheel);
      });

      worldGroup.add(group);
      obstacleMeshes.push(chassis, cabin);

      // Axis-aligned bounding box depending on rotation (0 or PI/2)
      const isZ = Math.abs(Math.sin(rotY)) > 0.7;
      const hx = isZ ? 1.15 : 2.35;
      const hz = isZ ? 2.35 : 1.15;
      obstacleBoxes.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, height: 1.95 });
    }

    function addContainer(x, z, w, d, colorHex) {
      const h = 3.2;
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.72, metalness: 0.3 })
      );
      m.position.set(x, h / 2, z);
      m.castShadow = true;
      m.receiveShadow = true;
      worldGroup.add(m);
      obstacleMeshes.push(m);
      obstacleBoxes.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h });
    }

    // Tactical layout with clear sightlines and cover
    addBarrier(-11, -10, 5.2, 1.0);
    addBarrier(11, -10, 5.2, 1.0);
    addBarrier(-11, 10, 5.2, 1.0);
    addBarrier(11, 10, 5.2, 1.0);

    addCar(-22, 0, Math.PI / 2, 0x475569);
    addCar(22, 0, Math.PI / 2, 0x7f1d1d);
    addCar(0, -21, 0, 0x1e3a8a);
    addCar(0, 21, 0, 0x3f6212);

    addContainer(-30, -26, 7.5, 3.0, 0x7c2d12);
    addContainer(30, -26, 7.5, 3.0, 0x1e3a5f);
    addContainer(-30, 26, 7.5, 3.0, 0x14532d);
    addContainer(30, 26, 7.5, 3.0, 0x4c1d95);

    addCrateStack(-15, -28, 2.4, 2.2, 2.4);
    addCrateStack(15, -28, 2.4, 2.2, 2.4);
    addCrateStack(-15, 28, 2.4, 2.2, 2.4);
    addCrateStack(15, 28, 2.4, 2.2, 2.4);

    addCrateStack(-28, -8, 2.2, 1.8, 2.2);
    addCrateStack(28, 8, 2.2, 1.8, 2.2);
  }

  // ==================== 3D FIRST-PERSON WEAPON VIEWMODELS ====================
  const weaponRig = new THREE.Group();
  camera.add(weaponRig);

  const viewmodels = {};
  let muzzleMesh = null;

  function buildWeaponViewmodels() {
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.7 });
    const gunMetal = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.75 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });

    // 1. Pistol
    const pistol = new THREE.Group();
    const pSlide = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, 0.34), gunMetal);
    pSlide.position.set(0, 0.02, -0.1);
    const pGrip = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.16, 0.085), gripMat);
    pGrip.position.set(0, -0.07, 0.02);
    pGrip.rotation.x = 0.22;
    const pSight = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.014), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    pSight.position.set(0, 0.062, -0.25);
    pistol.add(pSlide, pGrip, pSight);
    pistol.userData.muzzlePos = new THREE.Vector3(0, 0.03, -0.32);
    viewmodels.pistol = pistol;

    // 2. Shotgun
    const shotgun = new THREE.Group();
    const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.78, 10), darkMetal);
    sBarrel.rotation.x = Math.PI / 2;
    sBarrel.position.set(0, 0.03, -0.34);
    const sTube = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.62, 8), gunMetal);
    sTube.rotation.x = Math.PI / 2;
    sTube.position.set(0, -0.01, -0.28);
    const sPump = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.22), woodMat);
    sPump.position.set(0, -0.015, -0.32);
    const sBody = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.1, 0.24), darkMetal);
    sBody.position.set(0, 0.0, 0.05);
    const sStock = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.11, 0.28), woodMat);
    sStock.position.set(0, -0.04, 0.26);
    shotgun.add(sBarrel, sTube, sPump, sBody, sStock);
    shotgun.userData.muzzlePos = new THREE.Vector3(0, 0.03, -0.76);
    viewmodels.shotgun = shotgun;

    // 3. SMG
    const smg = new THREE.Group();
    const mBody = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.42), darkMetal);
    mBody.position.set(0, 0.01, -0.14);
    const mBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 8), gunMetal);
    mBarrel.rotation.x = Math.PI / 2;
    mBarrel.position.set(0, 0.02, -0.44);
    const mMag = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.06), gripMat);
    mMag.position.set(0, -0.13, -0.18);
    mMag.rotation.x = -0.15;
    const mHolo = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.07), new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true }));
    mHolo.position.set(0, 0.08, -0.08);
    smg.add(mBody, mBarrel, mMag, mHolo);
    smg.userData.muzzlePos = new THREE.Vector3(0, 0.02, -0.58);
    viewmodels.smg = smg;

    // 4. Tactical Rifle
    const rifle = new THREE.Group();
    const rBody = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 0.56), darkMetal);
    rBody.position.set(0, 0.01, -0.15);
    const rBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.02, 0.44, 10), gunMetal);
    rBarrel.rotation.x = Math.PI / 2;
    rBarrel.position.set(0, 0.03, -0.58);
    const rMag = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.22, 0.08), gripMat);
    rMag.position.set(0, -0.13, -0.12);
    rMag.rotation.x = -0.22;
    const rScope = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.22, 10), darkMetal);
    rScope.rotation.x = Math.PI / 2;
    rScope.position.set(0, 0.1, -0.12);
    const rAccent = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.018, 0.34), new THREE.MeshBasicMaterial({ color: 0xa3e635 }));
    rAccent.position.set(0, 0.055, -0.22);
    rifle.add(rBody, rBarrel, rMag, rScope, rAccent);
    rifle.userData.muzzlePos = new THREE.Vector3(0, 0.03, -0.82);
    viewmodels.rifle = rifle;

    // 5. Grenade Launcher
    const launcher = new THREE.Group();
    const lTube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.65, 14), darkMetal);
    lTube.rotation.x = Math.PI / 2;
    lTube.position.set(0, 0.02, -0.32);
    const lDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.16, 12), gunMetal);
    lDrum.rotation.x = Math.PI / 2;
    lDrum.position.set(0, -0.01, -0.06);
    const lStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.059, 0.059, 0.06, 14), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
    lStripe.rotation.x = Math.PI / 2;
    lStripe.position.set(0, 0.02, -0.56);
    launcher.add(lTube, lDrum, lStripe);
    launcher.userData.muzzlePos = new THREE.Vector3(0, 0.02, -0.68);
    viewmodels.launcher = launcher;

    Object.values(viewmodels).forEach((vm) => {
      vm.visible = false;
      weaponRig.add(vm);
    });

    // 3D Muzzle Flash Star Mesh
    const flashGeo = new THREE.OctahedronGeometry(0.11, 0);
    const flashMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.92 });
    muzzleMesh = new THREE.Mesh(flashGeo, flashMat);
    muzzleMesh.visible = false;
    weaponRig.add(muzzleMesh);

    weaponRig.position.set(0.26, -0.23, -0.45);
  }

  function showActiveViewmodel() {
    const w = getCurrentWeapon();
    Object.entries(viewmodels).forEach(([id, grp]) => {
      grp.visible = id === w.id;
    });
    if (muzzleMesh && viewmodels[w.id]) {
      muzzleMesh.position.copy(viewmodels[w.id].userData.muzzlePos);
    }
  }

  // ==================== GAME STATE ====================
  let config = {
    difficulty: 'normal',
    sensitivity: 1.0,
  };

  let intentionalUnlock = false;

  const state = {
    screen: 'menu', // 'menu' | 'playing' | 'paused' | 'shop' | 'gameover'
    time: 0,
    wave: 1,
    waveTimer: 0,
    waveState: 'spawning',
    zombiesToSpawn: [],
    spawnCooldown: 0,
    score: 0,
    cash: 60,
    kills: 0,
    headshots: 0,
    combo: 0,
    comboTimer: 0,
    hurtFlash: 0,
    hitmarkerTimer: 0,
    bannerTimer: 0,
    grenades: 2,
    turretStock: 0,
    upgrades: { maxHp: 0, damage: 0, speed: 0, reload: 0 },
    unlockedWeapons: new Set(['pistol']),
    sharedAmmo: { shotgun: 0, smg: 0, rifle: 0, launcher: 0 },
    buffs: { fury: 0, adrenaline: 0 },
    player: {
      x: 0,
      y: 0,
      z: 0,
      vy: 0,
      onGround: true,
      yaw: 0,
      pitch: 0,
      radius: 0.55,
      hp: 100,
      maxHp: 100,
      stamina: 100,
      speed: 7.4,
      weaponIndex: 0,
      mags: {},
      fireCooldown: 0,
      reloading: false,
      reloadTimer: 0,
      reloadDuration: 1,
      invulnTimer: 0,
      flashlightOn: true,
      ads: false,
      bobPhase: 0,
      recoilZ: 0,
      recoilPitch: 0,
      muzzleTimer: 0,
      shake: 0,
    },
    zombies: [],
    projectiles: [],   // rockets, enemy acid
    grenades3D: [],
    turrets: [],
    pickups: [],
    tracers: [],
    particles: [],
    tempLights: [],
  };

  const keys = {};
  const mouse = { left: false, right: false };
  const raycaster = new THREE.Raycaster();

  // ==================== RECORDS ====================
  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { bestScore: 0, bestWave: 0, totalKills: 0 };
  }

  function saveRecords(score, wave, kills) {
    const rec = loadRecords();
    const isNew = score > rec.bestScore;
    rec.bestScore = Math.max(rec.bestScore, score);
    rec.bestWave = Math.max(rec.bestWave, wave);
    rec.totalKills = (rec.totalKills || 0) + kills;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
    } catch (_) {}
    refreshRecordsUI();
    return isNew;
  }

  function refreshRecordsUI() {
    const rec = loadRecords();
    ui.bestScore.textContent = rec.bestScore.toLocaleString('pt-BR');
    ui.bestWave.textContent = rec.bestWave;
    ui.totalKills.textContent = rec.totalKills.toLocaleString('pt-BR');
  }

  // ==================== HELPERS ====================
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const randInt = (min, max) => Math.floor(rand(min, max + 1));

  function getCurrentWeapon() {
    return WEAPONS[state.player.weaponIndex] || WEAPONS[0];
  }

  function getDamageMult() {
    return (1 + state.upgrades.damage * 0.15) * (state.buffs.fury > 0 ? 2.0 : 1.0);
  }

  function getSpeedMult() {
    return (1 + state.upgrades.speed * 0.12) * (state.buffs.adrenaline > 0 ? 1.32 : 1.0);
  }

  function getReloadMult() {
    return Math.max(0.45, 1 - state.upgrades.reload * 0.16);
  }

  function pushFeed(text, color = '#fde68a') {
    const el = document.createElement('div');
    el.className = 'feed-pop';
    el.style.color = color;
    el.textContent = text;
    ui.killFeed.appendChild(el);
    setTimeout(() => el.remove(), 850);
    while (ui.killFeed.children.length > 5) {
      ui.killFeed.firstChild.remove();
    }
  }

  function showBanner(title, subtitle, duration = 2.6) {
    ui.bannerTitle.textContent = title;
    ui.bannerSubtitle.textContent = subtitle;
    ui.bannerToast.classList.remove('hidden');
    state.bannerTimer = duration;
  }

  function showHitmarker(isCrit = false) {
    state.hitmarkerTimer = 0.12;
    ui.hitmarker.classList.remove('hidden');
    ui.hitmarker.classList.toggle('crit', isCrit);
  }

  function resolveXZObstacles(ent, footY = 0) {
    let collided = false;
    for (const b of obstacleBoxes) {
      if (footY >= b.height - 0.15) continue;
      const closestX = clamp(ent.x, b.minX, b.maxX);
      const closestZ = clamp(ent.z, b.minZ, b.maxZ);
      const dx = ent.x - closestX;
      const dz = ent.z - closestZ;
      const d2 = dx * dx + dz * dz;
      if (d2 < ent.radius * ent.radius) {
        collided = true;
        if (d2 === 0) {
          const left = ent.x - b.minX;
          const right = b.maxX - ent.x;
          const front = ent.z - b.minZ;
          const back = b.maxZ - ent.z;
          const m = Math.min(left, right, front, back);
          if (m === left) ent.x = b.minX - ent.radius;
          else if (m === right) ent.x = b.maxX + ent.radius;
          else if (m === front) ent.z = b.minZ - ent.radius;
          else ent.z = b.maxZ + ent.radius;
        } else {
          const d = Math.sqrt(d2);
          const push = ent.radius - d;
          ent.x += (dx / d) * push;
          ent.z += (dz / d) * push;
        }
      }
    }
    const lim = ARENA_HALF - ent.radius;
    ent.x = clamp(ent.x, -lim, lim);
    ent.z = clamp(ent.z, -lim, lim);
    return collided;
  }

  function clearDynamicObjects() {
    while (dynamicGroup.children.length > 0) {
      dynamicGroup.remove(dynamicGroup.children[0]);
    }
    state.zombies = [];
    state.projectiles = [];
    state.grenades3D = [];
    state.turrets = [];
    state.pickups = [];
    state.tracers = [];
    state.particles = [];
    state.tempLights = [];
  }

  // ==================== 3D ZOMBIE MESH BUILDER ====================
  function createZombieMesh(def) {
    const group = new THREE.Group();
    const s = def.scale;

    const skinMat = new THREE.MeshStandardMaterial({ color: def.skinColor, roughness: 0.85 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: def.shirtColor, roughness: 0.9 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: def.pantsColor, roughness: 0.9 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: def.eyeColor });

    // Legs
    const legGeo = new THREE.BoxGeometry(0.24 * s, 0.72 * s, 0.24 * s);
    const leftLeg = new THREE.Mesh(legGeo, pantsMat);
    leftLeg.position.set(-0.18 * s, 0.36 * s, 0);
    leftLeg.castShadow = true;

    const rightLeg = new THREE.Mesh(legGeo, pantsMat);
    rightLeg.position.set(0.18 * s, 0.36 * s, 0);
    rightLeg.castShadow = true;

    // Torso
    const torsoW = def.explodesOnDeath ? 0.88 * s : 0.66 * s;
    const torsoD = def.explodesOnDeath ? 0.56 * s : 0.36 * s;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 0.74 * s, torsoD), shirtMat);
    torso.position.set(0, 1.08 * s, 0);
    torso.castShadow = true;

    // Arms (outstretched forward +Z)
    const armGeo = new THREE.BoxGeometry(0.2 * s, 0.2 * s, 0.72 * s);
    const leftArm = new THREE.Mesh(armGeo, skinMat);
    leftArm.position.set(-(torsoW * 0.5 + 0.1 * s), 1.3 * s, 0.32 * s);
    leftArm.castShadow = true;

    const rightArm = new THREE.Mesh(armGeo, skinMat);
    rightArm.position.set(torsoW * 0.5 + 0.1 * s, 1.3 * s, 0.32 * s);
    rightArm.castShadow = true;

    // Head (separate hitmesh for 2x HEADSHOT detection!)
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46 * s, 0.46 * s, 0.46 * s), skinMat);
    head.position.set(0, 1.72 * s, 0.04 * s);
    head.castShadow = true;

    // Glowing eyes facing +Z
    const eyeGeo = new THREE.BoxGeometry(0.09 * s, 0.06 * s, 0.04 * s);
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(-0.11 * s, 0.04 * s, 0.23 * s);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(0.11 * s, 0.04 * s, 0.23 * s);
    head.add(eyeL, eyeR);

    // Boss crown/horns
    if (def.isBoss) {
      const hornMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x881337, roughness: 0.4 });
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.42 * s, 6), hornMat);
      hornL.position.set(-0.18 * s, 0.34 * s, 0);
      hornL.rotation.z = 0.28;
      const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.42 * s, 6), hornMat);
      hornR.position.set(0.18 * s, 0.34 * s, 0);
      hornR.rotation.z = -0.28;
      head.add(hornL, hornR);
    }

    // Bloater glowing toxic pustule
    if (def.explodesOnDeath) {
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(0.32 * s, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xbef264 })
      );
      glow.position.set(0, 1.02 * s, 0.24 * s);
      group.add(glow);
    }

    group.add(leftLeg, rightLeg, torso, leftArm, rightArm, head);

    return {
      group,
      parts: { leftLeg, rightLeg, leftArm, rightArm, torso, head },
      hitMeshes: [head, torso, leftArm, rightArm, leftLeg, rightLeg],
      materials: [skinMat, shirtMat],
    };
  }

  // ==================== START / RESET GAME ====================
  function startNewGame() {
    window.soundEngine.init();
    clearDynamicObjects();

    state.time = 0;
    state.wave = 1;
    state.waveTimer = 0;
    state.waveState = 'spawning';
    state.zombiesToSpawn = [];
    state.spawnCooldown = 0.5;
    state.score = 0;
    state.cash = 60;
    state.kills = 0;
    state.headshots = 0;
    state.combo = 0;
    state.comboTimer = 0;
    state.hurtFlash = 0;
    state.hitmarkerTimer = 0;
    state.grenades = 2;
    state.turretStock = 0;
    state.upgrades = { maxHp: 0, damage: 0, speed: 0, reload: 0 };
    state.unlockedWeapons = new Set(['pistol']);
    state.sharedAmmo = { shotgun: 0, smg: 0, rifle: 0, launcher: 0 };
    state.buffs = { fury: 0, adrenaline: 0 };

    const p = state.player;
    p.x = 0;
    p.y = 0;
    p.z = 0;
    p.vy = 0;
    p.onGround = true;
    p.yaw = 0;
    p.pitch = 0;
    p.hp = 100;
    p.maxHp = 100;
    p.stamina = 100;
    p.weaponIndex = 0;
    p.fireCooldown = 0;
    p.reloading = false;
    p.invulnTimer = 0.5;
    p.flashlightOn = true;
    p.ads = false;
    p.recoilZ = 0;
    p.recoilPitch = 0;
    p.muzzleTimer = 0;
    p.shake = 0;
    WEAPONS.forEach((w) => {
      p.mags[w.id] = w.magSize;
    });

    flashlight.intensity = 2.8;
    weaponRig.visible = true;
    showActiveViewmodel();

    ui.startScreen.classList.add('hidden');
    ui.pauseModal.classList.add('hidden');
    ui.shopModal.classList.add('hidden');
    ui.gameoverModal.classList.add('hidden');
    ui.hud.classList.remove('hidden');
    ui.crosshair.classList.remove('hidden');
    ui.bossBarContainer.classList.add('hidden');

    state.screen = 'playing';
    renderWeaponSlots();
    startWave(1);
    updateHUD();
    requestLock();
  }

  function requestLock() {
    if (renderer.domElement && renderer.domElement.requestPointerLock) {
      try {
        renderer.domElement.requestPointerLock();
      } catch (_) {}
    }
  }

  function releaseLock() {
    intentionalUnlock = true;
    if (document.pointerLockElement && document.exitPointerLock) {
      try {
        document.exitPointerLock();
      } catch (_) {}
    }
    setTimeout(() => { intentionalUnlock = false; }, 120);
  }

  // ==================== WAVE DIRECTOR ====================
  function startWave(waveNum) {
    state.wave = waveNum;
    state.waveState = 'spawning';
    state.zombiesToSpawn = [];

    const totalCount = Math.round(7 + waveNum * 4.2);
    for (let i = 0; i < totalCount; i++) {
      const r = Math.random();
      let type = 'walker';
      if (waveNum >= 4 && r < 0.14) type = 'bloater';
      else if (waveNum >= 3 && r < 0.28) type = 'spitter';
      else if (waveNum >= 3 && r < 0.42) type = 'brute';
      else if (waveNum >= 2 && r < 0.64) type = 'runner';
      state.zombiesToSpawn.push(type);
    }

    if (waveNum % 5 === 0) {
      state.zombiesToSpawn.push('boss');
    }

    state.spawnCooldown = 0.7;
    window.soundEngine.playWaveStart();
    if (waveNum % 5 === 0) {
      showBanner(`ONDA ${waveNum} — CHEFE!`, 'TITÃ ALFA ENTROU NA ARENA');
    } else {
      showBanner(`ONDA ${waveNum}`, `${state.zombiesToSpawn.length} INFECTADOS SE APROXIMANDO`);
    }
  }

  function spawnZombie(typeKey) {
    const def = ZOMBIE_TYPES[typeKey];
    const diff = DIFFICULTIES[config.difficulty];
    const waveScale = 1 + (state.wave - 1) * 0.11;

    // Pick spawn along outer perimeter away from player
    let x = 0;
    let z = 0;
    const edge = ARENA_HALF - 3;
    for (let tries = 0; tries < 12; tries++) {
      const side = randInt(0, 3);
      if (side === 0) { x = rand(-edge, edge); z = -edge; }
      else if (side === 1) { x = edge; z = rand(-edge, edge); }
      else if (side === 2) { x = rand(-edge, edge); z = edge; }
      else { x = -edge; z = rand(-edge, edge); }

      if (Math.hypot(x - state.player.x, z - state.player.z) > 18) break;
    }

    const built = createZombieMesh(def);
    built.group.position.set(x, 0, z);
    dynamicGroup.add(built.group);

    const maxHp = Math.round(def.hp * diff.hpMult * waveScale);
    const zombie = {
      type: typeKey,
      name: def.name,
      x,
      z,
      vx: 0,
      vz: 0,
      radius: def.radius,
      scale: def.scale,
      hp: maxHp,
      maxHp,
      speed: def.speed * diff.speedMult * (1 + Math.min(0.42, (state.wave - 1) * 0.024)),
      damage: Math.round(def.damage * diff.dmgMult),
      score: def.score,
      cash: Math.round(def.cash * diff.cashMult),
      ranged: !!def.ranged,
      explodesOnDeath: !!def.explodesOnDeath,
      isBoss: !!def.isBoss,
      mesh: built.group,
      parts: built.parts,
      hitMeshes: built.hitMeshes,
      materials: built.materials,
      attackCooldown: rand(0.2, 0.7),
      spitCooldown: rand(1.6, 2.8),
      chargeCooldown: 5.0,
      chargeTimer: 0,
      hitFlash: 0,
      stride: rand(0, Math.PI * 2),
      steerDir: Math.random() < 0.5 ? 1 : -1,
    };

    built.hitMeshes.forEach((m) => {
      m.userData.zombie = zombie;
      m.userData.isHead = m === built.parts.head;
    });

    state.zombies.push(zombie);
  }

  // ==================== 3D PARTICLES, TRACERS & EXPLOSIONS ====================
  const sharedCubeGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);

  function spawnParticles3D(pos, colorHex, count, speed = 6.5, life = 0.55) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(sharedCubeGeo, mat);
      m.position.copy(pos);
      const s = rand(0.6, 1.5);
      m.scale.set(s, s, s);
      dynamicGroup.add(m);
      state.particles.push({
        mesh: m,
        vx: rand(-speed, speed),
        vy: rand(1.2, speed * 1.1),
        vz: rand(-speed, speed),
        life: rand(life * 0.55, life),
        maxLife: life,
      });
    }
  }

  function spawnTracer(startVec, endVec, colorHex) {
    const geo = new THREE.BufferGeometry().setFromPoints([startVec, endVec]);
    const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.9 });
    const line = new THREE.Line(geo, mat);
    dynamicGroup.add(line);
    state.tracers.push({ mesh: line, mat, life: 0.08, maxLife: 0.08 });
  }

  function spawnTempLight(pos, colorHex, intensity, distance, life = 0.25) {
    const light = new THREE.PointLight(colorHex, intensity, distance, 1.8);
    light.position.copy(pos);
    dynamicGroup.add(light);
    state.tempLights.push({ light, maxIntensity: intensity, life, maxLife: life });
  }

  function triggerExplosion3D(pos, radius, damage, hurtsPlayer = false) {
    window.soundEngine.playExplosion();
    state.player.shake = Math.max(state.player.shake, 0.42);

    // Expanding 3D shockwave sphere
    const sphereMat = new THREE.MeshBasicMaterial({
      color: hurtsPlayer ? 0xa3e635 : 0xf97316,
      transparent: true,
      opacity: 0.65,
      wireframe: false,
    });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), sphereMat);
    sphere.position.copy(pos);
    dynamicGroup.add(sphere);
    state.tracers.push({
      mesh: sphere,
      mat: sphereMat,
      expandTo: radius,
      life: 0.32,
      maxLife: 0.32,
    });

    spawnTempLight(pos, hurtsPlayer ? 0xa3e635 : 0xff7b29, 5.5, radius * 3.2, 0.35);
    spawnParticles3D(pos, 0xf97316, 18, 10, 0.65);
    spawnParticles3D(pos, 0xfde047, 10, 8, 0.45);

    // Damage zombies
    for (let i = state.zombies.length - 1; i >= 0; i--) {
      const z = state.zombies[i];
      const d = Math.hypot(z.x - pos.x, z.z - pos.z);
      if (d <= radius + z.radius) {
        const falloff = 1 - Math.max(0, d / (radius + z.radius)) * 0.45;
        const ang = Math.atan2(z.z - pos.z, z.x - pos.x);
        damageZombie(z, Math.round(damage * falloff), false, Math.cos(ang) * 9, Math.sin(ang) * 9);
      }
    }

    if (hurtsPlayer) {
      const d = Math.hypot(state.player.x - pos.x, state.player.z - pos.z);
      if (d <= radius * 0.9) {
        damagePlayer(26);
      }
    }
  }

  // ==================== WEAPONS & COMBAT ====================
  function tryReload() {
    const p = state.player;
    const w = getCurrentWeapon();
    if (p.reloading || p.mags[w.id] >= w.magSize) return;
    if (!w.infinite && state.sharedAmmo[w.id] <= 0) {
      window.soundEngine.playEmpty();
      pushFeed('SEM MUNIÇÃO!', '#ef4444');
      return;
    }
    p.reloading = true;
    p.reloadDuration = w.reloadTime * getReloadMult();
    p.reloadTimer = p.reloadDuration;
    window.soundEngine.playReload();
  }

  function finishReload() {
    const p = state.player;
    const w = getCurrentWeapon();
    const need = w.magSize - p.mags[w.id];
    if (w.infinite) {
      p.mags[w.id] = w.magSize;
    } else {
      const take = Math.min(need, state.sharedAmmo[w.id]);
      p.mags[w.id] += take;
      state.sharedAmmo[w.id] -= take;
    }
    p.reloading = false;
  }

  function getWorldMuzzlePos() {
    const v = new THREE.Vector3();
    if (muzzleMesh) {
      muzzleMesh.getWorldPosition(v);
    } else {
      camera.getWorldPosition(v);
    }
    return v;
  }

  function tryShoot() {
    const p = state.player;
    if (p.reloading || p.fireCooldown > 0) return;
    const w = getCurrentWeapon();

    if (p.mags[w.id] <= 0) {
      tryReload();
      return;
    }

    p.mags[w.id]--;
    p.fireCooldown = w.fireRate;
    p.recoilZ = Math.min(0.24, p.recoilZ + w.recoilKick);
    p.recoilPitch = Math.min(0.12, p.recoilPitch + w.recoilPitch);
    p.muzzleTimer = 0.055;
    muzzleLight.intensity = 4.2;

    ui.crosshair.classList.add('recoil');
    setTimeout(() => ui.crosshair.classList.remove('recoil'), 75);

    const dmgBase = Math.round(w.damage * getDamageMult());
    const muzzleWorld = getWorldMuzzlePos();
    const spread = p.ads ? w.adsSpread : w.spread;

    // Rocket / Grenade Launcher projectile
    if (w.explosive > 0) {
      const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
      const rocket = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e })
      );
      rocket.position.copy(muzzleWorld);
      dynamicGroup.add(rocket);
      state.projectiles.push({
        kind: 'rocket',
        mesh: rocket,
        vx: dir.x * 34,
        vy: dir.y * 34,
        vz: dir.z * 34,
        damage: dmgBase,
        blastRadius: w.explosive,
        life: 3.0,
      });
      window.soundEngine.playShot(w.id);
      if (p.mags[w.id] <= 0) tryReload();
      return;
    }

    // Hitscan pellets (with Headshot & Piercing support!)
    const zombieMeshes = [];
    for (const z of state.zombies) {
      for (const hm of z.hitMeshes) zombieMeshes.push(hm);
    }

    const camOrigin = new THREE.Vector3();
    camera.getWorldPosition(camOrigin);

    let anyHit = false;
    let anyHeadshot = false;

    for (let i = 0; i < w.pellets; i++) {
      const dir = new THREE.Vector3(
        rand(-spread, spread),
        rand(-spread, spread),
        -1
      ).normalize().applyQuaternion(camera.quaternion);

      raycaster.set(camOrigin, dir);
      raycaster.far = w.range;

      // Closest solid world wall/obstacle
      const wallHits = raycaster.intersectObjects(obstacleMeshes, false);
      let maxDist = wallHits.length > 0 ? wallHits[0].distance : w.range;
      let endPoint = wallHits.length > 0
        ? wallHits[0].point.clone()
        : camOrigin.clone().addScaledVector(dir, w.range);

      // Intersect zombies
      const zHits = raycaster.intersectObjects(zombieMeshes, false);
      const hitZombies = new Set();
      let pierceLeft = w.pierce;
      let stoppedOnZombie = false;

      for (const hit of zHits) {
        if (hit.distance > maxDist) break;
        const z = hit.object.userData.zombie;
        if (!z || z.hp <= 0 || hitZombies.has(z)) continue;
        hitZombies.add(z);

        const isHead = !!hit.object.userData.isHead;
        const dmg = isHead ? Math.round(dmgBase * 2.0) : dmgBase;
        anyHit = true;
        if (isHead) anyHeadshot = true;

        spawnParticles3D(hit.point, isHead ? 0xfef08a : 0xdc2626, isHead ? 7 : 4, 5.5, 0.35);
        damageZombie(z, dmg, isHead, dir.x * 3.2, dir.z * 3.2);

        if (pierceLeft > 0) {
          pierceLeft--;
        } else {
          endPoint = hit.point.clone();
          stoppedOnZombie = true;
          break;
        }
      }

      if (!stoppedOnZombie && wallHits.length > 0) {
        spawnParticles3D(wallHits[0].point, 0xcbd5e1, 3, 3.5, 0.22);
      }

      spawnTracer(muzzleWorld, endPoint, w.tracerColor);
    }

    if (anyHit) {
      showHitmarker(anyHeadshot);
      if (anyHeadshot) window.soundEngine.playHeadshot();
    }

    window.soundEngine.playShot(w.id);
    if (p.mags[w.id] <= 0) tryReload();
  }

  function throwGrenade3D() {
    if (state.grenades <= 0) return;
    state.grenades--;
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
    const pos = new THREE.Vector3();
    camera.getWorldPosition(pos);
    pos.addScaledVector(dir, 0.7);

    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x991b1b })
    );
    mesh.position.copy(pos);
    dynamicGroup.add(mesh);

    state.grenades3D.push({
      mesh,
      vx: dir.x * 18,
      vy: dir.y * 18 + 5.2,
      vz: dir.z * 18,
      fuse: 1.35,
      radius: 8.5,
      damage: Math.round(260 * getDamageMult()),
    });
    window.soundEngine.playDash();
    updateHUD();
  }

  function deployTurret3D() {
    if (state.turretStock <= 0) return;
    state.turretStock--;

    const forward = new THREE.Vector3(-Math.sin(state.player.yaw), 0, -Math.cos(state.player.yaw));
    const tx = clamp(state.player.x + forward.x * 2.2, -ARENA_HALF + 2, ARENA_HALF - 2);
    const tz = clamp(state.player.z + forward.z * 2.2, -ARENA_HALF + 2, ARENA_HALF - 2);

    const group = new THREE.Group();
    group.position.set(tx, 0, tz);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.52, 0.95, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 })
    );
    base.position.y = 0.48;
    base.castShadow = true;

    const head = new THREE.Group();
    head.position.y = 1.08;
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.34, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.5, roughness: 0.3 })
    );
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.72, 8),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 })
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0, 0.48);
    head.add(box, barrel);

    group.add(base, head);
    dynamicGroup.add(group);

    state.turrets.push({
      mesh: group,
      head,
      x: tx,
      z: tz,
      range: 25,
      fireCooldown: 0,
      life: 36,
    });
    pushFeed('🔫 TORRETA POSICIONADA!', '#38bdf8');
    window.soundEngine.playBuy();
    updateHUD();
  }

  function damageZombie(z, amount, isHead = false, knockX = 0, knockZ = 0) {
    if (z.hp <= 0) return;
    z.hp -= amount;
    z.hitFlash = 0.09;
    if (!z.isBoss) {
      z.vx += knockX;
      z.vz += knockZ;
    }

    if (z.hp <= 0) {
      killZombie(z, isHead);
    } else if (!isHead) {
      window.soundEngine.playHit();
    }
  }

  function killZombie(z, wasHeadshot = false) {
    const idx = state.zombies.indexOf(z);
    if (idx !== -1) state.zombies.splice(idx, 1);
    dynamicGroup.remove(z.mesh);

    state.kills++;
    if (wasHeadshot) state.headshots++;
    state.combo++;
    state.comboTimer = 3.8;

    const comboMult = 1 + Math.min(3.0, Math.floor(state.combo / 5) * 0.25);
    const hsBonus = wasHeadshot ? 1.35 : 1.0;
    const pts = Math.round(z.score * comboMult * hsBonus);
    const cashGain = z.cash + (wasHeadshot ? 6 : 0);
    state.score += pts;
    state.cash += cashGain;

    spawnParticles3D(new THREE.Vector3(z.x, 1.1 * z.scale, z.z), z.explodesOnDeath ? 0x84cc16 : 0xb91c1c, 14, 7.5, 0.55);
    window.soundEngine.playZombieDie();

    if (wasHeadshot) {
      pushFeed(`🎯 HEADSHOT! +$${cashGain}`, '#f87171');
    } else if (z.isBoss) {
      pushFeed(`👑 CHEFE DERROTADO! +$${cashGain}`, '#fbbf24');
    }

    if (z.explodesOnDeath) {
      triggerExplosion3D(new THREE.Vector3(z.x, 1.0, z.z), 6.2, 140, true);
    }

    const dropChance = z.isBoss ? 1.0 : 0.18;
    if (Math.random() < dropChance) {
      spawnPickup3D(z.x, z.z, z.isBoss);
    }
  }

  function spawnPickup3D(x, z, isBossDrop = false) {
    const kinds = isBossDrop ? ['medkit', 'ammo', 'cash', 'fury'] : [null];
    const palette = {
      medkit: 0x22c55e,
      ammo: 0x38bdf8,
      cash: 0xf59e0b,
      fury: 0xf97316,
      adrenaline: 0xa855f7,
      nuke: 0xfde047,
    };

    kinds.forEach((forcedKind, i) => {
      let kind = forcedKind;
      if (!kind) {
        const r = Math.random();
        if (r < 0.28) kind = 'medkit';
        else if (r < 0.56) kind = 'ammo';
        else if (r < 0.76) kind = 'cash';
        else if (r < 0.88) kind = 'fury';
        else if (r < 0.96) kind = 'adrenaline';
        else kind = 'nuke';
      }

      const ox = isBossDrop ? Math.cos((i / 4) * Math.PI * 2) * 1.4 : 0;
      const oz = isBossDrop ? Math.sin((i / 4) * Math.PI * 2) * 1.4 : 0;
      const px = clamp(x + ox, -ARENA_HALF + 2, ARENA_HALF - 2);
      const pz = clamp(z + oz, -ARENA_HALF + 2, ARENA_HALF - 2);

      const geo = kind === 'medkit' || kind === 'ammo'
        ? new THREE.BoxGeometry(0.62, 0.48, 0.62)
        : new THREE.OctahedronGeometry(0.42, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: palette[kind],
        emissive: palette[kind],
        emissiveIntensity: 0.45,
        roughness: 0.3,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(px, 0.75, pz);
      dynamicGroup.add(mesh);

      state.pickups.push({ mesh, x: px, z: pz, kind, life: 22, phase: rand(0, Math.PI * 2) });
    });
  }

  function collectPickup(pk) {
    window.soundEngine.playPickup();
    const p = state.player;
    switch (pk.kind) {
      case 'medkit': {
        const heal = Math.min(p.maxHp - p.hp, 40);
        p.hp = Math.min(p.maxHp, p.hp + 40);
        pushFeed(heal > 0 ? `❤️ +${Math.round(heal)} HP` : '❤️ VIDA CHEIA', '#4ade80');
        break;
      }
      case 'ammo': {
        let got = false;
        WEAPONS.forEach((w) => {
          if (!w.infinite && state.unlockedWeapons.has(w.id)) {
            state.sharedAmmo[w.id] += Math.ceil(w.ammoPack * 0.65);
            got = true;
          }
        });
        if (!got) {
          state.cash += 35;
          pushFeed('💰 +$35 SUCATA', '#fbbf24');
        } else {
          pushFeed('⚡ +MUNIÇÃO COLETADA!', '#38bdf8');
        }
        break;
      }
      case 'cash':
        state.cash += 40;
        pushFeed('💰 +$40 SUCATA', '#fbbf24');
        break;
      case 'fury':
        state.buffs.fury = 10;
        pushFeed('🔥 FÚRIA 2x DANO (10s)!', '#f97316');
        break;
      case 'adrenaline':
        state.buffs.adrenaline = 10;
        pushFeed('⚡ ADRENALINA +VELOC. (10s)!', '#c084fc');
        break;
      case 'nuke':
        pushFeed('☢ ONDA DE CHOQUE!', '#fde047');
        triggerExplosion3D(new THREE.Vector3(pk.x, 1.2, pk.z), 22, 460, false);
        break;
    }
  }

  function damagePlayer(amount) {
    const p = state.player;
    if (p.invulnTimer > 0 || state.screen !== 'playing') return;
    p.hp = Math.max(0, p.hp - amount);
    p.invulnTimer = 0.45;
    state.hurtFlash = 0.28;
    p.shake = Math.max(p.shake, 0.24);
    state.combo = 0;
    window.soundEngine.playPlayerHurt();

    if (p.hp <= 0) {
      triggerGameOver();
    }
  }

  function triggerGameOver() {
    state.screen = 'gameover';
    releaseLock();
    mouse.left = false;
    mouse.right = false;
    window.soundEngine.playGameOver();

    const isRecord = saveRecords(state.score, state.wave, state.kills);
    ui.goScore.textContent = state.score.toLocaleString('pt-BR');
    ui.goWave.textContent = state.wave;
    ui.goKills.textContent = state.kills;
    const mins = String(Math.floor(state.time / 60)).padStart(2, '0');
    const secs = String(Math.floor(state.time % 60)).padStart(2, '0');
    ui.goTime.textContent = `${state.headshots} HS • ${mins}:${secs}`;
    ui.goRecordMsg.classList.toggle('hidden', !(isRecord && state.score > 0));

    ui.crosshair.classList.add('hidden');
    ui.lockHint.classList.add('hidden');
    ui.gameoverModal.classList.remove('hidden');
  }

  // ==================== UPDATE LOOP ====================
  function update(dt) {
    if (state.screen === 'menu') {
      // Atmospheric menu orbit camera around the 3D arena
      state.time += dt;
      const r = 27;
      camera.position.set(Math.cos(state.time * 0.14) * r, 9.5, Math.sin(state.time * 0.14) * r);
      camera.lookAt(0, 1.5, 0);
      weaponRig.visible = false;
      return;
    }

    if (state.screen !== 'playing') return;

    state.time += dt;
    state.hurtFlash = Math.max(0, state.hurtFlash - dt);

    if (state.hitmarkerTimer > 0) {
      state.hitmarkerTimer -= dt;
      if (state.hitmarkerTimer <= 0) ui.hitmarker.classList.add('hidden');
    }

    if (state.bannerTimer > 0) {
      state.bannerTimer -= dt;
      if (state.bannerTimer <= 0) ui.bannerToast.classList.add('hidden');
    }

    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) state.combo = 0;
    }

    if (state.buffs.fury > 0) state.buffs.fury = Math.max(0, state.buffs.fury - dt);
    if (state.buffs.adrenaline > 0) state.buffs.adrenaline = Math.max(0, state.buffs.adrenaline - dt);

    // Wave progression
    if (state.waveState === 'spawning') {
      if (state.zombiesToSpawn.length > 0) {
        state.spawnCooldown -= dt;
        const maxActive = 22 + state.wave * 2;
        if (state.spawnCooldown <= 0 && state.zombies.length < maxActive) {
          spawnZombie(state.zombiesToSpawn.shift());
          state.spawnCooldown = Math.max(0.28, 1.15 - state.wave * 0.055);
        }
      } else if (state.zombies.length === 0) {
        state.waveState = 'intermission';
        state.waveTimer = 4.5;
        const bonus = 55 + state.wave * 25;
        state.cash += bonus;
        state.score += state.wave * 300;
        showBanner(`ONDA ${state.wave} LIMPA!`, `BÔNUS +$${bonus} • APERTE [B] PARA A LOJA`, 3.8);
        window.soundEngine.playPickup();
      }
    } else if (state.waveState === 'intermission') {
      state.waveTimer -= dt;
      if (state.waveTimer <= 0) startWave(state.wave + 1);
    }

    updatePlayer(dt);
    updateTurrets(dt);
    updateProjectiles(dt);
    updateGrenades3D(dt);
    updateZombies(dt);
    updatePickups(dt);
    updateParticlesAndFX(dt);
    updateHUD();
    drawRadar();
  }

  function updatePlayer(dt) {
    const p = state.player;
    p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    p.shake = Math.max(0, p.shake - dt * 1.4);

    if (p.reloading) {
      p.reloadTimer -= dt;
      if (p.reloadTimer <= 0) finishReload();
    }

    // Optional keyboard look backup (Q/E)
    if (keys['KeyQ']) p.yaw += 2.1 * dt;
    if (keys['KeyE']) p.yaw -= 2.1 * dt;

    // Movement input
    let fwd = 0;
    let strafe = 0;
    if (keys['KeyW'] || keys['ArrowUp']) fwd += 1;
    if (keys['KeyS'] || keys['ArrowDown']) fwd -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) strafe += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) strafe -= 1;

    const moving = fwd !== 0 || strafe !== 0;
    const wantsSprint = (keys['ShiftLeft'] || keys['ShiftRight']) && fwd > 0 && !p.ads && p.stamina > 6;
    if (wantsSprint) {
      p.stamina = Math.max(0, p.stamina - 34 * dt);
    } else {
      p.stamina = Math.min(100, p.stamina + 22 * dt);
    }

    if (moving) {
      const len = Math.hypot(fwd, strafe);
      fwd /= len;
      strafe /= len;

      const sinY = Math.sin(p.yaw);
      const cosY = Math.cos(p.yaw);
      const dirX = -sinY * fwd + cosY * strafe;
      const dirZ = -cosY * fwd - sinY * strafe;

      let spd = p.speed * getSpeedMult();
      if (wantsSprint) spd *= 1.42;
      if (p.ads) spd *= 0.62;

      p.x += dirX * spd * dt;
      p.z += dirZ * spd * dt;
      p.bobPhase += dt * (wantsSprint ? 13 : 9);
    }

    // Jump & gravity
    if (keys['Space'] && p.onGround) {
      p.vy = 7.6;
      p.onGround = false;
      window.soundEngine.playJump();
    }
    p.vy -= 21 * dt;
    p.y += p.vy * dt;
    if (p.y <= 0) {
      p.y = 0;
      p.vy = 0;
      p.onGround = true;
    }

    resolveXZObstacles(p, p.y);

    // Shooting
    const isLocked = document.pointerLockElement === renderer.domElement;
    ui.lockHint.classList.toggle('hidden', isLocked);
    if (mouse.left && isLocked) {
      tryShoot();
    }

    // ADS smooth FOV + Viewmodel positioning
    p.ads = mouse.right && !p.reloading && isLocked;
    ui.crosshair.classList.toggle('ads', p.ads);
    const targetFov = p.ads ? 54 : (wantsSprint ? 80 : 75);
    camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 12);
    camera.updateProjectionMatrix();

    // Recoil decay
    p.recoilZ = Math.max(0, p.recoilZ - dt * 0.85);
    p.recoilPitch = Math.max(0, p.recoilPitch - dt * 0.35);

    // Apply camera transform
    const shakeX = p.shake > 0 ? rand(-p.shake, p.shake) * 0.14 : 0;
    const shakeY = p.shake > 0 ? rand(-p.shake, p.shake) * 0.14 : 0;
    const walkBobY = moving && p.onGround ? Math.sin(p.bobPhase) * 0.045 : 0;

    camera.position.set(p.x + shakeX, p.y + EYE_HEIGHT + walkBobY + shakeY, p.z);
    camera.rotation.y = p.yaw;
    camera.rotation.x = clamp(p.pitch + p.recoilPitch, -1.38, 1.38);
    camera.rotation.z = 0;

    // Weapon viewmodel animation
    const targetRigX = p.ads ? 0.0 : 0.26;
    const targetRigY = p.reloading ? -0.44 : (p.ads ? -0.15 : -0.23);
    const targetRigZ = (p.ads ? -0.34 : -0.45) + p.recoilZ;
    const bobX = moving && p.onGround ? Math.cos(p.bobPhase * 0.5) * (p.ads ? 0.005 : 0.018) : 0;
    const bobY = moving && p.onGround ? Math.abs(Math.sin(p.bobPhase * 0.5)) * (p.ads ? 0.004 : 0.015) : 0;

    weaponRig.position.x += (targetRigX + bobX - weaponRig.position.x) * Math.min(1, dt * 14);
    weaponRig.position.y += (targetRigY - bobY - weaponRig.position.y) * Math.min(1, dt * 14);
    weaponRig.position.z += (targetRigZ - weaponRig.position.z) * Math.min(1, dt * 18);
    weaponRig.rotation.x = p.reloading ? -0.65 : p.recoilPitch * 1.6;

    // Muzzle flash fade
    if (p.muzzleTimer > 0) {
      p.muzzleTimer -= dt;
      muzzleMesh.visible = true;
      muzzleMesh.rotation.z = rand(0, Math.PI * 2);
      const ms = rand(0.85, 1.35);
      muzzleMesh.scale.set(ms, ms, ms);
    } else {
      muzzleMesh.visible = false;
    }
    muzzleLight.intensity = Math.max(0, muzzleLight.intensity - dt * 55);

    // Vignette states
    const lowHp = p.hp <= p.maxHp * 0.28;
    ui.vignette.classList.toggle('hurt', state.hurtFlash > 0);
    ui.vignette.classList.toggle('low-hp', lowHp && state.hurtFlash <= 0);
  }

  function updateTurrets(dt) {
    for (let i = state.turrets.length - 1; i >= 0; i--) {
      const t = state.turrets[i];
      t.life -= dt;
      t.fireCooldown = Math.max(0, t.fireCooldown - dt);

      if (t.life <= 0) {
        spawnParticles3D(new THREE.Vector3(t.x, 1, t.z), 0x94a3b8, 10, 5, 0.4);
        dynamicGroup.remove(t.mesh);
        state.turrets.splice(i, 1);
        continue;
      }

      let target = null;
      let minD = t.range;
      for (const z of state.zombies) {
        const d = Math.hypot(z.x - t.x, z.z - t.z);
        if (d < minD) {
          minD = d;
          target = z;
        }
      }

      if (target) {
        t.head.rotation.y = Math.atan2(target.x - t.x, target.z - t.z);
        if (t.fireCooldown <= 0) {
          t.fireCooldown = 0.22;
          const start = new THREE.Vector3(t.x, 1.12, t.z);
          const end = new THREE.Vector3(target.x, 1.2 * target.scale, target.z);
          spawnTracer(start, end, 0x38bdf8);
          damageZombie(target, Math.round(22 * getDamageMult()), false, 0, 0);
          window.soundEngine.playShot('turret');
        }
      }
    }
  }

  function updateProjectiles(dt) {
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const pr = state.projectiles[i];
      pr.life -= dt;
      pr.mesh.position.x += pr.vx * dt;
      pr.mesh.position.y += pr.vy * dt;
      pr.mesh.position.z += pr.vz * dt;

      const pos = pr.mesh.position;
      let hit = pr.life <= 0 || pos.y <= 0.1 || Math.abs(pos.x) > ARENA_HALF || Math.abs(pos.z) > ARENA_HALF;

      // Obstacle hit
      if (!hit) {
        for (const b of obstacleBoxes) {
          if (pos.x >= b.minX && pos.x <= b.maxX && pos.z >= b.minZ && pos.z <= b.maxZ && pos.y <= b.height) {
            hit = true;
            break;
          }
        }
      }

      if (pr.kind === 'rocket') {
        if (!hit) {
          for (const z of state.zombies) {
            const d = Math.hypot(z.x - pos.x, z.z - pos.z);
            if (d <= z.radius + 0.45 && pos.y <= 2.1 * z.scale) {
              hit = true;
              break;
            }
          }
        }
        if (hit) {
          triggerExplosion3D(pos.clone(), pr.blastRadius, pr.damage, false);
          dynamicGroup.remove(pr.mesh);
          state.projectiles.splice(i, 1);
        }
      } else if (pr.kind === 'acid') {
        if (!hit) {
          const d = Math.hypot(state.player.x - pos.x, state.player.z - pos.z);
          if (d <= state.player.radius + 0.4 && Math.abs(pos.y - (state.player.y + 1.1)) < 1.1) {
            damagePlayer(pr.damage);
            hit = true;
          }
        }
        if (hit) {
          spawnParticles3D(pos, 0xa3e635, 6, 4, 0.3);
          dynamicGroup.remove(pr.mesh);
          state.projectiles.splice(i, 1);
        }
      }
    }
  }

  function updateGrenades3D(dt) {
    for (let i = state.grenades3D.length - 1; i >= 0; i--) {
      const g = state.grenades3D[i];
      g.fuse -= dt;
      g.vy -= 20 * dt;
      g.mesh.position.x += g.vx * dt;
      g.mesh.position.y += g.vy * dt;
      g.mesh.position.z += g.vz * dt;

      if (g.mesh.position.y < 0.18) {
        g.mesh.position.y = 0.18;
        g.vy *= -0.45;
        g.vx *= 0.72;
        g.vz *= 0.72;
      }

      const ent = { x: g.mesh.position.x, z: g.mesh.position.z, radius: 0.2 };
      if (resolveXZObstacles(ent, g.mesh.position.y)) {
        g.vx *= -0.4;
        g.vz *= -0.4;
        g.mesh.position.x = ent.x;
        g.mesh.position.z = ent.z;
      }

      if (g.fuse <= 0) {
        triggerExplosion3D(g.mesh.position.clone(), g.radius, g.damage, false);
        dynamicGroup.remove(g.mesh);
        state.grenades3D.splice(i, 1);
      }
    }
  }

  function updateZombies(dt) {
    const p = state.player;
    for (let i = 0; i < state.zombies.length; i++) {
      const z = state.zombies[i];
      z.attackCooldown = Math.max(0, z.attackCooldown - dt);

      if (z.hitFlash > 0) {
        z.hitFlash -= dt;
        const em = z.hitFlash > 0 ? 0x661111 : 0x000000;
        z.materials.forEach((m) => m.emissive.setHex(em));
      }

      const dx = p.x - z.x;
      const dz = p.z - z.z;
      const d = Math.hypot(dx, dz) || 1;
      const yaw = Math.atan2(dx, dz);

      let spd = z.speed;
      if (z.isBoss) {
        z.chargeCooldown -= dt;
        if (z.chargeTimer > 0) {
          z.chargeTimer -= dt;
          spd *= 2.3;
        } else if (z.chargeCooldown <= 0 && d < 22) {
          z.chargeTimer = 0.9;
          z.chargeCooldown = 5.2;
          pushFeed('⚠️ TITÃ ALFA EM INVESTIDA!', '#f43f5e');
        }
      }

      let approach = true;
      if (z.ranged) {
        z.spitCooldown -= dt;
        if (d < 15 && d > 6) approach = false;
        if (z.spitCooldown <= 0 && d < 24) {
          z.spitCooldown = rand(2.3, 3.2);
          const origin = new THREE.Vector3(z.x, 1.5 * z.scale, z.z);
          const targetVec = new THREE.Vector3(p.x, p.y + 1.25, p.z);
          const dir = targetVec.sub(origin).normalize();
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(0.22, 8, 8),
            new THREE.MeshBasicMaterial({ color: 0xbef264 })
          );
          orb.position.copy(origin);
          dynamicGroup.add(orb);
          state.projectiles.push({
            kind: 'acid',
            mesh: orb,
            vx: dir.x * 16,
            vy: dir.y * 16,
            vz: dir.z * 16,
            damage: z.damage,
            life: 2.8,
          });
        }
      }

      const prevX = z.x;
      const prevZ = z.z;
      if (approach) {
        z.x += (dx / d) * spd * dt;
        z.z += (dz / d) * spd * dt;
      }
      z.x += z.vx * dt;
      z.z += z.vz * dt;
      z.vx *= Math.pow(0.002, dt);
      z.vz *= Math.pow(0.002, dt);

      // Separation between zombies
      for (let j = i + 1; j < state.zombies.length; j++) {
        const o = state.zombies[j];
        const sx = z.x - o.x;
        const sz = z.z - o.z;
        const minS = z.radius + o.radius;
        const sd2 = sx * sx + sz * sz;
        if (sd2 > 0.001 && sd2 < minS * minS) {
          const sd = Math.sqrt(sd2);
          const push = (minS - sd) * 0.35;
          z.x += (sx / sd) * push;
          z.z += (sz / sd) * push;
          o.x -= (sx / sd) * push;
          o.z -= (sz / sd) * push;
        }
      }

      // Slide smoothly around obstacles
      const hitObs = resolveXZObstacles(z, 0);
      if (hitObs && approach) {
        const moved = Math.hypot(z.x - prevX, z.z - prevZ);
        if (moved < spd * dt * 0.45) {
          z.x += (-dz / d) * z.steerDir * spd * 0.9 * dt;
          z.z += (dx / d) * z.steerDir * spd * 0.9 * dt;
          resolveXZObstacles(z, 0);
        }
      }

      // Animate articulated limbs
      z.stride += dt * (approach ? spd * 2.4 : 2.5);
      const swing = Math.sin(z.stride);
      z.parts.leftLeg.rotation.x = swing * 0.55;
      z.parts.rightLeg.rotation.x = -swing * 0.55;
      z.parts.leftArm.rotation.x = -0.15 + swing * 0.18;
      z.parts.rightArm.rotation.x = -0.15 - swing * 0.18;
      z.parts.torso.rotation.z = swing * 0.05;

      z.mesh.position.set(z.x, 0, z.z);
      z.mesh.rotation.y = yaw;

      // Melee bite attack
      if (d <= z.radius + p.radius + 0.55 && p.y < 1.8 * z.scale && z.attackCooldown <= 0) {
        damagePlayer(z.damage);
        z.attackCooldown = z.isBoss ? 0.85 : 0.95;
      }
    }
  }

  function updatePickups(dt) {
    const p = state.player;
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const pk = state.pickups[i];
      pk.life -= dt;
      pk.phase += dt * 3.5;
      pk.mesh.rotation.y += dt * 2.2;
      pk.mesh.position.y = 0.72 + Math.sin(pk.phase) * 0.18;

      if (pk.life <= 0) {
        dynamicGroup.remove(pk.mesh);
        state.pickups.splice(i, 1);
        continue;
      }

      if (Math.hypot(p.x - pk.x, p.z - pk.z) <= p.radius + 1.15) {
        collectPickup(pk);
        dynamicGroup.remove(pk.mesh);
        state.pickups.splice(i, 1);
      }
    }
  }

  function updateParticlesAndFX(dt) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        dynamicGroup.remove(pt.mesh);
        state.particles.splice(i, 1);
        continue;
      }
      pt.vy -= 18 * dt;
      pt.mesh.position.x += pt.vx * dt;
      pt.mesh.position.y += pt.vy * dt;
      pt.mesh.position.z += pt.vz * dt;
      if (pt.mesh.position.y < 0.08) {
        pt.mesh.position.y = 0.08;
        pt.vy *= -0.35;
        pt.vx *= 0.6;
        pt.vz *= 0.6;
      }
      const s = clamp(pt.life / pt.maxLife, 0.05, 1);
      pt.mesh.scale.set(s, s, s);
    }

    for (let i = state.tracers.length - 1; i >= 0; i--) {
      const tr = state.tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        dynamicGroup.remove(tr.mesh);
        if (tr.mesh.geometry) tr.mesh.geometry.dispose();
        state.tracers.splice(i, 1);
        continue;
      }
      const pct = tr.life / tr.maxLife;
      tr.mat.opacity = pct * 0.85;
      if (tr.expandTo) {
        const r = 0.4 + tr.expandTo * (1 - pct);
        tr.mesh.scale.set(r, r, r);
      }
    }

    for (let i = state.tempLights.length - 1; i >= 0; i--) {
      const tl = state.tempLights[i];
      tl.life -= dt;
      if (tl.life <= 0) {
        dynamicGroup.remove(tl.light);
        state.tempLights.splice(i, 1);
        continue;
      }
      tl.light.intensity = tl.maxIntensity * (tl.life / tl.maxLife);
    }
  }

  // ==================== 2D ROTATING TACTICAL RADAR ====================
  function drawRadar() {
    const w = radarCanvas.width;
    const h = radarCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = w / 2 - 4;
    const range = 34; // meters shown on radar
    const scale = r / range;

    radarCtx.clearRect(0, 0, w, h);

    radarCtx.save();
    radarCtx.beginPath();
    radarCtx.arc(cx, cy, r, 0, Math.PI * 2);
    radarCtx.clip();

    // Radar sweep rings
    radarCtx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
    radarCtx.lineWidth = 1;
    [0.33, 0.66, 1.0].forEach((f) => {
      radarCtx.beginPath();
      radarCtx.arc(cx, cy, r * f, 0, Math.PI * 2);
      radarCtx.stroke();
    });

    // FOV cone pointing UP (player facing direction)
    radarCtx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    radarCtx.beginPath();
    radarCtx.moveTo(cx, cy);
    radarCtx.arc(cx, cy, r, -Math.PI / 2 - 0.55, -Math.PI / 2 + 0.55);
    radarCtx.closePath();
    radarCtx.fill();

    const p = state.player;
    const cosY = Math.cos(p.yaw);
    const sinY = Math.sin(p.yaw);

    function toRadar(wx, wz) {
      const dx = wx - p.x;
      const dz = wz - p.z;
      // Rotate into player's local view frame (+Z forward becomes -Y up on radar)
      const rx = dx * cosY - dz * sinY;
      const ry = dx * sinY + dz * cosY;
      return { x: cx + rx * scale, y: cy + ry * scale };
    }

    // Pickups (green)
    radarCtx.fillStyle = '#4ade80';
    for (const pk of state.pickups) {
      const pt = toRadar(pk.x, pk.z);
      radarCtx.fillRect(pt.x - 2, pt.y - 2, 4, 4);
    }

    // Turrets (cyan)
    radarCtx.fillStyle = '#38bdf8';
    for (const t of state.turrets) {
      const pt = toRadar(t.x, t.z);
      radarCtx.fillRect(pt.x - 2.5, pt.y - 2.5, 5, 5);
    }

    // Zombies (red, boss magenta)
    for (const z of state.zombies) {
      const pt = toRadar(z.x, z.z);
      radarCtx.fillStyle = z.isBoss ? '#e879f9' : '#ef4444';
      radarCtx.beginPath();
      radarCtx.arc(pt.x, pt.y, z.isBoss ? 5 : 2.8, 0, Math.PI * 2);
      radarCtx.fill();
    }

    // Player center arrow
    radarCtx.fillStyle = '#ffffff';
    radarCtx.beginPath();
    radarCtx.moveTo(cx, cy - 5);
    radarCtx.lineTo(cx - 4, cy + 4);
    radarCtx.lineTo(cx + 4, cy + 4);
    radarCtx.closePath();
    radarCtx.fill();

    radarCtx.restore();
  }

  // ==================== HUD & SHOP ====================
  function renderWeaponSlots() {
    ui.weaponSlots.innerHTML = '';
    WEAPONS.forEach((w, idx) => {
      const unlocked = state.unlockedWeapons.has(w.id);
      const slot = document.createElement('div');
      slot.className = 'weapon-slot' + (unlocked ? '' : ' locked') + (state.player.weaponIndex === idx ? ' active' : '');
      slot.innerHTML = `
        <span class="slot-key">${idx + 1}</span>
        <div class="slot-icon">${w.icon}</div>
        <div class="slot-name">${w.shortName}</div>
      `;
      if (unlocked) {
        slot.addEventListener('click', () => switchWeapon(idx));
      }
      ui.weaponSlots.appendChild(slot);
    });
  }

  function switchWeapon(idx) {
    const w = WEAPONS[idx];
    if (!w || !state.unlockedWeapons.has(w.id)) return;
    if (state.player.weaponIndex === idx) return;
    state.player.weaponIndex = idx;
    state.player.reloading = false;
    state.player.fireCooldown = 0.14;
    showActiveViewmodel();
    renderWeaponSlots();
  }

  function cycleWeapon(dir) {
    const unlocked = WEAPONS.map((w, i) => (state.unlockedWeapons.has(w.id) ? i : -1)).filter((i) => i !== -1);
    if (unlocked.length <= 1) return;
    const pos = unlocked.indexOf(state.player.weaponIndex);
    switchWeapon(unlocked[(pos + dir + unlocked.length) % unlocked.length]);
  }

  function updateHUD() {
    const p = state.player;
    const w = getCurrentWeapon();

    ui.p1HpText.textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
    ui.p1HpBar.style.width = `${clamp((p.hp / p.maxHp) * 100, 0, 100)}%`;
    ui.p1DashBar.style.width = `${clamp(p.stamina, 0, 100)}%`;
    ui.flashlightStatus.textContent = p.flashlightOn ? '🔦 ON [F]' : '🔦 OFF [F]';

    ui.hudWeaponName.textContent = w.name;
    const reserve = w.infinite ? '∞' : state.sharedAmmo[w.id];
    ui.hudAmmo.textContent = `${p.mags[w.id]} / ${reserve}`;

    if (p.reloading) {
      ui.reloadBarWrap.classList.remove('hidden');
      const pct = clamp(1 - p.reloadTimer / p.reloadDuration, 0, 1);
      ui.reloadBarFill.style.width = `${pct * 100}%`;
    } else {
      ui.reloadBarWrap.classList.add('hidden');
    }

    ui.hudWave.textContent = state.wave;
    ui.hudZombies.textContent = state.zombies.length + state.zombiesToSpawn.length;
    ui.hudKills.textContent = state.kills;
    ui.hudHeadshots.textContent = state.headshots;
    ui.hudScore.textContent = state.score.toLocaleString('pt-BR');
    ui.hudCash.textContent = `$${state.cash}`;
    ui.hudGrenades.textContent = state.grenades;
    ui.hudTurrets.textContent = state.turretStock;

    const boss = state.zombies.find((z) => z.isBoss);
    if (boss) {
      ui.bossBarContainer.classList.remove('hidden');
      ui.bossName.textContent = `${boss.name} — ONDA ${state.wave}`;
      ui.bossHpBar.style.width = `${clamp((boss.hp / boss.maxHp) * 100, 0, 100)}%`;
    } else {
      ui.bossBarContainer.classList.add('hidden');
    }

    if (state.combo >= 3) {
      ui.comboBadge.classList.remove('hidden');
      ui.comboCount.textContent = `x${state.combo}`;
    } else {
      ui.comboBadge.classList.add('hidden');
    }

    let buffHtml = '';
    if (state.buffs.fury > 0) buffHtml += `<span class="buff-pill">🔥 Fúria 2x (${Math.ceil(state.buffs.fury)}s)</span>`;
    if (state.buffs.adrenaline > 0) buffHtml += `<span class="buff-pill">⚡ Adrenalina (${Math.ceil(state.buffs.adrenaline)}s)</span>`;
    ui.buffsContainer.innerHTML = buffHtml;
  }

  function openShop() {
    if (state.screen !== 'playing' && state.screen !== 'paused') return;
    state.screen = 'shop';
    mouse.left = false;
    mouse.right = false;
    releaseLock();
    ui.pauseModal.classList.add('hidden');
    ui.lockHint.classList.add('hidden');
    ui.shopModal.classList.remove('hidden');
    renderShop();
  }

  function closeShop() {
    if (state.screen !== 'shop') return;
    ui.shopModal.classList.add('hidden');
    state.screen = 'playing';
    renderWeaponSlots();
    updateHUD();
    requestLock();
  }

  function renderShop() {
    ui.shopCash.textContent = `$${state.cash}`;

    ui.shopWeaponsList.innerHTML = '';
    WEAPONS.forEach((w, idx) => {
      if (w.infinite) return;
      const unlocked = state.unlockedWeapons.has(w.id);
      const cost = unlocked ? w.ammoCost : w.unlockCost;
      const canAfford = state.cash >= cost;

      const card = document.createElement('div');
      card.className = 'shop-item';
      card.innerHTML = `
        <div>
          <div class="shop-item-top">
            <div class="shop-item-title">${w.icon} ${w.name}</div>
            <div class="shop-item-lvl">${unlocked ? `Munição: ${state.sharedAmmo[w.id]}` : 'BLOQUEADA'}</div>
          </div>
          <p class="shop-item-desc">${w.desc}</p>
        </div>
        <button class="shop-buy-btn" ${canAfford ? '' : 'disabled'}>
          ${unlocked ? `+${w.ammoPack} Munição — $${cost}` : `Desbloquear — $${cost}`}
        </button>
      `;

      card.querySelector('button').addEventListener('click', () => {
        if (state.cash < cost) return;
        state.cash -= cost;
        if (!unlocked) {
          state.unlockedWeapons.add(w.id);
          state.sharedAmmo[w.id] = w.startAmmo;
          state.player.mags[w.id] = w.magSize;
          switchWeapon(idx);
        } else {
          state.sharedAmmo[w.id] += w.ammoPack;
        }
        window.soundEngine.playBuy();
        renderShop();
        renderWeaponSlots();
        updateHUD();
      });
      ui.shopWeaponsList.appendChild(card);
    });

    const p = state.player;
    const upgradeDefs = [
      {
        title: '❤️ Kit Médico',
        lvl: `${Math.ceil(p.hp)}/${p.maxHp} HP`,
        desc: 'Restaura +60 pontos de vida imediatamente.',
        cost: 75,
        disabled: p.hp >= p.maxHp,
        action: () => { p.hp = Math.min(p.maxHp, p.hp + 60); },
      },
      {
        title: '💣 +2 Granadas 3D [G]',
        lvl: `Estoque: ${state.grenades}`,
        desc: 'Granadas de fragmentação com explosão em área.',
        cost: 80,
        disabled: false,
        action: () => { state.grenades += 2; },
      },
      {
        title: '🔫 Torreta 3D [T]',
        lvl: `Estoque: ${state.turretStock}`,
        desc: 'Sentinela automática 3D que rastreia e dispara nos zumbis.',
        cost: 165,
        disabled: false,
        action: () => { state.turretStock += 1; },
      },
      {
        title: '🛡️ Colete (+25 HP Máx)',
        lvl: `Nível ${state.upgrades.maxHp}/5`,
        desc: 'Aumenta vida máxima em +25 e cura imediatamente.',
        cost: 110 + state.upgrades.maxHp * 75,
        disabled: state.upgrades.maxHp >= 5,
        action: () => {
          state.upgrades.maxHp++;
          p.maxHp += 25;
          p.hp = Math.min(p.maxHp, p.hp + 25);
        },
      },
      {
        title: '🔥 Munição Reforçada (+15% Dano)',
        lvl: `Nível ${state.upgrades.damage}/5`,
        desc: 'Aumenta o dano de todas as armas, granadas e torretas.',
        cost: 135 + state.upgrades.damage * 90,
        disabled: state.upgrades.damage >= 5,
        action: () => { state.upgrades.damage++; },
      },
      {
        title: '👟 Botas Táticas (+12% Veloc.)',
        lvl: `Nível ${state.upgrades.speed}/4`,
        desc: 'Move-se mais rápido pela arena 3D.',
        cost: 100 + state.upgrades.speed * 70,
        disabled: state.upgrades.speed >= 4,
        action: () => { state.upgrades.speed++; },
      },
      {
        title: '⚡ Mãos Ágeis (+16% Recarga)',
        lvl: `Nível ${state.upgrades.reload}/3`,
        desc: 'Reduz o tempo de recarga de todas as armas.',
        cost: 120 + state.upgrades.reload * 85,
        disabled: state.upgrades.reload >= 3,
        action: () => { state.upgrades.reload++; },
      },
    ];

    ui.shopUpgradesList.innerHTML = '';
    upgradeDefs.forEach((u) => {
      const canBuy = !u.disabled && state.cash >= u.cost;
      const card = document.createElement('div');
      card.className = 'shop-item';
      card.innerHTML = `
        <div>
          <div class="shop-item-top">
            <div class="shop-item-title">${u.title}</div>
            <div class="shop-item-lvl">${u.lvl}</div>
          </div>
          <p class="shop-item-desc">${u.desc}</p>
        </div>
        <button class="shop-buy-btn" ${canBuy ? '' : 'disabled'}>
          ${u.disabled && u.lvl.includes('/') ? 'MÁXIMO' : `Comprar — $${u.cost}`}
        </button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        if (u.disabled || state.cash < u.cost) return;
        state.cash -= u.cost;
        u.action();
        window.soundEngine.playBuy();
        renderShop();
        updateHUD();
      });
      ui.shopUpgradesList.appendChild(card);
    });
  }

  function pauseGame() {
    if (state.screen !== 'playing') return;
    state.screen = 'paused';
    mouse.left = false;
    mouse.right = false;
    releaseLock();
    ui.lockHint.classList.add('hidden');
    ui.pauseModal.classList.remove('hidden');
  }

  function resumeGame() {
    if (state.screen !== 'paused') return;
    ui.pauseModal.classList.add('hidden');
    state.screen = 'playing';
    requestLock();
  }

  function returnToMenu() {
    state.screen = 'menu';
    releaseLock();
    clearDynamicObjects();
    ui.hud.classList.add('hidden');
    ui.crosshair.classList.add('hidden');
    ui.lockHint.classList.add('hidden');
    ui.pauseModal.classList.add('hidden');
    ui.shopModal.classList.add('hidden');
    ui.gameoverModal.classList.add('hidden');
    ui.startScreen.classList.remove('hidden');
    refreshRecordsUI();
  }

  // ==================== INPUT & POINTER LOCK ====================
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === renderer.domElement;
    if (!locked && state.screen === 'playing' && !intentionalUnlock) {
      // ESC naturally exits pointer lock -> pause cleanly so player isn't attacked
      pauseGame();
    }
  });

  renderer.domElement.addEventListener('click', () => {
    if (state.screen === 'playing' && document.pointerLockElement !== renderer.domElement) {
      window.soundEngine.init();
      requestLock();
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (state.screen !== 'playing') return;
    if (document.pointerLockElement !== renderer.domElement) return;
    const sens = 0.0021 * config.sensitivity * (state.player.ads ? 0.65 : 1.0);
    state.player.yaw -= e.movementX * sens;
    state.player.pitch = clamp(state.player.pitch - e.movementY * sens, -1.36, 1.36);
  });

  window.addEventListener('mousedown', (e) => {
    if (state.screen !== 'playing') return;
    if (e.button === 0) mouse.left = true;
    if (e.button === 2) mouse.right = true;
  });

  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouse.left = false;
    if (e.button === 2) mouse.right = false;
  });

  window.addEventListener('contextmenu', (e) => {
    if (state.screen === 'playing') e.preventDefault();
  });

  window.addEventListener('wheel', (e) => {
    if (state.screen !== 'playing') return;
    cycleWeapon(e.deltaY > 0 ? 1 : -1);
  });

  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;

    if (e.code === 'KeyM') {
      const muted = window.soundEngine.toggleMute();
      ui.btnMute.textContent = muted ? '🔇' : '🔊';
    }

    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (state.screen === 'playing') pauseGame();
      else if (state.screen === 'paused') resumeGame();
      else if (state.screen === 'shop') closeShop();
      return;
    }

    if (e.code === 'KeyB') {
      if (state.screen === 'playing') openShop();
      else if (state.screen === 'shop') closeShop();
      return;
    }

    if (state.screen !== 'playing') return;

    if (e.code === 'KeyR') tryReload();
    if (e.code === 'KeyG') throwGrenade3D();
    if (e.code === 'KeyT') deployTurret3D();
    if (e.code === 'KeyF') {
      state.player.flashlightOn = !state.player.flashlightOn;
      flashlight.intensity = state.player.flashlightOn ? 2.8 : 0;
      window.soundEngine.playFlashlight();
    }

    if (e.code >= 'Digit1' && e.code <= 'Digit5') {
      switchWeapon(Number(e.code.replace('Digit', '')) - 1);
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  // UI Listeners
  document.querySelectorAll('#diff-selector .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#diff-selector .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      config.difficulty = btn.dataset.diff;
    });
  });

  ui.sensSlider.addEventListener('input', () => {
    config.sensitivity = parseFloat(ui.sensSlider.value);
    ui.sensValue.textContent = `${config.sensitivity.toFixed(1)}x`;
  });

  document.getElementById('btn-start').addEventListener('click', startNewGame);
  document.getElementById('btn-shop-open').addEventListener('click', openShop);
  document.getElementById('btn-shop-close').addEventListener('click', closeShop);
  document.getElementById('btn-pause').addEventListener('click', pauseGame);
  document.getElementById('btn-resume').addEventListener('click', resumeGame);
  document.getElementById('btn-pause-shop').addEventListener('click', openShop);
  document.getElementById('btn-restart-pause').addEventListener('click', startNewGame);
  document.getElementById('btn-menu-pause').addEventListener('click', returnToMenu);
  document.getElementById('btn-retry').addEventListener('click', startNewGame);
  document.getElementById('btn-menu-go').addEventListener('click', returnToMenu);
  ui.btnMute.addEventListener('click', () => {
    const muted = window.soundEngine.toggleMute();
    ui.btnMute.textContent = muted ? '🔇' : '🔊';
  });

  // ==================== BOOT & MAIN LOOP ====================
  buildArena3D();
  buildWeaponViewmodels();
  refreshRecordsUI();

  let lastTime = performance.now();
  function animate(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    update(dt);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
