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
    adsScope: document.getElementById('ads-scope'),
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
    hudSpeed: document.getElementById('hud-speed'),
    flashlightStatus: document.getElementById('flashlight-status'),
    hudWaveLabel: document.getElementById('hud-wave-label'),
    hudWave: document.getElementById('hud-wave'),
    hudZombies: document.getElementById('hud-zombies'),
    hudKills: document.getElementById('hud-kills'),
    hudHeadshots: document.getElementById('hud-headshots'),
    hudScore: document.getElementById('hud-score'),
    hudCash: document.getElementById('hud-cash'),
    hudCashRow: document.querySelector('.cash-row'),
    btnShopOpen: document.getElementById('btn-shop-open'),
    btnPauseShop: document.getElementById('btn-pause-shop'),
    bossBarContainer: document.getElementById('boss-bar-container'),
    bossName: document.getElementById('boss-name'),
    bossHpBar: document.getElementById('boss-hp-bar'),
    bossPhase: document.getElementById('boss-phase'),
    portalFlash: document.getElementById('portal-flash'),
    portalPrompt: document.getElementById('portal-prompt'),
    weaponPrompt: document.getElementById('weapon-prompt'),
    climbPrompt: document.getElementById('climb-prompt'),
    climbQte: document.getElementById('climb-qte'),
    qteLabel: document.getElementById('qte-label'),
    qteMisses: document.getElementById('qte-misses'),
    qteZone: document.getElementById('qte-zone'),
    qteCursor: document.getElementById('qte-cursor'),
    minimapLabel: document.getElementById('minimap-label'),
    comboBadge: document.getElementById('combo-badge'),
    comboCount: document.getElementById('combo-count'),
    buffsContainer: document.getElementById('buffs-container'),
    heatBarWrap: document.getElementById('heat-bar-wrap'),
    heatBarLabel: document.getElementById('heat-bar-label'),
    heatBarFill: document.getElementById('heat-bar-fill'),
    reloadBarWrap: document.getElementById('reload-bar-wrap'),
    reloadBarFill: document.getElementById('reload-bar-fill'),
    weaponSlots: document.getElementById('weapon-slots'),
    hudWeaponName: document.getElementById('hud-weapon-name'),
    hudAmmo: document.getElementById('hud-ammo'),
    hudGrenades: document.getElementById('hud-grenades'),
    hudBandages: document.getElementById('hud-bandages'),
    bandageInfo: document.querySelector('.bandage-info'),
    bandageSep: document.querySelector('.bandage-sep'),
    hudTurrets: document.getElementById('hud-turrets'),
    turretInfo: document.querySelector('.turret-info'),
    turretSep: document.querySelector('.turret-sep'),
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
    btnStart: document.getElementById('btn-start'),
    chapterPicker: document.getElementById('chapter-picker'),
    mapPicker: document.getElementById('map-picker'),
    testAuthBox: document.getElementById('test-auth-box'),
    testPassInput: document.getElementById('test-pass-input'),
    testPassMsg: document.getElementById('test-pass-msg'),
    btnTestUnlock: document.getElementById('btn-test-unlock'),
    storybookModal: document.getElementById('storybook-modal'),
    bookSpread: document.getElementById('book-spread'),
    bookChapterTag: document.getElementById('book-chapter-tag'),
    bookTitle: document.getElementById('book-title'),
    bookLocation: document.getElementById('book-location'),
    bookIllustration: document.getElementById('book-illustration'),
    bookIllusIcon: document.getElementById('book-illus-icon'),
    bookIllusCaption: document.getElementById('book-illus-caption'),
    bookObjective: document.getElementById('book-objective'),
    bookStoryText: document.getElementById('book-story-text'),
    bookPageLeftNum: document.getElementById('book-page-left-num'),
    bookPageRightNum: document.getElementById('book-page-right-num'),
    bookVictoryStats: document.getElementById('book-victory-stats'),
    vicScore: document.getElementById('vic-score'),
    vicKills: document.getElementById('vic-kills'),
    vicHs: document.getElementById('vic-hs'),
    vicTime: document.getElementById('vic-time'),
    btnBookPrev: document.getElementById('btn-book-prev'),
    btnBookNext: document.getElementById('btn-book-next'),
    btnBookShop: document.getElementById('btn-book-shop'),
    btnBookPlay: document.getElementById('btn-book-play'),
    btnBookMenu: document.getElementById('btn-book-menu'),
    // Multiplayer UI
    btnOpenMp: document.getElementById('btn-open-mp'),
    btnPauseLobby: document.getElementById('btn-pause-lobby'),
    mpLobbyModal: document.getElementById('mp-lobby-modal'),
    mpConnPill: document.getElementById('mp-conn-pill'),
    btnMpClose: document.getElementById('btn-mp-close'),
    mpNameInput: document.getElementById('mp-name-input'),
    mpServerInput: document.getElementById('mp-server-input'),
    btnMpConnect: document.getElementById('btn-mp-connect'),
    mpErrorBanner: document.getElementById('mp-error-banner'),
    mpBrowserView: document.getElementById('mp-browser-view'),
    mpRoomView: document.getElementById('mp-room-view'),
    mpCreateName: document.getElementById('mp-create-name'),
    mpCreateMode: document.getElementById('mp-create-mode'),
    mpCreateMax: document.getElementById('mp-create-max'),
    mpCreatePublic: document.getElementById('mp-create-public'),
    btnMpCreate: document.getElementById('btn-mp-create'),
    mpJoinCode: document.getElementById('mp-join-code'),
    btnMpJoinCode: document.getElementById('btn-mp-join-code'),
    btnMpRefresh: document.getElementById('btn-mp-refresh'),
    mpPublicRoomsList: document.getElementById('mp-public-rooms-list'),
    mpRoomCode: document.getElementById('mp-room-code'),
    btnMpCopyCode: document.getElementById('btn-mp-copy-code'),
    mpRoomTitle: document.getElementById('mp-room-title'),
    btnMpLeave: document.getElementById('btn-mp-leave'),
    mpHostOnlyTag: document.getElementById('mp-host-only-tag'),
    mpLobbyModeGrid: document.getElementById('mp-lobby-mode-grid'),
    mpModeDesc: document.getElementById('mp-mode-desc'),
    mpOptDiffWrap: document.getElementById('mp-opt-diff-wrap'),
    mpLobbyDiff: document.getElementById('mp-lobby-diff'),
    mpOptMapWrap: document.getElementById('mp-opt-map-wrap'),
    mpLobbyMap: document.getElementById('mp-lobby-map'),
    mpOptChapWrap: document.getElementById('mp-opt-chap-wrap'),
    mpLobbyChap: document.getElementById('mp-lobby-chap'),
    mpOptKillsWrap: document.getElementById('mp-opt-kills-wrap'),
    mpLobbyKills: document.getElementById('mp-lobby-kills'),
    mpOptFfWrap: document.getElementById('mp-opt-ff-wrap'),
    mpLobbyFf: document.getElementById('mp-lobby-ff'),
    mpTeamPicker: document.getElementById('mp-team-picker'),
    btnTeamBlue: document.getElementById('btn-team-blue'),
    btnTeamRed: document.getElementById('btn-team-red'),
    mpPlayerCount: document.getElementById('mp-player-count'),
    mpLobbyPlayers: document.getElementById('mp-lobby-players'),
    mpLobbyChatLog: document.getElementById('mp-lobby-chat-log'),
    mpLobbyChatInput: document.getElementById('mp-lobby-chat-input'),
    btnMpLobbySend: document.getElementById('btn-mp-lobby-send'),
    btnMpReady: document.getElementById('btn-mp-ready'),
    btnMpStartMatch: document.getElementById('btn-mp-start-match'),
    // In-game MP HUD
    mpSquadPanel: document.getElementById('mp-squad-panel'),
    mpHudRoom: document.getElementById('mp-hud-room'),
    mpHudPing: document.getElementById('mp-hud-ping'),
    mpSquadList: document.getElementById('mp-squad-list'),
    mpPvpBanner: document.getElementById('mp-pvp-banner'),
    mpPvpScores: document.getElementById('mp-pvp-scores'),
    mpPvpGoal: document.getElementById('mp-pvp-goal'),
    mpRevivePrompt: document.getElementById('mp-revive-prompt'),
    mpReviveText: document.getElementById('mp-revive-text'),
    mpReviveFill: document.getElementById('mp-revive-fill'),
    mpStatusOverlay: document.getElementById('mp-status-overlay'),
    mpStatusBadge: document.getElementById('mp-status-badge'),
    mpStatusTitle: document.getElementById('mp-status-title'),
    mpStatusSub: document.getElementById('mp-status-sub'),
    mpStatusTimer: document.getElementById('mp-status-timer'),
    mpChatBox: document.getElementById('mp-chat-box'),
    mpChatMessages: document.getElementById('mp-chat-messages'),
    mpChatInputWrap: document.getElementById('mp-chat-input-wrap'),
    mpChatInput: document.getElementById('mp-chat-input'),
    mpScoreboard: document.getElementById('mp-scoreboard'),
    mpSbTitle: document.getElementById('mp-sb-title'),
    mpSbSub: document.getElementById('mp-sb-sub'),
    mpSbPing: document.getElementById('mp-sb-ping'),
    mpSbBody: document.getElementById('mp-sb-body'),
    // MP Match End Modal
    mpMatchEndModal: document.getElementById('mp-match-end-modal'),
    mpEndBadge: document.getElementById('mp-end-badge'),
    mpEndTitle: document.getElementById('mp-end-title'),
    mpEndSubtitle: document.getElementById('mp-end-subtitle'),
    mpEndTbody: document.getElementById('mp-end-tbody'),
    btnMpRematch: document.getElementById('btn-mp-rematch'),
    btnMpBackLobby: document.getElementById('btn-mp-back-lobby'),
    btnMpExitMenu: document.getElementById('btn-mp-exit-menu'),
  };

  // ==================== CONSTANTS ====================
  const ARENA_HALF = 44; // 88m x 88m city arena
  const BOSS_ARENA_HALF = 32; // 64m x 64m boss colosseum
  const EYE_HEIGHT = 1.72;
  const STORAGE_KEY = 'zona_morta_3d_records_v1';
  const STORY_STORAGE_KEY = 'zona_morta_story_v1';
  const STORY_STARS_KEY = 'zona_morta_story_stars_v1';

  const MAP_NAMES = [
    'Ruas da Quarentena',
    'Pátio Industrial',
    'Base Militar Abandonada',
  ];

  const STORY_CHAPTERS = [
    {
      roman: 'I',
      shortName: 'Estação Central',
      tag: 'FASE 1 de 4 • O COMETA VIOLETA',
      title: 'Último Trem da Meia-Noite',
      location: '📍 Estação Ferroviária Central • Plataforma 4 • 00:45',
      icon: '🚆',
      theme: '',
      caption: 'Um fragmento estelar caiu nos trilhos e parou a cidade...',
      objective: 'Explore a plataforma e a bilheteria da estação e derrote o CHEFE: MAQUINISTA DE FERRO!',
      mapIndex: 0,
      inBossArena: false,
      startCash: 100,
      cashBonus: 200,
      stageBoss: {
        name: 'MAQUINISTA DE FERRO',
        hp: 950,
        speed: 3.4,
        scale: 1.65,
        radius: 1.08,
        damage: 24,
        cash: 260,
        score: 1500,
        skinColor: 0x64748b,
        shirtColor: 0x1e3a8a,
        eyeColor: 0x38bdf8,
      },
      pages: [
        [
          'Tudo começou quando um rastro violeta cortou o céu da meia-noite e apagou a rede elétrica da cidade. Na Estação Central, os dois últimos vagões do Expresso Noturno ficaram presos nos trilhos sob a neblina.',
          'Dentro da bilheteria encontrei caixas de emergência e sinais de rádio apontando para o Porto ao norte. Antes de seguir, preciso liberar a plataforma.',
        ],
        [
          'Explore a bilheteria e suba no teto dos vagões pelos caixotes de bagagem para ganhar visão. No fim da onda final, o Maquinista de Ferro guarda a saída!',
        ],
      ],
      waves: [
        { count: 10, weights: { walker: 0.7, runner: 0.3 } },
        { count: 9, weights: { walker: 0.5, runner: 0.38, brute: 0.12 }, stageBoss: true },
      ],
    },
    {
      roman: 'II',
      shortName: 'Porto Noturno',
      tag: 'FASE 2 de 4 • O COMETA VIOLETA',
      title: 'Sinal nas Docas',
      location: '📍 Porto dos Contêineres • Cais Norte • 02:15',
      icon: '⚓',
      theme: 'theme-industrial',
      caption: 'O radar marítimo captou o brilho violeta entre os cargueiros...',
      objective: 'Atravesse o labirinto de cargas do porto, explore o armazém e derrote o TITÃ DO CAIS!',
      mapIndex: 1,
      inBossArena: false,
      startCash: 340,
      cashBonus: 280,
      stageBoss: {
        name: 'TITÃ DO CAIS',
        hp: 1550,
        speed: 3.55,
        scale: 1.85,
        radius: 1.22,
        damage: 30,
        cash: 380,
        score: 2500,
        skinColor: 0x0d9488,
        shirtColor: 0x7c2d12,
        eyeColor: 0xfacc15,
      },
      pages: [
        [
          'Seguindo a linha férrea até a baía, cheguei ao Porto dos Contêineres. O farol distante ainda varria o mar escuro enquanto guindastes amarelos rangiam ao vento.',
          'Entre os corredores de aço e dentro do antigo escritório do cais há suprimentos preciosos escondidos — mas a névoa marinha trouxe criaturas ainda mais rápidas e resistentes.',
        ],
        [
          'Suba nos contêineres pelas caixas laterais para vigiar os corredores do porto e derrote o Titã do Cais para acessar a estrada da serra.',
        ],
      ],
      waves: [
        { count: 12, weights: { walker: 0.4, runner: 0.32, spitter: 0.18, bloater: 0.1 } },
        { count: 10, weights: { walker: 0.25, runner: 0.35, brute: 0.15, spitter: 0.15, bloater: 0.1 }, stageBoss: true },
      ],
    },
    {
      roman: 'III',
      shortName: 'Observatório',
      tag: 'FASE 3 de 4 • O COMETA VIOLETA',
      title: 'Cúpula das Estrelas',
      location: '📍 Serra Alta • Observatório Astronômico • 03:48',
      icon: '🔭',
      theme: 'theme-military',
      caption: 'Os telescópios apontam exatamente para a cratera do cometa...',
      objective: 'Defenda o pátio e a cúpula do observatório e derrote a SENTINELA ESTELAR!',
      mapIndex: 2,
      inBossArena: false,
      startCash: 700,
      cashBonus: 420,
      stageBoss: {
        name: 'SENTINELA ESTELAR',
        hp: 2150,
        speed: 3.65,
        scale: 1.95,
        radius: 1.3,
        damage: 35,
        cash: 520,
        score: 3600,
        skinColor: 0x6366f1,
        shirtColor: 0x312e81,
        eyeColor: 0xc084fc,
      },
      pages: [
        [
          'Subi a estrada da serra até o Observatório Astronômico. No centro da rotunda aberta, o console estelar ainda exibia a trajetória completa do Cometa Violeta e a localização da cratera principal.',
          'Painéis solares cercam o pátio iluminado por luzes ciano. Entre na cúpula para garantir munição extra antes da última investida.',
        ],
        [
          'Quando a Sentinela Estelar cair, o portal de energia se alinhará diretamente com a Cratera do Cometa para o ato final!',
        ],
      ],
      waves: [
        { count: 14, weights: { walker: 0.3, runner: 0.34, brute: 0.12, spitter: 0.14, bloater: 0.1 } },
        { count: 11, weights: { runner: 0.4, brute: 0.22, spitter: 0.2, bloater: 0.18 }, stageBoss: true },
      ],
    },
    {
      roman: 'IV',
      shortName: 'Cratera Violeta',
      tag: 'FASE 4 de 4 — ATO FINAL',
      title: 'Núcleo do Cometa',
      location: '📍 Cratera do Cometa Violeta • 05:00',
      icon: '☄️',
      theme: 'theme-boss',
      caption: 'O cristal central pulsa entre pilares antigos de pedra...',
      objective: 'Derrote o SOBERANO DO COMETA na cratera final e atravesse o Portal do Amanhecer!',
      mapIndex: 0,
      inBossArena: true,
      startCash: 1200,
      cashBonus: 1200,
      stageBoss: {
        name: 'SOBERANO DO COMETA',
        hp: 3400,
        speed: 3.7,
        scale: 2.25,
        radius: 1.48,
        damage: 42,
        cash: 900,
        score: 6000,
        skinColor: 0x7e22ce,
        shirtColor: 0x3b0764,
        eyeColor: 0xf43f5e,
      },
      pages: [
        [
          'O portal me levou ao fundo da Cratera do Cometa. Ao redor das runas luminosas, seis pilares cercam o fragmento gigante que transformou a noite em pesadelo.',
          'Diante do cristal ergue-se o Soberano do Cometa. Esta é a última página desta jornada: se ele cair, o sinal anômalo se dissipa para sempre.',
        ],
        [
          'Use os pilares como cobertura contra as rajadas de energia, pule no momento da Onda Sísmica e mire na cabeça para fechar a campanha com 3 Estrelas!',
        ],
      ],
      waves: [{ bossOnly: true }],
    },
  ];

  const STORY_EPILOGUE = {
    tag: 'EPÍLOGO • CAMPANHA CONCLUÍDA',
    title: 'Céu Limpo ao Amanhecer',
    location: '📍 Além da Cratera Violeta • 06:02',
    icon: '🌅',
    theme: 'theme-dawn',
    caption: 'Com o núcleo estelar silenciado, o sol volta a nascer...',
    objective: 'Você concluiu a campanha original de ZONA MORTA 3D!',
    pages: [
      [
        'Quando o Soberano do Cometa perdeu a força, o cristal violeta no centro da cratera rachou e apagou em um clarão dourado. O ar pesado da noite deu lugar à brisa fresca da manhã.',
        'Os trilhos da estação, o porto e o observatório ficaram para trás. Agora você pode repetir qualquer fase para buscar 3 Estrelas ou encarar o Modo Infinito!',
      ],
    ],
  };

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
      ammoPack: 36,
      startAmmo: 48,
      tracerColor: 0xfde047,
      desc: 'Arma confiável com munição reserva infinita.',
    },
    {
      id: 'knife',
      name: 'Faca Tática',
      shortName: 'Faca',
      icon: '🔪',
      melee: true,
      damage: 95,
      fireRate: 0.42,
      magSize: 1,
      reloadTime: 0,
      pellets: 1,
      spread: 0,
      adsSpread: 0,
      pierce: 0,
      explosive: 0,
      recoilKick: 0.02,
      recoilPitch: 0.01,
      range: 2.25,
      moveSpeedMult: 1.18,
      infinite: true,
      unlockCost: 0,
      ammoCost: 0,
      ammoPack: 36,
      startAmmo: 48,
      tracerColor: 0xe2e8f0,
      desc: 'Lâmina tática curta: corte letal bem de perto, +18% velocidade (sem lanterna).',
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
      unlockCost: 240,
      ammoCost: 60,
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
      unlockCost: 420,
      ammoCost: 85,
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
      unlockCost: 720,
      ammoCost: 115,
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
      unlockCost: 1150,
      ammoCost: 160,
      ammoPack: 12,
      startAmmo: 16,
      tracerColor: 0xf43f5e,
      desc: 'Projétil explosivo em área 3D. Destrói grupos e chefes.',
    },
    {
      id: 'barrett',
      name: 'Barrett .50',
      shortName: 'Barrett',
      icon: '🔭',
      damage: 285,
      fireRate: 1.2,
      magSize: 5,
      reloadTime: 2.35,
      pellets: 1,
      spread: 0.032,
      adsSpread: 0.0002,
      pierce: 4,
      explosive: 0,
      recoilKick: 0.24,
      recoilPitch: 0.11,
      range: 165,
      infinite: false,
      unlockCost: 1450,
      ammoCost: 140,
      ammoPack: 15,
      startAmmo: 20,
      tracerColor: 0xffedd5,
      desc: 'Sniper pesada .50 BMG: desmembra, perfura 5 zumbis e letal na cabeça.',
    },
    {
      id: 'minigun',
      name: 'Minigun M134',
      shortName: 'Minigun',
      icon: '🔥',
      damage: 24,
      fireRate: 0.052,
      magSize: 150,
      reloadTime: 2.75,
      pellets: 1,
      spread: 0.042,
      adsSpread: 0.024,
      pierce: 1,
      explosive: 0,
      recoilKick: 0.022,
      recoilPitch: 0.008,
      range: 105,
      moveSpeedMult: 0.86,
      infinite: false,
      unlockCost: 1850,
      ammoCost: 220,
      ammoPack: 300,
      startAmmo: 300,
      tracerColor: 0xfbbf24,
      desc: 'Metralhadora rotativa de 6 canos. Chuva contínua que tritura hordas.',
    },
  ];

  const ZOMBIE_TYPES = {
    walker: {
      name: 'Andarilho',
      scale: 1.0,
      radius: 0.62,
      hp: 92,
      speed: 3.55,
      damage: 15,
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
      hp: 58,
      speed: 6.7,
      damage: 13,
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
      hp: 340,
      speed: 2.65,
      damage: 30,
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
      hp: 105,
      speed: 3.9,
      damage: 14,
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
      hp: 145,
      speed: 3.2,
      damage: 22,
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
      scale: 2.25,
      radius: 1.48,
      hp: 3200,
      speed: 3.6,
      damage: 42,
      score: 6000,
      cash: 900,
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
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  viewport.appendChild(renderer.domElement);

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0x3a527a, 0x141923, 0.62);
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight(0x8fb4ff, 0.62);
  moonLight.position.set(35, 55, -30);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.width = 2048;
  moonLight.shadow.mapSize.height = 2048;
  moonLight.shadow.bias = -0.0005;
  moonLight.shadow.camera.near = 5;
  moonLight.shadow.camera.far = 150;
  const sd = 52;
  moonLight.shadow.camera.left = -sd;
  moonLight.shadow.camera.right = sd;
  moonLight.shadow.camera.top = sd;
  moonLight.shadow.camera.bottom = -sd;
  scene.add(moonLight);
  scene.add(moonLight.target);

  // Back rim directional light for crisp 3D silhouettes
  const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.36);
  rimLight.position.set(-40, 26, 42);
  scene.add(rimLight);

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

  // Subtle fill light so first-person weapons & hands show crisp metallic details
  const weaponLight = new THREE.PointLight(0xdbeafe, 0.55, 2.4, 1.5);
  weaponLight.position.set(-0.22, 0.28, -0.25);
  camera.add(weaponLight);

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
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#6d3b14';
    g.fillRect(0, 0, 256, 256);

    // Wood planks
    for (let y = 0; y < 256; y += 32) {
      g.fillStyle = (y / 32) % 2 === 0 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.04)';
      g.fillRect(0, y, 256, 32);
      g.fillStyle = 'rgba(0,0,0,0.35)';
      g.fillRect(0, y, 256, 2);
    }

    // Outer frame + diagonal brace
    g.strokeStyle = '#9a5b1e';
    g.lineWidth = 16;
    g.strokeRect(8, 8, 240, 240);
    g.lineWidth = 12;
    g.beginPath();
    g.moveTo(16, 16);
    g.lineTo(240, 240);
    g.moveTo(240, 16);
    g.lineTo(16, 240);
    g.stroke();

    // Metal corner brackets & rivets
    g.fillStyle = '#334155';
    [[0, 0], [228, 0], [0, 228], [228, 228]].forEach(([bx, by]) => {
      g.fillRect(bx, by, 28, 28);
      g.fillStyle = '#94a3b8';
      g.fillRect(bx + 10, by + 10, 8, 8);
      g.fillStyle = '#334155';
    });
    return new THREE.CanvasTexture(c);
  }

  function makeContainerTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#cccccc';
    g.fillRect(0, 0, 256, 256);
    // Corrugated steel ribs
    for (let x = 0; x < 256; x += 16) {
      g.fillStyle = 'rgba(255,255,255,0.22)';
      g.fillRect(x, 0, 6, 256);
      g.fillStyle = 'rgba(0,0,0,0.28)';
      g.fillRect(x + 6, 0, 6, 256);
    }
    // Top & bottom structural beams
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.fillRect(0, 0, 256, 18);
    g.fillRect(0, 238, 256, 18);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 1);
    return tex;
  }

  function makeSkylineTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#070b12');
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);

    // Architectural concrete ribs & glass curtain bays
    for (let y = 24; y < 488; y += 26) {
      g.fillStyle = 'rgba(255,255,255,0.03)';
      g.fillRect(0, y - 4, 512, 3);
      for (let x = 20; x < 492; x += 28) {
        if (Math.random() < 0.36) {
          const warm = Math.random() < 0.65;
          g.fillStyle = warm ? 'rgba(253, 224, 71, 0.42)' : 'rgba(56, 189, 248, 0.36)';
          g.fillRect(x, y, 16, 14);
          g.fillStyle = warm ? 'rgba(254, 240, 138, 0.2)' : 'rgba(125, 211, 252, 0.18)';
          g.fillRect(x + 2, y + 2, 12, 10);
        } else {
          g.fillStyle = 'rgba(15, 23, 42, 0.85)';
          g.fillRect(x, y, 16, 14);
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeSurfaceBumpMap() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#808080';
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  function makeObsidianTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#120b15';
    g.fillRect(0, 0, 512, 512);
    // Stone tiles
    g.strokeStyle = 'rgba(244, 63, 94, 0.14)';
    g.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
    }
    // Glowing magma cracks
    g.strokeStyle = 'rgba(225, 29, 72, 0.45)';
    g.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      let x = Math.random() * 512;
      let y = Math.random() * 512;
      g.beginPath();
      g.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += (Math.random() - 0.5) * 65;
        y += (Math.random() - 0.5) * 65;
        g.lineTo(x, y);
      }
      g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 8);
    return tex;
  }

  function makeConcreteTexture(baseHex = '#1f2429', lineColor = 'rgba(255,255,255,0.06)') {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = baseHex;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 5500; i++) {
      const alpha = Math.random() * 0.14;
      g.fillStyle = Math.random() < 0.5 ? `rgba(255,255,255,${alpha * 0.5})` : `rgba(0,0,0,${alpha})`;
      g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }
    g.strokeStyle = lineColor;
    g.lineWidth = 2;
    g.strokeRect(0, 0, 256, 256);
    g.strokeRect(256, 256, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 16);
    return tex;
  }

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4);
  const textures = {
    asphalt: makeAsphaltTexture(),
    industrial: makeConcreteTexture('#1b2421', 'rgba(163, 230, 53, 0.08)'),
    military: makeConcreteTexture('#26241d', 'rgba(251, 191, 36, 0.07)'),
    wall: makeWallTexture(),
    crate: makeCrateTexture(),
    container: makeContainerTexture(),
    skyline: makeSkylineTexture(),
    obsidian: makeObsidianTexture(),
    bump: makeSurfaceBumpMap(),
  };
  Object.values(textures).forEach((t) => { t.anisotropy = maxAniso; });

  function addGradientSkyDome(horizonHex, zenithHex) {
    const skyGeo = new THREE.SphereGeometry(156, 28, 16);
    const posAttr = skyGeo.attributes.position;
    const cHorizon = new THREE.Color(horizonHex);
    const cZenith = new THREE.Color(zenithHex);
    const colors = [];
    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      const t = clamp((y + 10) / 140, 0, 1);
      const col = cHorizon.clone().lerp(cZenith, Math.pow(t, 0.65));
      colors.push(col.r, col.g, col.b);
    }
    skyGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const dome = new THREE.Mesh(
      skyGeo,
      new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false })
    );
    worldGroup.add(dome);
  }

  // ==================== BUILD 3D ARENA (3 ROTATING MAPS) ====================
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const dynamicGroup = new THREE.Group();
  scene.add(dynamicGroup);

  const mpGroup = new THREE.Group();
  scene.add(mpGroup);

  let obstacleBoxes = [];   // { minX, maxX, minZ, maxZ, height, kind }
  let obstacleMeshes = [];  // meshes that block bullets

  function createArenaBuilders() {
    function addCrateStack(x, z, w, h, d, tintHex = 0xffffff) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ map: textures.crate, color: tintHex, roughness: 0.85 })
      );
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      worldGroup.add(mesh);
      obstacleMeshes.push(mesh);
      obstacleBoxes.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h, kind: 'crate' });
    }

    function addBarrier(x, z, w, d, bodyHex = 0x475569, stripeHex = 0xd97706) {
      const h = 1.3;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.9 })
      );
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      worldGroup.add(mesh);
      obstacleMeshes.push(mesh);

      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.04, 0.22, d + 0.04),
        new THREE.MeshStandardMaterial({ color: stripeHex, roughness: 0.7 })
      );
      stripe.position.set(x, h - 0.16, z);
      worldGroup.add(stripe);

      obstacleBoxes.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h, kind: 'barrier' });
    }

    function addCar(x, z, rotY, bodyHex, isTruck = false) {
      const group = new THREE.Group();
      group.position.set(x, 0, z);
      group.rotation.y = rotY;

      const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.55, metalness: 0.35 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.7 });
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.95 });

      const len = isTruck ? 5.2 : 4.6;
      const wid = isTruck ? 2.4 : 2.2;
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(len, 0.88, wid), bodyMat);
      chassis.position.y = 0.74;
      chassis.castShadow = true;
      chassis.receiveShadow = true;
      group.add(chassis);

      const cabLen = isTruck ? 2.1 : 2.5;
      const cabOffset = isTruck ? 1.1 : -0.2;
      const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(cabLen, 0.7, wid * 0.88),
        isTruck ? bodyMat : glassMat
      );
      cabin.position.set(cabOffset, 1.52, 0);
      cabin.castShadow = true;
      group.add(cabin);

      const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      [-0.75, 0.75].forEach((oz) => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.38), headMat);
        hl.position.set(len / 2 + 0.01, 0.8, oz);
        group.add(hl);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.42), tailMat);
        tl.position.set(-len / 2 - 0.01, 0.8, oz);
        group.add(tl);
      });

      [[-len * 0.3, -wid / 2], [len * 0.3, -wid / 2], [-len * 0.3, wid / 2], [len * 0.3, wid / 2]].forEach(([wx, wz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 12), wheelMat);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.4, wz);
        group.add(wheel);
      });

      worldGroup.add(group);
      obstacleMeshes.push(chassis, cabin);

      const isZ = Math.abs(Math.sin(rotY)) > 0.7;
      const hx = isZ ? wid / 2 + 0.05 : len / 2 + 0.05;
      const hz = isZ ? len / 2 + 0.05 : wid / 2 + 0.05;
      obstacleBoxes.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, height: 1.18, kind: 'car' });

      const cosR = Math.cos(rotY);
      const sinR = Math.sin(rotY);
      const cx = x + cabOffset * cosR;
      const cz = z - cabOffset * sinR;
      const rx = isZ ? (wid * 0.88) / 2 : cabLen / 2;
      const rz = isZ ? cabLen / 2 : (wid * 0.88) / 2;
      obstacleBoxes.push({ minX: cx - rx, maxX: cx + rx, minZ: cz - rz, maxZ: cz + rz, height: 1.87, kind: 'car_roof' });
    }

    function addContainer(x, z, w, d, colorHex, withStep = true) {
      const h = 3.1;
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ map: textures.container, color: colorHex, roughness: 0.65, metalness: 0.35 })
      );
      m.position.set(x, h / 2, z);
      m.castShadow = true;
      m.receiveShadow = true;
      worldGroup.add(m);
      obstacleMeshes.push(m);
      obstacleBoxes.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h, kind: 'container' });

      if (withStep) {
        const sx = x + (x > 0 ? -w / 2 - 1.05 : w / 2 + 1.05);
        addCrateStack(sx, z, 2.0, 1.7, 2.0);
      }
    }

    function addBeacon(x, y, z, colorHex) {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.18, 0.45, 8),
        new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 })
      );
      cone.position.set(x, y + 0.22, z);
      worldGroup.add(cone);
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 8, 8),
        new THREE.MeshBasicMaterial({ color: colorHex })
      );
      glow.position.set(x, y + 0.48, z);
      worldGroup.add(glow);
    }

    function addAmbientDust(colorHex, halfX = ARENA_HALF, halfZ = ARENA_HALF) {
      const dustGeo = new THREE.BufferGeometry();
      const pts = [];
      for (let i = 0; i < 180; i++) {
        pts.push(rand(-halfX, halfX), rand(0.4, 9.5), rand(-halfZ, halfZ));
      }
      dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      const dust = new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({ color: colorHex, size: 0.16, transparent: true, opacity: 0.48 })
      );
      worldGroup.add(dust);
      worldGroup.userData.ambientDust = dust;
    }

    function addSilo(x, z, r, h, bodyHex, ringHex) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r, h, 18),
        new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.5, metalness: 0.55 })
      );
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      worldGroup.add(mesh);
      obstacleMeshes.push(mesh);

      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(r + 0.06, r + 0.06, 0.35, 18),
        new THREE.MeshBasicMaterial({ color: ringHex })
      );
      band.position.set(x, h * 0.65, z);
      worldGroup.add(band);

      obstacleBoxes.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r, height: h, kind: 'tank' });
    }

    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
    function addLightPole(lx, lz, bulbHex, lightHex, intensity = 1.45) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 7.2, 8), poleMat);
      pole.position.set(lx, 3.6, lz);
      pole.castShadow = true;
      worldGroup.add(pole);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 0.14), poleMat);
      arm.position.set(lx + (lx < 0 ? 0.45 : -0.45), 7.1, lz);
      worldGroup.add(arm);

      const bx = lx + (lx < 0 ? 0.9 : -0.9);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), new THREE.MeshBasicMaterial({ color: bulbHex }));
      bulb.position.set(bx, 7.0, lz);
      worldGroup.add(bulb);

      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.72, 10, 10),
        new THREE.MeshBasicMaterial({ color: bulbHex, transparent: true, opacity: 0.16 })
      );
      halo.position.set(bx, 7.0, lz);
      worldGroup.add(halo);

      const pt = new THREE.PointLight(lightHex, intensity, 34, 1.6);
      pt.position.set(bx, 6.7, lz);
      const coneBeam = new THREE.Mesh(
        new THREE.ConeGeometry(3.2, 6.9, 16, 1, true),
        new THREE.MeshBasicMaterial({ color: bulbHex, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false })
      );
      coneBeam.position.set(bx, 3.45, lz);
      worldGroup.add(pt, coneBeam);
      obstacleBoxes.push({ minX: lx - 0.35, maxX: lx + 0.35, minZ: lz - 0.35, maxZ: lz + 0.35, height: 7.2, kind: 'pillar' });
    }

    function addSkyStarsAndMoon(moonColor) {
      const starGeo = new THREE.BufferGeometry();
      const starPts = [];
      for (let i = 0; i < 240; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI * 0.42;
        const r = 135;
        starPts.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) + 12, r * Math.sin(phi) * Math.sin(theta));
      }
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
      worldGroup.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcbd5e1, size: 0.9, fog: false })));

      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(7.5, 28, 28),
        new THREE.MeshBasicMaterial({ color: moonColor, fog: false })
      );
      moon.position.set(55, 68, -95);
      const moonHalo = new THREE.Mesh(
        new THREE.SphereGeometry(11.5, 24, 24),
        new THREE.MeshBasicMaterial({ color: moonColor, transparent: true, opacity: 0.14, fog: false })
      );
      moonHalo.position.copy(moon.position);
      worldGroup.add(moon, moonHalo);
    }

    function addSolidBlock(x, z, w, h, d, mat, kind = 'pillar') {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, h / 2, z);
      m.castShadow = true;
      m.receiveShadow = true;
      worldGroup.add(m);
      obstacleMeshes.push(m);
      obstacleBoxes.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, height: h, kind });
    }

    return { addCrateStack, addBarrier, addCar, addContainer, addBeacon, addAmbientDust, addSilo, addLightPole, addSkyStarsAndMoon, addSolidBlock };
  }

  function buildArena3D(mapIndex = 0) {
    // Clear previous static world
    while (worldGroup.children.length > 0) {
      worldGroup.remove(worldGroup.children[0]);
    }
    obstacleBoxes = [];
    obstacleMeshes = [];
    STORY_STAGE_SUPPLIES.length = 0;
    if (config.mode === 'story') {
      STORY_STAGE_SUPPLIES.push(
        { x: -9, z: 17, kind: 'weapon', weaponId: 'rifle' },
        { x: 9, z: 17, kind: 'weapon', weaponId: 'minigun' },
        { x: -18, z: 2, kind: 'weapon', weaponId: 'launcher' },
        { x: 0, z: 19, kind: 'bandage' },
        { x: -19, z: -8, kind: 'bandage' },
        { x: 19, z: -8, kind: 'ammo' },
        { x: 18, z: 10, kind: 'ammo' }
      );
    }
    state.storyRoute = false;
    state.arenaBounds = { minX: -BOSS_ARENA_HALF, maxX: BOSS_ARENA_HALF, minZ: -BOSS_ARENA_HALF, maxZ: BOSS_ARENA_HALF };
    state.storyRoute = false;
    state.arenaBounds = { minX: -ARENA_HALF, maxX: ARENA_HALF, minZ: -ARENA_HALF, maxZ: ARENA_HALF };

    const { addCrateStack, addBarrier, addCar, addContainer, addBeacon, addAmbientDust, addSilo, addLightPole, addSkyStarsAndMoon } = createArenaBuilders();

    // Smooth atmospheric gradient sky dome
    const skyColors = [
      [0x132036, 0x04070e],
      [0x0c2115, 0x030a06],
      [0x181c2b, 0x05070c],
    ][mapIndex] || [0x132036, 0x04070e];
    addGradientSkyDome(skyColors[0], skyColors[1]);

    // Perimeter containment walls (shared structure, themed per map)
    const wallH = 6.8;
    const wallT = 2.0;
    const span = ARENA_HALF * 2 + wallT;
    const wallMat = new THREE.MeshStandardMaterial({ map: textures.wall, roughness: 0.85 });
    [
      { x: 0, z: -ARENA_HALF - wallT / 2, w: span, d: wallT },
      { x: 0, z: ARENA_HALF + wallT / 2, w: span, d: wallT },
      { x: -ARENA_HALF - wallT / 2, z: 0, w: wallT, d: span },
      { x: ARENA_HALF + wallT / 2, z: 0, w: wallT, d: span },
    ].forEach((w) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w.w, wallH, w.d), wallMat);
      m.position.set(w.x, wallH / 2, w.z);
      m.receiveShadow = true;
      worldGroup.add(m);
      obstacleMeshes.push(m);
    });

    const moonColor = mapIndex === 1 ? 0xa3e635 : (mapIndex === 2 ? 0x93c5fd : 0xffd7c2);
    addSkyStarsAndMoon(moonColor);

    worldGroup.userData.radarDish = null;
    worldGroup.userData.crystals = null;
    worldGroup.userData.ambientDust = null;

    function outsideArenaPos(ang, clearance, halfFootprint) {
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const squareDist = (ARENA_HALF + clearance + halfFootprint) / Math.max(Math.abs(cx), Math.abs(cz), 0.001);
      return { x: cx * squareDist, z: cz * squareDist };
    }

    // ==================== MAP 0: RUAS DA QUARENTENA ====================
    if (mapIndex === 0) {
      scene.background = new THREE.Color(0x070b14);
      scene.fog = new THREE.FogExp2(0x070b14, 0.02);
      hemiLight.color.setHex(0x476594);
      hemiLight.groundColor.setHex(0x141923);
      hemiLight.intensity = 0.7;
      moonLight.color.setHex(0x93c5fd);
      moonLight.intensity = 0.62;

      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(ARENA_HALF * 2 + 10, ARENA_HALF * 2 + 10),
        new THREE.MeshStandardMaterial({ map: textures.asphalt, roughness: 0.85, metalness: 0.12 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      worldGroup.add(floor);
      obstacleMeshes.push(floor);

      // Center helipad + crosswalk accents
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(4.4, 4.9, 48),
        new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.4 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      worldGroup.add(ring);

      const roadMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.3 });
      for (let i = -36; i <= 36; i += 6) {
        if (Math.abs(i) < 6) continue;
        const d1 = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 2.8), roadMat);
        d1.rotation.x = -Math.PI / 2;
        d1.position.set(0, 0.015, i);
        worldGroup.add(d1);
        const d2 = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.4), roadMat);
        d2.rotation.x = -Math.PI / 2;
        d2.position.set(i, 0.015, 0);
        worldGroup.add(d2);
      }

      // Lit city skyscraper skyline (guaranteed outside square arena walls)
      const buildingMat = new THREE.MeshStandardMaterial({ map: textures.skyline, roughness: 0.88 });
      for (let i = 0; i < 28; i++) {
        const ang = (i / 28) * Math.PI * 2;
        const bw = 9 + Math.random() * 13;
        const bh = 20 + Math.random() * 34;
        const bd = 9 + Math.random() * 13;
        const pos = outsideArenaPos(ang, 10 + Math.random() * 16, Math.max(bw, bd) * 0.5);
        const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), buildingMat);
        b.position.set(pos.x, bh / 2, pos.z);
        worldGroup.add(b);
      }

      [[-18, -18], [18, -18], [-18, 18], [18, 18]].forEach(([lx, lz]) => addLightPole(lx, lz, 0xffd280, 0xffa94d));
      addAmbientDust(0x94a3b8);

      addBarrier(-11, -10, 5.2, 1.0);
      addBarrier(11, -10, 5.2, 1.0);
      addBarrier(-11, 10, 5.2, 1.0);
      addBarrier(11, 10, 5.2, 1.0);
      [[-8.6, -10], [8.6, -10], [-8.6, 10], [8.6, 10]].forEach(([bx, bz]) => addBeacon(bx, 1.3, bz, 0xfbbf24));

      addCar(-22, 0, Math.PI / 2, 0x475569);
      addCar(22, 0, Math.PI / 2, 0x7f1d1d);
      addCar(0, -21, 0, 0x1e3a8a);
      addCar(0, 21, 0, 0x3f6212);

      addContainer(-30, -26, 7.5, 3.0, 0x9a3412, true);
      addContainer(30, -26, 7.5, 3.0, 0x1d4ed8, true);
      addContainer(-30, 26, 7.5, 3.0, 0x15803d, true);
      addContainer(30, 26, 7.5, 3.0, 0x6d28d9, true);

      addCrateStack(-15, -28, 2.5, 1.75, 2.5);
      addCrateStack(15, -28, 2.5, 1.75, 2.5);
      addCrateStack(-15, 28, 2.5, 1.75, 2.5);
      addCrateStack(15, 28, 2.5, 1.75, 2.5);
      addCrateStack(-28, -8, 2.2, 1.6, 2.2);
      addCrateStack(28, 8, 2.2, 1.6, 2.2);
    }

    // ==================== MAP 1: PÁTIO INDUSTRIAL ====================
    else if (mapIndex === 1) {
      scene.background = new THREE.Color(0x06120c);
      scene.fog = new THREE.FogExp2(0x081710, 0.021);
      hemiLight.color.setHex(0x4d7c0f);
      hemiLight.groundColor.setHex(0x111a14);
      hemiLight.intensity = 0.72;
      moonLight.color.setHex(0xa3e635);
      moonLight.intensity = 0.58;

      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(ARENA_HALF * 2 + 10, ARENA_HALF * 2 + 10),
        new THREE.MeshStandardMaterial({ map: textures.industrial, roughness: 0.82, metalness: 0.2 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      worldGroup.add(floor);
      obstacleMeshes.push(floor);

      // Glowing toxic hazard pool & ring
      const pool = new THREE.Mesh(
        new THREE.CircleGeometry(4.2, 32),
        new THREE.MeshBasicMaterial({ color: 0x3f6212, transparent: true, opacity: 0.5 })
      );
      pool.rotation.x = -Math.PI / 2;
      pool.position.y = 0.015;
      worldGroup.add(pool);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(5.5, 6.0, 48),
        new THREE.MeshBasicMaterial({ color: 0xa3e635, side: THREE.DoubleSide, transparent: true, opacity: 0.42 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.025;
      worldGroup.add(ring);

      // Distant industrial smokestacks & lit factory silhouettes (outside square walls)
      const factoryMat = new THREE.MeshStandardMaterial({ map: textures.skyline, color: 0x65a30d, roughness: 0.9 });
      for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        const fh = 15 + Math.random() * 14;
        const pos = outsideArenaPos(ang, 10 + Math.random() * 14, 8);
        const f = new THREE.Mesh(new THREE.BoxGeometry(14, fh, 12), factoryMat);
        f.position.set(pos.x, fh / 2, pos.z);
        worldGroup.add(f);
        if (i % 3 === 0) {
          const spos = outsideArenaPos(ang, 18, 2.5);
          const stack = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.0, 34, 10), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 }));
          stack.position.set(spos.x, 17, spos.z);
          worldGroup.add(stack);
          const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.5, 10), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
          rim.position.set(spos.x, 34, spos.z);
          worldGroup.add(rim);
        }
      }

      [[-20, -20], [20, -20], [-20, 20], [20, 20]].forEach(([lx, lz]) => addLightPole(lx, lz, 0xd9f99d, 0x84cc16, 1.55));
      addAmbientDust(0xa3e635);

      // 4 Chemical Silos + Overhead Pipe Bridges (above head height)
      addSilo(-16, -15, 2.4, 6.2, 0x334155, 0x84cc16);
      addSilo(16, -15, 2.4, 6.2, 0x334155, 0x84cc16);
      addSilo(-16, 15, 2.4, 6.2, 0x334155, 0x84cc16);
      addSilo(16, 15, 2.4, 6.2, 0x334155, 0x84cc16);

      const pipeMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.4 });
      [[-15], [15]].forEach(([pz]) => {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 32, 12), pipeMat);
        pipe.rotation.z = Math.PI / 2;
        pipe.position.set(0, 6.7, pz);
        worldGroup.add(pipe);
      });

      addContainer(-28, 0, 3.2, 8.2, 0xd97706, false);
      addCrateStack(-28, -5.2, 2.2, 1.7, 2.0);
      addContainer(28, 0, 3.2, 8.2, 0x0d9488, false);
      addCrateStack(28, 5.2, 2.2, 1.7, 2.0);

      addCar(0, -26, 0, 0xca8a04, true);
      addCar(0, 26, Math.PI, 0xca8a04, true);

      addCrateStack(-8, 0, 2.8, 1.7, 2.8, 0xd9f99d);
      addCrateStack(8, 0, 2.8, 1.7, 2.8, 0xd9f99d);
      addCrateStack(0, -11, 2.6, 1.65, 2.6);
      addCrateStack(0, 11, 2.6, 1.65, 2.6);

      addBarrier(-24, -26, 6.0, 1.0, 0x334155, 0x84cc16);
      addBarrier(24, -26, 6.0, 1.0, 0x334155, 0x84cc16);
      addBarrier(-24, 26, 6.0, 1.0, 0x334155, 0x84cc16);
      addBarrier(24, 26, 6.0, 1.0, 0x334155, 0x84cc16);
    }

    // ==================== MAP 2: BASE MILITAR ABANDONADA ====================
    else {
      scene.background = new THREE.Color(0x0b0e17);
      scene.fog = new THREE.FogExp2(0x0e121c, 0.019);
      hemiLight.color.setHex(0x64748b);
      hemiLight.groundColor.setHex(0x1c1917);
      hemiLight.intensity = 0.72;
      moonLight.color.setHex(0xbfdbfe);
      moonLight.intensity = 0.66;

      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(ARENA_HALF * 2 + 10, ARENA_HALF * 2 + 10),
        new THREE.MeshStandardMaterial({ map: textures.military, roughness: 0.88, metalness: 0.1 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      worldGroup.add(floor);
      obstacleMeshes.push(floor);

      // Military Helipad with painted H + glowing landing lights
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(5.0, 5.5, 48),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide, transparent: true, opacity: 0.42 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      worldGroup.add(ring);

      const hMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.35 });
      [[-1.4, 0, 0.55, 3.6], [1.4, 0, 0.55, 3.6], [0, 0, 2.8, 0.55]].forEach(([hx, hz, hw, hd]) => {
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(hw, hd), hMat);
        bar.rotation.x = -Math.PI / 2;
        bar.position.set(hx, 0.02, hz);
        worldGroup.add(bar);
      });

      // Perimeter bunkers + rotating Radar Dish Tower (outside square walls)
      const bunkerMat = new THREE.MeshStandardMaterial({ color: 0x1c1e26, roughness: 0.92 });
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const bh = 14 + (i % 3) * 6;
        const pos = outsideArenaPos(ang, 10, 5.5);
        const b = new THREE.Mesh(new THREE.BoxGeometry(10, bh, 10), bunkerMat);
        b.position.set(pos.x, bh / 2, pos.z);
        worldGroup.add(b);
      }

      const radarBase = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.6, 15, 8), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 }));
      radarBase.position.set(-ARENA_HALF - 8, 7.5, -ARENA_HALF - 8);
      worldGroup.add(radarBase);
      const radarDish = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.8, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0x94a3b8, side: THREE.DoubleSide, metalness: 0.7 }));
      radarDish.position.set(-ARENA_HALF - 8, 15.6, -ARENA_HALF - 8);
      radarDish.rotation.x = Math.PI * 0.35;
      worldGroup.add(radarDish);
      worldGroup.userData.radarDish = radarDish;

      addLightPole(-19, -19, 0xef4444, 0xf87171, 1.55);
      addLightPole(19, -19, 0x38bdf8, 0x60a5fa, 1.55);
      addLightPole(-19, 19, 0x38bdf8, 0x60a5fa, 1.55);
      addLightPole(19, 19, 0xef4444, 0xf87171, 1.55);
      addAmbientDust(0xfde68a);

      addCar(-21, -11, 0, 0x3f6212, true);
      addCar(21, -11, Math.PI, 0x3f6212, true);
      addCar(-21, 11, 0, 0x57534e, true);
      addCar(21, 11, Math.PI, 0x57534e, true);

      addBarrier(0, -14, 9.0, 1.2, 0x57534e, 0xd97706);
      addBarrier(0, 14, 9.0, 1.2, 0x57534e, 0xd97706);
      addBarrier(-14, 0, 1.2, 9.0, 0x57534e, 0xd97706);
      addBarrier(14, 0, 1.2, 9.0, 0x57534e, 0xd97706);
      [[0, -14], [0, 14]].forEach(([bx, bz]) => addBeacon(bx, 1.3, bz, 0x38bdf8));

      addContainer(-28, -28, 6.5, 4.0, 0x4d7c0f, true);
      addContainer(28, -28, 6.5, 4.0, 0x4d7c0f, true);
      addContainer(-28, 28, 6.5, 4.0, 0x4d7c0f, true);
      addContainer(28, 28, 6.5, 4.0, 0x4d7c0f, true);

      addCrateStack(0, -28, 3.0, 1.75, 3.0, 0xd9f99d);
      addCrateStack(0, 28, 3.0, 1.75, 3.0, 0xd9f99d);
      addCrateStack(-30, 0, 2.8, 1.7, 2.8);
      addCrateStack(30, 0, 2.8, 1.7, 2.8);
    }
  }

  const STORY_STAGE_SUPPLIES = [];

  function buildStoryRoute3D(chapterIdx = 0) {
    while (worldGroup.children.length > 0) {
      worldGroup.remove(worldGroup.children[0]);
    }
    obstacleBoxes = [];
    obstacleMeshes = [];
    STORY_STAGE_SUPPLIES.length = 0;

    const { addCrateStack, addBarrier, addCar, addContainer, addBeacon, addAmbientDust, addSilo, addLightPole, addSkyStarsAndMoon, addSolidBlock } = createArenaBuilders();

    worldGroup.userData.radarDish = null;
    worldGroup.userData.crystals = null;
    worldGroup.userData.ambientDust = null;

    // ==================== FASE 1: ESTAÇÃO FERROVIÁRIA CENTRAL ====================
    if (chapterIdx === 0) {
      const halfX = 24;
      const halfZ = 34;
      state.storyRoute = true;
      state.arenaBounds = { minX: -halfX, maxX: halfX, minZ: -halfZ, maxZ: halfZ };

      scene.background = new THREE.Color(0x070b14);
      scene.fog = new THREE.FogExp2(0x090f1c, 0.02);
      hemiLight.color.setHex(0x476594);
      hemiLight.groundColor.setHex(0x111827);
      hemiLight.intensity = 0.74;
      moonLight.color.setHex(0x93c5fd);
      moonLight.intensity = 0.64;

      addGradientSkyDome(0x132036, 0x04070e);
      addSkyStarsAndMoon(0xdbeafe);

      // Station platform floor + recessed central steel rail bed
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(halfX * 2 + 8, halfZ * 2 + 8),
        new THREE.MeshStandardMaterial({ map: textures.asphalt, color: 0x334155, roughness: 0.85 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      worldGroup.add(floor);
      obstacleMeshes.push(floor);

      const trackBed = new THREE.Mesh(
        new THREE.PlaneGeometry(7.2, halfZ * 2),
        new THREE.MeshStandardMaterial({ color: 0x1e1b18, roughness: 0.95 })
      );
      trackBed.rotation.x = -Math.PI / 2;
      trackBed.position.y = 0.015;
      worldGroup.add(trackBed);

      const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.3 });
      const tieMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 });
      [-1.7, 1.7].forEach((rx) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, halfZ * 2), railMat);
        rail.position.set(rx, 0.07, 0);
        worldGroup.add(rail);
      });
      for (let tz = -31; tz <= 31; tz += 2.2) {
        const tie = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.08, 0.45), tieMat);
        tie.position.set(0, 0.04, tz);
        worldGroup.add(tie);
      }

      // Station perimeter walls
      const stWallMat = new THREE.MeshStandardMaterial({ map: textures.wall, roughness: 0.85 });
      [
        { x: 0, z: -halfZ - 0.8, w: halfX * 2 + 2, d: 1.6 },
        { x: 0, z: halfZ + 0.8, w: halfX * 2 + 2, d: 1.6 },
        { x: -halfX - 0.8, z: 0, w: 1.6, d: halfZ * 2 + 2 },
        { x: halfX + 0.8, z: 0, w: 1.6, d: halfZ * 2 + 2 },
      ].forEach((w) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w.w, 6.2, w.d), stWallMat);
        m.position.set(w.x, 3.1, w.z);
        worldGroup.add(m);
        obstacleMeshes.push(m);
      });

      // Two Parked Express Train Cars along the tracks (climbable via luggage crates!)
      const trainMat = new THREE.MeshStandardMaterial({ map: textures.container, color: 0x1d4ed8, roughness: 0.5, metalness: 0.35 });
      const trainRoofMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7, metalness: 0.4 });
      const winMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      [-14, 10].forEach((cz) => {
        addSolidBlock(0, cz, 3.6, 2.7, 13.5, trainMat, 'container');
        const roof = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.25, 13.7), trainRoofMat);
        roof.position.set(0, 2.75, cz);
        worldGroup.add(roof);
        for (let wz = cz - 4.5; wz <= cz + 4.5; wz += 3.0) {
          const wStrip = new THREE.Mesh(new THREE.BoxGeometry(3.66, 0.65, 1.5), winMat);
          wStrip.position.set(0, 1.65, wz);
          worldGroup.add(wStrip);
        }
        addCrateStack(3.1, cz, 2.1, 1.65, 2.1);
      });

      // Enterable Ticket Control Booth on West platform (x: -23..-11, z: -10..10)
      const boothMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
      addSolidBlock(-11, -6.5, 1.2, 4.4, 7.0, boothMat, 'pillar');
      addSolidBlock(-11, 6.5, 1.2, 4.4, 7.0, boothMat, 'pillar');
      addSolidBlock(-17, -10, 12, 4.4, 1.2, boothMat, 'pillar');
      addSolidBlock(-17, 10, 12, 4.4, 1.2, boothMat, 'pillar');
      const boothRoof = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.4, 21), boothMat);
      boothRoof.position.set(-17, 4.6, 0);
      worldGroup.add(boothRoof);
      const boothLight = new THREE.PointLight(0x38bdf8, 1.7, 20, 1.5);
      boothLight.position.set(-17, 3.8, 0);
      worldGroup.add(boothLight);

      // Platform benches, barriers & luggage crates
      addBarrier(11, -12, 1.2, 6.5, 0x475569, 0x38bdf8);
      addBarrier(11, 12, 1.2, 6.5, 0x475569, 0x38bdf8);
      addCrateStack(15, -24, 2.4, 1.65, 2.4);
      addCrateStack(-15, -24, 2.4, 1.65, 2.4);
      addCrateStack(15, 22, 2.4, 1.65, 2.4);

      addLightPole(-18, 26, 0x38bdf8, 0x60a5fa, 1.5);
      addLightPole(18, 26, 0xfde047, 0xfbbf24, 1.5);
      addLightPole(-18, -26, 0xfde047, 0xfbbf24, 1.5);
      addLightPole(18, -26, 0x38bdf8, 0x60a5fa, 1.5);
      addAmbientDust(0x93c5fd, halfX, halfZ);

      STORY_STAGE_SUPPLIES.push(
        { x: 4.5, z: 20, kind: 'weapon', weaponId: 'pistol' },
        { x: -17, z: 0, kind: 'weapon', weaponId: 'shotgun' },
        { x: -6.5, z: -18, kind: 'weapon', weaponId: 'smg' },
        { x: -19, z: -5, kind: 'bandage' },
        { x: 18, z: 12, kind: 'ammo' },
        { x: 18, z: -18, kind: 'bandage' },
        { x: -10, z: 20, kind: 'ammo' }
      );
    }

    // ==================== FASE 2: PORTO DOS CONTÊINERES ====================
    else if (chapterIdx === 1) {
      const halfX = 28;
      const halfZ = 32;
      state.storyRoute = true;
      state.arenaBounds = { minX: -halfX, maxX: halfX, minZ: -halfZ, maxZ: halfZ };

      scene.background = new THREE.Color(0x061018);
      scene.fog = new THREE.FogExp2(0x081520, 0.018);
      hemiLight.color.setHex(0x64748b);
      hemiLight.groundColor.setHex(0x0f172a);
      hemiLight.intensity = 0.74;
      moonLight.color.setHex(0x93c5fd);
      moonLight.intensity = 0.65;

      addGradientSkyDome(0x142838, 0x040910);
      addSkyStarsAndMoon(0xa3e635);

      // Dark Ocean Water bordering the North & West pier edge
      const ocean = new THREE.Mesh(
        new THREE.PlaneGeometry(240, 240),
        new THREE.MeshBasicMaterial({ color: 0x071a2b })
      );
      ocean.rotation.x = -Math.PI / 2;
      ocean.position.y = -5.5;
      worldGroup.add(ocean);

      // Harbor Dock Deck
      const floor = new THREE.Mesh(
        new THREE.BoxGeometry(halfX * 2 + 4, 1.4, halfZ * 2 + 4),
        new THREE.MeshStandardMaterial({ map: textures.industrial, roughness: 0.85, metalness: 0.16 })
      );
      floor.position.y = -0.7;
      floor.receiveShadow = true;
      worldGroup.add(floor);
      obstacleMeshes.push(floor);

      // Pier seawalls & barriers
      const wallMat = new THREE.MeshStandardMaterial({ map: textures.wall, roughness: 0.85 });
      [
        { x: 0, z: -halfZ - 0.8, w: halfX * 2 + 2, h: 2.2, d: 1.6 },
        { x: 0, z: halfZ + 0.8, w: halfX * 2 + 2, h: 5.5, d: 1.6 },
        { x: -halfX - 0.8, z: 0, w: 1.6, h: 5.5, d: halfZ * 2 + 2 },
        { x: halfX + 0.8, z: 0, w: 1.6, h: 5.5, d: halfZ * 2 + 2 },
      ].forEach((w) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w.w, w.h, w.d), wallMat);
        m.position.set(w.x, w.h / 2, w.z);
        worldGroup.add(m);
        obstacleMeshes.push(m);
      });

      // Giant Yellow Harbor Gantry Crane arching over the north pier
      const craneMat = new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.55, metalness: 0.45 });
      addSolidBlock(-16, -22, 2.2, 13, 2.2, craneMat, 'pillar');
      addSolidBlock(16, -22, 2.2, 13, 2.2, craneMat, 'pillar');
      const craneBeam = new THREE.Mesh(new THREE.BoxGeometry(36, 1.8, 2.6), craneMat);
      craneBeam.position.set(0, 12.6, -22);
      worldGroup.add(craneBeam);
      addBeacon(-16, 13, -22, 0xfbbf24);
      addBeacon(16, 13, -22, 0xfbbf24);

      // Enterable Dock Office Warehouse (x: 13..27, z: 10..26)
      const whMat = new THREE.MeshStandardMaterial({ map: textures.container, color: 0x475569, roughness: 0.7 });
      addSolidBlock(13, 12.5, 1.0, 4.4, 5.0, whMat, 'pillar');
      addSolidBlock(13, 23.5, 1.0, 4.4, 5.0, whMat, 'pillar');
      addSolidBlock(20, 10, 14, 4.4, 1.0, whMat, 'pillar');
      addSolidBlock(20, 26, 14, 4.4, 1.0, whMat, 'pillar');
      const whRoof = new THREE.Mesh(new THREE.BoxGeometry(15, 0.4, 17), whMat);
      whRoof.position.set(20, 4.6, 18);
      worldGroup.add(whRoof);
      const whLight = new THREE.PointLight(0xfbbf24, 1.6, 20, 1.5);
      whLight.position.set(20, 3.8, 18);
      worldGroup.add(whLight);

      // Shipping Containers Maze + Dock Trucks + Crates
      addContainer(-15, -4, 3.4, 8.5, 0x9a3412, true);
      addContainer(0, -10, 8.2, 3.4, 0x1d4ed8, true);
      addContainer(14, -6, 3.4, 8.5, 0x0d9488, true);
      addContainer(-14, 14, 7.6, 3.4, 0x15803d, true);
      addCar(-4, 6, Math.PI / 2, 0xca8a04, true);
      addCar(6, 22, 0, 0x475569);
      addCrateStack(0, 14, 2.6, 1.7, 2.6);
      addBarrier(-8, -22, 6.0, 1.1, 0x334155, 0xf59e0b);
      addBarrier(8, -22, 6.0, 1.1, 0x334155, 0xf59e0b);

      addLightPole(-22, 24, 0xfde047, 0xf59e0b, 1.5);
      addLightPole(22, -24, 0x38bdf8, 0x60a5fa, 1.5);
      addLightPole(-22, -24, 0xa3e635, 0x84cc16, 1.5);
      addAmbientDust(0x93c5fd, halfX, halfZ);

      STORY_STAGE_SUPPLIES.push(
        { x: -6, z: 17, kind: 'weapon', weaponId: 'smg' },
        { x: 20, z: 18, kind: 'weapon', weaponId: 'rifle' },
        { x: -20, z: -4, kind: 'weapon', weaponId: 'shotgun' },
        { x: 22, z: 22, kind: 'bandage' },
        { x: -19, z: 10, kind: 'ammo' },
        { x: 0, z: -16, kind: 'bandage' },
        { x: 8, z: -12, kind: 'fury' }
      );
    }

    // ==================== FASE 3: OBSERVATÓRIO DA SERRA ====================
    else {
      const half = 28;
      state.storyRoute = true;
      state.arenaBounds = { minX: -half, maxX: half, minZ: -half, maxZ: half };

      scene.background = new THREE.Color(0x0b0e1c);
      scene.fog = new THREE.FogExp2(0x0e1224, 0.02);
      hemiLight.color.setHex(0x6366f1);
      hemiLight.groundColor.setHex(0x131624);
      hemiLight.intensity = 0.76;
      moonLight.color.setHex(0xc4b5fd);
      moonLight.intensity = 0.68;

      addGradientSkyDome(0x1e1b4b, 0x05060f);
      addSkyStarsAndMoon(0xc4b5fd);

      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(half * 2 + 10, half * 2 + 10),
        new THREE.MeshStandardMaterial({ map: textures.military, color: 0x94a3b8, roughness: 0.82 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      worldGroup.add(floor);
      obstacleMeshes.push(floor);

      // Perimeter mountain research wall
      const wallMat = new THREE.MeshStandardMaterial({ map: textures.wall, color: 0x64748b, roughness: 0.85 });
      [
        { x: 0, z: -half - 0.9, w: half * 2 + 2, d: 1.8 },
        { x: 0, z: half + 0.9, w: half * 2 + 2, d: 1.8 },
        { x: -half - 0.9, z: 0, w: 1.8, d: half * 2 + 2 },
        { x: half + 0.9, z: 0, w: 1.8, d: half * 2 + 2 },
      ].forEach((w) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w.w, 6.2, w.d), wallMat);
        m.position.set(w.x, 3.1, w.z);
        worldGroup.add(m);
        obstacleMeshes.push(m);
      });

      // Enterable Observatory Rotunda Hall (North plateau: x: -11..11, z: -26..-10)
      const obsWallMat = new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.65, metalness: 0.25 });
      addSolidBlock(-11, -18, 1.2, 5.2, 16, obsWallMat, 'pillar');
      addSolidBlock(11, -18, 1.2, 5.2, 16, obsWallMat, 'pillar');
      addSolidBlock(-7.5, -10, 7.0, 5.2, 1.2, obsWallMat, 'pillar');
      addSolidBlock(7.5, -10, 7.0, 5.2, 1.2, obsWallMat, 'pillar');
      addSolidBlock(0, -26, 22, 5.2, 1.2, obsWallMat, 'pillar');

      const domeCap = new THREE.Mesh(
        new THREE.SphereGeometry(11.2, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.45),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.4, side: THREE.DoubleSide })
      );
      domeCap.position.set(0, 4.8, -18);
      worldGroup.add(domeCap);

      // Glowing Violet Star-Map Console + Crystal Shard inside the Observatory Dome!
      const consoleBase = new THREE.Mesh(
        new THREE.CylinderGeometry(1.4, 1.8, 1.2, 12),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7 })
      );
      consoleBase.position.set(0, 0.6, -18);
      const starShard = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.75, 0),
        new THREE.MeshBasicMaterial({ color: 0xc084fc })
      );
      starShard.position.set(0, 2.3, -18);
      const domeGlow = new THREE.PointLight(0xa855f7, 2.1, 24, 1.5);
      domeGlow.position.set(0, 3.4, -18);
      worldGroup.add(consoleBase, starShard, domeGlow);
      obstacleBoxes.push({ minX: -1.6, maxX: 1.6, minZ: -19.6, maxZ: -16.4, height: 1.3, kind: 'crate' });

      // Rotating communications radar dish on west wing
      const radarBase = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.4, 10, 8), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 }));
      radarBase.position.set(-20, 5, -16);
      worldGroup.add(radarBase);
      const radarDish = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.6, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0x94a3b8, side: THREE.DoubleSide, metalness: 0.7 }));
      radarDish.position.set(-20, 10.6, -16);
      radarDish.rotation.x = Math.PI * 0.35;
      worldGroup.add(radarDish);
      worldGroup.userData.radarDish = radarDish;

      // Courtyard barriers, solar arrays & supply crates
      const solarMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.2, metalness: 0.8 });
      [[-18, 6], [18, 6], [18, -14]].forEach(([sx, sz]) => {
        addSolidBlock(sx, sz, 4.5, 1.5, 2.6, solarMat, 'crate');
      });
      addBarrier(-7, 6, 6.0, 1.1, 0x334155, 0x38bdf8);
      addBarrier(7, 6, 6.0, 1.1, 0x334155, 0x38bdf8);
      addCrateStack(0, 13, 2.6, 1.7, 2.6, 0xc4b5fd);
      addCar(-16, 18, Math.PI / 2, 0x475569);
      addCar(16, 18, Math.PI / 2, 0x312e81);

      addLightPole(-20, 20, 0xc084fc, 0xa855f7, 1.5);
      addLightPole(20, 20, 0x38bdf8, 0x60a5fa, 1.5);
      addAmbientDust(0xc4b5fd, half, half);

      STORY_STAGE_SUPPLIES.push(
        { x: -9, z: 12, kind: 'weapon', weaponId: 'rifle' },
        { x: 0, z: -14, kind: 'weapon', weaponId: 'launcher' },
        { x: 21, z: -2, kind: 'weapon', weaponId: 'barrett' },
        { x: -6, z: -18, kind: 'bandage' },
        { x: 6, z: -18, kind: 'ammo' },
        { x: -20, z: -4, kind: 'bandage' },
        { x: 19, z: 12, kind: 'adrenaline' }
      );
    }
  }

  function buildBossArena3D() {
    scene.background = new THREE.Color(0x14040a);
    scene.fog = new THREE.FogExp2(0x18050d, 0.023);
    hemiLight.color.setHex(0x9f1239);
    hemiLight.groundColor.setHex(0x1a0912);
    hemiLight.intensity = 0.78;
    moonLight.color.setHex(0xfb7185);
    moonLight.intensity = 0.72;

    while (worldGroup.children.length > 0) {
      worldGroup.remove(worldGroup.children[0]);
    }
    obstacleBoxes = [];
    obstacleMeshes = [];
    STORY_STAGE_SUPPLIES.length = 0;
    if (config.mode === 'story') {
      STORY_STAGE_SUPPLIES.push(
        { x: -9, z: 17, kind: 'weapon', weaponId: 'rifle' },
        { x: 9, z: 17, kind: 'weapon', weaponId: 'minigun' },
        { x: -18, z: 2, kind: 'weapon', weaponId: 'launcher' },
        { x: 0, z: 19, kind: 'bandage' },
        { x: -19, z: -8, kind: 'bandage' },
        { x: 19, z: -8, kind: 'ammo' },
        { x: 18, z: 10, kind: 'ammo' }
      );
    }
    state.storyRoute = false;
    state.arenaBounds = { minX: -BOSS_ARENA_HALF, maxX: BOSS_ARENA_HALF, minZ: -BOSS_ARENA_HALF, maxZ: BOSS_ARENA_HALF };

    addGradientSkyDome(0x280814, 0x0b0206);

    // Obsidian veined floor
    const floorSize = BOSS_ARENA_HALF * 2 + 6;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(floorSize, floorSize),
      new THREE.MeshStandardMaterial({ map: textures.obsidian, roughness: 0.72, metalness: 0.28 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    worldGroup.add(floor);
    obstacleMeshes.push(floor);

    // Glowing blood-rune concentric circles on the floor
    [7, 15, 24].forEach((rad, idx) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(rad - 0.22, rad + 0.22, 64),
        new THREE.MeshBasicMaterial({
          color: idx === 0 ? 0xf43f5e : 0xa855f7,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.45,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      worldGroup.add(ring);
    });

    // Dark crimson outer walls with glowing trim
    const wallH = 7.5;
    const wallT = 2.2;
    const span = BOSS_ARENA_HALF * 2 + wallT;
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1f1024, roughness: 0.78, metalness: 0.25 });
    const trimMat = new THREE.MeshBasicMaterial({ color: 0xe11d48 });

    [
      { x: 0, z: -BOSS_ARENA_HALF - wallT / 2, w: span, d: wallT },
      { x: 0, z: BOSS_ARENA_HALF + wallT / 2, w: span, d: wallT },
      { x: -BOSS_ARENA_HALF - wallT / 2, z: 0, w: wallT, d: span },
      { x: BOSS_ARENA_HALF + wallT / 2, z: 0, w: wallT, d: span },
    ].forEach((w) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w.w, wallH, w.d), wallMat);
      m.position.set(w.x, wallH / 2, w.z);
      m.receiveShadow = true;
      worldGroup.add(m);
      obstacleMeshes.push(m);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(w.w, 0.25, w.d), trimMat);
      trim.position.set(w.x, 1.4, w.z);
      worldGroup.add(trim);
    });

    // 6 Towering Octagonal Fluted Obsidian Pillars + floating rotating rune crystals
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x26172d, roughness: 0.65, metalness: 0.4 });
    const runeMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
    const crystals = [];
    const pillarRadius = 15.5;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const px = Math.cos(ang) * pillarRadius;
      const pz = Math.sin(ang) * pillarRadius;
      const pw = 2.6;
      const ph = 7.0;

      const pillar = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, pw), pillarMat);
      pillar.position.set(px, ph / 2, pz);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      worldGroup.add(pillar);
      obstacleMeshes.push(pillar);

      const band = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.1, 0.28, pw + 0.1), runeMat);
      band.position.set(px, 2.4, pz);
      worldGroup.add(band);

      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.65, 0),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e })
      );
      crystal.position.set(px, ph + 1.1, pz);
      worldGroup.add(crystal);
      crystals.push(crystal);

      const brazierLight = new THREE.PointLight(0xf43f5e, 1.5, 24, 1.65);
      brazierLight.position.set(px, 5.2, pz);
      worldGroup.add(brazierLight);

      obstacleBoxes.push({
        minX: px - pw / 2,
        maxX: px + pw / 2,
        minZ: pz - pw / 2,
        maxZ: pz + pw / 2,
        height: ph,
        kind: 'pillar',
      });
    }

    const dustGeo = new THREE.BufferGeometry();
    const dPts = [];
    for (let i = 0; i < 140; i++) {
      dPts.push(rand(-BOSS_ARENA_HALF, BOSS_ARENA_HALF), rand(0.4, 9.0), rand(-BOSS_ARENA_HALF, BOSS_ARENA_HALF));
    }
    dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dPts, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xf43f5e, size: 0.18, transparent: true, opacity: 0.55 }));
    worldGroup.add(dust);

    worldGroup.userData.radarDish = null;
    worldGroup.userData.crystals = crystals;
    worldGroup.userData.ambientDust = dust;

    // Center crimson skylight
    const centerLight = new THREE.PointLight(0xa855f7, 1.8, 38, 1.5);
    centerLight.position.set(0, 12, 0);
    worldGroup.add(centerLight);
  }

  // ==================== 3D FIRST-PERSON WEAPON VIEWMODELS ====================
  const weaponRig = new THREE.Group();
  camera.add(weaponRig);

  const viewmodels = {};
  let muzzleMesh = null;

  function buildWeaponViewmodels() {
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1b2330, roughness: 0.36, metalness: 0.78 });
    const gunMetal = new THREE.MeshStandardMaterial({ color: 0x3b485c, roughness: 0.28, metalness: 0.85 });
    const chromeMetal = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.92 });
    const polymerMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.82, metalness: 0.15 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c3f16, roughness: 0.78, metalness: 0.05 });
    const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x263244, roughness: 0.85, metalness: 0.08 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd6a37c, roughness: 0.72 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.82, metalness: 0.14 });
    const knuckleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.55 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.85 });
    const shellRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
    const armUpVec = new THREE.Vector3(0, 1, 0);

    function buildArmSide(group, handPos, isRight) {
      const hx = handPos[0];
      const hy = handPos[1];
      const hz = handPos[2];
      const sideSign = isRight ? 1 : -1;

      // Gloved palm + wrapped finger grip + armored knuckle guard + thumb
      const handGroup = new THREE.Group();
      handGroup.position.set(hx, hy, hz);

      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.056, 0.072), gloveMat);
      const fingers = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.056, 10), gloveMat);
      fingers.rotation.z = Math.PI / 2;
      fingers.position.set(-0.004 * sideSign, -0.008, -0.022);

      const knuckles = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.022, 0.026), knuckleMat);
      knuckles.position.set(0.006 * sideSign, 0.024, -0.015);

      const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.048, 8), gloveMat);
      thumb.position.set(-0.026 * sideSign, 0.02, -0.006);
      thumb.rotation.set(-0.55, 0, -0.45 * sideSign);

      handGroup.add(palm, fingers, knuckles, thumb);
      group.add(handGroup);

      // Seamless wrist joint -> tapered forearm -> tactical cuff -> rolled jacket sleeve
      const wristAnchor = new THREE.Vector3(hx + 0.008 * sideSign, hy - 0.01, hz + 0.032);
      const shoulderAnchor = isRight
        ? new THREE.Vector3(hx + 0.14, hy - 0.18, Math.max(0.42, hz + 0.44))
        : new THREE.Vector3(hx - 0.25, hy - 0.2, Math.max(0.42, hz + 0.48));

      const span = shoulderAnchor.clone().sub(wristAnchor);
      const totalLen = span.length();
      const dir = span.clone().normalize();
      const qAlign = new THREE.Quaternion().setFromUnitVectors(armUpVec, dir);

      // Wrist strap + watch on left wrist
      const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.033, 0.028, 12), knuckleMat);
      strap.position.copy(wristAnchor).addScaledVector(dir, 0.014);
      strap.quaternion.copy(qAlign);
      group.add(strap);

      if (!isRight) {
        const watch = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.012), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        watch.position.copy(wristAnchor).addScaledVector(dir, 0.016).add(new THREE.Vector3(0, 0.032, 0));
        group.add(watch);
      }

      // Lower bare/tactical forearm transitioning smoothly into cuff & jacket sleeve
      const lowerLen = Math.min(0.14, totalLen * 0.34);
      const forearmSkin = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.038, lowerLen, 12), skinMat);
      forearmSkin.position.copy(wristAnchor).addScaledVector(dir, 0.02 + lowerLen * 0.5);
      forearmSkin.quaternion.copy(qAlign);
      group.add(forearmSkin);

      const cuffPos = 0.02 + lowerLen;
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.046, 0.035, 12), darkMetal);
      cuff.position.copy(wristAnchor).addScaledVector(dir, cuffPos + 0.015);
      cuff.quaternion.copy(qAlign);
      group.add(cuff);

      const sleeveLen = Math.max(0.14, totalLen - cuffPos - 0.02);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.058, sleeveLen, 12), sleeveMat);
      sleeve.position.copy(wristAnchor).addScaledVector(dir, cuffPos + 0.025 + sleeveLen * 0.5);
      sleeve.quaternion.copy(qAlign);
      group.add(sleeve);
    }

    function addHands(group, rightPos, leftPos = null) {
      buildArmSide(group, rightPos, true);
      if (leftPos) buildArmSide(group, leftPos, false);
    }

    // 1. PISTOLA 9MM TÁTICA
    const pistol = new THREE.Group();
    const pFrame = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.036, 0.31), polymerMat);
    pFrame.position.set(0, -0.005, -0.1);
    const pSlide = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.046, 0.33), gunMetal);
    pSlide.position.set(0, 0.033, -0.105);
    const pSlideTop = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.012, 0.32), darkMetal);
    pSlideTop.position.set(0, 0.058, -0.105);
    const pPort = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.016, 0.075), chromeMetal);
    pPort.position.set(0.002, 0.042, -0.09);
    const pBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.07, 10), chromeMetal);
    pBarrel.rotation.x = Math.PI / 2;
    pBarrel.position.set(0, 0.034, -0.285);
    const pComp = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.044, 0.045), darkMetal);
    pComp.position.set(0, 0.032, -0.29);
    const pGrip = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.145, 0.078), polymerMat);
    pGrip.position.set(0, -0.075, 0.02);
    pGrip.rotation.x = 0.24;
    const pMagBase = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.016, 0.084), chromeMetal);
    pMagBase.position.set(0, -0.145, 0.036);
    pMagBase.rotation.x = 0.24;
    const pGuard = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.038, 0.065), polymerMat);
    pGuard.position.set(0, -0.036, -0.06);
    const pTrigger = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.025, 0.012), chromeMetal);
    pTrigger.position.set(0, -0.028, -0.055);
    pTrigger.rotation.x = -0.35;
    const pLaser = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.026, 0.085), darkMetal);
    pLaser.position.set(0, -0.028, -0.2);
    const pLaserDot = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.01, 0.006), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    pLaserDot.position.set(0, -0.028, -0.245);
    // Tritium Iron Sights (Rear U-notch + Glowing Front Post at y = 0.068)
    const pRearL = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.014), darkMetal);
    pRearL.position.set(-0.013, 0.068, 0.038);
    const pRearR = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.014), darkMetal);
    pRearR.position.set(0.013, 0.068, 0.038);
    const pRearDotL = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.005, 0.004), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    pRearDotL.position.set(-0.013, 0.069, 0.046);
    const pRearDotR = pRearDotL.clone();
    pRearDotR.position.x = 0.013;
    const pFront = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.014, 0.014), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    pFront.position.set(0, 0.068, -0.255);
    addHands(pistol, [0, -0.07, 0.03]);
    pistol.add(
      pFrame, pSlide, pSlideTop, pPort, pBarrel, pComp, pGrip, pMagBase,
      pGuard, pTrigger, pLaser, pLaserDot, pRearL, pRearR, pRearDotL, pRearDotR, pFront
    );
    pistol.userData.muzzlePos = new THREE.Vector3(0, 0.034, -0.33);
    pistol.userData.hipPos = { x: 0.25, y: -0.22, z: -0.46 };
    pistol.userData.adsPos = { x: 0.0, y: -0.068, z: -0.34 };
    pistol.userData.adsFov = 56;
    pistol.userData.hasScope = false;
    viewmodels.pistol = pistol;

    // 2. ESCOPETA 12 DE COMBATE
    const shotgun = new THREE.Group();
    const sReceiver = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.095, 0.28), darkMetal);
    sReceiver.position.set(0, 0.01, -0.02);
    const sBolt = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.032, 0.095), chromeMetal);
    sBolt.position.set(0.032, 0.025, -0.02);
    const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.72, 12), gunMetal);
    sBarrel.rotation.x = Math.PI / 2;
    sBarrel.position.set(0, 0.038, -0.46);
    const sHeatshield = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.028, 0.48), darkMetal);
    sHeatshield.position.set(0, 0.054, -0.38);
    const sTube = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.62, 10), darkMetal);
    sTube.rotation.x = Math.PI / 2;
    sTube.position.set(0, -0.005, -0.42);
    const sClamp = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.068, 0.032), gunMetal);
    sClamp.position.set(0, 0.018, -0.64);
    const sPumpGroup = new THREE.Group();
    const sPump = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.058, 0.22), woodMat);
    sPumpGroup.add(sPump);
    for (let r = -0.08; r <= 0.08; r += 0.04) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.062, 0.014), polymerMat);
      rib.position.z = r;
      sPumpGroup.add(rib);
    }
    sPumpGroup.position.set(0, -0.012, -0.36);
    const sStock = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.105, 0.3), woodMat);
    sStock.position.set(0, -0.035, 0.24);
    sStock.rotation.x = 0.08;
    const sGrip = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.12, 0.068), polymerMat);
    sGrip.position.set(0, -0.068, 0.08);
    sGrip.rotation.x = 0.28;
    // Side-saddle shell holder (4 red 12-gauge shells)
    const sSaddle = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.048, 0.13), polymerMat);
    sSaddle.position.set(-0.04, 0.012, -0.02);
    for (let sh = 0; sh < 4; sh++) {
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.055, 8), shellRedMat);
      shell.position.set(-0.048, 0.014, -0.065 + sh * 0.03);
      const brass = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.014, 8), brassMat);
      brass.position.set(-0.048, -0.012, -0.065 + sh * 0.03);
      shotgun.add(shell, brass);
    }
    // Ghost-ring rear sight + fiber-optic front sight at y = 0.072
    const sRearRing = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.004, 8, 16), darkMetal);
    sRearRing.position.set(0, 0.072, 0.08);
    const sFrontBead = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    sFrontBead.position.set(0, 0.072, -0.78);
    addHands(shotgun, [0, -0.065, 0.08], [0, -0.045, -0.36]);
    shotgun.add(sReceiver, sBolt, sBarrel, sHeatshield, sTube, sClamp, sPumpGroup, sStock, sGrip, sSaddle, sRearRing, sFrontBead);
    shotgun.userData.pumpGroup = sPumpGroup;
    shotgun.userData.muzzlePos = new THREE.Vector3(0, 0.038, -0.84);
    shotgun.userData.hipPos = { x: 0.27, y: -0.24, z: -0.45 };
    shotgun.userData.adsPos = { x: 0.0, y: -0.072, z: -0.34 };
    shotgun.userData.adsFov = 58;
    shotgun.userData.hasScope = false;
    viewmodels.shotgun = shotgun;

    // 3. SUBMETRALHADORA TÁTICA (SMG)
    const smg = new THREE.Group();
    const mUpper = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.068, 0.44), darkMetal);
    mUpper.position.set(0, 0.025, -0.15);
    const mLower = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.046, 0.28), polymerMat);
    mLower.position.set(0, -0.025, -0.07);
    const mRail = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.014, 0.38), gunMetal);
    mRail.position.set(0, 0.064, -0.14);
    const mShroud = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.056, 0.18), gunMetal);
    mShroud.position.set(0, 0.022, -0.38);
    const mSuppressor = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 12), darkMetal);
    mSuppressor.rotation.x = Math.PI / 2;
    mSuppressor.position.set(0, 0.022, -0.54);
    const mSupRing = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.02, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    mSupRing.rotation.x = Math.PI / 2;
    mSupRing.position.set(0, 0.022, -0.46);
    const mGrip = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.13, 0.066), polymerMat);
    mGrip.position.set(0, -0.085, 0.01);
    mGrip.rotation.x = 0.22;
    const mForegrip = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.095, 0.048), polymerMat);
    mForegrip.position.set(0, -0.058, -0.32);
    mForegrip.rotation.x = -0.14;
    const mMag = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.24, 0.055), darkMetal);
    mMag.position.set(0, -0.145, -0.16);
    mMag.rotation.x = -0.16;
    const mStock = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.06, 0.22), gunMetal);
    mStock.position.set(0, 0.005, 0.16);
    const mCharge = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 8), chromeMetal);
    mCharge.rotation.z = Math.PI / 2;
    mCharge.position.set(-0.045, 0.038, -0.22);
    // 3D Holographic Sight centered at y = 0.098
    const mHoloBase = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.016, 0.085), darkMetal);
    mHoloBase.position.set(0, 0.075, -0.1);
    const mHoloL = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.038, 0.072), darkMetal);
    mHoloL.position.set(-0.022, 0.098, -0.1);
    const mHoloR = mHoloL.clone();
    mHoloR.position.x = 0.022;
    const mHoloTop = new THREE.Mesh(new THREE.BoxGeometry(0.051, 0.007, 0.072), darkMetal);
    mHoloTop.position.set(0, 0.118, -0.1);
    const mHoloLens = new THREE.Mesh(
      new THREE.PlaneGeometry(0.038, 0.034),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
    );
    mHoloLens.position.set(0, 0.098, -0.1);
    const mHoloDot = new THREE.Mesh(new THREE.SphereGeometry(0.0032, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    mHoloDot.position.set(0, 0.098, -0.1);
    addHands(smg, [0, -0.075, 0.01], [0, -0.06, -0.32]);
    smg.add(
      mUpper, mLower, mRail, mShroud, mSuppressor, mSupRing, mGrip, mForegrip, mMag,
      mStock, mCharge, mHoloBase, mHoloL, mHoloR, mHoloTop, mHoloLens, mHoloDot
    );
    smg.userData.muzzlePos = new THREE.Vector3(0, 0.022, -0.66);
    smg.userData.hipPos = { x: 0.25, y: -0.22, z: -0.45 };
    smg.userData.adsPos = { x: 0.0, y: -0.098, z: -0.31 };
    smg.userData.adsFov = 50;
    smg.userData.hasScope = false;
    viewmodels.smg = smg;

    // 4. RIFLE TÁTICO (COM MIRA ÓPTICA DE PRECISÃO)
    const rifle = new THREE.Group();
    const rUpper = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.068, 0.34), darkMetal);
    rUpper.position.set(0, 0.024, -0.06);
    const rLower = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.052, 0.26), gunMetal);
    rLower.position.set(0, -0.024, -0.03);
    const rHandguard = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.064, 0.38), darkMetal);
    rHandguard.position.set(0, 0.024, -0.42);
    const rAccentL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.014, 0.32), new THREE.MeshBasicMaterial({ color: 0xa3e635 }));
    rAccentL.position.set(0, 0.024, -0.42);
    const rBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.019, 0.34, 12), gunMetal);
    rBarrel.rotation.x = Math.PI / 2;
    rBarrel.position.set(0, 0.026, -0.74);
    const rMuzzleBrake = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.034, 0.075), chromeMetal);
    rMuzzleBrake.position.set(0, 0.026, -0.92);
    const rMag = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.22, 0.078), polymerMat);
    rMag.position.set(0, -0.135, -0.12);
    rMag.rotation.x = -0.24;
    const rMagStripe = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.022, 0.08), new THREE.MeshBasicMaterial({ color: 0xa3e635 }));
    rMagStripe.position.set(0, -0.18, -0.13);
    rMagStripe.rotation.x = -0.24;
    const rGrip = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.13, 0.068), polymerMat);
    rGrip.position.set(0, -0.082, 0.06);
    rGrip.rotation.x = 0.26;
    const rStock = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.1, 0.28), darkMetal);
    rStock.position.set(0, -0.008, 0.22);
    const rLaserBox = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.032, 0.095), gunMetal);
    rLaserBox.position.set(0.046, 0.026, -0.48);
    // Optical Sniper/ACOG Scope centered at y = 0.108
    const rMount1 = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.035), gunMetal);
    rMount1.position.set(0, 0.072, -0.06);
    const rMount2 = rMount1.clone();
    rMount2.position.z = -0.18;
    const rScopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.26, 14), darkMetal);
    rScopeTube.rotation.x = Math.PI / 2;
    rScopeTube.position.set(0, 0.108, -0.12);
    const rScopeBell = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.025, 0.09, 14), gunMetal);
    rScopeBell.rotation.x = Math.PI / 2;
    rScopeBell.position.set(0, 0.108, -0.26);
    const rScopeLens = new THREE.Mesh(
      new THREE.CircleGeometry(0.021, 14),
      new THREE.MeshBasicMaterial({ color: 0xa3e635, transparent: true, opacity: 0.45 })
    );
    rScopeLens.position.set(0, 0.108, 0.011);
    addHands(rifle, [0, -0.075, 0.06], [0, -0.022, -0.38]);
    rifle.add(
      rUpper, rLower, rHandguard, rAccentL, rBarrel, rMuzzleBrake, rMag, rMagStripe,
      rGrip, rStock, rLaserBox, rMount1, rMount2, rScopeTube, rScopeBell, rScopeLens
    );
    rifle.userData.muzzlePos = new THREE.Vector3(0, 0.026, -0.97);
    rifle.userData.hipPos = { x: 0.27, y: -0.24, z: -0.46 };
    rifle.userData.adsPos = { x: 0.0, y: -0.108, z: -0.22 };
    rifle.userData.adsFov = 36;
    rifle.userData.hasScope = true;
    viewmodels.rifle = rifle;

    // 5. LANÇA-GRANADAS MGL-32
    const launcher = new THREE.Group();
    const lTube = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.56, 16), darkMetal);
    lTube.rotation.x = Math.PI / 2;
    lTube.position.set(0, 0.025, -0.38);
    const lMuzzleCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.055, 16), gunMetal);
    lMuzzleCollar.rotation.x = Math.PI / 2;
    lMuzzleCollar.position.set(0, 0.025, -0.64);
    const lStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.04, 16), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
    lStripe.rotation.x = Math.PI / 2;
    lStripe.position.set(0, 0.025, -0.56);
    const lFrame = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.05, 0.36), gunMetal);
    lFrame.position.set(0, 0.058, -0.14);
    // Rotating 6-chamber grenade drum
    const lDrumGroup = new THREE.Group();
    const lDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.17, 16), darkMetal);
    lDrum.rotation.x = Math.PI / 2;
    lDrumGroup.add(lDrum);
    for (let c = 0; c < 6; c++) {
      const ang = (c / 6) * Math.PI * 2;
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.175, 8), brassMat);
      tip.rotation.x = Math.PI / 2;
      tip.position.set(Math.cos(ang) * 0.055, Math.sin(ang) * 0.055, 0);
      lDrumGroup.add(tip);
    }
    lDrumGroup.position.set(0, -0.015, -0.08);
    const lGrip = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.135, 0.068), polymerMat);
    lGrip.position.set(0, -0.095, 0.07);
    lGrip.rotation.x = 0.24;
    const lForegrip = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.11, 0.05), polymerMat);
    lForegrip.position.set(0, -0.075, -0.38);
    const lStock = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.085, 0.24), gunMetal);
    lStock.position.set(0, -0.01, 0.19);
    // Top Ladder Reflex Sight centered at y = 0.105
    const lSightFrame = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.036, 0.045), darkMetal);
    lSightFrame.position.set(0, 0.102, -0.06);
    const lSightReticle = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.004, 0.004), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
    lSightReticle.position.set(0, 0.105, -0.06);
    addHands(launcher, [0, -0.085, 0.07], [0, -0.075, -0.38]);
    launcher.add(lTube, lMuzzleCollar, lStripe, lFrame, lDrumGroup, lGrip, lForegrip, lStock, lSightFrame, lSightReticle);
    launcher.userData.drumGroup = lDrumGroup;
    launcher.userData.muzzlePos = new THREE.Vector3(0, 0.025, -0.69);
    launcher.userData.hipPos = { x: 0.28, y: -0.25, z: -0.46 };
    launcher.userData.adsPos = { x: 0.0, y: -0.105, z: -0.33 };
    launcher.userData.adsFov = 56;
    launcher.userData.hasScope = false;
    viewmodels.launcher = launcher;

    // 6. BARRETT .50 (SNIPER ANTI-MATERIAL PESADA)
    const barrett = new THREE.Group();
    const bUpper = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.076, 0.48), darkMetal);
    bUpper.position.set(0, 0.028, -0.14);
    const bLower = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.056, 0.36), gunMetal);
    bLower.position.set(0, -0.025, -0.08);
    const bShroud = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.066, 0.38), darkMetal);
    bShroud.position.set(0, 0.028, -0.52);
    const bBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.56, 12), gunMetal);
    bBarrel.rotation.x = Math.PI / 2;
    bBarrel.position.set(0, 0.032, -0.84);
    // Iconic Barrett Arrowhead Dual-Baffle Muzzle Brake
    const bBrake = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.044, 0.11), chromeMetal);
    bBrake.position.set(0, 0.032, -1.14);
    const bBrakeCut = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.02, 0.045), darkMetal);
    bBrakeCut.position.set(0, 0.032, -1.14);
    // Large .50 BMG Magazine with visible brass cartridge tip
    const bMag = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.2, 0.145), darkMetal);
    bMag.position.set(0, -0.135, -0.16);
    bMag.rotation.x = -0.12;
    const bBrassTip = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.018, 0.13), brassMat);
    bBrassTip.position.set(0, -0.04, -0.15);
    // Bipod legs folded forward
    const bBipodL = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.24, 8), chromeMetal);
    bBipodL.rotation.x = Math.PI / 2;
    bBipodL.position.set(-0.042, -0.018, -0.62);
    const bBipodR = bBipodL.clone();
    bBipodR.position.x = 0.042;
    // Carry handle + Heavy buttstock
    const bGrip = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.13, 0.072), polymerMat);
    bGrip.position.set(0, -0.085, 0.05);
    bGrip.rotation.x = 0.24;
    const bStock = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.11, 0.32), darkMetal);
    bStock.position.set(0, 0.0, 0.24);
    const bPad = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.125, 0.03), polymerMat);
    bPad.position.set(0, -0.005, 0.4);
    // Heavy Sniper Scope at y = 0.116
    const bMount1 = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.042, 0.04), gunMetal);
    bMount1.position.set(0, 0.078, -0.08);
    const bMount2 = bMount1.clone();
    bMount2.position.z = -0.24;
    const bScopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.34, 16), darkMetal);
    bScopeTube.rotation.x = Math.PI / 2;
    bScopeTube.position.set(0, 0.116, -0.16);
    const bScopeBell = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.029, 0.11, 16), gunMetal);
    bScopeBell.rotation.x = Math.PI / 2;
    bScopeBell.position.set(0, 0.116, -0.35);
    const bScopeLens = new THREE.Mesh(
      new THREE.CircleGeometry(0.025, 16),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.48 })
    );
    bScopeLens.position.set(0, 0.116, 0.011);
    const bAccent = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.014, 0.28), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    bAccent.position.set(0, 0.03, -0.52);
    addHands(barrett, [0, -0.08, 0.05], [0, -0.02, -0.42]);
    barrett.add(
      bUpper, bLower, bShroud, bBarrel, bBrake, bBrakeCut, bMag, bBrassTip,
      bBipodL, bBipodR, bGrip, bStock, bPad, bMount1, bMount2, bScopeTube, bScopeBell, bScopeLens, bAccent
    );
    barrett.userData.muzzlePos = new THREE.Vector3(0, 0.032, -1.2);
    barrett.userData.hipPos = { x: 0.28, y: -0.25, z: -0.46 };
    barrett.userData.adsPos = { x: 0.0, y: -0.116, z: -0.2 };
    barrett.userData.adsFov = 22;
    barrett.userData.hasScope = true;
    barrett.userData.scopeType = 'barrett';
    viewmodels.barrett = barrett;

    // 7. FACA TÁTICA TANTO REMODELADA
    const knife = new THREE.Group();
    const kAssembly = new THREE.Group();
    kAssembly.rotation.set(0.32, 0.14, -0.22);

    // Dark titanium spine + fuller groove
    const kSpine = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.028, 0.21), darkMetal);
    kSpine.position.set(0, 0.016, -0.17);
    const kFuller = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.007, 0.145), polymerMat);
    kFuller.position.set(0, 0.011, -0.155);

    // Razor chrome lower bevel + angled tanto tip
    const kBelly = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.02, 0.2), chromeMetal);
    kBelly.position.set(0, -0.003, -0.168);
    const kTip = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.075, 4), chromeMetal);
    kTip.rotation.x = -Math.PI / 2;
    kTip.rotation.z = Math.PI / 4;
    kTip.scale.set(0.32, 1.0, 1.1);
    kTip.position.set(0, 0.006, -0.302);

    // Spine serrations (4 teeth)
    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.008, 0.012), gunMetal);
      tooth.position.set(0, 0.032, -0.095 - sIdx * 0.022);
      tooth.rotation.x = 0.45;
      kAssembly.add(tooth);
    }

    // Tactical crossguard + finger choil
    const kGuard = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.068, 0.022), gunMetal);
    kGuard.position.set(0, 0.004, -0.062);
    const kBolster = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.046, 0.026), chromeMetal);
    kBolster.position.set(0, 0.002, -0.04);

    // Contoured grip with tactical ribs + orange accent ring + pommel spike
    const kGrip = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.125), polymerMat);
    kGrip.position.set(0, -0.002, 0.026);
    for (let gIdx = 0; gIdx < 4; gIdx++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.042, 0.009), darkMetal);
      rib.position.set(0, -0.002, -0.012 + gIdx * 0.026);
      kAssembly.add(rib);
    }
    const kRingAccent = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.042, 0.01), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    kRingAccent.position.set(0, -0.002, 0.088);
    const kPommel = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.016, 0.028, 8), chromeMetal);
    kPommel.rotation.x = Math.PI / 2;
    kPommel.position.set(0, -0.002, 0.106);

    kAssembly.add(kSpine, kFuller, kBelly, kTip, kGuard, kBolster, kGrip, kRingAccent, kPommel);
    addHands(knife, [0.006, -0.02, 0.015]);
    knife.add(kAssembly);
    knife.userData.muzzlePos = new THREE.Vector3(0, 0.05, -0.32);
    knife.userData.hipPos = { x: 0.27, y: -0.21, z: -0.39 };
    knife.userData.adsPos = { x: 0.12, y: -0.16, z: -0.34 };
    knife.userData.adsFov = 70;
    knife.userData.hasScope = false;
    viewmodels.knife = knife;

    // 8. MINIGUN M134 ROTATIVA
    const minigun = new THREE.Group();
    const mMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.088, 0.34, 14), darkMetal);
    mMotor.rotation.x = Math.PI / 2;
    mMotor.position.set(0, -0.01, -0.05);
    const mFeed = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.16), gunMetal);
    mFeed.position.set(-0.04, -0.09, -0.04);
    const mDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.17, 14), brassMat);
    mDrum.rotation.z = Math.PI / 2;
    mDrum.position.set(-0.03, -0.18, -0.02);
    const mHandleBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.28), darkMetal);
    mHandleBar.position.set(0, 0.115, -0.18);
    const mHandlePost1 = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.075, 0.028), gunMetal);
    mHandlePost1.position.set(0, 0.075, -0.06);
    const mHandlePost2 = mHandlePost1.clone();
    mHandlePost2.position.z = -0.3;
    const mSpade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.075, 0.06), polymerMat);
    mSpade.position.set(0, 0.04, 0.13);

    const barrelGroup = new THREE.Group();
    barrelGroup.position.set(0, -0.01, -0.22);
    const mBarrelMat = new THREE.MeshStandardMaterial({
      color: 0x7c8ea6,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0xff4500,
      emissiveIntensity: 0,
    });
    const barrelRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.01, 8, 16), chromeMetal);
    barrelRing1.position.z = -0.28;
    const barrelRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.01, 8, 16), darkMetal);
    barrelRing2.position.z = -0.58;
    barrelGroup.add(barrelRing1, barrelRing2);
    for (let b = 0; b < 6; b++) {
      const ang = (b / 6) * Math.PI * 2;
      const br = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.68, 8), mBarrelMat);
      br.rotation.x = Math.PI / 2;
      br.position.set(Math.cos(ang) * 0.044, Math.sin(ang) * 0.044, -0.35);
      barrelGroup.add(br);
    }

    addHands(minigun, [0, 0.02, 0.13], [0, 0.115, -0.22]);
    minigun.add(mMotor, mFeed, mDrum, mHandleBar, mHandlePost1, mHandlePost2, mSpade, barrelGroup);
    minigun.userData.barrelGroup = barrelGroup;
    minigun.userData.barrelMat = mBarrelMat;
    minigun.userData.barrelSpin = 0;
    minigun.userData.muzzlePos = new THREE.Vector3(0, -0.01, -0.94);
    minigun.userData.hipPos = { x: 0.28, y: -0.27, z: -0.44 };
    minigun.userData.adsPos = { x: 0.12, y: -0.19, z: -0.36 };
    minigun.userData.adsFov = 60;
    minigun.userData.hasScope = false;
    viewmodels.minigun = minigun;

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

    weaponRig.position.set(0.25, -0.22, -0.46);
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
  const TEST_MODE_PASSWORD = 'teste2026';

  let config = {
    mode: 'story', // 'story' | 'endless' | 'test'
    startChapter: 0,
    startMap: 0,
    difficulty: 'normal',
    sensitivity: 1.0,
    testUnlocked: false,
  };

  let intentionalUnlock = false;

  const state = {
    screen: 'menu', // 'menu' | 'book' | 'playing' | 'paused' | 'shop' | 'gameover'
    testMode: false,
    shopReturnScreen: 'playing',
    time: 0,
    wave: 1,
    waveTimer: 0,
    waveState: 'spawning', // 'spawning' | 'intermission' | 'portal_wait' | 'boss_fight' | 'portal_return'
    storyChapter: 0,
    storyWave: 0,
    bookPage: 0,
    bookEpilogue: false,
    mapIndex: 0,
    inBossArena: false,
    storyRoute: false,
    arenaBounds: { minX: -ARENA_HALF, maxX: ARENA_HALF, minZ: -ARENA_HALF, maxZ: ARENA_HALF },
    storyCheckpoint: null,
    portal: null,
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
    bandages: 0,
    bandageCooldown: 0,
    storyFirearms: [],
    lastFirearmId: null,
    nearbyWeaponPickup: null,
    lastAmmoPromptAt: -10,
    upgrades: { maxHp: 0, damage: 0, speed: 0, reload: 0 },
    unlockedWeapons: new Set(['pistol', 'knife']),
    sharedAmmo: { pistol: 0, shotgun: 0, smg: 0, rifle: 0, launcher: 0, barrett: 0, minigun: 0 },
    buffs: { fury: 0, adrenaline: 0 },
    climbTarget: null,
    climbQte: {
      active: false,
      box: null,
      step: 1,
      totalSteps: 2,
      misses: 0,
      maxMisses: 2,
      cursor: 0,
      dir: 1,
      speed: 1.45,
      zoneStart: 0.35,
      zoneWidth: 0.26,
      startY: 0,
      targetY: 0,
      flashTimer: 0,
    },
    player: {
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      onGround: true,
      coyoteTimer: 0,
      jumpBuffer: 0,
      autoSprint: false,
      wTapSprint: false,
      lastWPressAt: -1000,
      crouching: false,
      slideTimer: 0,
      slideCooldown: 0,
      bhopGrace: 0,
      eyeOffset: 0,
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
      adsAlpha: 0,
      adsToggle: false,
      bobPhase: 0,
      recoilZ: 0,
      recoilPitch: 0,
      muzzleTimer: 0,
      meleeAnim: 0,
      minigunHeat: 0,
      minigunOverheated: false,
      overheatAudioCooldown: 0,
      shake: 0,
    },
    zombies: [],
    projectiles: [],   // rockets, enemy acid
    grenades3D: [],
    turrets: [],
    pickups: [],
    tracers: [],
    particles: [],
    debris: [],
    tempLights: [],
  };

  const keys = {};
  let shiftDown = false;
  const mouse = { left: false, right: false };
  const raycaster = new THREE.Raycaster();

  // ==================== MULTIPLAYER RUNTIME STATE ====================
  const mpClient = window.mpClient;
  const mp = {
    active: false,
    mode: 'endless', // 'story' | 'endless' | 'test' | 'pvp_ffa' | 'pvp_tdm' | 'pvp_zombies'
    remotePlayers: new Map(), // id -> remote player record
    zombiesByNetId: new Map(), // netId -> zombie
    nextNetId: 1,
    stateSendTimer: 0,
    zSyncTimer: 0,
    pvpPickupTimer: 0,
    downed: false,
    bleedTimer: 0,
    spectating: false,
    respawnTimer: 0,
    reviveTargetId: null,
    reviveProgress: 0,
    lastAttacker: null,
    chatOpen: false,
    scoreboardOpen: false,
    isHost() {
      return !!(this.active && mpClient && mpClient.isHost);
    },
    isClientOnly() {
      return !!(this.active && mpClient && !mpClient.isHost);
    },
    isCoop() {
      return this.active && (this.mode === 'story' || this.mode === 'endless' || this.mode === 'test');
    },
    isPvp() {
      return this.active && (this.mode === 'pvp_ffa' || this.mode === 'pvp_tdm' || this.mode === 'pvp_zombies');
    },
    hasZombies() {
      return !this.active || (this.mode !== 'pvp_ffa' && this.mode !== 'pvp_tdm');
    },
  };

  // ==================== RECORDS ====================
  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { bestScore: 0, bestWave: 0, totalKills: 0 };
  }

  function saveRecords(score, wave, kills) {
    if (state.testMode) return false;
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

  function loadUnlockedStoryChapter() {
    try {
      const val = Number(localStorage.getItem(STORY_STORAGE_KEY));
      if (!Number.isNaN(val)) return clamp(val, 0, STORY_CHAPTERS.length - 1);
    } catch (_) {}
    return 0;
  }

  function unlockStoryChapter(idx) {
    const cur = loadUnlockedStoryChapter();
    if (idx > cur) {
      try {
        localStorage.setItem(STORY_STORAGE_KEY, String(clamp(idx, 0, STORY_CHAPTERS.length - 1)));
      } catch (_) {}
    }
    renderChapterPicker();
  }

  function loadStoryStars() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORY_STARS_KEY) || '{}');
      return typeof raw === 'object' && raw ? raw : {};
    } catch (_) {
      return {};
    }
  }

  function saveStoryStars(chapterIdx, stars) {
    const map = loadStoryStars();
    map[chapterIdx] = Math.max(map[chapterIdx] || 0, clamp(stars, 1, 3));
    try {
      localStorage.setItem(STORY_STARS_KEY, JSON.stringify(map));
    } catch (_) {}
    renderChapterPicker();
  }

  function renderChapterPicker() {
    if (!ui.chapterPicker) return;
    const unlockedMax = loadUnlockedStoryChapter();
    if (config.startChapter > unlockedMax) config.startChapter = unlockedMax;

    ui.chapterPicker.classList.toggle('hidden', config.mode !== 'story');
    if (ui.mapPicker) ui.mapPicker.classList.toggle('hidden', config.mode !== 'endless');
    if (ui.testAuthBox) ui.testAuthBox.classList.toggle('hidden', config.mode !== 'test');

    if (config.mode === 'story') {
      ui.btnStart.textContent = `📖 ABRIR LIVRO (CAPÍTULO ${STORY_CHAPTERS[config.startChapter].roman})`;
    } else if (config.mode === 'test') {
      ui.btnStart.textContent = '🧪 INICIAR MODO TESTE ($∞)';
    } else {
      ui.btnStart.textContent = `▶ INICIAR EM ${(MAP_NAMES[config.startMap] || MAP_NAMES[0]).toUpperCase()}`;
    }

    if (ui.mapPicker) {
      ui.mapPicker.innerHTML = '';
      const mapIcons = ['🏙️', '🏭', '🪖'];
      MAP_NAMES.forEach((mName, idx) => {
        const btn = document.createElement('button');
        btn.className = 'chap-pill' + (config.startMap === idx ? ' active' : '');
        btn.innerHTML = `<strong>${mapIcons[idx] || '🗺️'} MAPA ${idx + 1}</strong><span>${mName}</span>`;
        btn.addEventListener('click', () => {
          config.startMap = idx;
          if (state.screen === 'menu') buildArena3D(idx);
          renderChapterPicker();
        });
        ui.mapPicker.appendChild(btn);
      });
    }

    ui.chapterPicker.innerHTML = '';
    const starsMap = loadStoryStars();
    STORY_CHAPTERS.forEach((ch, idx) => {
      const locked = idx > unlockedMax;
      const earned = starsMap[idx] || 0;
      const starStr = earned > 0 ? ' ' + '★'.repeat(earned) + '☆'.repeat(3 - earned) : '';
      const btn = document.createElement('button');
      btn.className = 'chap-pill' + (config.startChapter === idx ? ' active' : '');
      btn.disabled = locked;
      btn.innerHTML = `<strong>FASE ${idx + 1}${starStr}</strong><span>${locked ? '🔒 Bloqueado' : ch.shortName}</span>`;
      if (!locked) {
        btn.addEventListener('click', () => {
          config.startChapter = idx;
          renderChapterPicker();
        });
      }
      ui.chapterPicker.appendChild(btn);
    });
  }

  // ==================== HELPERS ====================
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const randInt = (min, max) => Math.floor(rand(min, max + 1));

  function getCurrentWeapon() {
    return WEAPONS[state.player.weaponIndex] || WEAPONS[0];
  }

  function isWeaponInfinite(w) {
    if (!w) return false;
    if (w.melee) return true;
    return config.mode !== 'story' && !!w.infinite;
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

  function getArenaHalf() {
    return state.inBossArena ? BOSS_ARENA_HALF : ARENA_HALF;
  }

  function getGroundHeightAt(x, z, radius, prevY) {
    let ground = 0;
    const r = radius * 0.72;
    for (const b of obstacleBoxes) {
      if (prevY < b.height - 0.36) continue;
      const closestX = clamp(x, b.minX, b.maxX);
      const closestZ = clamp(z, b.minZ, b.maxZ);
      const dx = x - closestX;
      const dz = z - closestZ;
      if (dx * dx + dz * dz < r * r) {
        ground = Math.max(ground, b.height);
      }
    }
    return ground;
  }

  /**
   * Returns the lowest climbable obstacle (crates, cars, barriers, or containers from a step)
   * currently within climb reach horizontally and up to 2.35m above footY.
   */
  function getBlockingClimbableObstacle(ent, footY) {
    let best = null;
    const checkR = ent.radius + 0.24;
    for (const b of obstacleBoxes) {
      if (b.height <= footY + 0.12 || b.height - footY > 2.35) continue;
      const closestX = clamp(ent.x, b.minX, b.maxX);
      const closestZ = clamp(ent.z, b.minZ, b.maxZ);
      const dx = ent.x - closestX;
      const dz = ent.z - closestZ;
      if (dx * dx + dz * dz < checkR * checkR) {
        if (!best || b.height < best.height) best = b;
      }
    }
    return best;
  }

  function findHighClimbTarget(ent) {
    const fwdX = -Math.sin(ent.yaw);
    const fwdZ = -Math.cos(ent.yaw);
    const reach = ent.radius + 0.95;
    let best = null;
    let bestD2 = Infinity;

    for (const b of obstacleBoxes) {
      if (b.height <= 2.15 || b.height > 8.0 || ent.y >= b.height - 0.45) continue;
      const cx = clamp(ent.x, b.minX, b.maxX);
      const cz = clamp(ent.z, b.minZ, b.maxZ);
      const dx = cx - ent.x;
      const dz = cz - ent.z;
      const d2 = dx * dx + dz * dz;
      if (d2 > reach * reach) continue;

      const dist = Math.sqrt(d2);
      if (dist > 0.05) {
        const dot = (dx / dist) * fwdX + (dz / dist) * fwdZ;
        if (dot < 0.2) continue;
      }
      if (d2 < bestD2) {
        bestD2 = d2;
        best = b;
      }
    }
    return best;
  }

  function resetClimbQte() {
    const q = state.climbQte;
    q.active = false;
    q.box = null;
    q.flashTimer = 0;
    if (ui.climbQte) {
      ui.climbQte.classList.add('hidden');
      ui.climbQte.classList.remove('qte-error', 'qte-success');
    }
  }

  function startClimbQte(box) {
    if (!box) return;
    const p = state.player;
    const q = state.climbQte;
    q.active = true;
    q.box = box;
    q.step = 1;
    q.totalSteps = box.height >= 4.5 ? 3 : 2;
    q.misses = 0;
    q.cursor = 0.06;
    q.dir = 1;
    q.speed = 1.42;
    q.zoneWidth = box.height >= 4.5 ? 0.22 : 0.27;
    q.zoneStart = rand(0.22, 0.92 - q.zoneWidth);
    q.startY = p.y;
    q.targetY = p.y;
    q.flashTimer = 0;

    p.vx = 0;
    p.vy = 0;
    p.vz = 0;
    p.onGround = false;
    p.reloading = false;
    p.adsToggle = false;
    mouse.left = false;
    window.soundEngine.playClimbGrab(0);

    ui.climbPrompt.classList.add('hidden');
    ui.climbQte.classList.remove('hidden', 'qte-error', 'qte-success');
  }

  function handleClimbQteClick() {
    const q = state.climbQte;
    const p = state.player;
    if (!q.active || !q.box) return;

    const hit = q.cursor >= q.zoneStart - 0.015 && q.cursor <= q.zoneStart + q.zoneWidth + 0.015;
    if (hit) {
      window.soundEngine.playClimbGrab(q.step);
      p.shake = Math.max(p.shake, 0.09);
      ui.climbQte.classList.remove('qte-error');
      ui.climbQte.classList.add('qte-success');
      q.flashTimer = 0.22;

      if (q.step >= q.totalSteps) {
        // Mantle cleanly onto the top of the tall object
        const b = q.box;
        p.y = b.height + 0.04;
        p.vy = 0;
        p.onGround = true;
        const padX = Math.min(0.42, (b.maxX - b.minX) * 0.35);
        const padZ = Math.min(0.42, (b.maxZ - b.minZ) * 0.35);
        p.x = clamp(p.x, b.minX + padX, b.maxX - padX);
        p.z = clamp(p.z, b.minZ + padZ, b.maxZ - padZ);
        p.stamina = Math.min(100, p.stamina + 30);
        resetClimbQte();
        pushFeed('🧗 ESCALADA CONCLUÍDA!', '#38bdf8');
      } else {
        q.step++;
        q.targetY = q.startY + ((q.step - 1) / q.totalSteps) * (q.box.height - q.startY);
        q.speed = 1.42 + q.step * 0.16;
        q.zoneStart = rand(0.18, 0.94 - q.zoneWidth);
      }
    } else {
      q.misses++;
      window.soundEngine.playClimbFail();
      p.shake = Math.max(p.shake, 0.16);
      ui.climbQte.classList.remove('qte-success');
      ui.climbQte.classList.add('qte-error');
      q.flashTimer = 0.26;
      if (q.misses >= q.maxMisses) {
        pushFeed('⚠️ ESCORREGOU NA ESCALADA!', '#ef4444');
        resetClimbQte();
      }
    }
  }

  function resolveXZObstacles(ent, footY = 0) {
    let collided = false;
    const isPlayer = ent === state.player;
    for (const b of obstacleBoxes) {
      if (footY >= b.height - 0.22) continue;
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
          if (m === left) { ent.x = b.minX - ent.radius; if (isPlayer && ent.vx > 0) ent.vx = 0; }
          else if (m === right) { ent.x = b.maxX + ent.radius; if (isPlayer && ent.vx < 0) ent.vx = 0; }
          else if (m === front) { ent.z = b.minZ - ent.radius; if (isPlayer && ent.vz > 0) ent.vz = 0; }
          else { ent.z = b.maxZ + ent.radius; if (isPlayer && ent.vz < 0) ent.vz = 0; }
        } else {
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const nz = dz / d;
          const push = ent.radius - d;
          ent.x += nx * push;
          ent.z += nz * push;
          if (isPlayer) {
            const dot = ent.vx * nx + ent.vz * nz;
            if (dot < 0) {
              ent.vx -= nx * dot;
              ent.vz -= nz * dot;
            }
          }
        }
      }
    }
    const b = state.arenaBounds || { minX: -getArenaHalf(), maxX: getArenaHalf(), minZ: -getArenaHalf(), maxZ: getArenaHalf() };
    const minX = b.minX + ent.radius;
    const maxX = b.maxX - ent.radius;
    const minZ = b.minZ + ent.radius;
    const maxZ = b.maxZ - ent.radius;
    if (ent.x < minX) { ent.x = minX; if (isPlayer && ent.vx < 0) ent.vx = 0; }
    if (ent.x > maxX) { ent.x = maxX; if (isPlayer && ent.vx > 0) ent.vx = 0; }
    if (ent.z < minZ) { ent.z = minZ; if (isPlayer && ent.vz < 0) ent.vz = 0; }
    if (ent.z > maxZ) { ent.z = maxZ; if (isPlayer && ent.vz > 0) ent.vz = 0; }
    return collided;
  }

  function clearDynamicObjects() {
    while (dynamicGroup.children.length > 0) {
      dynamicGroup.remove(dynamicGroup.children[0]);
    }
    mp.zombiesByNetId.clear();
    state.portal = null;
    state.storyCheckpoint = null;
    state.zombies = [];
    state.projectiles = [];
    state.grenades3D = [];
    state.turrets = [];
    state.pickups = [];
    state.tracers = [];
    state.particles = [];
    state.debris = [];
    state.tempLights = [];
  }

  function getZombieEvolution(isBoss = false) {
    let score = 0;
    if (config.mode === 'story') {
      score = state.storyChapter * 1.15 + state.storyWave * 0.35 + Math.min(1.6, state.time / 150);
    } else {
      score = (state.wave - 1) * 0.4 + Math.min(2.6, state.time / 120);
    }
    const tier = score >= 3.2 ? 4 : (score >= 2.1 ? 3 : (score >= 1.0 ? 2 : 1));
    const hpMult = 1 + score * 0.36;
    const speedMult = 1 + Math.min(0.45, score * 0.085);
    const dmgMult = 1 + Math.min(1.25, score * 0.21);
    const scaleMult = isBoss ? 1 : 1 + Math.min(0.15, score * 0.032);
    return { score, tier, hpMult, speedMult, dmgMult, scaleMult };
  }

  // ==================== 3D ZOMBIE MESH BUILDER ====================
  function createZombieMesh(def) {
    const group = new THREE.Group();
    const s = def.scale;
    const tier = def.evoTier || 1;
    const eyeHex = !def.isBoss && tier >= 4 ? 0xff2e63 : (!def.isBoss && tier === 3 ? 0xe879f9 : def.eyeColor);

    const skinMat = new THREE.MeshStandardMaterial({ color: def.skinColor, roughness: 0.85 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: def.shirtColor, roughness: 0.9 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: def.pantsColor, roughness: 0.9 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: eyeHex });
    const stumpMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.7 });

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

    // Bloody stumps (hidden until limb is shot off)
    const leftArmStump = new THREE.Mesh(new THREE.BoxGeometry(0.16 * s, 0.16 * s, 0.14 * s), stumpMat);
    leftArmStump.position.set(-(torsoW * 0.5 + 0.05 * s), 1.3 * s, 0.06 * s);
    leftArmStump.visible = false;

    const rightArmStump = new THREE.Mesh(new THREE.BoxGeometry(0.16 * s, 0.16 * s, 0.14 * s), stumpMat);
    rightArmStump.position.set(torsoW * 0.5 + 0.05 * s, 1.3 * s, 0.06 * s);
    rightArmStump.visible = false;

    const leftLegStump = new THREE.Mesh(new THREE.BoxGeometry(0.2 * s, 0.18 * s, 0.2 * s), stumpMat);
    leftLegStump.position.set(-0.18 * s, 0.65 * s, 0);
    leftLegStump.visible = false;

    const rightLegStump = new THREE.Mesh(new THREE.BoxGeometry(0.2 * s, 0.18 * s, 0.2 * s), stumpMat);
    rightLegStump.position.set(0.18 * s, 0.65 * s, 0);
    rightLegStump.visible = false;

    const headStump = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.16 * s, 0.16 * s, 8), stumpMat);
    headStump.position.set(0, 1.5 * s, 0);
    headStump.visible = false;

    group.add(leftArmStump, rightArmStump, leftLegStump, rightLegStump, headStump);

    // Glowing eyes facing +Z
    const eyeGeo = new THREE.BoxGeometry(0.09 * s, 0.06 * s, 0.04 * s);
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(-0.11 * s, 0.04 * s, 0.23 * s);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(0.11 * s, 0.04 * s, 0.23 * s);
    head.add(eyeL, eyeR);

    // Boss crown/horns & pulsing aura ring
    let bossAura = null;
    if (def.isBoss) {
      const hornMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x881337, roughness: 0.4 });
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.48 * s, 6), hornMat);
      hornL.position.set(-0.18 * s, 0.36 * s, 0);
      hornL.rotation.z = 0.28;
      const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.48 * s, 6), hornMat);
      hornR.position.set(0.18 * s, 0.36 * s, 0);
      hornR.rotation.z = -0.28;
      head.add(hornL, hornR);

      bossAura = new THREE.Mesh(
        new THREE.RingGeometry(def.radius * 0.9, def.radius * 1.25, 32),
        new THREE.MeshBasicMaterial({ color: 0xa855f7, side: THREE.DoubleSide, transparent: true, opacity: 0.6 })
      );
      bossAura.rotation.x = -Math.PI / 2;
      bossAura.position.y = 0.05;
      group.add(bossAura);
    }

    // Evolved comet mutation crystals & shoulder plates (Tier 2+)
    if (!def.isBoss && tier >= 2) {
      const armorCol = tier >= 4 ? 0x581c87 : (tier === 3 ? 0x3b0764 : 0x475569);
      const armorMat = new THREE.MeshStandardMaterial({ color: armorCol, roughness: 0.5, metalness: 0.35 });
      const padL = new THREE.Mesh(new THREE.BoxGeometry(0.28 * s, 0.2 * s, 0.34 * s), armorMat);
      padL.position.set(-(torsoW * 0.5 + 0.1 * s), 1.44 * s, 0.02 * s);
      const padR = padL.clone();
      padR.position.x = torsoW * 0.5 + 0.1 * s;
      group.add(padL, padR);

      if (tier >= 3) {
        const shardCol = tier >= 4 ? 0xf43f5e : 0xa855f7;
        const shardMat = new THREE.MeshStandardMaterial({
          color: shardCol,
          emissive: shardCol,
          emissiveIntensity: tier >= 4 ? 0.8 : 0.55,
          roughness: 0.25,
        });
        const spine1 = new THREE.Mesh(new THREE.BoxGeometry(0.14 * s, 0.34 * s, 0.14 * s), shardMat);
        spine1.position.set(0, 1.38 * s, -0.22 * s);
        spine1.rotation.x = -0.35;
        group.add(spine1);
        if (tier >= 4) {
          const spine2 = new THREE.Mesh(new THREE.BoxGeometry(0.12 * s, 0.28 * s, 0.12 * s), shardMat);
          spine2.position.set(-0.16 * s, 1.24 * s, -0.22 * s);
          spine2.rotation.set(-0.3, 0, 0.28);
          const spine3 = spine2.clone();
          spine3.position.x = 0.16 * s;
          spine3.rotation.z = -0.28;
          group.add(spine2, spine3);
        }
      }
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
      parts: { leftLeg, rightLeg, leftArm, rightArm, torso, head, bossAura },
      stumps: { leftArm: leftArmStump, rightArm: rightArmStump, leftLeg: leftLegStump, rightLeg: rightLegStump, head: headStump },
      hitMeshes: [head, torso, leftArm, rightArm, leftLeg, rightLeg],
      materials: [skinMat, shirtMat],
      colors: { skin: def.skinColor, shirt: def.shirtColor, pants: def.pantsColor, eye: eyeHex },
    };
  }

  // ==================== START / RESET GAME ====================
  function resetPlayerAndRun(startingCash = 60) {
    const isStory = config.mode === 'story';
    state.inBossArena = false;
    state.mapIndex = 0;
    state.time = 0;
    state.wave = 1;
    state.waveTimer = 0;
    state.waveState = 'spawning';
    state.zombiesToSpawn = [];
    state.spawnCooldown = 0.5;
    state.score = 0;
    state.cash = startingCash;
    state.kills = 0;
    state.headshots = 0;
    state.combo = 0;
    state.comboTimer = 0;
    state.hurtFlash = 0;
    state.hitmarkerTimer = 0;
    state.grenades = isStory ? 1 : 2;
    state.turretStock = 0;
    state.bandages = isStory ? 1 : 0;
    state.bandageCooldown = 0;
    state.storyFirearms = [];
    state.lastFirearmId = null;
    state.nearbyWeaponPickup = null;
    state.lastAmmoPromptAt = -10;
    state.upgrades = { maxHp: 0, damage: 0, speed: 0, reload: 0 };
    state.unlockedWeapons = isStory ? new Set(['knife']) : new Set(['pistol', 'knife']);
    state.sharedAmmo = { pistol: 0, shotgun: 0, smg: 0, rifle: 0, launcher: 0, barrett: 0, minigun: 0 };
    state.buffs = { fury: 0, adrenaline: 0 };
    state.climbTarget = null;
    resetClimbQte();
    if (ui.climbPrompt) ui.climbPrompt.classList.add('hidden');
    if (ui.weaponPrompt) ui.weaponPrompt.classList.add('hidden');

    const p = state.player;
    p.x = 0;
    p.y = 0;
    p.z = 0;
    p.vx = 0;
    p.vy = 0;
    p.vz = 0;
    p.onGround = true;
    p.coyoteTimer = 0;
    p.jumpBuffer = 0;
    p.wTapSprint = false;
    p.crouching = false;
    p.slideTimer = 0;
    p.slideCooldown = 0;
    p.bhopGrace = 0;
    p.eyeOffset = 0;
    p.yaw = 0;
    p.pitch = 0;
    p.hp = 100;
    p.maxHp = 100;
    p.stamina = 100;
    const knifeIdx = Math.max(0, WEAPONS.findIndex((w) => w.id === 'knife'));
    p.weaponIndex = isStory ? knifeIdx : 0;
    p.fireCooldown = 0;
    p.reloading = false;
    p.invulnTimer = 0.5;
    p.flashlightOn = !isStory;
    p.ads = false;
    p.adsAlpha = 0;
    p.adsToggle = false;
    p.recoilZ = 0;
    p.recoilPitch = 0;
    p.muzzleTimer = 0;
    p.meleeAnim = 0;
    p.minigunHeat = 0;
    p.minigunOverheated = false;
    p.overheatAudioCooldown = 0;
    p.shake = 0;
    WEAPONS.forEach((w) => {
      p.mags[w.id] = w.magSize;
    });

    syncFlashlight();
    weaponRig.visible = true;
    showActiveViewmodel();
  }

  function validateTestModePassword() {
    if (config.testUnlocked) return true;
    const typed = ui.testPassInput ? ui.testPassInput.value.trim() : '';
    if (typed === TEST_MODE_PASSWORD) {
      config.testUnlocked = true;
      if (ui.testPassMsg) {
        ui.testPassMsg.textContent = '✅ Senha aceita! Modo Teste liberado com dinheiro infinito.';
        ui.testPassMsg.className = 'test-pass-msg ok';
      }
      return true;
    }
    if (ui.testPassMsg) {
      ui.testPassMsg.textContent = '❌ Senha incorreta! Digite a senha correta para acessar.';
      ui.testPassMsg.className = 'test-pass-msg err';
    }
    if (ui.testPassInput) ui.testPassInput.focus();
    return false;
  }

  function startNewGame() {
    window.soundEngine.init();
    if (config.mode === 'story') {
      state.testMode = false;
      startStoryCampaign(config.startChapter);
      return;
    }

    if (config.mode === 'test') {
      if (!validateTestModePassword()) return;
      state.testMode = true;
    } else {
      state.testMode = false;
    }

    clearDynamicObjects();
    resetPlayerAndRun(state.testMode ? 9999999 : 60);
    state.mapIndex = config.mode === 'endless' ? config.startMap : 0;
    buildArena3D(state.mapIndex);

    ui.startScreen.classList.add('hidden');
    ui.storybookModal.classList.add('hidden');
    ui.pauseModal.classList.add('hidden');
    ui.shopModal.classList.add('hidden');
    ui.gameoverModal.classList.add('hidden');
    ui.hud.classList.remove('hidden');
    ui.crosshair.classList.remove('hidden');
    ui.adsScope.classList.add('hidden');
    ui.bossBarContainer.classList.add('hidden');
    ui.portalPrompt.classList.add('hidden');

    state.screen = 'playing';
    renderWeaponSlots();
    startWave(1);
    updateHUD();
    requestLock();
  }

  // ==================== STORY MODE & OPEN BOOK ====================
  function startStoryCampaign(startChap = 0) {
    clearDynamicObjects();
    const chap = STORY_CHAPTERS[startChap] || STORY_CHAPTERS[0];
    resetPlayerAndRun(chap.startCash);
    state.storyChapter = startChap;
    state.storyWave = 0;
    state.bookEpilogue = false;

    if (chap.inBossArena) buildBossArena3D();
    else buildStoryRoute3D(startChap);

    ui.startScreen.classList.add('hidden');
    ui.pauseModal.classList.add('hidden');
    ui.shopModal.classList.add('hidden');
    ui.gameoverModal.classList.add('hidden');
    ui.hud.classList.add('hidden');
    ui.crosshair.classList.add('hidden');
    ui.adsScope.classList.add('hidden');

    openStoryBook(startChap, false);
  }

  function openStoryBook(chapterIdx, isEpilogue = false) {
    releaseLock();
    mouse.left = false;
    mouse.right = false;
    state.player.adsToggle = false;
    state.screen = 'book';
    state.bookEpilogue = isEpilogue;
    state.bookPage = 0;
    if (!isEpilogue) state.storyChapter = chapterIdx;

    ui.hud.classList.add('hidden');
    ui.crosshair.classList.add('hidden');
    ui.adsScope.classList.add('hidden');
    ui.portalPrompt.classList.add('hidden');
    ui.storybookModal.classList.remove('hidden');
    window.soundEngine.playPageFlip();
    renderStoryBookPage();
  }

  function renderStoryBookPage() {
    const data = state.bookEpilogue ? STORY_EPILOGUE : STORY_CHAPTERS[state.storyChapter];
    const totalPages = data.pages.length;
    state.bookPage = clamp(state.bookPage, 0, totalPages - 1);

    ui.bookChapterTag.textContent = data.tag;
    ui.bookTitle.textContent = data.title;
    ui.bookLocation.textContent = data.location;
    ui.bookIllusIcon.textContent = data.icon;
    ui.bookIllusCaption.textContent = data.caption;
    ui.bookObjective.textContent = data.objective;

    ui.bookIllustration.className = 'book-illustration' + (data.theme ? ` ${data.theme}` : '');

    const paragraphs = data.pages[state.bookPage] || [];
    ui.bookStoryText.innerHTML = paragraphs.map((txt) => `<p>${txt}</p>`).join('');

    const baseNum = state.bookEpilogue
      ? STORY_CHAPTERS.length * 2 + 1
      : state.storyChapter * 2 + state.bookPage + 1;
    ui.bookPageLeftNum.textContent = `Pág. ${baseNum}`;
    ui.bookPageRightNum.textContent = `Pág. ${baseNum + 1}`;

    ui.btnBookPrev.classList.toggle('hidden', state.bookPage <= 0);
    ui.btnBookNext.classList.toggle('hidden', state.bookPage >= totalPages - 1);

    if (state.bookEpilogue) {
      ui.bookVictoryStats.classList.remove('hidden');
      ui.vicScore.textContent = state.score.toLocaleString('pt-BR');
      ui.vicKills.textContent = state.kills;
      ui.vicHs.textContent = state.headshots;
      const mins = String(Math.floor(state.time / 60)).padStart(2, '0');
      const secs = String(Math.floor(state.time % 60)).padStart(2, '0');
      ui.vicTime.textContent = `${mins}:${secs}`;
      ui.btnBookShop.classList.add('hidden');
      ui.btnBookPlay.textContent = '♾️ CONTINUAR NO MODO INFINITO';
    } else {
      ui.bookVictoryStats.classList.add('hidden');
      const showShopBtn = config.mode !== 'story' && state.cash >= 75;
      ui.btnBookShop.classList.toggle('hidden', !showShopBtn);
      const isLastPage = state.bookPage === totalPages - 1;
      ui.btnBookPlay.textContent = isLastPage
        ? (data.inBossArena ? '⚔️ ENFRENTAR O SOBERANO' : `⚔️ INICIAR CAPÍTULO ${data.roman}`)
        : '⚔️ PULAR LEITURA E JOGAR';
    }

    ui.bookSpread.classList.remove('turning');
    void ui.bookSpread.offsetWidth;
    ui.bookSpread.classList.add('turning');
  }

  function launchCurrentStoryChapter(fromNet = false) {
    if (mp.active && !fromNet && !mp.isHost()) {
      mpClient.send({ type: 'book_action', action: 'launch' });
      pushFeed('📖 Solicitando ao Host iniciar o capítulo...', '#7dd3fc');
      return;
    }
    if (mp.active && mp.isHost() && !fromNet) {
      mpClient.send({
        type: 'story_event',
        action: 'launch',
        chapter: state.storyChapter,
        epilogue: state.bookEpilogue,
      });
    }
    if (state.bookEpilogue) {
      // Switch seamlessly into Endless Mode with current gear!
      config.mode = 'endless';
      if (!state.unlockedWeapons.has('pistol')) state.unlockedWeapons.add('pistol');
      document.querySelectorAll('#mode-selector .seg-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.mode === 'endless');
      });
      renderChapterPicker();
      ui.storybookModal.classList.add('hidden');
      clearDynamicObjects();
      state.inBossArena = false;
      state.mapIndex = 0;
      buildArena3D(0);
      const p = state.player;
      p.x = 0; p.y = 0; p.z = 0; p.vx = 0; p.vy = 0; p.vz = 0; p.onGround = true; p.yaw = 0; p.pitch = 0;
      p.hp = p.maxHp;
      ui.hud.classList.remove('hidden');
      ui.crosshair.classList.remove('hidden');
      state.screen = 'playing';
      renderWeaponSlots();
      startWave(1);
      updateHUD();
      requestLock();
      return;
    }

    const chap = STORY_CHAPTERS[state.storyChapter];
    clearDynamicObjects();
    state.inBossArena = !!chap.inBossArena;
    state.mapIndex = chap.mapIndex || 0;
    if (state.inBossArena) buildBossArena3D();
    else buildStoryRoute3D(state.storyChapter);

    const p = state.player;
    p.x = 0;
    p.y = 0;
    p.z = state.inBossArena ? 22 : (state.storyChapter === 0 ? 27 : (state.storyChapter === 1 ? 25 : (state.storyRoute ? 22 : 0)));
    p.vx = 0;
    p.vy = 0;
    p.vz = 0;
    p.onGround = true;
    p.yaw = 0;
    p.pitch = 0;
    p.invulnTimer = 1.5;

    // Place curated story weapons, bandages & supplies (Estação, Porto, Observatório e Cratera)
    if (config.mode === 'story' && STORY_STAGE_SUPPLIES.length > 0) {
      STORY_STAGE_SUPPLIES.forEach((sup) => spawnWorldSupply3D(sup.x, sup.z, sup.kind, sup.weaponId || null));
    }

    ui.storybookModal.classList.add('hidden');
    ui.hud.classList.remove('hidden');
    ui.crosshair.classList.remove('hidden');
    ui.adsScope.classList.add('hidden');
    ui.bossBarContainer.classList.add('hidden');
    ui.portalPrompt.classList.add('hidden');

    state.screen = 'playing';
    renderWeaponSlots();
    if (!mp.isClientOnly()) startStoryWave(0);
    if (mp.active) {
      mp.downed = false;
      mp.spectating = false;
      mp.respawnTimer = 0;
      const sp = mpGetSpawnPoint();
      state.player.x = sp.x;
      state.player.z = sp.z;
    }
    updateHUD();
    requestLock();
  }

  function startStoryWave(waveIdx) {
    const chap = STORY_CHAPTERS[state.storyChapter];
    state.storyWave = waveIdx;
    state.wave = state.storyChapter * 2 + waveIdx + 1;
    state.zombiesToSpawn = [];

    if (mp.isHost()) {
      mpClient.send({
        type: 'wave_event',
        kind: 'story_wave',
        chapter: state.storyChapter,
        storyWave: waveIdx,
        wave: state.wave,
        reviveSpectators: waveIdx > 0,
      });
      if (waveIdx > 0 && (mp.downed || mp.spectating)) {
        mpReviveLocalPlayer(Math.round(state.player.maxHp * 0.7));
      }
    }

    const waveDef = chap.waves[waveIdx];
    if (waveDef.bossOnly) {
      state.waveState = 'boss_fight';
      spawnZombie('boss', 0, -10, chap.stageBoss || null);
      window.soundEngine.playBossRoar();
      showBanner(`FASE ${state.storyChapter + 1} — ${chap.title.toUpperCase()}`, `DERROTE O ${(chap.stageBoss?.name || 'CHEFE').toUpperCase()}!`, 3.8);
      return;
    }

    if (waveDef.stageBoss && chap.stageBoss) {
      const bossZ = state.storyChapter === 1 ? -22 : -18;
      spawnZombie('boss', 0, bossZ, chap.stageBoss);
      window.soundEngine.playBossRoar();
      showBanner(`⚠️ CHEFE DA FASE: ${chap.stageBoss.name}!`, 'DERROTE O CHEFE PARA ABRIR O PORTAL DA FASE', 4.2);
    }

    state.waveState = 'spawning';
    const entries = Object.entries(waveDef.weights);
    for (let i = 0; i < waveDef.count; i++) {
      let r = Math.random();
      let chosen = entries[0][0];
      for (const [k, w] of entries) {
        if (r <= w) {
          chosen = k;
          break;
        }
        r -= w;
      }
      state.zombiesToSpawn.push(chosen);
    }

    state.spawnCooldown = 0.65;
    window.soundEngine.playWaveStart();
    if (!waveDef.stageBoss) {
      if (waveIdx === 0) {
        showBanner(`FASE ${state.storyChapter + 1} — ${chap.title.toUpperCase()}`, `ONDA 1/${chap.waves.length} • EXPLORE O MAPA E ELIMINE OS ZUMBIS`, 3.6);
      } else {
        showBanner(`ONDA ${waveIdx + 1} / ${chap.waves.length}`, `${state.zombiesToSpawn.length} INFECTADOS SE APROXIMANDO`, 2.8);
      }
    }
  }

  function advanceStoryToNextChapter(fromNet = false) {
    if (mp.active && !fromNet && mp.isHost()) {
      mpClient.send({ type: 'story_event', action: 'advance', nextChap: state.storyChapter + 1 });
    }
    window.soundEngine.playPortal();
    triggerPortalFlash();
    const nextChap = state.storyChapter + 1;
    unlockStoryChapter(nextChap);
    if (nextChap < STORY_CHAPTERS.length) config.startChapter = nextChap;
    // Heal +25 HP between chapters as survival recovery (bandages carry over!)
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + 25);
    if (nextChap >= STORY_CHAPTERS.length) {
      openStoryEpilogue();
    } else {
      const chap = STORY_CHAPTERS[nextChap];
      if (chap.inBossArena) buildBossArena3D();
      else buildStoryRoute3D(nextChap);
      openStoryBook(nextChap, false);
    }
  }

  function openStoryEpilogue(fromNet = false) {
    if (mp.active && !fromNet && mp.isHost()) {
      mpClient.send({ type: 'story_event', action: 'epilogue' });
    }
    window.soundEngine.playVictory();
    triggerPortalFlash();
    saveRecords(state.score, STORY_CHAPTERS.length, state.kills);
    openStoryBook(STORY_CHAPTERS.length - 1, true);
  }

  function requestLock() {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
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

  // ==================== PORTAL & BOSS ARENA ====================
  function triggerPortalFlash() {
    ui.portalFlash.classList.add('active');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ui.portalFlash.classList.remove('active');
      });
    });
  }

  function spawnPortal(x, z, kind) {
    if (state.portal && state.portal.mesh) {
      dynamicGroup.remove(state.portal.mesh);
    }
    const isBossPortal = kind === 'boss' || kind === 'story_boss';
    const primaryColor = isBossPortal ? 0xa855f7 : 0x10b981;
    const secondaryColor = isBossPortal ? 0x38bdf8 : 0xfde047;

    const group = new THREE.Group();
    group.position.set(x, 0, z);

    // Pedestal base
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.9, 2.2, 0.25, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.5 })
    );
    base.position.y = 0.12;
    group.add(base);

    // Outer spinning portal ring
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.14, 12, 36),
      new THREE.MeshBasicMaterial({ color: primaryColor })
    );
    outerRing.position.y = 2.05;
    group.add(outerRing);

    // Inner counter-spinning ring
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.08, 10, 32),
      new THREE.MeshBasicMaterial({ color: secondaryColor })
    );
    innerRing.position.y = 2.05;
    group.add(innerRing);

    // Glowing vortex disc
    const core = new THREE.Mesh(
      new THREE.CircleGeometry(1.38, 32),
      new THREE.MeshBasicMaterial({
        color: primaryColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      })
    );
    core.position.y = 2.05;
    group.add(core);

    // Tall vertical beacon beam so player can spot the portal from anywhere
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.75, 26, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: secondaryColor,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      })
    );
    beam.position.y = 13;
    group.add(beam);

    const light = new THREE.PointLight(primaryColor, 3.2, 24, 1.5);
    light.position.y = 2.4;
    group.add(light);

    dynamicGroup.add(group);
    state.portal = { x, z, kind, mesh: group, outerRing, innerRing, core, beam };
  }

  function enterBossArena(fromNet = false) {
    if (mp.active && !fromNet && mp.isHost()) {
      mpClient.send({ type: 'portal_event', action: 'enter_boss', wave: state.wave });
    }
    window.soundEngine.playPortal();
    triggerPortalFlash();
    state.inBossArena = true;
    state.waveState = 'boss_fight';
    state.zombiesToSpawn = [];

    clearDynamicObjects();
    buildBossArena3D();

    const p = state.player;
    const sp = mp.active ? mpGetSpawnPoint() : { x: 0, z: 22 };
    p.x = sp.x;
    p.y = 0;
    p.z = mp.active ? sp.z : 22;
    p.vx = 0;
    p.vy = 0;
    p.vz = 0;
    p.onGround = true;
    p.yaw = 0;
    p.pitch = 0;
    p.invulnTimer = 1.5;

    if (mp.active && (mp.downed || mp.spectating)) {
      mpReviveLocalPlayer(Math.round(p.maxHp * 0.75));
    }

    if (!mp.isClientOnly()) spawnZombie('boss', 0, -10);
    window.soundEngine.playBossRoar();
    showBanner(`ARENA DO TITÃ — ONDA ${state.wave}`, 'DERROTE O TITÃ ALFA PARA ABRIR A SAÍDA!', 3.6);
  }

  function exitBossArena(fromNet = false) {
    if (mp.active && !fromNet && mp.isHost()) {
      mpClient.send({ type: 'portal_event', action: 'exit_boss', nextMap: (state.mapIndex + 1) % MAP_NAMES.length, nextWave: state.wave + 1 });
    }
    window.soundEngine.playPortal();
    triggerPortalFlash();
    state.inBossArena = false;
    state.mapIndex = (state.mapIndex + 1) % MAP_NAMES.length;

    clearDynamicObjects();
    buildArena3D(state.mapIndex);

    const p = state.player;
    const sp = mp.active ? mpGetSpawnPoint() : { x: 0, z: 0 };
    p.x = sp.x;
    p.y = 0;
    p.z = sp.z;
    p.vx = 0;
    p.vy = 0;
    p.vz = 0;
    p.onGround = true;
    p.yaw = 0;
    p.pitch = 0;
    p.invulnTimer = 1.5;

    if (mp.active && (mp.downed || mp.spectating)) {
      mpReviveLocalPlayer(p.maxHp);
    }

    if (!mp.isClientOnly()) startWave(state.wave + 1);
  }

  function updatePortal(dt) {
    const pt = state.portal;
    if (!pt) return;

    pt.outerRing.rotation.z += dt * 1.9;
    pt.innerRing.rotation.z -= dt * 2.8;
    pt.innerRing.rotation.y += dt * 1.1;
    pt.core.rotation.y = Math.atan2(state.player.x - pt.x, state.player.z - pt.z);
    pt.outerRing.rotation.y = pt.core.rotation.y;
    pt.innerRing.rotation.y = pt.core.rotation.y;
    pt.beam.rotation.y += dt * 1.4;

    if (Math.random() < 0.45) {
      spawnParticles3D(
        new THREE.Vector3(pt.x + rand(-1.2, 1.2), rand(0.4, 2.8), pt.z + rand(-1.2, 1.2)),
        pt.kind === 'boss' ? 0xc084fc : 0x34d399,
        1,
        1.5,
        0.55
      );
    }

    const d = Math.hypot(state.player.x - pt.x, state.player.z - pt.z);
    if (d <= 2.15 && !mp.downed && !mp.spectating) {
      if (mp.isClientOnly()) {
        if (!pt._sentEnter) {
          pt._sentEnter = true;
          mpClient.send({ type: 'portal_enter', kind: pt.kind });
        }
        return;
      }
      if (pt.kind === 'boss') enterBossArena();
      else if (pt.kind === 'return') exitBossArena();
      else if (pt.kind === 'story_next' || pt.kind === 'story_boss') advanceStoryToNextChapter();
      else if (pt.kind === 'story_victory') openStoryEpilogue();
    }
  }

  // ==================== WAVE DIRECTOR ====================
  function startWave(waveNum) {
    state.wave = waveNum;
    state.zombiesToSpawn = [];

    // Pure PvP modes have no zombies
    if (mp.active && !mp.hasZombies()) {
      state.waveState = 'pvp_active';
      return;
    }

    if (mp.isHost()) {
      if (waveNum > 1 && (mp.downed || mp.spectating)) {
        mpReviveLocalPlayer(Math.round(state.player.maxHp * 0.75));
      }
    }

    // Every 5 waves: open the Portal to the Boss Arena! (Only in Co-op, not PvPvE)
    if (waveNum % 5 === 0 && (!mp.active || mp.isCoop())) {
      state.waveState = 'portal_wait';
      // Place portal clearly visible ahead of arena center (or opposite player if near center)
      const pz = Math.hypot(state.player.x, state.player.z + 10) < 4.5 ? 10 : -10;
      spawnPortal(0, pz, 'boss');
      if (mp.isHost()) {
        mpClient.send({ type: 'portal_event', action: 'spawn', x: 0, z: pz, kind: 'boss', wave: waveNum });
      }
      window.soundEngine.playPortal();
      showBanner(`ONDA ${waveNum} — PORTAL DO CHEFE!`, 'ENTRE NO PORTAL ROXO PARA ENFRENTAR O TITÃ (OU USE A LOJA [B])', 4.2);
      return;
    }

    state.waveState = 'spawning';
    const mpPlayerScale = mp.active && mpClient.room ? (1 + Math.max(0, mpClient.room.players.length - 1) * 0.35) : 1;
    const totalCount = Math.round((11 + waveNum * 6.5) * mpPlayerScale);
    if (mp.isHost()) {
      mpClient.send({
        type: 'wave_event',
        kind: 'endless_wave',
        wave: waveNum,
        count: totalCount,
        mapIndex: state.mapIndex,
        reviveSpectators: waveNum > 1,
      });
    }
    for (let i = 0; i < totalCount; i++) {
      const r = Math.random();
      let type = 'walker';
      if (waveNum >= 4 && r < 0.16) type = 'bloater';
      else if (waveNum >= 3 && r < 0.32) type = 'spitter';
      else if (waveNum >= 2 && r < 0.46) type = 'brute';
      else if (waveNum >= 2 && r < 0.7) type = 'runner';
      state.zombiesToSpawn.push(type);
    }

    state.spawnCooldown = 0.65;
    window.soundEngine.playWaveStart();
    const mapLabel = MAP_NAMES[state.mapIndex] || MAP_NAMES[0];
    if (waveNum === 1 || waveNum % 5 === 1) {
      showBanner(`ONDA ${waveNum} — ${mapLabel.toUpperCase()}`, `${state.zombiesToSpawn.length} INFECTADOS SE APROXIMANDO`, 3.4);
    } else {
      showBanner(`ONDA ${waveNum}`, `${state.zombiesToSpawn.length} INFECTADOS SE APROXIMANDO`);
    }
  }

  function spawnStoryCheckpoint(x, z, label = 'PONTO DE CONTROLE') {
    if (state.storyCheckpoint && state.storyCheckpoint.group) {
      dynamicGroup.remove(state.storyCheckpoint.group);
    }
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.2, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.8, 12, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2, side: THREE.DoubleSide })
    );
    beam.position.y = 6;

    const marker = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 0),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    );
    marker.position.y = 2.4;

    group.add(ring, beam, marker);
    dynamicGroup.add(group);
    state.storyCheckpoint = { x, z, radius: 3.8, group, ring, beam, marker, label };
  }

  function updateStoryCheckpoint(dt) {
    const cp = state.storyCheckpoint;
    if (!cp) return;
    cp.marker.rotation.y += dt * 2.4;
    cp.marker.position.y = 2.4 + Math.sin(state.time * 3.5) * 0.25;
    cp.beam.rotation.y += dt * 1.1;

    const d = Math.hypot(state.player.x - cp.x, state.player.z - cp.z);
    if (d <= cp.radius && !mp.downed && !mp.spectating) {
      if (mp.isClientOnly()) {
        if (!cp._sentEnter) {
          cp._sentEnter = true;
          mpClient.send({ type: 'checkpoint_enter' });
        }
        return;
      }
      dynamicGroup.remove(cp.group);
      state.storyCheckpoint = null;
      state.cash += 75;
      state.player.hp = Math.min(state.player.maxHp, state.player.hp + 15);
      window.soundEngine.playPickup();
      pushFeed('📍 PONTO DE CONTROLE! +$75 • +15 HP', '#38bdf8');
      if (mp.isHost()) mpClient.send({ type: 'story_event', action: 'checkpoint_done' });
      startStoryWave(state.storyWave + 1);
    }
  }

  function spawnZombie(typeKey, forcedX = null, forcedZ = null, bossOverride = null) {
    const baseDef = ZOMBIE_TYPES[typeKey];
    const evo = getZombieEvolution(!!(bossOverride || baseDef.isBoss));
    const rawDef = bossOverride ? { ...baseDef, ...bossOverride } : baseDef;
    const def = {
      ...rawDef,
      scale: rawDef.scale * evo.scaleMult,
      radius: rawDef.radius * evo.scaleMult,
      evoTier: evo.tier,
    };
    const diff = DIFFICULTIES[config.difficulty];

    let x = forcedX;
    let z = forcedZ;
    if (x === null || z === null) {
      if (state.storyRoute) {
        const b = state.arenaBounds;
        for (let tries = 0; tries < 14; tries++) {
          const side = randInt(0, 3);
          if (side === 0) { x = rand(b.minX + 3, b.maxX - 3); z = b.minZ + 3; }
          else if (side === 1) { x = b.maxX - 3; z = rand(b.minZ + 3, b.maxZ - 3); }
          else if (side === 2) { x = rand(b.minX + 3, b.maxX - 3); z = b.maxZ - 3; }
          else { x = b.minX + 3; z = rand(b.minZ + 3, b.maxZ - 3); }
          if (Math.hypot(x - state.player.x, z - state.player.z) > 13) break;
        }
      } else {
        const edge = getArenaHalf() - 3;
        for (let tries = 0; tries < 12; tries++) {
          const side = randInt(0, 3);
          if (side === 0) { x = rand(-edge, edge); z = -edge; }
          else if (side === 1) { x = edge; z = rand(-edge, edge); }
          else if (side === 2) { x = rand(-edge, edge); z = edge; }
          else { x = -edge; z = rand(-edge, edge); }

          if (Math.hypot(x - state.player.x, z - state.player.z) > 14) break;
        }
      }
    }

    const built = createZombieMesh(def);
    built.group.position.set(x, 0, z);
    dynamicGroup.add(built.group);

    const maxHp = bossOverride
      ? Math.round(bossOverride.hp * diff.hpMult)
      : Math.round(def.hp * diff.hpMult * evo.hpMult);
    const tierTags = ['', '', ' (Evoluído)', ' (Mutante)', ' (Ápice)'];
    const zombie = {
      netId: mp.active ? mp.nextNetId++ : 0,
      type: typeKey,
      name: def.isBoss ? def.name : `${def.name}${tierTags[evo.tier] || ''}`,
      evoTier: evo.tier,
      x,
      y: 0,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      radius: def.radius,
      scale: def.scale,
      hp: maxHp,
      maxHp,
      speed: bossOverride
        ? def.speed * diff.speedMult
        : def.speed * diff.speedMult * evo.speedMult,
      damage: bossOverride
        ? Math.round(def.damage * diff.dmgMult)
        : Math.round(def.damage * diff.dmgMult * evo.dmgMult),
      score: Math.round(def.score * (def.isBoss ? 1 : 1 + (evo.tier - 1) * 0.25)),
      cash: Math.round(def.cash * diff.cashMult),
      ranged: !!def.ranged,
      explodesOnDeath: !!def.explodesOnDeath,
      isBoss: !!def.isBoss,
      mesh: built.group,
      parts: built.parts,
      stumps: built.stumps,
      colors: built.colors,
      hitMeshes: built.hitMeshes,
      materials: built.materials,
      limbs: { head: true, leftArm: true, rightArm: true, leftLeg: true, rightLeg: true },
      crawling: false,
      limping: false,
      limpSide: 1,
      climbing: false,
      attackCooldown: rand(0.2, 0.7),
      spitCooldown: rand(1.6, 2.8),
      // Boss multi-ability state
      phase: 1,
      chargeCooldown: 4.5,
      chargeWindup: 0,
      chargeTimer: 0,
      chargeDirX: 0,
      chargeDirZ: 0,
      slamCooldown: 6.5,
      slamWindup: 0,
      barrageCooldown: 3.8,
      summoned65: false,
      summoned30: false,
      hitFlash: 0,
      stride: rand(0, Math.PI * 2),
      steerDir: Math.random() < 0.5 ? 1 : -1,
    };
    if (state.storyRoute) resolveXZObstacles(zombie, 0);
    built.group.position.set(zombie.x, 0, zombie.z);

    const partNames = ['head', 'torso', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg'];
    built.hitMeshes.forEach((m, idx) => {
      m.userData.zombie = zombie;
      m.userData.isHead = m === built.parts.head;
      m.userData.part = partNames[idx];
    });

    state.zombies.push(zombie);
    if (zombie.netId) mp.zombiesByNetId.set(zombie.netId, zombie);
    return zombie;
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

  function spawnSeveredLimb(pos, dims, colorHex, dirVec, isHead = false, eyeColor = 0xfde047) {
    if (state.debris.length >= 42) {
      const oldest = state.debris.shift();
      dynamicGroup.remove(oldest.mesh);
    }
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.85 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(dims[0], dims[1], dims[2]), mat);
    mesh.position.copy(pos);
    mesh.castShadow = true;

    if (isHead) {
      const eyeMat = new THREE.MeshBasicMaterial({ color: eyeColor });
      const e1 = new THREE.Mesh(new THREE.BoxGeometry(dims[0] * 0.2, dims[1] * 0.14, 0.04), eyeMat);
      e1.position.set(-dims[0] * 0.22, 0.04, dims[2] * 0.5 + 0.01);
      const e2 = e1.clone();
      e2.position.x = dims[0] * 0.22;
      mesh.add(e1, e2);
    }

    dynamicGroup.add(mesh);
    const d = dirVec ? dirVec.clone().normalize() : new THREE.Vector3(rand(-1, 1), 0.2, rand(-1, 1)).normalize();
    state.debris.push({
      mesh,
      halfH: Math.min(dims[0], dims[1], dims[2]) * 0.5,
      vx: d.x * rand(3.5, 7.5) + rand(-2.2, 2.2),
      vy: rand(3.5, 6.8),
      vz: d.z * rand(3.5, 7.5) + rand(-2.2, 2.2),
      rx: rand(-10, 10),
      ry: rand(-10, 10),
      rz: rand(-10, 10),
      life: 5.5,
    });
  }

  function dismemberLimb(z, partName, dirVec = null) {
    if (!z || !z.limbs || !z.limbs[partName]) return false;
    const partMesh = z.parts[partName];
    if (!partMesh) return false;

    const worldPos = new THREE.Vector3();
    partMesh.getWorldPosition(worldPos);

    z.limbs[partName] = false;
    partMesh.visible = false;
    if (z.stumps && z.stumps[partName]) {
      z.stumps[partName].visible = true;
    }

    // Remove hitmesh so subsequent shots don't hit missing limb
    const hmIdx = z.hitMeshes.indexOf(partMesh);
    if (hmIdx !== -1) z.hitMeshes.splice(hmIdx, 1);

    const s = z.scale;
    let dims = [0.22 * s, 0.22 * s, 0.68 * s];
    let color = z.colors.skin;
    const isHead = partName === 'head';
    if (isHead) {
      dims = [0.44 * s, 0.44 * s, 0.44 * s];
    } else if (partName === 'leftLeg' || partName === 'rightLeg') {
      dims = [0.24 * s, 0.68 * s, 0.24 * s];
      color = z.colors.pants;
    }

    spawnParticles3D(worldPos, 0x991b1b, isHead ? 14 : 9, 6.8, 0.5);
    spawnSeveredLimb(worldPos, dims, color, dirVec, isHead, z.colors.eye);

    if (partName === 'leftArm' || partName === 'rightArm') {
      z.damage = Math.max(5, Math.round(z.damage * 0.78));
    } else if (partName === 'leftLeg' || partName === 'rightLeg') {
      z.speed = Math.min(z.speed * 0.42, 2.35);
      if (!z.limbs.leftLeg && !z.limbs.rightLeg && !z.isBoss) {
        // Both legs lost -> zombie crawls slowly on the ground!
        z.crawling = true;
        z.limping = false;
        z.climbing = false;
        z.speed = Math.min(z.speed * 0.72, 1.05);
        z.parts.torso.position.y = 0.34 * s;
        z.parts.torso.rotation.x = Math.PI * 0.38;
        z.parts.head.position.set(0, 0.56 * s, 0.42 * s);
        z.parts.leftArm.position.y = 0.32 * s;
        z.parts.rightArm.position.y = 0.32 * s;
        if (z.stumps.leftLeg) z.stumps.leftLeg.position.set(-0.18 * s, 0.24 * s, -0.25 * s);
        if (z.stumps.rightLeg) z.stumps.rightLeg.position.set(0.18 * s, 0.24 * s, -0.25 * s);
        if (z.stumps.leftArm) z.stumps.leftArm.position.y = 0.32 * s;
        if (z.stumps.rightArm) z.stumps.rightArm.position.y = 0.32 * s;
        if (z.stumps.head) z.stumps.head.position.set(0, 0.48 * s, 0.3 * s);
      } else {
        z.limping = true;
        z.limpSide = partName === 'leftLeg' ? -1 : 1;
        z.parts.torso.rotation.z = z.limpSide * 0.22;
      }
    }
    return true;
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

  function triggerExplosion3D(pos, radius, damage, hurtsPlayer = false, fromNet = false, weaponId = 'grenade') {
    if (mp.active && !fromNet) {
      mpClient.send({
        type: 'explosion',
        x: pos.x,
        y: pos.y,
        z: pos.z,
        radius,
        damage,
        hurtsPlayer: !!hurtsPlayer,
        weaponId,
      });
    }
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

    // Damage zombies & dismember on heavy blasts (Authoritative or client sends z_hit)
    if (!fromNet) {
      for (let i = state.zombies.length - 1; i >= 0; i--) {
        const z = state.zombies[i];
        const d = Math.hypot(z.x - pos.x, z.z - pos.z);
        if (d <= radius + z.radius) {
          const falloff = 1 - Math.max(0, d / (radius + z.radius)) * 0.45;
          const ang = Math.atan2(z.z - pos.z, z.x - pos.x);
          const blastDir = new THREE.Vector3(Math.cos(ang), 0.35, Math.sin(ang));
          const dmgVal = Math.round(damage * falloff);
          if (mp.isClientOnly()) {
            if (z.netId) {
              mpClient.send({
                type: 'z_hit',
                netId: z.netId,
                damage: dmgVal,
                isHead: false,
                part: 'torso',
                weaponId,
                knockX: Math.cos(ang) * 9,
                knockZ: Math.sin(ang) * 9,
              });
            }
          } else {
            if (!z.isBoss && dmgVal >= z.hp * 0.65) {
              const candidates = ['leftArm', 'rightArm', 'leftLeg', 'rightLeg'].filter((k) => z.limbs[k]);
              if (candidates.length > 0) dismemberLimb(z, candidates[randInt(0, candidates.length - 1)], blastDir);
            }
            damageZombie(z, dmgVal, false, Math.cos(ang) * 9, Math.sin(ang) * 9, 'torso', blastDir, weaponId);
          }
        }
      }

      // PvP / Friendly Fire explosive damage to remote players
      if (mp.active && !hurtsPlayer) {
        for (const rp of mp.remotePlayers.values()) {
          if (!mpCanDamageRemote(rp)) continue;
          const d = Math.hypot(rp.x - pos.x, rp.z - pos.z);
          if (d <= radius) {
            const falloff = 1 - Math.max(0, d / radius) * 0.55;
            const pvpDmg = Math.max(12, Math.round(Math.min(damage, 175) * 0.48 * falloff));
            const ang = Math.atan2(rp.z - pos.z, rp.x - pos.x);
            mpClient.send({
              type: 'p_hit',
              targetId: rp.id,
              damage: pvpDmg,
              isHead: false,
              weaponId,
              knockX: Math.cos(ang) * 8,
              knockZ: Math.sin(ang) * 8,
            });
            showHitmarker(false);
          }
        }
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
    if (w.melee || p.reloading || p.mags[w.id] >= w.magSize) return;
    if (!isWeaponInfinite(w) && (state.sharedAmmo[w.id] || 0) <= 0) {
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
    if (isWeaponInfinite(w)) {
      p.mags[w.id] = w.magSize;
    } else {
      const take = Math.min(need, state.sharedAmmo[w.id] || 0);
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
    if (mp.active && (mp.downed || mp.spectating || mp.respawnTimer > 0)) return;
    const p = state.player;
    if (p.reloading || p.fireCooldown > 0) return;
    const w = getCurrentWeapon();

    // Melee Knife Slash
    if (w.melee) {
      p.fireCooldown = w.fireRate;
      p.meleeAnim = 0.28;
      p.recoilZ = -0.14;
      p.recoilPitch = -0.04;
      window.soundEngine.playShot(w.id);

      const camOrigin = new THREE.Vector3();
      camera.getWorldPosition(camOrigin);
      const fwdDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
      const dmgBase = Math.round(w.damage * getDamageMult());

      const zombieMeshes = [];
      for (const z of state.zombies) {
        for (const hm of z.hitMeshes) zombieMeshes.push(hm);
      }

      const hitMap = new Map();
      raycaster.set(camOrigin, fwdDir);
      raycaster.far = w.range;
      for (const hit of raycaster.intersectObjects(zombieMeshes, false)) {
        const z = hit.object.userData.zombie;
        if (!z || z.hp <= 0 || hitMap.has(z)) continue;
        hitMap.set(z, {
          isHead: !!hit.object.userData.isHead,
          part: hit.object.userData.part || 'torso',
          point: hit.point.clone(),
        });
      }

      // Cone sweep fallback so close slashes feel responsive
      for (const z of state.zombies) {
        if (z.hp <= 0 || hitMap.has(z) || hitMap.size >= 2) continue;
        const toZ = new THREE.Vector3(z.x - camOrigin.x, (z.y + 1.15 * z.scale) - camOrigin.y, z.z - camOrigin.z);
        const dist = toZ.length();
        if (dist <= w.range + z.radius * 0.45) {
          toZ.normalize();
          if (fwdDir.dot(toZ) > 0.78) {
            const isHead = (camOrigin.y + fwdDir.y * dist) > z.y + 1.38 * z.scale;
            hitMap.set(z, {
              isHead,
              part: isHead ? 'head' : 'torso',
              point: new THREE.Vector3(z.x, z.y + 1.2 * z.scale, z.z),
            });
          }
        }
      }

      let anyHit = false;
      let anyHeadshot = false;
      for (const [z, info] of hitMap.entries()) {
        const dmg = info.isHead ? Math.round(dmgBase * 2.0) : dmgBase;
        anyHit = true;
        if (info.isHead) anyHeadshot = true;
        spawnParticles3D(info.point, info.isHead ? 0xfef08a : 0xdc2626, info.isHead ? 8 : 5, 5.5, 0.35);
        if (mp.isClientOnly()) {
          if (z.netId) {
            mpClient.send({
              type: 'z_hit',
              netId: z.netId,
              damage: dmg,
              isHead: info.isHead,
              part: info.part,
              weaponId: w.id,
              knockX: fwdDir.x * 5.2,
              knockZ: fwdDir.z * 5.2,
            });
          }
        } else {
          damageZombie(z, dmg, info.isHead, fwdDir.x * 5.2, fwdDir.z * 5.2, info.part, fwdDir, w.id);
        }
      }

      // Multiplayer PvP / Friendly Fire Melee Hit
      if (mp.active) {
        for (const rp of mp.remotePlayers.values()) {
          if (!mpCanDamageRemote(rp)) continue;
          const toP = new THREE.Vector3(rp.x - camOrigin.x, (rp.y + 1.15) - camOrigin.y, rp.z - camOrigin.z);
          const dist = toP.length();
          if (dist <= w.range + 0.65) {
            toP.normalize();
            if (fwdDir.dot(toP) > 0.72) {
              const isHead = (camOrigin.y + fwdDir.y * dist) > rp.y + 1.45;
              const pvpDmg = mpCalcPvpDamage(dmgBase, w.id, isHead);
              anyHit = true;
              if (isHead) anyHeadshot = true;
              spawnParticles3D(new THREE.Vector3(rp.x, rp.y + (isHead ? 1.65 : 1.15), rp.z), isHead ? 0xfef08a : 0xdc2626, 7, 5.5, 0.35);
              mpClient.send({
                type: 'p_hit',
                targetId: rp.id,
                damage: pvpDmg,
                isHead,
                weaponId: w.id,
                knockX: fwdDir.x * 4.5,
                knockZ: fwdDir.z * 4.5,
              });
            }
          }
        }
        mpClient.send({
          type: 'shot',
          weaponId: w.id,
          sx: camOrigin.x, sy: camOrigin.y, sz: camOrigin.z,
          ex: camOrigin.x + fwdDir.x * 1.8, ey: camOrigin.y + fwdDir.y * 1.8, ez: camOrigin.z + fwdDir.z * 1.8,
          color: w.tracerColor,
        });
      }

      if (anyHit) {
        showHitmarker(anyHeadshot);
        if (anyHeadshot) window.soundEngine.playHeadshot();
        else window.soundEngine.playHit();
      }
      return;
    }

    if (w.id === 'minigun' && p.minigunOverheated) {
      if (p.overheatAudioCooldown <= 0) {
        window.soundEngine.playEmpty();
        p.overheatAudioCooldown = 0.28;
      }
      return;
    }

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

    if (w.id === 'minigun') {
      p.minigunHeat = Math.min(1, p.minigunHeat + 0.026);
      if (p.minigunHeat >= 1) {
        p.minigunOverheated = true;
        window.soundEngine.playOverheat();
        pushFeed('🔥 MINIGUN SUPERAQUECIDA! AGUARDE ESFRIAR', '#fb923c');
        spawnParticles3D(getWorldMuzzlePos(), 0xcbd5e1, 10, 4.5, 0.55);
      }
    }

    if (w.id === 'launcher' && viewmodels.launcher && viewmodels.launcher.userData.drumGroup) {
      viewmodels.launcher.userData.drumGroup.rotation.z += Math.PI / 3;
    }

    ui.crosshair.classList.add('recoil');
    setTimeout(() => ui.crosshair.classList.remove('recoil'), 75);

    const dmgBase = Math.round(w.damage * getDamageMult());
    let muzzleWorld = getWorldMuzzlePos();
    if (p.ads && viewmodels[w.id] && viewmodels[w.id].userData.hasScope && p.adsAlpha > 0.65) {
      muzzleWorld = new THREE.Vector3(0, -0.05, -0.6).applyMatrix4(camera.matrixWorld);
    }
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
      if (mp.active) {
        mpClient.send({
          type: 'shot',
          weaponId: w.id,
          isRocket: true,
          sx: muzzleWorld.x, sy: muzzleWorld.y, sz: muzzleWorld.z,
          vx: dir.x * 34, vy: dir.y * 34, vz: dir.z * 34,
          color: w.tracerColor,
        });
      }
      window.soundEngine.playShot(w.id);
      if (p.mags[w.id] <= 0) tryReload();
      return;
    }

    // Hitscan pellets (with Headshot, Piercing & Multiplayer PvP hitboxes!)
    const zombieMeshes = [];
    for (const z of state.zombies) {
      for (const hm of z.hitMeshes) zombieMeshes.push(hm);
    }
    const remoteMeshes = [];
    if (mp.active) {
      for (const rp of mp.remotePlayers.values()) {
        if (!mpCanDamageRemote(rp) || !rp.meshObj) continue;
        for (const hm of rp.meshObj.hitMeshes) remoteMeshes.push(hm);
      }
    }

    const camOrigin = new THREE.Vector3();
    camera.getWorldPosition(camOrigin);

    let anyHit = false;
    let anyHeadshot = false;
    let lastEndPoint = null;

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

      // Intersect remote players (PvP / Friendly Fire)
      let stoppedOnTarget = false;
      if (remoteMeshes.length > 0) {
        const pHits = raycaster.intersectObjects(remoteMeshes, false);
        const hitPlayers = new Set();
        for (const hit of pHits) {
          if (hit.distance > maxDist) break;
          const rp = hit.object.userData.remotePlayer;
          if (!rp || hitPlayers.has(rp)) continue;
          hitPlayers.add(rp);
          const isHead = !!hit.object.userData.isHead;
          const pvpDmg = mpCalcPvpDamage(dmgBase, w.id, isHead);
          anyHit = true;
          if (isHead) anyHeadshot = true;
          spawnParticles3D(hit.point, isHead ? 0xfef08a : 0xdc2626, isHead ? 8 : 5, 5.5, 0.35);
          mpClient.send({
            type: 'p_hit',
            targetId: rp.id,
            damage: pvpDmg,
            isHead,
            weaponId: w.id,
            knockX: dir.x * 2.8,
            knockZ: dir.z * 2.8,
          });
          maxDist = hit.distance;
          endPoint = hit.point.clone();
          stoppedOnTarget = true;
          break;
        }
      }

      // Intersect zombies
      const zHits = raycaster.intersectObjects(zombieMeshes, false);
      const hitZombies = new Set();
      let pierceLeft = w.pierce;

      for (const hit of zHits) {
        if (hit.distance > maxDist) break;
        const z = hit.object.userData.zombie;
        if (!z || z.hp <= 0 || hitZombies.has(z)) continue;
        hitZombies.add(z);

        const isHead = !!hit.object.userData.isHead;
        const hitPart = hit.object.userData.part || 'torso';
        const dmg = isHead ? Math.round(dmgBase * 2.0) : dmgBase;
        anyHit = true;
        if (isHead) anyHeadshot = true;

        spawnParticles3D(hit.point, isHead ? 0xfef08a : 0xdc2626, isHead ? 7 : 4, 5.5, 0.35);
        if (mp.isClientOnly()) {
          if (z.netId) {
            mpClient.send({
              type: 'z_hit',
              netId: z.netId,
              damage: dmg,
              isHead,
              part: hitPart,
              weaponId: w.id,
              knockX: dir.x * 3.2,
              knockZ: dir.z * 3.2,
            });
          }
        } else {
          damageZombie(z, dmg, isHead, dir.x * 3.2, dir.z * 3.2, hitPart, dir, w.id);
        }

        if (pierceLeft > 0) {
          pierceLeft--;
        } else {
          endPoint = hit.point.clone();
          stoppedOnTarget = true;
          break;
        }
      }

      if (!stoppedOnTarget && wallHits.length > 0) {
        spawnParticles3D(wallHits[0].point, 0xcbd5e1, 3, 3.5, 0.22);
      }

      spawnTracer(muzzleWorld, endPoint, w.tracerColor);
      lastEndPoint = endPoint;
    }

    if (mp.active && lastEndPoint) {
      mpClient.send({
        type: 'shot',
        weaponId: w.id,
        sx: muzzleWorld.x, sy: muzzleWorld.y, sz: muzzleWorld.z,
        ex: lastEndPoint.x, ey: lastEndPoint.y, ez: lastEndPoint.z,
        color: w.tracerColor,
      });
    }

    if (anyHit) {
      showHitmarker(anyHeadshot);
      if (anyHeadshot) window.soundEngine.playHeadshot();
      else window.soundEngine.playHit();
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
    if (mp.active) {
      mpClient.send({
        type: 'grenade',
        x: pos.x, y: pos.y, z: pos.z,
        vx: dir.x * 18, vy: dir.y * 18 + 5.2, vz: dir.z * 18,
      });
    }
    window.soundEngine.playDash();
    updateHUD();
  }

  function deployTurret3D() {
    if (state.turretStock <= 0) return;
    state.turretStock--;

    const forward = new THREE.Vector3(-Math.sin(state.player.yaw), 0, -Math.cos(state.player.yaw));
    const lim = getArenaHalf() - 2;
    const tx = clamp(state.player.x + forward.x * 2.2, -lim, lim);
    const tz = clamp(state.player.z + forward.z * 2.2, -lim, lim);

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
      ownerId: mp.active ? mpClient.myId : 'local',
    });
    if (mp.active) {
      mpClient.send({ type: 'turret', x: tx, z: tz });
    }
    pushFeed('🔫 TORRETA POSICIONADA!', '#38bdf8');
    window.soundEngine.playBuy();
    updateHUD();
  }

  function damageZombie(z, amount, isHead = false, knockX = 0, knockZ = 0, hitPart = 'torso', hitDir = null, weaponId = '', attackerId = null) {
    if (z.hp <= 0) return;
    z.hp -= amount;
    z.hitFlash = 0.09;
    if (!z.isBoss) {
      z.vx += knockX;
      z.vz += knockZ;
    }

    // Dismemberment on limb hit, heavy caliber (.50 Barrett), shotgun, or lethal blow!
    if (!z.isBoss) {
      const isLimb = hitPart === 'leftArm' || hitPart === 'rightArm' || hitPart === 'leftLeg' || hitPart === 'rightLeg';
      if (isLimb && z.limbs[hitPart] && (amount >= 12 || z.hp <= 0 || weaponId === 'barrett' || weaponId === 'shotgun')) {
        dismemberLimb(z, hitPart, hitDir);
      } else if (hitPart === 'head' && z.hp <= 0 && z.limbs.head) {
        dismemberLimb(z, 'head', hitDir);
      } else if ((weaponId === 'barrett' || (z.hp <= 0 && amount >= 45)) && Math.random() < 0.85) {
        const rem = ['leftArm', 'rightArm', 'leftLeg', 'rightLeg'].filter((k) => z.limbs[k]);
        if (rem.length > 0) dismemberLimb(z, rem[randInt(0, rem.length - 1)], hitDir);
      }
    }

    if (z.hp <= 0) {
      if (z.isBoss) {
        // Boss dramatic dismemberment explosion on defeat
        ['head', 'leftArm', 'rightArm'].forEach((part) => dismemberLimb(z, part, hitDir));
      }
      killZombie(z, isHead, attackerId);
    } else if (!isHead && !attackerId) {
      window.soundEngine.playHit();
    }
  }

  function killZombie(z, wasHeadshot = false, attackerId = null) {
    const idx = state.zombies.indexOf(z);
    if (idx !== -1) state.zombies.splice(idx, 1);
    if (z.netId) mp.zombiesByNetId.delete(z.netId);
    dynamicGroup.remove(z.mesh);

    const isRemoteKiller = !!(mp.active && attackerId && attackerId !== mpClient.myId);
    const hsBonus = wasHeadshot ? 1.35 : 1.0;
    const cashGain = z.cash + (wasHeadshot ? 6 : 0);

    if (isRemoteKiller) {
      // Award kill credit to remote teammate
      mpClient.send({
        type: 'z_kill_credit',
        targetId: attackerId,
        cash: cashGain,
        score: Math.round(z.score * hsBonus),
        wasHeadshot: !!wasHeadshot,
        isBoss: !!z.isBoss,
        zombieName: z.name,
      });
    } else {
      state.kills++;
      if (wasHeadshot) state.headshots++;
      state.combo++;
      state.comboTimer = 3.8;

      const comboMult = 1 + Math.min(3.0, Math.floor(state.combo / 5) * 0.25);
      const pts = Math.round(z.score * comboMult * hsBonus);
      state.score += pts;
      state.cash += cashGain;

      if (wasHeadshot) {
        pushFeed(`🎯 HEADSHOT! +$${cashGain}`, '#f87171');
      } else if (z.isBoss) {
        pushFeed(`👑 CHEFE DERROTADO! +$${cashGain}`, '#fbbf24');
      }
    }

    spawnParticles3D(new THREE.Vector3(z.x, 1.1 * z.scale, z.z), z.explodesOnDeath ? 0x84cc16 : 0xb91c1c, 14, 7.5, 0.55);
    window.soundEngine.playZombieDie();

    if (z.explodesOnDeath) {
      triggerExplosion3D(new THREE.Vector3(z.x, 1.0, z.z), 6.2, 140, true);
    }

    const dropChance = z.isBoss ? 1.0 : (config.mode === 'story' ? 0.1 : 0.18);
    if (Math.random() < dropChance) {
      spawnPickup3D(z.x, z.z, z.isBoss);
    }

    if (z.isBoss && state.inBossArena) {
      // Disintegrate any remaining minions in the boss arena
      for (let m = state.zombies.length - 1; m >= 0; m--) {
        const min = state.zombies[m];
        spawnParticles3D(new THREE.Vector3(min.x, 1.1, min.z), 0xa855f7, 8, 5, 0.4);
        dynamicGroup.remove(min.mesh);
      }
      state.zombies = [];
      mp.zombiesByNetId.clear();
      state.projectiles = state.projectiles.filter((pr) => {
        if (pr.kind === 'acid' || pr.kind === 'boss_orb') {
          dynamicGroup.remove(pr.mesh);
          return false;
        }
        return true;
      });

      const bossBonus = 400 + state.wave * 100;
      state.cash += bossBonus;
      state.score += state.wave * 800;

      if (config.mode === 'story') {
        state.waveState = 'portal_return';
        const p = state.player;
        const stars = 1 + (p.hp >= p.maxHp * 0.5 ? 1 : 0) + (p.hp >= p.maxHp * 0.75 && state.headshots >= 3 ? 1 : 0);
        saveStoryStars(state.storyChapter, stars);
        const starLabel = '★'.repeat(stars) + '☆'.repeat(3 - stars);
        spawnPortal(0, 0, 'story_victory');
        if (mp.isHost()) {
          mpClient.send({ type: 'portal_event', action: 'spawn', x: 0, z: 0, kind: 'story_victory', bossBonus, starLabel });
        }
        window.soundEngine.playVictory();
        pushFeed(`🏆 RECOMPENSA DO CHEFE: +$${bossBonus + z.cash} SUCATA!`, '#fde047');
        showBanner(`SOBERANO DO COMETA DERROTADO! ${starLabel}`, 'COLETE OS ITENS E ENTRE NO PORTAL DO AMANHECER!', 5.0);
      } else {
        state.waveState = 'portal_return';
        spawnPortal(0, 0, 'return');
        if (mp.isHost()) {
          mpClient.send({ type: 'portal_event', action: 'spawn', x: 0, z: 0, kind: 'return', bossBonus });
        }
        window.soundEngine.playPortal();
        pushFeed(`🏆 RECOMPENSA DO CHEFE: +$${bossBonus + z.cash} SUCATA!`, '#fde047');
        showBanner('TITÃ ALFA DERROTADO!', `RECOMPENSA +$${bossBonus} • ENTRE NO PORTAL VERDE PARA AVANÇAR DE MAPA`, 4.8);
      }
    }
  }

  const WEAPON_PICKUP_COLORS = {
    pistol: 0xfde047,
    shotgun: 0xfb923c,
    smg: 0x38bdf8,
    rifle: 0xa3e635,
    launcher: 0xf43f5e,
    barrett: 0xf97316,
    minigun: 0xfbbf24,
  };

  function createGroundWeaponMesh(weaponId) {
    const col = WEAPON_PICKUP_COLORS[weaponId] || 0xfde047;
    const grp = new THREE.Group();

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.74, 24),
      new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.48;
    grp.add(ring);

    const metalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.8 });
    const accentMat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.55, roughness: 0.3 });

    const isHeavy = weaponId === 'launcher' || weaponId === 'barrett' || weaponId === 'minigun';
    const bodyLen = weaponId === 'pistol' ? 0.42 : (isHeavy ? 1.05 : 0.78);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, bodyLen), metalMat);
    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, bodyLen * 0.65), accentMat);
    accent.position.y = 0.09;
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, bodyLen * 0.55), metalMat);
    barrel.position.set(0, 0.03, -bodyLen * 0.58);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.12), metalMat);
    grip.position.set(0, -0.14, bodyLen * 0.24);
    grip.rotation.x = 0.25;
    grp.add(body, accent, barrel, grip);

    if (weaponId === 'minigun' || weaponId === 'launcher') {
      const drum = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.22), accentMat);
      drum.position.set(0, -0.05, -0.05);
      grp.add(drum);
    }

    const glow = new THREE.PointLight(col, 0.9, 5.5, 1.8);
    glow.position.y = 0.15;
    grp.add(glow);
    return grp;
  }

  function createBandageMesh() {
    const grp = new THREE.Group();
    const wrap = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.32, 0.44),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0x22c55e, emissiveIntensity: 0.22, roughness: 0.45 })
    );
    const crossMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const crossA = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, 0.09), crossMat);
    crossA.position.y = 0.17;
    const crossB = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.26), crossMat);
    crossB.position.y = 0.17;
    grp.add(wrap, crossA, crossB);
    return grp;
  }

  function spawnWorldSupply3D(x, z, kind, weaponId = null) {
    if (kind === 'weapon' && weaponId) {
      const mesh = createGroundWeaponMesh(weaponId);
      mesh.position.set(x, 0.58, z);
      dynamicGroup.add(mesh);
      state.pickups.push({ mesh, x, z, kind: 'weapon', weaponId, savedMag: null, savedAmmo: null, life: 999, phase: rand(0, Math.PI * 2) });
      return;
    }

    let mesh;
    if (kind === 'bandage') {
      mesh = createBandageMesh();
    } else {
      const palette = { medkit: 0x22c55e, ammo: 0x38bdf8, cash: 0xf59e0b, fury: 0xf97316, adrenaline: 0xa855f7 };
      const col = palette[kind] || 0x22c55e;
      const geo = kind === 'medkit' || kind === 'ammo'
        ? new THREE.BoxGeometry(0.68, 0.52, 0.68)
        : new THREE.OctahedronGeometry(0.45, 0);
      mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.52, roughness: 0.28 })
      );
    }
    mesh.position.set(x, 0.78, z);
    dynamicGroup.add(mesh);
    state.pickups.push({ mesh, x, z, kind, life: 999, phase: rand(0, Math.PI * 2) });
  }

  function spawnPickup3D(x, z, isBossDrop = false) {
    const isStory = config.mode === 'story';
    const kinds = isBossDrop
      ? (isStory ? ['bandage', 'ammo', 'fury'] : ['medkit', 'ammo', 'cash', 'cash', 'fury'])
      : [null];
    const palette = {
      medkit: 0x22c55e,
      bandage: 0xf8fafc,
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
        if (isStory) {
          if (r < 0.44) kind = 'bandage';
          else if (r < 0.84) kind = 'ammo';
          else if (r < 0.92) kind = 'fury';
          else kind = 'adrenaline';
        } else {
          if (r < 0.28) kind = 'medkit';
          else if (r < 0.56) kind = 'ammo';
          else if (r < 0.76) kind = 'cash';
          else if (r < 0.88) kind = 'fury';
          else if (r < 0.96) kind = 'adrenaline';
          else kind = 'nuke';
        }
      }

      const ox = isBossDrop ? Math.cos((i / kinds.length) * Math.PI * 2) * 1.5 : 0;
      const oz = isBossDrop ? Math.sin((i / kinds.length) * Math.PI * 2) * 1.5 : 0;
      const b = state.arenaBounds || { minX: -getArenaHalf(), maxX: getArenaHalf(), minZ: -getArenaHalf(), maxZ: getArenaHalf() };
      const px = clamp(x + ox, b.minX + 2, b.maxX - 2);
      const pz = clamp(z + oz, b.minZ + 2, b.maxZ - 2);

      let mesh;
      if (kind === 'bandage') {
        mesh = createBandageMesh();
      } else {
        const geo = kind === 'medkit' || kind === 'ammo'
          ? new THREE.BoxGeometry(0.62, 0.48, 0.62)
          : new THREE.OctahedronGeometry(0.42, 0);
        const mat = new THREE.MeshStandardMaterial({
          color: palette[kind],
          emissive: palette[kind],
          emissiveIntensity: 0.45,
          roughness: 0.3,
        });
        mesh = new THREE.Mesh(geo, mat);
      }
      mesh.position.set(px, 0.75, pz);
      dynamicGroup.add(mesh);

      state.pickups.push({ mesh, x: px, z: pz, kind, life: isStory ? 35 : 22, phase: rand(0, Math.PI * 2) });
    });
  }

  function grantStoryWeapon(weaponId, savedMag = null, savedAmmo = null) {
    const idx = WEAPONS.findIndex((w) => w.id === weaponId);
    const w = WEAPONS[idx];
    if (!w || w.melee) return;
    state.unlockedWeapons.add(weaponId);
    if (!state.storyFirearms.includes(weaponId)) state.storyFirearms.push(weaponId);
    state.player.mags[weaponId] = savedMag !== null ? savedMag : w.magSize;
    if (!isWeaponInfinite(w)) {
      const startRes = savedAmmo !== null ? savedAmmo : Math.round((w.startAmmo || w.ammoPack || 0) * 0.85);
      state.sharedAmmo[weaponId] = startRes;
    }
    state.lastFirearmId = weaponId;
    if (getCurrentWeapon().melee) {
      switchWeapon(idx);
    } else {
      renderWeaponSlots();
      updateHUD();
    }
  }

  function getStorySwapDropId() {
    const curW = getCurrentWeapon();
    if (curW && !curW.melee && state.unlockedWeapons.has(curW.id)) return curW.id;
    if (state.lastFirearmId && state.unlockedWeapons.has(state.lastFirearmId)) return state.lastFirearmId;
    return state.storyFirearms[state.storyFirearms.length - 1] || null;
  }

  function swapGroundWeapon(pk) {
    if (!pk || pk.kind !== 'weapon') return;
    const newIdx = WEAPONS.findIndex((w) => w.id === pk.weaponId);
    const newW = WEAPONS[newIdx];
    const dropId = getStorySwapDropId();
    if (!newW || !dropId || dropId === pk.weaponId) return;

    const oldW = WEAPONS.find((w) => w.id === dropId);
    const oldMag = state.player.mags[dropId] ?? (oldW ? oldW.magSize : 0);
    const oldAmmo = oldW && !isWeaponInfinite(oldW) ? (state.sharedAmmo[dropId] || 0) : 0;

    state.unlockedWeapons.delete(dropId);
    const slotIdx = state.storyFirearms.indexOf(dropId);
    if (slotIdx !== -1) state.storyFirearms[slotIdx] = pk.weaponId;
    else state.storyFirearms.push(pk.weaponId);

    const pkIdx = state.pickups.indexOf(pk);
    if (pkIdx !== -1) state.pickups.splice(pkIdx, 1);
    dynamicGroup.remove(pk.mesh);

    // Leave dropped weapon on the ground with its saved ammo
    const dropMesh = createGroundWeaponMesh(dropId);
    dropMesh.position.set(pk.x, 0.58, pk.z);
    dynamicGroup.add(dropMesh);
    state.pickups.push({
      mesh: dropMesh,
      x: pk.x,
      z: pk.z,
      kind: 'weapon',
      weaponId: dropId,
      savedMag: oldMag,
      savedAmmo: oldAmmo,
      life: 999,
      phase: rand(0, Math.PI * 2),
    });

    state.unlockedWeapons.add(pk.weaponId);
    state.player.mags[pk.weaponId] = pk.savedMag !== null ? pk.savedMag : newW.magSize;
    if (!isWeaponInfinite(newW)) {
      state.sharedAmmo[pk.weaponId] = pk.savedAmmo !== null ? pk.savedAmmo : Math.round((newW.startAmmo || newW.ammoPack || 0) * 0.85);
    }
    state.lastFirearmId = pk.weaponId;
    state.nearbyWeaponPickup = null;
    if (ui.weaponPrompt) ui.weaponPrompt.classList.add('hidden');

    switchWeapon(newIdx);
    window.soundEngine.playPickup();
    pushFeed(`🔄 TROCOU ${oldW ? oldW.shortName.toUpperCase() : 'ARMA'} POR ${newW.name.toUpperCase()}!`, '#fbbf24');
  }

  function useBandage() {
    if (state.screen !== 'playing') return;
    const p = state.player;
    if (state.bandages <= 0) {
      window.soundEngine.playEmpty();
      pushFeed('🩹 SEM BANDAGENS!', '#ef4444');
      return;
    }
    if (p.hp >= p.maxHp) {
      pushFeed('❤️ VIDA JÁ ESTÁ CHEIA!', '#4ade80');
      return;
    }
    if (state.bandageCooldown > 0) return;

    state.bandages--;
    state.bandageCooldown = 0.85;
    const heal = Math.min(p.maxHp - p.hp, 40);
    p.hp = Math.min(p.maxHp, p.hp + 40);
    window.soundEngine.playBandage();
    pushFeed(`🩹 BANDAGEM APLICADA! +${Math.round(heal)} HP (Restam ${state.bandages})`, '#4ade80');
    updateHUD();
  }

  function collectPickup(pk) {
    window.soundEngine.playPickup();
    const p = state.player;
    switch (pk.kind) {
      case 'bandage':
        state.bandages++;
        pushFeed(`🩹 +1 BANDAGEM (Total: ${state.bandages}) • Use [H]`, '#86efac');
        break;
      case 'medkit': {
        const heal = Math.min(p.maxHp - p.hp, 40);
        p.hp = Math.min(p.maxHp, p.hp + 40);
        pushFeed(heal > 0 ? `❤️ +${Math.round(heal)} HP` : '❤️ VIDA CHEIA', '#4ade80');
        break;
      }
      case 'ammo': {
        let got = false;
        WEAPONS.forEach((w) => {
          if (!isWeaponInfinite(w) && state.unlockedWeapons.has(w.id)) {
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

  function damagePlayer(amount, opts = null) {
    const p = state.player;
    const activeOnlinePlay = mp.active && (state.screen === 'playing' || state.screen === 'paused' || state.screen === 'shop');
    if (!activeOnlinePlay && state.screen !== 'playing') return;
    if (mp.active && (mp.downed || mp.spectating || mp.respawnTimer > 0)) return;
    const isPvpHit = !!(opts && opts.fromPvp);
    // Allow rapid PvP hits, but still honor spawn invulnerability (> 0.5s)
    if (isPvpHit) {
      if (p.invulnTimer > 0.5) return;
    } else if (p.invulnTimer > 0) {
      return;
    }

    p.hp = Math.max(0, p.hp - amount);
    if (!isPvpHit) p.invulnTimer = 0.45;
    state.hurtFlash = 0.28;
    p.shake = Math.max(p.shake, isPvpHit ? 0.16 : 0.24);
    state.combo = 0;
    window.soundEngine.playPlayerHurt();

    if (opts && opts.fromId) {
      mp.lastAttacker = {
        id: opts.fromId,
        name: opts.fromName || 'Jogador',
        weaponId: opts.weaponId || 'pistol',
        isHead: !!opts.isHead,
        at: state.time,
      };
    }

    if (p.hp <= 0) {
      if (mp.active) {
        mpHandleLocalDeath(opts);
      } else {
        triggerGameOver();
      }
    }
  }

  function triggerGameOver() {
    state.screen = 'gameover';
    resetClimbQte();
    ui.climbPrompt.classList.add('hidden');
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
    ui.adsScope.classList.add('hidden');
    ui.lockHint.classList.add('hidden');
    ui.gameoverModal.classList.remove('hidden');
  }

  // ==================== UPDATE LOOP ====================
  function updateWorldProps(dt) {
    const ud = worldGroup.userData;
    if (ud.radarDish) {
      ud.radarDish.rotation.y += dt * 0.85;
    }
    if (ud.crystals) {
      for (let i = 0; i < ud.crystals.length; i++) {
        const c = ud.crystals[i];
        c.rotation.y += dt * 1.4;
        c.position.y = 8.1 + Math.sin(state.time * 2.2 + i * 1.05) * 0.28;
      }
    }
    if (ud.ambientDust) {
      ud.ambientDust.rotation.y += dt * 0.03;
    }
  }

  function update(dt) {
    if (state.screen === 'menu' || state.screen === 'book') {
      // Atmospheric menu/book orbit camera around the active 3D scenario
      state.time += dt;
      updateWorldProps(dt);
      if (state.storyRoute) {
        const camZ = 48 + Math.sin(state.time * 0.25) * 18;
        camera.position.set(Math.sin(state.time * 0.35) * 11, 8.5, camZ);
        camera.lookAt(0, 1.5, camZ - 26);
      } else {
        const r = state.inBossArena ? 22 : 27;
        camera.position.set(Math.cos(state.time * 0.14) * r, 9.5, Math.sin(state.time * 0.14) * r);
        camera.lookAt(0, 1.5, 0);
      }
      weaponRig.visible = false;
      return;
    }

    const isMpActiveLive = mp.active && (state.screen === 'playing' || state.screen === 'paused' || state.screen === 'shop');
    if (state.screen !== 'playing' && !isMpActiveLive) return;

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

    // Wave & Portal progression (Authoritative in Singleplayer or MP Host)
    if (!mp.isClientOnly() && mp.hasZombies()) {
      if (state.waveState === 'spawning') {
        if (state.zombiesToSpawn.length > 0) {
          state.spawnCooldown -= dt;
          const maxActive = 26 + state.wave * 3;
          if (state.spawnCooldown <= 0 && state.zombies.length < maxActive) {
            spawnZombie(state.zombiesToSpawn.shift());
            state.spawnCooldown = Math.max(0.22, 0.95 - state.wave * 0.055);
          }
        } else if (state.zombies.length === 0) {
          if (config.mode === 'story') {
            const chap = STORY_CHAPTERS[state.storyChapter];
            if (state.storyWave + 1 < chap.waves.length) {
              state.waveState = 'intermission';
              state.waveTimer = 3.2;
              const bonus = 55 + state.storyWave * 30;
              state.cash += bonus;
              state.score += 300;
              showBanner(`ONDA ${state.storyWave + 1}/${chap.waves.length} LIMPA!`, 'EXPLORE O MAPA POR ARMAS E BANDAGENS [H]!', 3.0);
              window.soundEngine.playPickup();
              if (mp.isHost()) {
                mpClient.send({ type: 'wave_event', kind: 'story_clear', storyWave: state.storyWave, totalWaves: chap.waves.length, bonus });
              }
            } else {
              // Story Stage completed! Award 1-3 Stars & open extraction portal
              state.waveState = 'portal_wait';
              state.cash += chap.cashBonus;
              state.score += 600 + state.storyChapter * 400;
              const p = state.player;
              const stars = 1 + (p.hp >= p.maxHp * 0.5 ? 1 : 0) + (p.hp >= p.maxHp * 0.75 && state.headshots >= 3 ? 1 : 0);
              saveStoryStars(state.storyChapter, stars);
              const starLabel = '★'.repeat(stars) + '☆'.repeat(3 - stars);

              const pz = state.storyChapter === 1 ? -24 : (Math.hypot(p.x, p.z + 10) < 4.5 ? 10 : -10);
              const portalKind = state.storyChapter === 2 ? 'story_boss' : 'story_next';
              spawnPortal(0, pz, portalKind);
              if (mp.isHost()) {
                mpClient.send({ type: 'portal_event', action: 'spawn', x: 0, z: pz, kind: portalKind, chapter: state.storyChapter, starLabel, bonus: chap.cashBonus });
              }
              window.soundEngine.playPortal();
              showBanner(`FASE ${state.storyChapter + 1} CONCLUÍDA! ${starLabel}`, `BÔNUS +$${chap.cashBonus} • ENTRE NO PORTAL PARA AVANÇAR`, 4.8);
            }
          } else {
            state.waveState = 'intermission';
            state.waveTimer = 4.5;
            const bonus = 55 + state.wave * 25;
            state.cash += bonus;
            state.score += state.wave * 300;
            showBanner(`ONDA ${state.wave} LIMPA!`, `BÔNUS +$${bonus} • APERTE [B] PARA A LOJA`, 3.8);
            window.soundEngine.playPickup();
            if (mp.isHost()) {
              mpClient.send({ type: 'wave_event', kind: 'endless_clear', wave: state.wave, bonus });
            }
          }
        }
      } else if (state.waveState === 'checkpoint_wait') {
        updateStoryCheckpoint(dt);
      } else if (state.waveState === 'intermission') {
        state.waveTimer -= dt;
        if (state.waveTimer <= 0) {
          if (config.mode === 'story') startStoryWave(state.storyWave + 1);
          else startWave(state.wave + 1);
        }
      }
    }

    // Keep shadow map centered around player even along 168m story streets
    moonLight.position.set(state.player.x + 35, 55, state.player.z - 30);
    moonLight.target.position.set(state.player.x, 0, state.player.z);
    moonLight.target.updateMatrixWorld();

    updateWorldProps(dt);
    updatePortal(dt);
    if (state.screen === 'playing') {
      updatePlayer(dt);
    }
    updateTurrets(dt);
    updateProjectiles(dt);
    updateGrenades3D(dt);
    if (mp.isClientOnly()) {
      mpUpdateClientZombies(dt);
    } else {
      updateZombies(dt);
    }
    updatePickups(dt);
    updateParticlesAndFX(dt);
    if (mp.active) {
      mpUpdate(dt);
    }
    updateHUD();
    drawRadar();
  }

  function updatePlayer(dt) {
    const p = state.player;
    p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    p.shake = Math.max(0, p.shake - dt * 1.4);
    state.bandageCooldown = Math.max(0, state.bandageCooldown - dt);

    // Multiplayer Downed / Spectator / PvP Respawn camera handling
    if (mp.active && (mp.downed || mp.spectating || mp.respawnTimer > 0)) {
      weaponRig.visible = false;
      p.ads = false;
      p.adsAlpha = 0;
      ui.adsScope.classList.add('hidden');
      if (mp.spectating) {
        let targetRp = null;
        for (const rp of mp.remotePlayers.values()) {
          if (rp.alive && !rp.downed) { targetRp = rp; break; }
        }
        if (targetRp) {
          const camX = targetRp.x + Math.sin(state.time * 0.4) * 5.2;
          const camZ = targetRp.z + Math.cos(state.time * 0.4) * 5.2;
          camera.position.set(camX, targetRp.y + 4.0, camZ);
          camera.lookAt(targetRp.x, targetRp.y + 1.3, targetRp.z);
        }
      } else {
        camera.position.set(p.x, p.y + 0.55, p.z);
        camera.rotation.y = p.yaw;
        camera.rotation.x = clamp(p.pitch, -0.5, 0.85);
        camera.rotation.z = 0.22;
      }
      return;
    }

    if (p.reloading) {
      p.reloadTimer -= dt;
      if (p.reloadTimer <= 0) finishReload();
    }

    // Optional keyboard look backup (Q/E) — E reserved for Climb/Weapon/Revive when prompt is shown
    if (keys['KeyQ']) p.yaw += 2.1 * dt;
    if (keys['KeyE'] && !state.climbTarget && !state.climbQte.active && !state.nearbyWeaponPickup && !mp.reviveTargetId) p.yaw -= 2.1 * dt;

    // Active Click Time Event (QTE) Climbing loop
    const qte = state.climbQte;
    if (qte.active) {
      if (keys['KeyC'] || keys['ControlLeft'] || keys['KeyS']) {
        resetClimbQte();
      } else {
        qte.cursor += qte.dir * qte.speed * dt;
        if (qte.cursor >= 1) { qte.cursor = 1; qte.dir = -1; }
        else if (qte.cursor <= 0) { qte.cursor = 0; qte.dir = 1; }

        if (qte.flashTimer > 0) {
          qte.flashTimer -= dt;
          if (qte.flashTimer <= 0) ui.climbQte.classList.remove('qte-error', 'qte-success');
        }

        p.y += (qte.targetY - p.y) * Math.min(1, dt * 11);
        p.vx = 0;
        p.vy = 0;
        p.vz = 0;

        ui.qteLabel.textContent = `ESCALANDO (${qte.step}/${qte.totalSteps}) — CLIQUE NA ZONA VERDE!`;
        ui.qteMisses.textContent = `Erros: ${qte.misses}/${qte.maxMisses}`;
        ui.qteZone.style.left = `${qte.zoneStart * 100}%`;
        ui.qteZone.style.width = `${qte.zoneWidth * 100}%`;
        ui.qteCursor.style.left = `${qte.cursor * 100}%`;

        camera.position.set(p.x, p.y + EYE_HEIGHT, p.z);
        camera.rotation.y = p.yaw;
        camera.rotation.x = clamp(p.pitch, -1.38, 1.38);
        camera.rotation.z = 0;
        return;
      }
    }

    state.climbTarget = findHighClimbTarget(p);
    if (state.climbTarget) {
      const kindNames = { container: 'Contêiner', tank: 'Silo', pillar: 'Torre' };
      const label = kindNames[state.climbTarget.kind] || 'Estrutura';
      ui.climbPrompt.innerHTML = `🪜 <kbd>E</kbd> ESCALAR (${label} • ${state.climbTarget.height.toFixed(1)}m)`;
      ui.climbPrompt.classList.remove('hidden');
    } else {
      ui.climbPrompt.classList.add('hidden');
    }

    // Movement input + Krunker.io Inertia, Air-Strafe Bhop & Slide-Hop
    let fwd = 0;
    let strafe = 0;
    if (keys['KeyW'] || keys['ArrowUp']) fwd += 1;
    if (keys['KeyS'] || keys['ArrowDown']) fwd -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) strafe += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) strafe -= 1;

    const moving = fwd !== 0 || strafe !== 0;
    const wantsSprint = (keys['ShiftLeft'] || keys['ShiftRight'] || shiftDown || p.autoSprint || p.wTapSprint) && moving && fwd >= 0 && !p.ads && p.stamina > 4;
    if (wantsSprint) {
      if (p.onGround) {
        p.stamina = Math.max(0, p.stamina - 28 * dt);
      }
    } else {
      p.stamina = Math.min(100, p.stamina + 26 * dt);
    }

    p.slideCooldown = Math.max(0, p.slideCooldown - dt);
    p.bhopGrace = Math.max(0, p.bhopGrace - dt);

    let wishX = 0;
    let wishZ = 0;
    if (moving) {
      const len = Math.hypot(fwd, strafe);
      const nf = fwd / len;
      const ns = strafe / len;
      const sinY = Math.sin(p.yaw);
      const cosY = Math.cos(p.yaw);
      wishX = -sinY * nf + cosY * ns;
      wishZ = -cosY * nf - sinY * ns;
    }

    const horizSpeed = Math.hypot(p.vx, p.vz);
    const wantsCrouch = !!(keys['KeyC'] || keys['ControlLeft']);
    if (wantsCrouch && !p.crouching && p.onGround && horizSpeed > 5.2 && p.slideCooldown <= 0) {
      // Krunker Slide boost!
      p.slideTimer = 0.52;
      p.slideCooldown = 0.72;
      const sx = horizSpeed > 0.1 ? p.vx / horizSpeed : wishX;
      const sz = horizSpeed > 0.1 ? p.vz / horizSpeed : wishZ;
      p.vx += sx * 4.2;
      p.vz += sz * 4.2;
      window.soundEngine.playDash();
    }
    p.crouching = wantsCrouch;
    if (p.slideTimer > 0) p.slideTimer = Math.max(0, p.slideTimer - dt);

    // Smooth eye height for crouch / slide
    const targetEyeOffset = p.crouching || p.slideTimer > 0 ? -0.62 : 0;
    p.eyeOffset += (targetEyeOffset - p.eyeOffset) * Math.min(1, dt * 16);

    const weaponSpdMult = getCurrentWeapon().moveSpeedMult || 1.0;
    const maxGroundSpd = p.speed * getSpeedMult() * weaponSpdMult * (wantsSprint ? 1.38 : 1.0) * (p.ads ? 0.62 : 1.0) * (p.crouching && p.slideTimer <= 0 ? 0.65 : 1.0);

    if (p.onGround) {
      // Ground friction (paused briefly on landing during bhopGrace so chained jumps keep speed!)
      if (p.bhopGrace <= 0) {
        const friction = p.slideTimer > 0 ? 2.1 : (p.crouching ? 6.0 : 9.2);
        const drop = Math.max(0, 1 - friction * dt);
        p.vx *= drop;
        p.vz *= drop;
      }

      if (moving && p.slideTimer <= 0) {
        const proj = p.vx * wishX + p.vz * wishZ;
        const addSpd = maxGroundSpd - proj;
        if (addSpd > 0) {
          const accel = Math.min(addSpd, 64 * getSpeedMult() * dt);
          p.vx += wishX * accel;
          p.vz += wishZ * accel;
        }
      }
      if (moving && horizSpeed > 0.8) {
        p.bobPhase += dt * Math.min(18, horizSpeed * 1.25);
      }
    } else {
      // Air physics: near-zero drag (true inertia when releasing keys!) + Krunker air-strafe accumulation
      const airDrag = Math.pow(0.95, dt);
      p.vx *= airDrag;
      p.vz *= airDrag;

      if (moving) {
        const airWishCap = (wantsSprint ? 7.6 : 4.8) * getSpeedMult() * weaponSpdMult;
        const proj = p.vx * wishX + p.vz * wishZ;
        const addSpd = airWishCap - proj;
        if (addSpd > 0) {
          const airAccel = Math.min(addSpd, 46 * getSpeedMult() * dt);
          p.vx += wishX * airAccel;
          p.vz += wishZ * airAccel;
        }
      }
    }

    // Cap maximum accumulated speed so physics remain controllable
    const curSpd = Math.hypot(p.vx, p.vz);
    const maxAccumSpd = 24 * getSpeedMult();
    if (curSpd > maxAccumSpd) {
      p.vx = (p.vx / curSpd) * maxAccumSpd;
      p.vz = (p.vz / curSpd) * maxAccumSpd;
    }

    p.x += p.vx * dt;
    p.z += p.vz * dt;

    // Jump (with Coyote Time + Jump Buffer), gravity & climbable platforms
    p.coyoteTimer = p.onGround ? 0.11 : Math.max(0, p.coyoteTimer - dt);
    p.jumpBuffer = Math.max(0, p.jumpBuffer - dt);
    if ((keys['Space'] || p.jumpBuffer > 0) && (p.onGround || p.coyoteTimer > 0)) {
      p.vy = 9.6;
      p.onGround = false;
      p.coyoteTimer = 0;
      p.jumpBuffer = 0;
      p.bhopGrace = 0;
      p.slideTimer = 0;
      window.soundEngine.playJump();
    }
    const prevY = p.y;
    const wasOnGround = p.onGround;
    p.vy -= 21 * dt;
    p.y += p.vy * dt;

    resolveXZObstacles(p, Math.max(prevY, p.y));

    const floorY = getGroundHeightAt(p.x, p.z, p.radius, prevY);
    if (p.y <= floorY && p.vy <= 0) {
      p.y = floorY;
      p.vy = 0;
      if (!wasOnGround) {
        // Brief bhop grace window on landing to preserve Krunker momentum!
        p.bhopGrace = 0.11;
      }
      p.onGround = true;
    } else {
      p.onGround = false;
    }

    // Shooting
    const isLocked = document.pointerLockElement === renderer.domElement;
    ui.lockHint.classList.toggle('hidden', isLocked);
    if (mouse.left && isLocked) {
      tryShoot();
    }

    // ADS smooth FOV + per-weapon sight alignment + Optical Scope
    const w = getCurrentWeapon();
    const vm = viewmodels[w.id];
    const hipPos = (vm && vm.userData.hipPos) || { x: 0.25, y: -0.22, z: -0.46 };
    const adsPos = (vm && vm.userData.adsPos) || { x: 0.0, y: -0.08, z: -0.34 };
    const adsFov = (vm && vm.userData.adsFov) || 54;
    const hasScope = !!(vm && vm.userData.hasScope);

    p.ads = !w.melee && (mouse.right || p.adsToggle) && !p.reloading && isLocked;
    p.adsAlpha += ((p.ads ? 1 : 0) - p.adsAlpha) * Math.min(1, dt * 14);
    ui.crosshair.classList.toggle('ads', p.adsAlpha > 0.45);

    const scopeActive = hasScope && p.adsAlpha > 0.65;
    ui.adsScope.classList.toggle('hidden', !scopeActive);
    ui.adsScope.classList.toggle('barrett-scope', !!(vm && vm.userData.scopeType === 'barrett'));
    ui.crosshair.classList.toggle('scope-mode', scopeActive);
    weaponRig.visible = !scopeActive;

    const baseFov = curSpd > 11.5 ? clamp(75 + (curSpd - 11.5) * 1.1, 75, 92) : (wantsSprint ? 80 : 75);
    const targetFov = baseFov + (adsFov - baseFov) * p.adsAlpha;
    camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 14);
    camera.updateProjectionMatrix();

    // Recoil decay
    p.recoilZ = Math.max(0, p.recoilZ - dt * 0.85);
    p.recoilPitch = Math.max(0, p.recoilPitch - dt * 0.35);

    // Apply camera transform
    const shakeX = p.shake > 0 ? rand(-p.shake, p.shake) * 0.14 : 0;
    const shakeY = p.shake > 0 ? rand(-p.shake, p.shake) * 0.14 : 0;
    const walkBobY = moving && p.onGround && p.slideTimer <= 0 ? Math.sin(p.bobPhase) * 0.045 * (1 - p.adsAlpha * 0.7) : 0;

    camera.position.set(p.x + shakeX, p.y + EYE_HEIGHT + p.eyeOffset + walkBobY + shakeY, p.z);
    camera.rotation.y = p.yaw;
    camera.rotation.x = clamp(p.pitch + p.recoilPitch, -1.38, 1.38);
    camera.rotation.z = 0;

    // Weapon viewmodel animation with exact per-weapon ADS interpolation
    p.meleeAnim = Math.max(0, p.meleeAnim - dt);
    const meleeT = p.meleeAnim > 0 ? Math.sin((p.meleeAnim / 0.28) * Math.PI) : 0;

    const targetRigX = hipPos.x + (adsPos.x - hipPos.x) * p.adsAlpha - meleeT * 0.22;
    const targetRigY = p.reloading ? -0.46 : (hipPos.y + (adsPos.y - hipPos.y) * p.adsAlpha - meleeT * 0.04);
    const targetRigZ = (hipPos.z + (adsPos.z - hipPos.z) * p.adsAlpha) + p.recoilZ * (p.ads ? 0.55 : 1.0) - meleeT * 0.24;
    const bobScale = 1 - p.adsAlpha * 0.82;
    const bobX = moving && p.onGround ? Math.cos(p.bobPhase * 0.5) * 0.017 * bobScale : 0;
    const bobY = moving && p.onGround ? Math.abs(Math.sin(p.bobPhase * 0.5)) * 0.014 * bobScale : 0;

    weaponRig.position.x += (targetRigX + bobX - weaponRig.position.x) * Math.min(1, dt * 16);
    weaponRig.position.y += (targetRigY - bobY - weaponRig.position.y) * Math.min(1, dt * 16);
    weaponRig.position.z += (targetRigZ - weaponRig.position.z) * Math.min(1, dt * 20);
    weaponRig.rotation.x = p.reloading ? -0.68 : (p.recoilPitch * (p.ads ? 0.85 : 1.5) - meleeT * 0.55);
    weaponRig.rotation.y = meleeT * 0.65;
    weaponRig.rotation.z = meleeT * 0.85;

    // Minigun 6-barrel spin, barrel heat glow & cooling system
    p.overheatAudioCooldown = Math.max(0, p.overheatAudioCooldown - dt);
    const firingMinigun = w.id === 'minigun' && mouse.left && isLocked && !p.reloading && !p.minigunOverheated && p.mags.minigun > 0;
    if (!firingMinigun && p.minigunHeat > 0) {
      const coolRate = p.minigunOverheated ? 0.30 : 0.36;
      p.minigunHeat = Math.max(0, p.minigunHeat - coolRate * dt);
      if (p.minigunOverheated && p.minigunHeat <= 0.15) {
        p.minigunOverheated = false;
        pushFeed('❄️ MINIGUN RESFRIADA!', '#38bdf8');
      }
    }

    const mgVm = viewmodels.minigun;
    if (mgVm && mgVm.userData.barrelMat) {
      mgVm.userData.barrelMat.emissiveIntensity = p.minigunHeat * 1.65;
    }

    if (w.id === 'minigun' && vm && vm.userData.barrelGroup) {
      const spinning = (firingMinigun || (p.ads && !p.minigunOverheated)) && isLocked && !p.reloading && p.mags.minigun > 0;
      const targetSpin = spinning ? 24 : 0;
      vm.userData.barrelSpin += (targetSpin - vm.userData.barrelSpin) * Math.min(1, dt * (spinning ? 14 : 4));
      vm.userData.barrelGroup.rotation.z += vm.userData.barrelSpin * dt;

      if (p.minigunHeat > 0.72 && Math.random() < (p.minigunOverheated ? 0.55 : 0.25)) {
        spawnParticles3D(getWorldMuzzlePos(), 0xcbd5e1, 1, 2.2, 0.45);
      }
    }

    // Shotgun pump slide feedback after firing
    if (w.id === 'shotgun' && vm && vm.userData.pumpGroup) {
      const pumpBack = p.fireCooldown > 0.25 && p.fireCooldown < 0.6
        ? Math.sin(((p.fireCooldown - 0.25) / 0.35) * Math.PI) * 0.085
        : 0;
      vm.userData.pumpGroup.position.z = -0.36 + pumpBack;
    }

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
      let targetIsPlayer = false;
      let minD = t.range;
      for (const z of state.zombies) {
        const d = Math.hypot(z.x - t.x, z.z - t.z);
        if (d < minD) {
          minD = d;
          target = z;
          targetIsPlayer = false;
        }
      }
      // In PvP modes, local player's turrets also target enemy players
      if (mp.active && mp.isPvp() && (!t.ownerId || t.ownerId === mpClient.myId)) {
        for (const rp of mp.remotePlayers.values()) {
          if (!mpCanDamageRemote(rp)) continue;
          const d = Math.hypot(rp.x - t.x, rp.z - t.z);
          if (d < minD) {
            minD = d;
            target = rp;
            targetIsPlayer = true;
          }
        }
      }

      if (target) {
        t.head.rotation.y = Math.atan2(target.x - t.x, target.z - t.z);
        if (t.fireCooldown <= 0) {
          t.fireCooldown = 0.22;
          const start = new THREE.Vector3(t.x, 1.12, t.z);
          const end = new THREE.Vector3(target.x, targetIsPlayer ? (target.y + 1.15) : (1.2 * target.scale), target.z);
          spawnTracer(start, end, 0x38bdf8);
          if (targetIsPlayer) {
            mpClient.send({ type: 'p_hit', targetId: target.id, damage: 11, isHead: false, weaponId: 'turret', knockX: 0, knockZ: 0 });
          } else if (mp.isClientOnly()) {
            if (target.netId && (!t.ownerId || t.ownerId === mpClient.myId)) {
              mpClient.send({ type: 'z_hit', netId: target.netId, damage: Math.round(22 * getDamageMult()), isHead: false, part: 'torso', weaponId: 'turret', knockX: 0, knockZ: 0 });
            }
          } else {
            damageZombie(target, Math.round(22 * getDamageMult()), false, 0, 0);
          }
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
      const lim = getArenaHalf();
      let hit = pr.life <= 0 || pos.y <= 0.1 || Math.abs(pos.x) > lim || Math.abs(pos.z) > lim;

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
        if (!hit && mp.active && !pr.fromNet) {
          for (const rp of mp.remotePlayers.values()) {
            if (!mpCanDamageRemote(rp)) continue;
            const d = Math.hypot(rp.x - pos.x, rp.z - pos.z);
            if (d <= 0.85 && pos.y >= rp.y && pos.y <= rp.y + 2.0) {
              hit = true;
              break;
            }
          }
        }
        if (hit) {
          if (!pr.fromNet) {
            triggerExplosion3D(pos.clone(), pr.blastRadius, pr.damage, false, false, 'launcher');
          }
          dynamicGroup.remove(pr.mesh);
          state.projectiles.splice(i, 1);
        }
      } else if (pr.kind === 'acid' || pr.kind === 'boss_orb') {
        if (!hit) {
          const d = Math.hypot(state.player.x - pos.x, state.player.z - pos.z);
          if (d <= state.player.radius + 0.45 && Math.abs(pos.y - (state.player.y + 1.1)) < 1.15) {
            damagePlayer(pr.damage);
            hit = true;
          }
        }
        if (hit) {
          spawnParticles3D(pos, pr.kind === 'boss_orb' ? 0xf43f5e : 0xa3e635, 7, 4.5, 0.32);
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
        if (!g.fromNet) {
          triggerExplosion3D(g.mesh.position.clone(), g.radius, g.damage, false, false, 'grenade');
        }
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
        const baseEm = (z.isBoss && z.phase === 2) ? 0x3b0712 : 0x000000;
        const em = z.hitFlash > 0 ? 0x661111 : baseEm;
        z.materials.forEach((m) => m.emissive.setHex(em));
      }

      // Pick nearest ALIVE non-downed player (local or remote in Multiplayer)
      let targetP = p;
      let targetIsLocal = !(mp.active && (mp.downed || mp.spectating || mp.respawnTimer > 0));
      let bestDist = targetIsLocal ? Math.hypot(p.x - z.x, p.z - z.z) : Infinity;
      if (mp.active) {
        for (const rp of mp.remotePlayers.values()) {
          if (!rp.alive || rp.downed) continue;
          const rd = Math.hypot(rp.x - z.x, rp.z - z.z);
          if (rd < bestDist) {
            bestDist = rd;
            targetP = rp;
            targetIsLocal = false;
          }
        }
      }

      const dx = targetP.x - z.x;
      const dz = targetP.z - z.z;
      const d = Math.hypot(dx, dz) || 1;
      const yaw = Math.atan2(dx, dz);

      let spd = z.speed;
      let approach = true;

      if (z.isBoss) {
        // Check Phase 2 Enrage at <= 50% HP
        if (z.phase === 1 && z.hp <= z.maxHp * 0.5) {
          z.phase = 2;
          z.speed *= 1.28;
          spd = z.speed;
          window.soundEngine.playBossRoar();
          pushFeed('🔥 TITÃ ALFA ENFURECIDO (FASE 2)!', '#f43f5e');
          if (z.parts.bossAura) z.parts.bossAura.material.color.setHex(0xf43f5e);
        }

        if (z.parts.bossAura) {
          z.parts.bossAura.rotation.z += dt * (z.phase === 2 ? 3.5 : 1.5);
          const pulse = 1 + Math.sin(state.time * (z.phase === 2 ? 8 : 4)) * 0.1;
          z.parts.bossAura.scale.set(pulse, pulse, 1);
        }

        // Summon minions at 65% and 30% HP
        const ab = state.arenaBounds || { minX: -28, maxX: 28, minZ: -28, maxZ: 28 };
        if (!z.summoned65 && z.hp <= z.maxHp * 0.65) {
          z.summoned65 = true;
          window.soundEngine.playBossRoar();
          pushFeed(`💀 ${z.name} INVOCOU LACAIOS!`, '#c084fc');
          for (let m = 0; m < 4; m++) {
            const ang = (m / 4) * Math.PI * 2;
            spawnZombie('runner', clamp(z.x + Math.cos(ang) * 4, ab.minX + 2, ab.maxX - 2), clamp(z.z + Math.sin(ang) * 4, ab.minZ + 2, ab.maxZ - 2));
          }
        }
        if (!z.summoned30 && z.hp <= z.maxHp * 0.3) {
          z.summoned30 = true;
          window.soundEngine.playBossRoar();
          pushFeed(`💀 HORDA DO CHEFE INVOCADA!`, '#f43f5e');
          for (let m = 0; m < 4; m++) {
            const ang = (m / 4) * Math.PI * 2 + 0.4;
            spawnZombie(m === 0 ? 'spitter' : 'runner', clamp(z.x + Math.cos(ang) * 5, ab.minX + 2, ab.maxX - 2), clamp(z.z + Math.sin(ang) * 5, ab.minZ + 2, ab.maxZ - 2));
          }
        }

        // Ability 1: Ground Shockwave Slam (jump to dodge!)
        if (z.slamWindup > 0) {
          z.slamWindup -= dt;
          approach = false;
          z.mesh.position.y = Math.sin((1 - z.slamWindup / 0.85) * Math.PI) * 1.6;
          if (z.slamWindup <= 0) {
            z.mesh.position.y = 0;
            window.soundEngine.playBossSlam();
            p.shake = Math.max(p.shake, 0.48);
            const slamRad = z.phase === 2 ? 17 : 14;
            const ringMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.0, 36), ringMat);
            ring.rotation.x = -Math.PI / 2;
            ring.position.set(z.x, 0.14, z.z);
            dynamicGroup.add(ring);
            state.tracers.push({ mesh: ring, mat: ringMat, expandTo: slamRad, life: 0.42, maxLife: 0.42 });
            spawnTempLight(new THREE.Vector3(z.x, 1.2, z.z), 0xf43f5e, 6, 28, 0.4);
            spawnParticles3D(new THREE.Vector3(z.x, 0.4, z.z), 0xf43f5e, 20, 11, 0.55);

            const localDistSlam = Math.hypot(p.x - z.x, p.z - z.z);
            if (localDistSlam <= slamRad && p.y < 1.05) {
              damagePlayer(Math.round(z.damage * 0.78));
            }
            if (mp.isHost()) {
              mpClient.send({ type: 'boss_fx', kind: 'slam', x: z.x, z: z.z, radius: slamRad, damage: Math.round(z.damage * 0.78) });
            }
          }
        } else if (z.chargeWindup > 0) {
          // Ability 2: Dash Charge windup
          z.chargeWindup -= dt;
          approach = false;
          z.materials.forEach((m) => m.emissive.setHex(0x991b1b));
          if (z.chargeWindup <= 0) {
            const baseEm = z.phase === 2 ? 0x3b0712 : 0x000000;
            z.materials.forEach((m) => m.emissive.setHex(baseEm));
            z.chargeTimer = 0.9;
            z.chargeDirX = dx / d;
            z.chargeDirZ = dz / d;
          }
        } else if (z.chargeTimer > 0) {
          z.chargeTimer -= dt;
          approach = false;
          const dashSpd = spd * (z.phase === 2 ? 2.9 : 2.55);
          z.x += z.chargeDirX * dashSpd * dt;
          z.z += z.chargeDirZ * dashSpd * dt;
          if (Math.random() < 0.6) {
            spawnParticles3D(new THREE.Vector3(z.x, 0.9, z.z), 0xf43f5e, 2, 4, 0.25);
          }
        } else {
          z.slamCooldown -= dt;
          z.chargeCooldown -= dt;
          z.barrageCooldown -= dt;

          if (z.slamCooldown <= 0 && d < 13) {
            z.slamWindup = 0.85;
            z.slamCooldown = z.phase === 2 ? 5.6 : 7.8;
            window.soundEngine.playBossRoar();
            pushFeed('⚠️ SALTE! ONDA SÍSMICA!', '#fbbf24');
          } else if (z.chargeCooldown <= 0 && d < 24 && d > 5.5) {
            z.chargeWindup = 0.62;
            z.chargeCooldown = z.phase === 2 ? 4.2 : 5.8;
            pushFeed('⚠️ TITÃ PREPARANDO INVESTIDA!', '#f43f5e');
          } else if (z.barrageCooldown <= 0 && d > 5.0) {
            // Ability 3: Ranged Dark Energy Barrage (3 or 5 orbs)
            z.barrageCooldown = z.phase === 2 ? 3.2 : 4.8;
            const count = z.phase === 2 ? 5 : 3;
            const spreadStep = 0.17;
            const origin = new THREE.Vector3(z.x, 2.3, z.z);
            const baseYaw = Math.atan2(targetP.x - z.x, targetP.z - z.z);
            const dyAim = (targetP.y + 1.2 - origin.y) / Math.max(1, d);
            for (let b = 0; b < count; b++) {
              const offset = (b - (count - 1) / 2) * spreadStep;
              const ang = baseYaw + offset;
              const orb = new THREE.Mesh(
                new THREE.SphereGeometry(0.28, 10, 10),
                new THREE.MeshBasicMaterial({ color: z.phase === 2 ? 0xf43f5e : 0xc084fc })
              );
              orb.position.copy(origin);
              dynamicGroup.add(orb);
              const orbSpd = z.phase === 2 ? 21 : 17.5;
              state.projectiles.push({
                kind: 'boss_orb',
                mesh: orb,
                vx: Math.sin(ang) * orbSpd,
                vy: dyAim * orbSpd,
                vz: Math.cos(ang) * orbSpd,
                damage: Math.round(z.damage * 0.46),
                life: 3.2,
              });
            }
          }
        }
      }

      if (z.ranged) {
        z.spitCooldown -= dt;
        if (d < 15 && d > 6) approach = false;
        if (z.spitCooldown <= 0 && d < 24) {
          z.spitCooldown = rand(2.3, 3.2);
          const origin = new THREE.Vector3(z.x, z.y + 1.5 * z.scale, z.z);
          const targetVec = new THREE.Vector3(targetP.x, targetP.y + 1.25, targetP.z);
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

      // Slide around obstacles or gradually climb boxes/cars/crates
      const hitObs = resolveXZObstacles(z, z.y);
      let climbTarget = null;
      if (approach && !z.crawling && !z.isBoss && (hitObs || z.climbing || p.y > z.y + 0.2)) {
        const cand = getBlockingClimbableObstacle(z, z.y);
        if (cand) {
          const cx = clamp(z.x, cand.minX, cand.maxX);
          const cz = clamp(z.z, cand.minZ, cand.maxZ);
          const toBx = cx - z.x;
          const toBz = cz - z.z;
          const bDist = Math.hypot(toBx, toBz);
          const dotToward = bDist > 0.001 ? ((toBx / bDist) * (dx / d) + (toBz / bDist) * (dz / d)) : 1;
          if (z.climbing || dotToward > -0.15) {
            climbTarget = cand;
          }
        }
      }

      if (climbTarget) {
        z.climbing = true;
        z.vy = 0;
        const climbRate = (z.limping ? 0.62 : 1.0) * clamp(spd * 0.58, 1.35, 2.75);
        z.y += climbRate * dt;
        // Mantle BEFORE resolveXZObstacles' height - 0.22 threshold so zombies never drop at the lip!
        if (z.y >= climbTarget.height - 0.26) {
          z.y = climbTarget.height + 0.03;
          const padX = Math.min(0.42, (climbTarget.maxX - climbTarget.minX) * 0.35);
          const padZ = Math.min(0.42, (climbTarget.maxZ - climbTarget.minZ) * 0.35);
          const tx = clamp(z.x, climbTarget.minX + padX, climbTarget.maxX - padX);
          const tz = clamp(z.z, climbTarget.minZ + padZ, climbTarget.maxZ - padZ);
          const toX = tx - z.x;
          const toZ = tz - z.z;
          const toD = Math.hypot(toX, toZ);
          if (toD > 0.01) {
            const step = Math.min(toD, z.radius + 0.34);
            z.x += (toX / toD) * step;
            z.z += (toZ / toD) * step;
          }
          z.climbing = false;
        }
      } else {
        z.climbing = false;
        if (hitObs && approach) {
          const moved = Math.hypot(z.x - prevX, z.z - prevZ);
          if (moved < spd * dt * 0.45) {
            z.x += (-dz / d) * z.steerDir * spd * 0.9 * dt;
            z.z += (dx / d) * z.steerDir * spd * 0.9 * dt;
            resolveXZObstacles(z, z.y);
          }
        }
        const groundY = getGroundHeightAt(z.x, z.z, z.radius, z.y);
        if (z.y > groundY) {
          z.vy -= 22 * dt;
          z.y += z.vy * dt;
          if (z.y <= groundY) {
            z.y = groundY;
            z.vy = 0;
          }
        } else {
          z.y = groundY;
          z.vy = 0;
        }
      }

      // Animate articulated limbs (crawling, climbing, limping, or normal walk)
      z.stride += dt * (z.climbing ? 9.5 : approach ? spd * 2.4 : 2.5);
      const swing = Math.sin(z.stride);
      let limpDip = 0;
      if (z.crawling) {
        z.parts.leftArm.rotation.x = -0.35 + swing * 0.45;
        z.parts.rightArm.rotation.x = -0.35 - swing * 0.45;
        z.parts.torso.rotation.x = Math.PI * 0.38;
        z.parts.torso.rotation.z = swing * 0.1;
      } else if (z.climbing) {
        z.parts.leftArm.rotation.x = -1.6 + swing * 0.55;
        z.parts.rightArm.rotation.x = -1.6 - swing * 0.55;
        z.parts.leftLeg.rotation.x = z.limbs.leftLeg ? swing * 0.65 - 0.25 : 0;
        z.parts.rightLeg.rotation.x = z.limbs.rightLeg ? -swing * 0.65 - 0.25 : 0;
        z.parts.torso.rotation.x = 0.24;
        z.parts.torso.rotation.z = swing * 0.08;
      } else if (z.limping) {
        const limpStep = Math.max(0, swing);
        limpDip = -limpStep * 0.18 * z.scale;
        z.parts.leftLeg.rotation.x = z.limbs.leftLeg ? swing * 0.42 : 0;
        z.parts.rightLeg.rotation.x = z.limbs.rightLeg ? swing * 0.42 : 0;
        z.parts.leftArm.rotation.x = -0.28 + swing * 0.25;
        z.parts.rightArm.rotation.x = -0.28 - swing * 0.25;
        z.parts.torso.rotation.x = 0.16 + limpStep * 0.1;
        z.parts.torso.rotation.z = z.limpSide * (0.22 + limpStep * 0.12);
      } else {
        z.parts.leftLeg.rotation.x = swing * 0.55;
        z.parts.rightLeg.rotation.x = -swing * 0.55;
        z.parts.leftArm.rotation.x = -0.15 + swing * 0.18;
        z.parts.rightArm.rotation.x = -0.15 - swing * 0.18;
        z.parts.torso.rotation.x = 0.06;
        z.parts.torso.rotation.z = swing * 0.05;
      }

      z.mesh.position.x = z.x;
      z.mesh.position.z = z.z;
      if (!z.isBoss || z.slamWindup <= 0) z.mesh.position.y = z.y + limpDip;
      z.mesh.rotation.y = yaw;

      // Melee bite attack against local player
      const localD = Math.hypot(p.x - z.x, p.z - z.z);
      if (localD <= z.radius + p.radius + 0.55 && Math.abs((p.y + 0.85) - (z.y + 0.85 * z.scale)) < 1.38 * z.scale && z.attackCooldown <= 0) {
        damagePlayer(z.damage);
        z.attackCooldown = z.isBoss ? 0.85 : 0.95;
      }
    }
  }

  function updatePickups(dt) {
    const p = state.player;
    let closestSwap = null;
    let closestSwapDist = 2.4;

    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const pk = state.pickups[i];
      pk.life -= dt;
      pk.phase += dt * 3.5;
      pk.mesh.rotation.y += dt * 2.2;
      pk.mesh.position.y = (pk.kind === 'weapon' ? 0.56 : 0.72) + Math.sin(pk.phase) * (pk.kind === 'weapon' ? 0.1 : 0.18);

      if (pk.life <= 0) {
        dynamicGroup.remove(pk.mesh);
        state.pickups.splice(i, 1);
        continue;
      }

      const dist = Math.hypot(p.x - pk.x, p.z - pk.z);

      if (pk.kind === 'weapon') {
        const w = WEAPONS.find((x) => x.id === pk.weaponId);
        if (!w) continue;
        const alreadyOwned = state.unlockedWeapons.has(pk.weaponId);
        if (alreadyOwned) {
          if (!isWeaponInfinite(w) && dist <= p.radius + 1.15) {
            const ammoGain = pk.savedAmmo !== null ? ((pk.savedMag || 0) + pk.savedAmmo) : Math.ceil((w.ammoPack || w.magSize * 2) * 0.7);
            state.sharedAmmo[w.id] += ammoGain;
            window.soundEngine.playPickup();
            pushFeed(`⚡ +${ammoGain} MUN. (${w.shortName.toUpperCase()})`, '#38bdf8');
            dynamicGroup.remove(pk.mesh);
            state.pickups.splice(i, 1);
          }
          continue;
        }

        if (state.storyFirearms.length < 2) {
          if (dist <= p.radius + 1.15) {
            grantStoryWeapon(pk.weaponId, pk.savedMag, pk.savedAmmo);
            window.soundEngine.playPickup();
            pushFeed(`🔫 ${w.name.toUpperCase()} COLETADA! (${state.storyFirearms.length}/2)`, '#fde047');
            dynamicGroup.remove(pk.mesh);
            state.pickups.splice(i, 1);
          }
        } else if (dist <= closestSwapDist) {
          closestSwap = pk;
          closestSwapDist = dist;
        }
        continue;
      }

      if (pk.kind === 'ammo' && config.mode === 'story') {
        const hasLimitedGun = state.storyFirearms.some((id) => {
          const fw = WEAPONS.find((x) => x.id === id);
          return fw && !isWeaponInfinite(fw);
        });
        if (!hasLimitedGun) {
          if (dist <= p.radius + 1.0 && state.time - state.lastAmmoPromptAt > 4.0) {
            state.lastAmmoPromptAt = state.time;
            pushFeed('⚡ Pegue uma arma no chão para coletar munição!', '#38bdf8');
          }
          continue;
        }
      }

      if (dist <= p.radius + 1.15) {
        collectPickup(pk);
        dynamicGroup.remove(pk.mesh);
        state.pickups.splice(i, 1);
      }
    }

    state.nearbyWeaponPickup = closestSwap;
    if (ui.weaponPrompt) {
      if (closestSwap && state.screen === 'playing' && !state.climbQte.active) {
        const newW = WEAPONS.find((x) => x.id === closestSwap.weaponId);
        const dropId = getStorySwapDropId();
        const dropW = WEAPONS.find((x) => x.id === dropId);
        ui.weaponPrompt.innerHTML = `🔄 <kbd>E</kbd> TROCAR ${dropW ? dropW.shortName.toUpperCase() : 'ARMA'} POR ${newW ? newW.name.toUpperCase() : 'NOVA'}`;
        ui.weaponPrompt.classList.remove('hidden');
      } else {
        ui.weaponPrompt.classList.add('hidden');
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

    for (let i = state.debris.length - 1; i >= 0; i--) {
      const db = state.debris[i];
      db.life -= dt;
      if (db.life <= 0) {
        dynamicGroup.remove(db.mesh);
        state.debris.splice(i, 1);
        continue;
      }
      db.vy -= 19 * dt;
      db.mesh.position.x += db.vx * dt;
      db.mesh.position.y += db.vy * dt;
      db.mesh.position.z += db.vz * dt;
      db.mesh.rotation.x += db.rx * dt;
      db.mesh.rotation.y += db.ry * dt;
      db.mesh.rotation.z += db.rz * dt;
      if (db.mesh.position.y < db.halfH) {
        db.mesh.position.y = db.halfH;
        db.vy *= -0.32;
        db.vx *= 0.65;
        db.vz *= 0.65;
        db.rx *= 0.5;
        db.ry *= 0.5;
        db.rz *= 0.5;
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

  // ==================== 2D ROTATING TACTICAL MINIMAP ====================
  function drawRadar() {
    const w = radarCanvas.width;
    const h = radarCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const range = 36; // meters visible from center to edge
    const scale = (w / 2 - 4) / range;

    radarCtx.clearRect(0, 0, w, h);

    const p = state.player;
    const b = state.arenaBounds || { minX: -getArenaHalf(), maxX: getArenaHalf(), minZ: -getArenaHalf(), maxZ: getArenaHalf() };

    radarCtx.save();

    // World-space rotated around player heading
    radarCtx.save();
    radarCtx.translate(cx, cy);
    radarCtx.rotate(p.yaw);
    radarCtx.scale(scale, scale);
    radarCtx.translate(-p.x, -p.z);

    // Arena floor & perimeter border
    radarCtx.fillStyle = state.inBossArena ? 'rgba(38, 12, 24, 0.92)' : 'rgba(15, 23, 36, 0.92)';
    radarCtx.fillRect(b.minX, b.minZ, b.maxX - b.minX, b.maxZ - b.minZ);

    // Tactical grid (every 10m)
    radarCtx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    radarCtx.lineWidth = 1 / scale;
    radarCtx.beginPath();
    for (let gx = Math.ceil(b.minX / 10) * 10; gx <= b.maxX; gx += 10) {
      radarCtx.moveTo(gx, b.minZ);
      radarCtx.lineTo(gx, b.maxZ);
    }
    for (let gz = Math.ceil(b.minZ / 10) * 10; gz <= b.maxZ; gz += 10) {
      radarCtx.moveTo(b.minX, gz);
      radarCtx.lineTo(b.maxX, gz);
    }
    radarCtx.stroke();

    // Arena wall outline
    radarCtx.strokeStyle = state.inBossArena ? '#f43f5e' : '#ef4444';
    radarCtx.lineWidth = 2.5 / scale;
    radarCtx.strokeRect(b.minX, b.minZ, b.maxX - b.minX, b.maxZ - b.minZ);

    // Draw all 3D obstacles on minimap
    const obsColors = {
      car: '#64748b',
      car_roof: '#94a3b8',
      crate: '#b45309',
      barrier: '#475569',
      container: '#0f766e',
      tank: '#65a30d',
      pillar: '#9f1239',
    };
    for (const b of obstacleBoxes) {
      radarCtx.fillStyle = obsColors[b.kind] || '#475569';
      radarCtx.fillRect(b.minX, b.minZ, b.maxX - b.minX, b.maxZ - b.minZ);
    }

    // Turrets & range rings
    for (const t of state.turrets) {
      radarCtx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      radarCtx.lineWidth = 1 / scale;
      radarCtx.beginPath();
      radarCtx.arc(t.x, t.z, t.range, 0, Math.PI * 2);
      radarCtx.stroke();

      radarCtx.fillStyle = '#38bdf8';
      radarCtx.fillRect(t.x - 0.9, t.z - 0.9, 1.8, 1.8);
    }

    // Pickups (color-coded)
    const pkColors = {
      medkit: '#22c55e',
      bandage: '#f8fafc',
      weapon: '#fde047',
      ammo: '#38bdf8',
      cash: '#fbbf24',
      fury: '#f97316',
      adrenaline: '#c084fc',
      nuke: '#fde047',
    };
    for (const pk of state.pickups) {
      radarCtx.fillStyle = pkColors[pk.kind] || '#4ade80';
      radarCtx.beginPath();
      radarCtx.arc(pk.x, pk.z, pk.kind === 'weapon' ? 1.05 : 0.75, 0, Math.PI * 2);
      radarCtx.fill();
    }

    // Zombies
    for (const z of state.zombies) {
      radarCtx.fillStyle = z.isBoss ? '#e879f9' : '#ef4444';
      radarCtx.beginPath();
      radarCtx.arc(z.x, z.z, z.isBoss ? 1.7 : 0.85, 0, Math.PI * 2);
      radarCtx.fill();
      if (z.isBoss) {
        radarCtx.strokeStyle = '#ffffff';
        radarCtx.lineWidth = 1.5 / scale;
        radarCtx.stroke();
      }
    }

    // Multiplayer Remote Players on Minimap
    if (mp.active) {
      const myTeam = mpClient.myPlayer ? mpClient.myPlayer.team : 'blue';
      for (const rp of mp.remotePlayers.values()) {
        if (!rp.alive) continue;
        const isEnemy = mp.mode === 'pvp_ffa' || mp.mode === 'pvp_zombies' || (mp.mode === 'pvp_tdm' && rp.team !== myTeam);
        radarCtx.fillStyle = rp.downed ? '#fbbf24' : (isEnemy ? '#f97316' : (rp.color || '#38bdf8'));
        radarCtx.beginPath();
        radarCtx.arc(rp.x, rp.z, rp.downed ? 1.35 : 1.15, 0, Math.PI * 2);
        radarCtx.fill();
        radarCtx.strokeStyle = rp.downed ? '#22c55e' : '#ffffff';
        radarCtx.lineWidth = 1.2 / scale;
        radarCtx.stroke();
      }
    }

    radarCtx.restore();

    // Screen-space Portal / Story Checkpoint beacon (clamped to minimap border so it's always visible)
    const wp = state.portal || state.storyCheckpoint;
    if (wp) {
      const dx = wp.x - p.x;
      const dz = wp.z - p.z;
      const cosY = Math.cos(p.yaw);
      const sinY = Math.sin(p.yaw);
      const rx = (dx * cosY - dz * sinY) * scale;
      const ry = (dx * sinY + dz * cosY) * scale;
      const px = clamp(cx + rx, 10, w - 10);
      const py = clamp(cy + ry, 10, h - 10);
      const isCp = !state.portal && !!state.storyCheckpoint;
      const isPurplePortal = state.portal && (state.portal.kind === 'boss' || state.portal.kind === 'story_boss');
      radarCtx.strokeStyle = isCp ? '#38bdf8' : (isPurplePortal ? '#c084fc' : '#34d399');
      radarCtx.fillStyle = isCp ? 'rgba(56,189,248,0.35)' : (isPurplePortal ? 'rgba(192,132,252,0.35)' : 'rgba(52,211,153,0.35)');
      radarCtx.lineWidth = 2.5;
      radarCtx.beginPath();
      radarCtx.arc(px, py, 6.5, 0, Math.PI * 2);
      radarCtx.fill();
      radarCtx.stroke();
    }

    // Player FOV cone pointing UP
    radarCtx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    radarCtx.beginPath();
    radarCtx.moveTo(cx, cy);
    radarCtx.arc(cx, cy, w * 0.45, -Math.PI / 2 - 0.55, -Math.PI / 2 + 0.55);
    radarCtx.closePath();
    radarCtx.fill();

    // Player center arrow
    radarCtx.fillStyle = '#ffffff';
    radarCtx.beginPath();
    radarCtx.moveTo(cx, cy - 6);
    radarCtx.lineTo(cx - 4.5, cy + 4.5);
    radarCtx.lineTo(cx + 4.5, cy + 4.5);
    radarCtx.closePath();
    radarCtx.fill();

    // Rotating North ("N") compass marker on rim
    const nx = cx + Math.sin(p.yaw) * (w / 2 - 12);
    const ny = cy - Math.cos(p.yaw) * (h / 2 - 12);
    radarCtx.fillStyle = '#fbbf24';
    radarCtx.font = 'bold 10px sans-serif';
    radarCtx.textAlign = 'center';
    radarCtx.textBaseline = 'middle';
    radarCtx.fillText('N', nx, ny);

    radarCtx.restore();
  }

  // ==================== HUD & SHOP ====================
  function renderWeaponSlots() {
    ui.weaponSlots.innerHTML = '';
    if (config.mode === 'story') {
      const knifeIdx = WEAPONS.findIndex((w) => w.id === 'knife');
      const storyEntries = [
        { key: 1, idx: knifeIdx },
        { key: 2, idx: state.storyFirearms[0] ? WEAPONS.findIndex((w) => w.id === state.storyFirearms[0]) : -1 },
        { key: 3, idx: state.storyFirearms[1] ? WEAPONS.findIndex((w) => w.id === state.storyFirearms[1]) : -1 },
      ];
      storyEntries.forEach(({ key, idx }) => {
        const w = idx >= 0 ? WEAPONS[idx] : null;
        const slot = document.createElement('div');
        if (!w || !state.unlockedWeapons.has(w.id)) {
          slot.className = 'weapon-slot locked';
          slot.innerHTML = `
            <span class="slot-key">${key}</span>
            <div class="slot-icon">▫️</div>
            <div class="slot-name">Slot Livre</div>
          `;
        } else {
          slot.className = 'weapon-slot' + (state.player.weaponIndex === idx ? ' active' : '');
          slot.innerHTML = `
            <span class="slot-key">${key}</span>
            <div class="slot-icon">${w.icon}</div>
            <div class="slot-name">${w.shortName}</div>
          `;
          slot.addEventListener('click', () => switchWeapon(idx));
        }
        ui.weaponSlots.appendChild(slot);
      });
      return;
    }

    WEAPONS.forEach((w, idx) => {
      if (!state.unlockedWeapons.has(w.id)) return;
      const slot = document.createElement('div');
      slot.className = 'weapon-slot' + (state.player.weaponIndex === idx ? ' active' : '');
      slot.innerHTML = `
        <span class="slot-key">${idx + 1}</span>
        <div class="slot-icon">${w.icon}</div>
        <div class="slot-name">${w.shortName}</div>
      `;
      slot.addEventListener('click', () => switchWeapon(idx));
      ui.weaponSlots.appendChild(slot);
    });
  }

  function syncFlashlight() {
    const w = getCurrentWeapon();
    flashlight.intensity = w && w.melee ? 0 : (state.player.flashlightOn ? 2.8 : 0);
  }

  function switchWeapon(idx) {
    const w = WEAPONS[idx];
    if (!w || !state.unlockedWeapons.has(w.id)) return;
    if (state.player.weaponIndex === idx) return;
    state.player.weaponIndex = idx;
    if (!w.melee) state.lastFirearmId = w.id;
    state.player.reloading = false;
    state.player.fireCooldown = 0.14;
    if (w.melee) state.player.flashlightOn = false;
    syncFlashlight();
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
    ui.flashlightStatus.textContent = w.melee ? '🔦 BLOQ. (FACA)' : (p.flashlightOn ? '🔦 ON [F]' : '🔦 OFF [F]');

    const curSpeed = Math.hypot(p.vx, p.vz);
    ui.hudSpeed.textContent = `${curSpeed.toFixed(1)} m/s`;
    ui.hudSpeed.classList.toggle('fast', curSpeed >= 10.5 && curSpeed < 15.5);
    ui.hudSpeed.classList.toggle('turbo', curSpeed >= 15.5);

    ui.hudWeaponName.textContent = w.name;
    if (w.melee) {
      ui.hudAmmo.textContent = 'CORPO A CORPO';
    } else {
      const reserve = isWeaponInfinite(w) ? '∞' : (state.sharedAmmo[w.id] || 0);
      ui.hudAmmo.textContent = `${p.mags[w.id]} / ${reserve}`;
    }

    if (w.id === 'minigun' && (p.minigunHeat > 0.01 || p.minigunOverheated)) {
      const heatPct = Math.round(p.minigunHeat * 100);
      ui.heatBarWrap.classList.remove('hidden');
      ui.heatBarWrap.classList.toggle('overheated', p.minigunOverheated);
      ui.heatBarFill.style.width = `${heatPct}%`;
      ui.heatBarLabel.textContent = p.minigunOverheated
        ? `🔥 SUPERAQUECIDA! ESFRIANDO (${heatPct}%)`
        : `🌡️ CALOR MINIGUN: ${heatPct}%`;
    } else {
      ui.heatBarWrap.classList.add('hidden');
      ui.heatBarWrap.classList.remove('overheated');
    }

    if (p.reloading) {
      ui.reloadBarWrap.classList.remove('hidden');
      const pct = clamp(1 - p.reloadTimer / p.reloadDuration, 0, 1);
      ui.reloadBarFill.style.width = `${pct * 100}%`;
    } else {
      ui.reloadBarWrap.classList.add('hidden');
    }

    if (mp.active && mp.isPvp()) {
      const meta = window.MP_MODES[mp.mode];
      ui.hudWaveLabel.textContent = meta ? meta.short : 'PVP';
      ui.hudWave.textContent = mp.mode === 'pvp_zombies' ? `ONDA ${state.wave}` : `${mpClient.room ? mpClient.room.players.length : 1}P`;
    } else if (state.testMode) {
      ui.hudWaveLabel.textContent = mp.active ? 'TESTE CO-OP ($∞)' : 'TESTE ($∞)';
      ui.hudWave.textContent = state.wave;
    } else if (config.mode === 'story') {
      const chap = STORY_CHAPTERS[state.storyChapter] || STORY_CHAPTERS[0];
      ui.hudWaveLabel.textContent = mp.active ? 'HISTÓRIA CO-OP' : 'HISTÓRIA';
      ui.hudWave.textContent = chap.inBossArena ? `CAP. ${chap.roman}` : `CAP. ${chap.roman} • ${state.storyWave + 1}/${chap.waves.length}`;
    } else {
      ui.hudWaveLabel.textContent = mp.active ? 'CO-OP ONDA' : 'ONDA';
      ui.hudWave.textContent = state.wave;
    }
    ui.hudZombies.textContent = state.zombies.length + state.zombiesToSpawn.length;
    ui.hudKills.textContent = state.kills;
    ui.hudHeadshots.textContent = state.headshots;
    ui.hudScore.textContent = state.score.toLocaleString('pt-BR');
    ui.hudCash.textContent = state.testMode ? '$∞' : `$${state.cash}`;
    ui.hudGrenades.textContent = state.grenades;
    ui.hudTurrets.textContent = state.turretStock;

    const isStory = config.mode === 'story';
    if (ui.btnShopOpen) ui.btnShopOpen.classList.toggle('hidden', isStory);
    if (ui.btnPauseShop) ui.btnPauseShop.classList.toggle('hidden', isStory);
    if (ui.hudCashRow) ui.hudCashRow.classList.toggle('hidden', isStory);
    if (ui.turretInfo) ui.turretInfo.classList.toggle('hidden', isStory);
    if (ui.turretSep) ui.turretSep.classList.toggle('hidden', isStory);
    const showBandages = isStory || state.bandages > 0;
    if (ui.bandageInfo) ui.bandageInfo.classList.toggle('hidden', !showBandages);
    if (ui.bandageSep) ui.bandageSep.classList.toggle('hidden', !showBandages);
    if (ui.hudBandages) ui.hudBandages.textContent = state.bandages;

    const boss = state.zombies.find((z) => z.isBoss);
    if (boss) {
      ui.bossBarContainer.classList.remove('hidden');
      ui.bossBarContainer.classList.toggle('enraged', boss.phase === 2);
      ui.bossName.textContent = `${boss.name} — ONDA ${state.wave}`;
      ui.bossPhase.textContent = boss.phase === 2 ? '🔥 FASE 2 — ENFURECIDO!' : 'FASE 1';
      ui.bossHpBar.style.width = `${clamp((boss.hp / boss.maxHp) * 100, 0, 100)}%`;
    } else {
      ui.bossBarContainer.classList.add('hidden');
      ui.bossBarContainer.classList.remove('enraged');
    }

    if (state.portal) {
      ui.portalPrompt.classList.remove('hidden');
      const isReturn = state.portal.kind === 'return' || state.portal.kind === 'story_next' || state.portal.kind === 'story_victory';
      ui.portalPrompt.classList.toggle('return-mode', isReturn);
      if (state.portal.kind === 'story_victory') {
        ui.portalPrompt.textContent = '🌅 PORTAL DO AMANHECER — Entre para concluir a história!';
      } else if (state.portal.kind === 'story_next') {
        ui.portalPrompt.textContent = '📖 PORTAL DE AVANÇO — Entre para abrir o próximo capítulo!';
      } else if (state.portal.kind === 'story_boss') {
        ui.portalPrompt.textContent = '🌀 FENDA DO TITÃ — Entre no portal roxo para o Ato Final!';
      } else {
        ui.portalPrompt.textContent = isReturn
          ? '🌀 PORTAL DE RETORNO ABERTO — Colete os itens e entre para continuar!'
          : '🌀 PORTAL DO CHEFE ABERTO — Caminhe até o portal roxo no mapa!';
      }
    } else if (state.storyCheckpoint) {
      const distCp = Math.round(Math.hypot(state.player.x - state.storyCheckpoint.x, state.player.z - state.storyCheckpoint.z));
      ui.portalPrompt.classList.remove('hidden');
      ui.portalPrompt.classList.add('return-mode');
      ui.portalPrompt.textContent = `📍 SIGA PELA RUA ATÉ O PONTO DE CONTROLE (${distCp}m)`;
    } else {
      ui.portalPrompt.classList.add('hidden');
    }

    ui.minimapLabel.textContent = state.inBossArena
      ? (config.mode === 'story' ? 'MINIMAPA • CRATERA VIOLETA' : 'MINIMAPA • ARENA DO TITÃ')
      : (state.storyRoute
        ? `MINIMAPA • ${(STORY_CHAPTERS[state.storyChapter]?.shortName || 'CAMPANHA').toUpperCase()}`
        : `MINIMAPA • ${(MAP_NAMES[state.mapIndex] || MAP_NAMES[0]).toUpperCase()}`);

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
    if (config.mode === 'story') {
      window.soundEngine.playEmpty();
      pushFeed('🔒 LOJA BLOQUEADA NA HISTÓRIA — Colete armas e bandagens no mapa!', '#f59e0b');
      return;
    }
    if (state.screen !== 'playing' && state.screen !== 'paused' && state.screen !== 'book') return;
    state.shopReturnScreen = state.screen === 'book' ? 'book' : 'playing';
    state.screen = 'shop';
    resetClimbQte();
    ui.climbPrompt.classList.add('hidden');
    if (ui.weaponPrompt) ui.weaponPrompt.classList.add('hidden');
    mouse.left = false;
    mouse.right = false;
    releaseLock();
    state.player.adsToggle = false;
    ui.adsScope.classList.add('hidden');
    ui.pauseModal.classList.add('hidden');
    ui.storybookModal.classList.add('hidden');
    ui.lockHint.classList.add('hidden');
    ui.shopModal.classList.remove('hidden');
    renderShop();
  }

  function closeShop() {
    if (state.screen !== 'shop') return;
    ui.shopModal.classList.add('hidden');
    if (state.shopReturnScreen === 'book') {
      state.screen = 'book';
      ui.storybookModal.classList.remove('hidden');
      renderStoryBookPage();
      return;
    }
    state.screen = 'playing';
    renderWeaponSlots();
    updateHUD();
    requestLock();
  }

  function renderShop() {
    ui.shopCash.textContent = state.testMode ? '$∞' : `$${state.cash}`;

    ui.shopWeaponsList.innerHTML = '';
    WEAPONS.forEach((w, idx) => {
      if (w.infinite) return;
      const unlocked = state.unlockedWeapons.has(w.id);
      const cost = unlocked ? w.ammoCost : w.unlockCost;
      const canAfford = state.testMode || state.cash >= cost;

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
        if (!state.testMode && state.cash < cost) return;
        if (!state.testMode) state.cash -= cost;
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
      const canBuy = !u.disabled && (state.testMode || state.cash >= u.cost);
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
        if (u.disabled || (!state.testMode && state.cash < u.cost)) return;
        if (!state.testMode) state.cash -= u.cost;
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
    if (mp.chatOpen) mpCloseChat();
    state.screen = 'paused';
    resetClimbQte();
    ui.climbPrompt.classList.add('hidden');
    if (ui.weaponPrompt) ui.weaponPrompt.classList.add('hidden');
    if (ui.btnPauseShop) ui.btnPauseShop.classList.toggle('hidden', config.mode === 'story');
    if (ui.btnPauseLobby) ui.btnPauseLobby.classList.toggle('hidden', !mp.active);
    const btnRestart = document.getElementById('btn-restart-pause');
    if (btnRestart) btnRestart.classList.toggle('hidden', mp.active && !mp.isHost());
    mouse.left = false;
    mouse.right = false;
    state.player.adsToggle = false;
    ui.adsScope.classList.add('hidden');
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
    if (mp.active || (mpClient && mpClient.room)) {
      mpLeaveMatchToMenu();
    }
    state.screen = 'menu';
    resetClimbQte();
    ui.climbPrompt.classList.add('hidden');
    if (ui.weaponPrompt) ui.weaponPrompt.classList.add('hidden');
    state.inBossArena = false;
    state.mapIndex = 0;
    releaseLock();
    clearDynamicObjects();
    buildArena3D(0);
    ui.hud.classList.add('hidden');
    ui.crosshair.classList.add('hidden');
    ui.adsScope.classList.add('hidden');
    ui.lockHint.classList.add('hidden');
    ui.portalPrompt.classList.add('hidden');
    ui.storybookModal.classList.add('hidden');
    ui.pauseModal.classList.add('hidden');
    ui.shopModal.classList.add('hidden');
    ui.gameoverModal.classList.add('hidden');
    if (ui.mpMatchEndModal) ui.mpMatchEndModal.classList.add('hidden');
    if (ui.mpLobbyModal) ui.mpLobbyModal.classList.add('hidden');
    ui.startScreen.classList.remove('hidden');
    refreshRecordsUI();
    renderChapterPicker();
  }

  // ==================== INPUT & POINTER LOCK ====================
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function clearInputKeys() {
    for (const k of Object.keys(keys)) keys[k] = false;
    shiftDown = false;
    mouse.left = false;
    mouse.right = false;
    state.player.wTapSprint = false;
  }

  window.addEventListener('blur', clearInputKeys);

  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === renderer.domElement;
    if (!locked) {
      clearInputKeys();
      if (state.screen === 'playing' && !intentionalUnlock) {
        // ESC naturally exits pointer lock -> pause cleanly so player isn't attacked
        pauseGame();
      }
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
    const wId = getCurrentWeapon().id;
    const adsSensMult = wId === 'barrett' ? 0.34 : (wId === 'rifle' ? 0.48 : 0.68);
    const sens = 0.0021 * config.sensitivity * (state.player.ads ? adsSensMult : 1.0);
    state.player.yaw -= e.movementX * sens;
    state.player.pitch = clamp(state.player.pitch - e.movementY * sens, -1.36, 1.36);
  });

  window.addEventListener('mousedown', (e) => {
    if (state.screen !== 'playing') return;
    if (e.button === 0) {
      if (state.climbQte.active && document.pointerLockElement === renderer.domElement) {
        handleClimbQteClick();
        return;
      }
      mouse.left = true;
    }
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
    if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
      return;
    }
    shiftDown = !!e.shiftKey;
    keys[e.code] = true;

    if (state.screen === 'playing' && (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
      e.preventDefault();
    }

    if (e.code === 'Tab' && mp.active && (state.screen === 'playing' || state.screen === 'paused')) {
      e.preventDefault();
      mp.scoreboardOpen = true;
      mpRenderScoreboard();
      if (ui.mpScoreboard) ui.mpScoreboard.classList.remove('hidden');
      return;
    }

    if ((e.code === 'Enter' || e.code === 'KeyY') && mp.active && state.screen === 'playing' && !mp.chatOpen) {
      e.preventDefault();
      mpOpenChat();
      return;
    }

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
      if (state.screen === 'playing' || state.screen === 'book') openShop();
      else if (state.screen === 'shop') closeShop();
      return;
    }

    if (state.screen !== 'playing') return;

    if (state.climbQte.active) {
      if ((e.code === 'Space' || e.code === 'KeyE') && !e.repeat) {
        e.preventDefault();
        handleClimbQteClick();
      }
      return;
    }

    if (e.code === 'Space' && !e.repeat) {
      state.player.jumpBuffer = 0.14;
    }
    if (e.code === 'KeyW' && !e.repeat) {
      const nowMs = performance.now();
      if (nowMs - state.player.lastWPressAt < 280) {
        state.player.wTapSprint = true;
      }
      state.player.lastWPressAt = nowMs;
    }
    if ((e.code === 'KeyZ' || e.code === 'CapsLock') && !e.repeat) {
      state.player.autoSprint = !state.player.autoSprint;
      pushFeed(state.player.autoSprint ? '🏃 CORRIDA AUTOMÁTICA: ATIVADA [Z]' : '🚶 CORRIDA AUTOMÁTICA: DESATIVADA', '#38bdf8');
    }

    if (e.code === 'KeyE' && !e.repeat) {
      if (state.nearbyWeaponPickup) {
        swapGroundWeapon(state.nearbyWeaponPickup);
        return;
      }
      if (state.climbTarget) {
        startClimbQte(state.climbTarget);
        return;
      }
    }

    if (e.code === 'KeyH' && !e.repeat) useBandage();
    if (e.code === 'KeyR') tryReload();
    if (e.code === 'KeyG') throwGrenade3D();
    if (e.code === 'KeyT' && config.mode !== 'story') deployTurret3D();
    if (e.code === 'KeyV') state.player.adsToggle = !state.player.adsToggle;
    if (e.code === 'KeyF') {
      if (getCurrentWeapon().melee) {
        state.player.flashlightOn = false;
        syncFlashlight();
        pushFeed('🔦 Lanterna não liga com a faca!', '#fbbf24');
        return;
      }
      state.player.flashlightOn = !state.player.flashlightOn;
      syncFlashlight();
      window.soundEngine.playFlashlight();
    }

    if (e.code >= 'Digit1' && e.code <= 'Digit8') {
      const slotNum = Number(e.code.replace('Digit', ''));
      if (config.mode === 'story') {
        if (slotNum === 1) {
          const knifeIdx = WEAPONS.findIndex((w) => w.id === 'knife');
          if (knifeIdx >= 0) switchWeapon(knifeIdx);
        } else if (slotNum === 2 || slotNum === 3) {
          const fId = state.storyFirearms[slotNum - 2];
          if (fId) {
            const idx = WEAPONS.findIndex((w) => w.id === fId);
            if (idx >= 0) switchWeapon(idx);
          }
        }
      } else {
        switchWeapon(slotNum - 1);
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    shiftDown = !!e.shiftKey;
    keys[e.code] = false;
    if (e.code === 'KeyW') state.player.wTapSprint = false;
    if (e.code === 'Tab' && mp.scoreboardOpen) {
      mp.scoreboardOpen = false;
      if (ui.mpScoreboard) ui.mpScoreboard.classList.add('hidden');
    }
  });

  // UI Listeners
  document.querySelectorAll('#mode-selector .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#mode-selector .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      config.mode = btn.dataset.mode;
      if (state.screen === 'menu') {
        const previewMap = config.mode === 'endless'
          ? config.startMap
          : (config.mode === 'story' ? (STORY_CHAPTERS[config.startChapter]?.mapIndex || 0) : 0);
        buildArena3D(previewMap);
      }
      renderChapterPicker();
    });
  });

  if (ui.btnTestUnlock) {
    ui.btnTestUnlock.addEventListener('click', validateTestModePassword);
  }
  if (ui.testPassInput) {
    ui.testPassInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (validateTestModePassword()) startNewGame();
      }
    });
    ui.testPassInput.addEventListener('input', () => {
      if (!config.testUnlocked && ui.testPassMsg) {
        ui.testPassMsg.textContent = '';
        ui.testPassMsg.className = 'test-pass-msg';
      }
    });
  }

  document.querySelectorAll('#diff-selector .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#diff-selector .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      config.difficulty = btn.dataset.diff;
    });
  });

  ui.btnBookPrev.addEventListener('click', () => {
    if (state.bookPage > 0) {
      state.bookPage--;
      window.soundEngine.playPageFlip();
      renderStoryBookPage();
    }
  });

  ui.btnBookNext.addEventListener('click', () => {
    const data = state.bookEpilogue ? STORY_EPILOGUE : STORY_CHAPTERS[state.storyChapter];
    if (state.bookPage < data.pages.length - 1) {
      state.bookPage++;
      window.soundEngine.playPageFlip();
      renderStoryBookPage();
    }
  });

  ui.btnBookShop.addEventListener('click', openShop);
  ui.btnBookPlay.addEventListener('click', launchCurrentStoryChapter);
  ui.btnBookMenu.addEventListener('click', returnToMenu);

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
  document.getElementById('btn-restart-pause').addEventListener('click', () => {
    if (mp.active && mp.isHost()) {
      mpClient.startMatch();
    } else {
      startNewGame();
    }
  });
  document.getElementById('btn-menu-pause').addEventListener('click', returnToMenu);
  document.getElementById('btn-retry').addEventListener('click', startNewGame);
  document.getElementById('btn-menu-go').addEventListener('click', returnToMenu);
  ui.btnMute.addEventListener('click', () => {
    const muted = window.soundEngine.toggleMute();
    ui.btnMute.textContent = muted ? '🔇' : '🔊';
  });

  // ==================== MULTIPLAYER ENGINE & LOBBY CONTROLLER ====================
  function mpCanDamageRemote(rp) {
    if (!mp.active || !rp || !rp.alive || rp.downed) return false;
    if (mp.mode === 'pvp_tdm') {
      const myTeam = mpClient.myPlayer ? mpClient.myPlayer.team : 'blue';
      return rp.team !== myTeam;
    }
    if (mp.mode === 'pvp_ffa' || mp.mode === 'pvp_zombies') return true;
    if (mp.isCoop()) return !!(mpClient.room && mpClient.room.settings && mpClient.room.settings.friendlyFire);
    return false;
  }

  function mpCalcPvpDamage(dmgBase, weaponId, isHead) {
    const scaleMap = {
      barrett: 0.34,
      launcher: 0.48,
      knife: 0.58,
      rifle: 0.48,
      shotgun: 0.48,
      pistol: 0.54,
      smg: 0.56,
      minigun: 0.46,
    };
    const mult = scaleMap[weaponId] || 0.5;
    let dmg = Math.max(6, Math.round(dmgBase * mult));
    if (isHead) dmg = Math.round(dmg * 1.9);
    return Math.min(220, dmg);
  }

  function mpGetMySlotIndex() {
    if (!mpClient.room || !mpClient.myId) return 0;
    const idx = mpClient.room.players.findIndex((p) => p.id === mpClient.myId);
    return idx >= 0 ? idx : 0;
  }

  function mpGetSpawnPoint(pickSafest = false) {
    const slot = mpGetMySlotIndex();
    const myTeam = mpClient.myPlayer ? mpClient.myPlayer.team : 'blue';

    if (mp.mode === 'story' && !state.inBossArena) {
      const baseZ = state.storyChapter === 0 ? 27 : (state.storyChapter === 1 ? 25 : (state.storyRoute ? 22 : 0));
      const offsetX = ((slot % 4) - 1.5) * 2.2;
      const offsetZ = Math.floor(slot / 4) * 2.2;
      return { x: offsetX, z: baseZ + offsetZ, yaw: 0 };
    }

    if (state.inBossArena && !mp.isPvp()) {
      const ang = ((slot % 6) - 2.5) * 0.25;
      return { x: Math.sin(ang) * 14, z: 22 - Math.abs(slot % 3) * 1.5, yaw: 0 };
    }

    if (mp.isCoop()) {
      const ang = (slot / Math.max(1, (mpClient.room ? mpClient.room.players.length : 4))) * Math.PI * 2;
      const r = slot === 0 ? 0 : 3.4;
      return { x: Math.cos(ang) * r, z: Math.sin(ang) * r, yaw: 0 };
    }

    // PvP / PvPvE distributed arena spawn points
    const edge = Math.max(16, getArenaHalf() - 7);
    const blueSpawns = [
      { x: -edge * 0.65, z: edge * 0.85 },
      { x: 0, z: edge * 0.88 },
      { x: edge * 0.65, z: edge * 0.85 },
      { x: -edge * 0.35, z: edge * 0.58 },
      { x: edge * 0.35, z: edge * 0.58 },
    ];
    const redSpawns = [
      { x: -edge * 0.65, z: -edge * 0.85 },
      { x: 0, z: -edge * 0.88 },
      { x: edge * 0.65, z: -edge * 0.85 },
      { x: -edge * 0.35, z: -edge * 0.58 },
      { x: edge * 0.35, z: -edge * 0.58 },
    ];
    const ffaSpawns = [
      ...blueSpawns.slice(0, 3),
      ...redSpawns.slice(0, 3),
      { x: -edge * 0.85, z: 0 },
      { x: edge * 0.85, z: 0 },
      { x: -edge * 0.55, z: -edge * 0.4 },
      { x: edge * 0.55, z: edge * 0.4 },
    ];

    const pool = mp.mode === 'pvp_tdm' ? (myTeam === 'red' ? redSpawns : blueSpawns) : ffaSpawns;
    let chosen = pool[slot % pool.length];

    if (pickSafest) {
      let bestScore = -Infinity;
      for (const cand of pool) {
        let minEnemyD = 999;
        for (const rp of mp.remotePlayers.values()) {
          if (!rp.alive) continue;
          if (mp.mode === 'pvp_tdm' && rp.team === myTeam) continue;
          const d = Math.hypot(rp.x - cand.x, rp.z - cand.z);
          if (d < minEnemyD) minEnemyD = d;
        }
        const jitter = Math.random() * 4;
        if (minEnemyD + jitter > bestScore) {
          bestScore = minEnemyD + jitter;
          chosen = cand;
        }
      }
    }

    const yaw = Math.atan2(chosen.x, chosen.z);
    const ent = { x: chosen.x, z: chosen.z, radius: state.player.radius };
    resolveXZObstacles(ent, 0);
    return { x: ent.x, z: ent.z, yaw };
  }

  function mpClearRemotePlayers() {
    for (const rp of mp.remotePlayers.values()) {
      if (rp.meshObj && rp.meshObj.group) mpGroup.remove(rp.meshObj.group);
    }
    mp.remotePlayers.clear();
  }

  function mpEnsureRemotePlayer(info) {
    if (!info || info.id === mpClient.myId) return null;
    const isTdm = mp.mode === 'pvp_tdm';
    let rp = mp.remotePlayers.get(info.id);
    if (!rp) {
      const meshObj = window.createRemotePlayerMesh(info, isTdm);
      mpGroup.add(meshObj.group);
      rp = {
        id: info.id,
        name: info.name || 'Jogador',
        color: isTdm ? (info.team === 'red' ? '#ef4444' : '#3b82f6') : (info.color || '#38bdf8'),
        team: info.team || 'blue',
        x: 0, y: 0, z: 0,
        tx: 0, ty: 0, tz: 0,
        vx: 0, vz: 0,
        yaw: 0, tyaw: 0, pitch: 0,
        hp: info.hp !== undefined ? info.hp : 100,
        maxHp: info.maxHp || 100,
        weaponId: 'pistol',
        ads: false,
        crouching: false,
        flashlightOn: false,
        alive: info.alive !== false,
        downed: !!info.downed,
        score: info.score || 0,
        kills: info.kills || 0,
        deaths: info.deaths || 0,
        stride: 0,
        muzzleTimer: 0,
        hitFlash: 0,
        meshObj,
      };
      meshObj.hitMeshes.forEach((m) => {
        m.userData.remotePlayer = rp;
        m.userData.isHead = m === meshObj.parts.head;
      });
      mp.remotePlayers.set(info.id, rp);
    } else {
      rp.name = info.name || rp.name;
      rp.team = info.team || rp.team;
      rp.color = isTdm ? (rp.team === 'red' ? '#ef4444' : '#3b82f6') : (info.color || rp.color);
      if (typeof info.kills === 'number') rp.kills = info.kills;
      if (typeof info.deaths === 'number') rp.deaths = info.deaths;
      if (typeof info.score === 'number') rp.score = info.score;
    }
    return rp;
  }

  function mpSyncRemoteRosterFromRoom(room) {
    if (!room) return;
    const activeIds = new Set();
    for (const pInfo of room.players) {
      if (pInfo.id === mpClient.myId) continue;
      activeIds.add(pInfo.id);
      mpEnsureRemotePlayer(pInfo);
    }
    for (const [id, rp] of mp.remotePlayers.entries()) {
      if (!activeIds.has(id)) {
        if (rp.meshObj && rp.meshObj.group) mpGroup.remove(rp.meshObj.group);
        mp.remotePlayers.delete(id);
      }
    }
  }

  function mpSetupPvpLoadout() {
    state.unlockedWeapons = new Set(WEAPONS.map((w) => w.id));
    state.sharedAmmo = {
      pistol: 999,
      shotgun: 48,
      smg: 192,
      rifle: 120,
      launcher: 12,
      barrett: 25,
      minigun: 300,
    };
    WEAPONS.forEach((w) => {
      state.player.mags[w.id] = w.magSize;
    });
    state.grenades = 2;
    state.bandages = 2;
    state.turretStock = 1;
    state.player.weaponIndex = WEAPONS.findIndex((w) => w.id === 'rifle');
    if (state.player.weaponIndex < 0) state.player.weaponIndex = 0;
    showActiveViewmodel();
    renderWeaponSlots();
  }

  function mpStartMatch(room, lateJoin = false) {
    window.soundEngine.init();
    mp.active = true;
    mp.mode = room.settings.mode || 'endless';
    mp.downed = false;
    mp.bleedTimer = 0;
    mp.spectating = false;
    mp.respawnTimer = 0;
    mp.reviveTargetId = null;
    mp.reviveProgress = 0;
    mp.lastAttacker = null;
    mp.pvpPickupTimer = 4;
    mp.nextNetId = 1;

    config.difficulty = room.settings.difficulty || 'normal';
    config.startMap = room.settings.startMap || 0;
    config.startChapter = room.settings.startChapter || 0;
    config.mode = mp.mode === 'story' ? 'story' : (mp.mode === 'test' ? 'test' : 'endless');
    state.testMode = mp.mode === 'test';

    ui.mpLobbyModal.classList.add('hidden');
    ui.mpMatchEndModal.classList.add('hidden');
    ui.startScreen.classList.add('hidden');
    ui.pauseModal.classList.add('hidden');
    ui.shopModal.classList.add('hidden');
    ui.gameoverModal.classList.add('hidden');
    ui.storybookModal.classList.add('hidden');
    ui.mpStatusOverlay.classList.add('hidden');
    ui.mpRevivePrompt.classList.add('hidden');
    ui.mpScoreboard.classList.add('hidden');
    ui.mpSquadPanel.classList.remove('hidden');
    ui.mpChatBox.classList.remove('hidden');
    ui.mpPvpBanner.classList.toggle('hidden', !mp.isPvp());

    mpClearRemotePlayers();
    mpSyncRemoteRosterFromRoom(room);
    clearDynamicObjects();

    if (mp.mode === 'story') {
      const chapIdx = config.startChapter;
      const chap = STORY_CHAPTERS[chapIdx] || STORY_CHAPTERS[0];
      resetPlayerAndRun(chap.startCash);
      state.storyChapter = chapIdx;
      state.storyWave = 0;
      state.bookEpilogue = false;
      state.inBossArena = !!chap.inBossArena;
      if (chap.inBossArena) buildBossArena3D();
      else buildStoryRoute3D(chapIdx);

      const sp = mpGetSpawnPoint();
      state.player.x = sp.x;
      state.player.z = sp.z;
      state.player.yaw = sp.yaw;

      if (lateJoin) {
        ui.hud.classList.remove('hidden');
        ui.crosshair.classList.remove('hidden');
        state.screen = 'playing';
        renderWeaponSlots();
        updateHUD();
        requestLock();
      } else {
        openStoryBook(chapIdx, false);
      }
      return;
    }

    // Endless Co-op, Test Co-op, PvP FFA, PvP TDM, PvPvE Caos
    const startCash = state.testMode ? 9999999 : (mp.isPvp() ? 250 : 80);
    resetPlayerAndRun(startCash);

    const mapChoice = room.settings.startMap || 0;
    if (mapChoice === 3) {
      state.inBossArena = true;
      state.mapIndex = 0;
      buildBossArena3D();
    } else {
      state.inBossArena = false;
      state.mapIndex = mapChoice % MAP_NAMES.length;
      buildArena3D(state.mapIndex);
    }

    if (mp.isPvp()) {
      mpSetupPvpLoadout();
    }

    const sp = mpGetSpawnPoint();
    state.player.x = sp.x;
    state.player.y = 0;
    state.player.z = sp.z;
    state.player.yaw = sp.yaw;
    state.player.invulnTimer = 2.0;

    ui.hud.classList.remove('hidden');
    ui.crosshair.classList.remove('hidden');
    ui.adsScope.classList.add('hidden');
    ui.bossBarContainer.classList.add('hidden');
    ui.portalPrompt.classList.add('hidden');

    state.screen = 'playing';
    renderWeaponSlots();

    if (mp.hasZombies()) {
      if (mp.isHost()) {
        startWave(1);
      } else {
        state.waveState = 'spawning';
      }
    } else {
      state.waveState = 'pvp_active';
      const meta = window.MP_MODES[mp.mode];
      const goal = room.settings.killLimit || 15;
      showBanner(
        meta ? meta.short : 'PVP ARENA',
        mp.mode === 'pvp_tdm'
          ? `TIME ${mpClient.myPlayer?.team === 'red' ? 'VERMELHO' : 'AZUL'} • PRIMEIRO A ${goal} ABATES VENCE!`
          : `TODOS CONTRA TODOS • PRIMEIRO A ${goal} ABATES VENCE!`,
        4.0
      );
      window.soundEngine.playWaveStart();
    }

    updateHUD();
    requestLock();
  }

  function mpHandleLocalDeath(opts) {
    const p = state.player;
    p.hp = 0;
    mouse.left = false;
    mouse.right = false;
    p.adsToggle = false;
    ui.adsScope.classList.add('hidden');
    resetClimbQte();

    const attacker = (mp.lastAttacker && state.time - mp.lastAttacker.at < 4.5) ? mp.lastAttacker : null;

    if (mp.isPvp()) {
      mp.respawnTimer = 3.2;
      mp.downed = false;
      mp.spectating = false;
      mpClient.send({
        type: 'p_died',
        killerId: attacker ? attacker.id : null,
        weaponId: attacker ? attacker.weaponId : '',
        isHead: attacker ? attacker.isHead : false,
        cause: opts && opts.fromPvp ? 'Jogador' : 'Zumbi',
      });
      ui.mpStatusBadge.textContent = 'ELIMINADO';
      ui.mpStatusTitle.textContent = attacker ? `ELIMINADO POR ${attacker.name.toUpperCase()}` : 'VOCÊ FOI ELIMINADO!';
      ui.mpStatusSub.textContent = 'Preparando renascimento em posição segura...';
      ui.mpStatusOverlay.classList.remove('hidden');
      return;
    }

    // Co-op mode: check if any other teammate is standing
    let anyTeammateStanding = false;
    for (const rp of mp.remotePlayers.values()) {
      if (rp.alive && !rp.downed) {
        anyTeammateStanding = true;
        break;
      }
    }

    if (anyTeammateStanding) {
      mp.downed = true;
      mp.bleedTimer = 25.0;
      mp.spectating = false;
      mpClient.send({ type: 'p_died', downed: true });
      ui.mpStatusBadge.textContent = 'CAÍDO';
      ui.mpStatusTitle.textContent = 'VOCÊ FOI DERRUBADO!';
      ui.mpStatusSub.textContent = 'Um aliado pode segurar [E] perto de você para te reviver!';
      ui.mpStatusOverlay.classList.remove('hidden');
      pushFeed('🩸 VOCÊ CAIU! Peça ajuda aos aliados!', '#f87171');
    } else {
      mp.downed = false;
      mp.spectating = true;
      mpClient.send({ type: 'p_died', downed: false });
      ui.mpStatusBadge.textContent = 'ABATIDO';
      ui.mpStatusTitle.textContent = 'ESQUADRÃO EM PERIGO';
      ui.mpStatusSub.textContent = 'Aguardando encerramento da rodada...';
      ui.mpStatusOverlay.classList.remove('hidden');
    }
  }

  function mpReviveLocalPlayer(hpAmount = 60, byName = null) {
    const p = state.player;
    mp.downed = false;
    mp.spectating = false;
    mp.respawnTimer = 0;
    p.hp = clamp(hpAmount, 30, p.maxHp);
    p.invulnTimer = 2.0;
    weaponRig.visible = true;
    ui.mpStatusOverlay.classList.add('hidden');
    mpClient.send({ type: 'p_respawned', hp: p.hp });
    window.soundEngine.playPickup();
    if (byName) {
      pushFeed(`💚 ${byName} REVIVEU VOCÊ!`, '#4ade80');
    } else {
      pushFeed('⚡ VOCÊ RETORNOU AO COMBATE!', '#4ade80');
    }
  }

  function mpRespawnPvp() {
    const p = state.player;
    const sp = mpGetSpawnPoint(true);
    p.x = sp.x;
    p.y = 0;
    p.z = sp.z;
    p.vx = 0; p.vy = 0; p.vz = 0;
    p.yaw = sp.yaw;
    p.pitch = 0;
    p.hp = p.maxHp;
    p.stamina = 100;
    p.invulnTimer = 2.2;
    p.reloading = false;
    WEAPONS.forEach((w) => {
      p.mags[w.id] = w.magSize;
    });
    if (state.grenades < 1) state.grenades = 1;
    mp.respawnTimer = 0;
    mp.lastAttacker = null;
    weaponRig.visible = true;
    ui.mpStatusOverlay.classList.add('hidden');
    mpClient.send({ type: 'p_respawned', hp: p.hp });
    pushFeed('⚡ RENASCIDO! Proteção de 2s ativa', '#38bdf8');
  }

  // ==================== CLIENT ZOMBIE MIRROR & HOST SYNC ====================
  function mpBroadcastZombies() {
    const list = [];
    for (const z of state.zombies) {
      if (!z.netId) z.netId = mp.nextNetId++;
      const limbsMask =
        (z.limbs.head ? 1 : 0) |
        (z.limbs.leftArm ? 2 : 0) |
        (z.limbs.rightArm ? 4 : 0) |
        (z.limbs.leftLeg ? 8 : 0) |
        (z.limbs.rightLeg ? 16 : 0);
      const flags =
        (z.crawling ? 1 : 0) |
        (z.limping ? 2 : 0) |
        (z.climbing ? 4 : 0) |
        (z.isBoss ? 8 : 0) |
        (z.slamWindup > 0 ? 16 : 0);
      list.push([
        z.netId,
        z.type,
        Math.round(z.x * 100) / 100,
        Math.round(z.y * 100) / 100,
        Math.round(z.z * 100) / 100,
        Math.round(z.mesh.rotation.y * 100) / 100,
        Math.ceil(z.hp),
        z.maxHp,
        z.phase || 1,
        flags,
        limbsMask,
        z.isBoss ? z.name : '',
        Math.round(z.scale * 100) / 100,
      ]);
    }
    mpClient.send({
      type: 'z_sync',
      wave: state.wave,
      storyWave: state.storyWave,
      remaining: state.zombiesToSpawn.length,
      zombies: list,
    });
  }

  function mpApplyZombieSync(msg) {
    if (!mp.isClientOnly()) return;
    if (typeof msg.wave === 'number') state.wave = msg.wave;
    if (typeof msg.storyWave === 'number') state.storyWave = msg.storyWave;
    const seen = new Set();

    for (const row of (msg.zombies || [])) {
      const [netId, typeKey, x, y, zPos, yaw, hp, maxHp, phase, flags, limbsMask, bossName, scaleVal] = row;
      seen.add(netId);
      let z = mp.zombiesByNetId.get(netId);
      if (!z) {
        const isBoss = (flags & 8) !== 0;
        const bossOverride = isBoss && bossName ? { name: bossName, hp: maxHp } : null;
        z = spawnZombie(typeKey, x, zPos, bossOverride);
        mp.zombiesByNetId.delete(z.netId);
        z.netId = netId;
        mp.zombiesByNetId.set(netId, z);
        z.tx = x; z.ty = y; z.tz = zPos; z.tyaw = yaw;
        if (scaleVal > 0 && Math.abs(scaleVal - z.scale) > 0.05) {
          const ratio = scaleVal / (z.scale || 1);
          z.mesh.scale.multiplyScalar(ratio);
          z.scale = scaleVal;
        }
      }
      z.tx = x;
      z.ty = y;
      z.tz = zPos;
      z.tyaw = yaw;
      z.hp = hp;
      z.maxHp = maxHp;
      z.phase = phase;
      z.crawling = (flags & 1) !== 0;
      z.limping = (flags & 2) !== 0;
      z.climbing = (flags & 4) !== 0;
      if (z.isBoss && z.parts.bossAura) {
        z.parts.bossAura.material.color.setHex(phase === 2 ? 0xf43f5e : 0xa855f7);
      }

      // Apply missing limbs visuals
      const checks = [
        ['head', 1], ['leftArm', 2], ['rightArm', 4], ['leftLeg', 8], ['rightLeg', 16],
      ];
      for (const [partName, bit] of checks) {
        if (z.limbs[partName] && (limbsMask & bit) === 0) {
          dismemberLimb(z, partName, null);
        }
      }
    }

    // Remove zombies that died on host
    for (let i = state.zombies.length - 1; i >= 0; i--) {
      const z = state.zombies[i];
      if (!seen.has(z.netId)) {
        spawnParticles3D(new THREE.Vector3(z.x, 1.1 * z.scale, z.z), z.explodesOnDeath ? 0x84cc16 : 0xb91c1c, 10, 6.5, 0.45);
        dynamicGroup.remove(z.mesh);
        mp.zombiesByNetId.delete(z.netId);
        state.zombies.splice(i, 1);
      }
    }
  }

  function mpUpdateClientZombies(dt) {
    const p = state.player;
    const lerpK = Math.min(1, dt * 12);
    for (const z of state.zombies) {
      z.attackCooldown = Math.max(0, z.attackCooldown - dt);
      if (z.tx !== undefined) {
        const moveD = Math.hypot(z.tx - z.x, z.tz - z.z);
        z.x += (z.tx - z.x) * lerpK;
        z.y += (z.ty - z.y) * lerpK;
        z.z += (z.tz - z.z) * lerpK;
        let diff = z.tyaw - z.mesh.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        z.mesh.rotation.y += diff * lerpK;

        z.stride += dt * (moveD > 0.04 ? 8.5 : 2.2);
        const swing = Math.sin(z.stride);
        if (z.crawling) {
          z.parts.torso.rotation.x = Math.PI * 0.38;
          z.parts.leftArm.rotation.x = -0.35 + swing * 0.45;
          z.parts.rightArm.rotation.x = -0.35 - swing * 0.45;
        } else {
          z.parts.leftLeg.rotation.x = z.limbs.leftLeg ? swing * 0.55 : 0;
          z.parts.rightLeg.rotation.x = z.limbs.rightLeg ? -swing * 0.55 : 0;
          z.parts.leftArm.rotation.x = -0.15 + swing * 0.18;
          z.parts.rightArm.rotation.x = -0.15 - swing * 0.18;
        }
        z.mesh.position.set(z.x, z.y, z.z);
      }

      if (z.isBoss && z.parts.bossAura) {
        z.parts.bossAura.rotation.z += dt * (z.phase === 2 ? 3.5 : 1.5);
      }

      // Responsive client-side melee check against local player
      if (!mp.downed && !mp.spectating && mp.respawnTimer <= 0) {
        const d = Math.hypot(p.x - z.x, p.z - z.z);
        if (d <= z.radius + p.radius + 0.52 && Math.abs((p.y + 0.85) - (z.y + 0.85 * z.scale)) < 1.38 * z.scale && z.attackCooldown <= 0) {
          damagePlayer(z.damage);
          z.attackCooldown = z.isBoss ? 0.85 : 0.95;
        }
      }
    }
  }

  // ==================== MP PER-FRAME UPDATE ====================
  function mpUpdate(dt) {
    // 1. Send local player state at 20Hz
    mp.stateSendTimer -= dt;
    if (mp.stateSendTimer <= 0) {
      mp.stateSendTimer = 0.05;
      const p = state.player;
      const w = getCurrentWeapon();
      mpClient.send({
        type: 'p_state',
        x: Math.round(p.x * 100) / 100,
        y: Math.round(p.y * 100) / 100,
        z: Math.round(p.z * 100) / 100,
        vx: Math.round(p.vx * 10) / 10,
        vz: Math.round(p.vz * 10) / 10,
        yaw: Math.round(p.yaw * 1000) / 1000,
        pitch: Math.round(p.pitch * 1000) / 1000,
        hp: Math.ceil(p.hp),
        maxHp: p.maxHp,
        weaponId: w.id,
        ads: !!p.ads,
        crouching: !!p.crouching,
        flashlightOn: !!p.flashlightOn,
        alive: !mp.spectating && mp.respawnTimer <= 0,
        downed: !!mp.downed,
        score: state.score,
        kills: state.kills,
        headshots: state.headshots,
      });
    }

    // 2. Host syncs zombies at ~14Hz & spawns periodic pickups in pure PvP
    if (mp.isHost()) {
      if (mp.hasZombies()) {
        mp.zSyncTimer -= dt;
        if (mp.zSyncTimer <= 0) {
          mp.zSyncTimer = 0.072;
          mpBroadcastZombies();
        }
      } else {
        mp.pvpPickupTimer -= dt;
        if (mp.pvpPickupTimer <= 0 && state.pickups.length < 6) {
          mp.pvpPickupTimer = 9.0;
          const lim = getArenaHalf() - 6;
          spawnPickup3D(rand(-lim, lim), rand(-lim, lim), false);
        }
      }
    }

    // 3. Local downed / respawn timers
    if (mp.respawnTimer > 0) {
      mp.respawnTimer -= dt;
      ui.mpStatusTimer.textContent = `Renascendo em ${Math.max(0, mp.respawnTimer).toFixed(1)}s...`;
      if (mp.respawnTimer <= 0) {
        mpRespawnPvp();
      }
    } else if (mp.downed) {
      mp.bleedTimer -= dt;
      ui.mpStatusTimer.textContent = `Sangrando: ${Math.max(0, Math.ceil(mp.bleedTimer))}s`;
      if (mp.bleedTimer <= 0) {
        mp.downed = false;
        mp.spectating = true;
        mpClient.send({ type: 'p_died', downed: false });
        ui.mpStatusBadge.textContent = 'ESPECTADOR';
        ui.mpStatusTitle.textContent = 'MODO ESPECTADOR';
        ui.mpStatusSub.textContent = 'Você renascerá automaticamente na próxima onda ou capítulo!';
        ui.mpStatusTimer.textContent = 'Aguardando próxima onda...';
      }
    }

    // 4. Interpolate & animate remote players
    const lerpK = Math.min(1, dt * 14);
    const isTdm = mp.mode === 'pvp_tdm';
    let nearDowned = null;
    let nearDownedDist = 3.0;

    for (const rp of mp.remotePlayers.values()) {
      if (!rp.meshObj) continue;
      rp.x += (rp.tx - rp.x) * lerpK;
      rp.y += (rp.ty - rp.y) * lerpK;
      rp.z += (rp.tz - rp.z) * lerpK;

      let yawDiff = rp.tyaw - rp.yaw;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      rp.yaw += yawDiff * lerpK;

      const grp = rp.meshObj.group;
      const parts = rp.meshObj.parts;
      grp.visible = rp.alive;
      if (!rp.alive) continue;

      grp.position.set(rp.x, rp.y, rp.z);
      grp.rotation.y = rp.yaw;

      const spd = Math.hypot(rp.vx, rp.vz);
      rp.stride += dt * (spd > 0.4 ? clamp(spd * 1.6, 4, 14) : 1.5);
      const swing = spd > 0.4 ? Math.sin(rp.stride) * 0.65 : 0;

      if (rp.downed) {
        rp.meshObj.bodyRig.position.y = 0.25;
        rp.meshObj.bodyRig.rotation.x = -Math.PI * 0.46;
        parts.reviveRing.visible = true;
        parts.reviveRing.rotation.z += dt * 2.5;
        const d = Math.hypot(rp.x - state.player.x, rp.z - state.player.z);
        if (mp.isCoop() && !mp.downed && !mp.spectating && d < nearDownedDist) {
          nearDownedDist = d;
          nearDowned = rp;
        }
      } else {
        rp.meshObj.bodyRig.rotation.x = 0;
        rp.meshObj.bodyRig.position.y = rp.crouching ? -0.34 : 0;
        parts.reviveRing.visible = false;
        parts.leftLeg.rotation.x = swing;
        parts.rightLeg.rotation.x = -swing;
        parts.headPivot.rotation.x = clamp(rp.pitch, -1.0, 1.0);
        parts.rightArmPivot.rotation.x = clamp(rp.pitch * 0.7, -0.8, 0.8);
      }

      if (rp.muzzleTimer > 0) {
        rp.muzzleTimer -= dt;
        parts.muzzleFlash.visible = true;
      } else {
        parts.muzzleFlash.visible = false;
      }
      parts.flashGlow.visible = !!rp.flashlightOn && !rp.downed;

      const teamLabel = isTdm ? (rp.team === 'red' ? 'VERM' : 'AZUL') : '';
      rp.meshObj.nametag.redraw(rp.name, rp.hp, rp.maxHp, rp.color, rp.downed, teamLabel);
    }

    // 5. Co-op Revive interaction (Hold E near downed teammate)
    if (nearDowned && !mp.chatOpen) {
      mp.reviveTargetId = nearDowned.id;
      ui.mpRevivePrompt.classList.remove('hidden');
      ui.mpReviveText.innerHTML = `✚ SEGURE <kbd>E</kbd> PARA REVIVER ${nearDowned.name.toUpperCase()}`;
      if (keys['KeyE']) {
        mp.reviveProgress = Math.min(1, mp.reviveProgress + dt / 2.2);
        ui.mpReviveFill.style.width = `${Math.round(mp.reviveProgress * 100)}%`;
        if (mp.reviveProgress >= 1) {
          mpClient.send({ type: 'revive_player', targetId: nearDowned.id });
          mp.reviveProgress = 0;
          mp.reviveTargetId = null;
          ui.mpRevivePrompt.classList.add('hidden');
          pushFeed(`💚 VOCÊ REVIVEU ${nearDowned.name}! +$50`, '#4ade80');
          state.cash += 50;
          state.score += 150;
        }
      } else {
        mp.reviveProgress = Math.max(0, mp.reviveProgress - dt * 1.5);
        ui.mpReviveFill.style.width = `${Math.round(mp.reviveProgress * 100)}%`;
      }
    } else {
      mp.reviveTargetId = null;
      mp.reviveProgress = 0;
      ui.mpRevivePrompt.classList.add('hidden');
    }

    // 6. Update MP HUD widgets (Squad panel, PvP banner, TAB scoreboard)
    mpUpdateHudWidgets();
  }

  let mpHudThrottle = 0;
  function mpUpdateHudWidgets() {
    mpHudThrottle++;
    if (mpHudThrottle % 6 !== 0) return;
    if (!mpClient.room) return;

    ui.mpHudRoom.textContent = `SALA ${mpClient.room.code}${mp.isHost() ? ' 👑' : ''}`;
    ui.mpHudPing.textContent = `${mpClient.pingMs || 1} ms`;

    // Squad list
    let html = '';
    for (const pInfo of mpClient.room.players) {
      const isMe = pInfo.id === mpClient.myId;
      const rp = mp.remotePlayers.get(pInfo.id);
      const hp = isMe ? Math.ceil(state.player.hp) : (rp ? Math.ceil(rp.hp) : (pInfo.hp || 0));
      const maxHp = isMe ? state.player.maxHp : (rp ? rp.maxHp : (pInfo.maxHp || 100));
      const downed = isMe ? mp.downed : (rp ? rp.downed : !!pInfo.downed);
      const alive = isMe ? (!mp.spectating && mp.respawnTimer <= 0) : (rp ? rp.alive : pInfo.alive !== false);
      const pct = clamp((hp / Math.max(1, maxHp)) * 100, 0, 100);
      const statusTxt = downed ? '✚ CAÍDO' : (!alive ? '☠ FORA' : `${hp} HP`);
      const dotColor = mp.mode === 'pvp_tdm' ? (pInfo.team === 'red' ? '#ef4444' : '#3b82f6') : (pInfo.color || '#38bdf8');
      html += `
        <div class="mp-squad-item">
          <div class="mp-squad-row">
            <span class="mp-squad-name"><span style="color:${dotColor}">●</span> ${pInfo.name}${isMe ? ' (Você)' : ''}</span>
            <span>${statusTxt}</span>
          </div>
          <div class="mp-squad-hp-track">
            <div class="mp-squad-hp-fill ${downed ? 'downed' : ''}" style="width:${pct}%"></div>
          </div>
        </div>`;
    }
    ui.mpSquadList.innerHTML = html;

    // PvP Banner
    if (mp.isPvp()) {
      const goal = mpClient.room.settings.killLimit || 15;
      ui.mpPvpGoal.textContent = `META: ${goal} ABATES`;
      if (mp.mode === 'pvp_tdm') {
        const ts = mpClient.room.teamScores || { blue: 0, red: 0 };
        ui.mpPvpScores.innerHTML = `<span class="pvp-blue">🔵 AZUL ${ts.blue}</span><span class="pvp-vs">VS</span><span class="pvp-red">${ts.red} VERM 🔴</span>`;
      } else {
        const sorted = [...mpClient.room.players].sort((a, b) => (b.kills || 0) - (a.kills || 0));
        const leader = sorted[0];
        const me = mpClient.myPlayer;
        ui.mpPvpScores.innerHTML = `<span>👑 ${leader ? leader.name : '-'}: <strong>${leader ? leader.kills : 0}</strong></span><span class="pvp-vs">|</span><span>VOCÊ: <strong>${me ? me.kills : 0}</strong></span>`;
      }
    }

    if (mp.scoreboardOpen) mpRenderScoreboard();
  }

  function mpRenderScoreboard() {
    if (!mpClient.room) return;
    const meta = window.MP_MODES[mp.mode];
    ui.mpSbTitle.textContent = meta ? meta.label : 'MULTIPLAYER';
    ui.mpSbSub.textContent = `SALA ${mpClient.room.code} • ${mpClient.room.name}`;
    ui.mpSbPing.textContent = `PING: ${mpClient.pingMs || 1}ms`;

    const sorted = [...mpClient.room.players].sort((a, b) => (b.kills - a.kills) || (b.score - a.score));
    ui.mpSbBody.innerHTML = sorted.map((p) => {
      const isMe = p.id === mpClient.myId;
      const status = p.downed ? '🩸 Caído' : (!p.alive ? '☠ Fora' : '✅ Vivo');
      const teamBadge = mp.mode === 'pvp_tdm' ? (p.team === 'red' ? '🔴 ' : '🔵 ') : '';
      return `<tr class="${isMe ? 'me-row' : ''}">
        <td>${teamBadge}${p.isHost ? '👑 ' : ''}${p.name}${isMe ? ' (Você)' : ''}</td>
        <td>${status}</td>
        <td>${p.kills || 0}</td>
        <td>${p.headshots || 0}</td>
        <td>${p.deaths || 0}</td>
        <td>${(p.score || 0).toLocaleString('pt-BR')}</td>
      </tr>`;
    }).join('');
  }

  function mpOpenChat() {
    mp.chatOpen = true;
    clearInputKeys();
    releaseLock();
    ui.mpChatBox.classList.add('chat-open');
    ui.mpChatInputWrap.classList.remove('hidden');
    ui.mpChatInput.value = '';
    setTimeout(() => ui.mpChatInput.focus(), 10);
  }

  function mpCloseChat(relock = true) {
    mp.chatOpen = false;
    ui.mpChatBox.classList.remove('chat-open');
    ui.mpChatInputWrap.classList.add('hidden');
    ui.mpChatInput.blur();
    if (relock && state.screen === 'playing') requestLock();
  }

  function mpAppendChat(msg) {
    const line = document.createElement('div');
    line.className = 'mp-chat-line' + (msg.system ? ' sys' : '');
    if (msg.system) {
      line.textContent = `• ${msg.text}`;
    } else {
      const strong = document.createElement('strong');
      strong.style.color = msg.color || '#38bdf8';
      strong.textContent = `${msg.fromName}: `;
      line.appendChild(strong);
      line.appendChild(document.createTextNode(msg.text));
    }

    // Append to both lobby chat and in-game chat
    const clone = line.cloneNode(true);
    ui.mpLobbyChatLog.appendChild(line);
    ui.mpLobbyChatLog.scrollTop = ui.mpLobbyChatLog.scrollHeight;
    while (ui.mpLobbyChatLog.children.length > 60) ui.mpLobbyChatLog.removeChild(ui.mpLobbyChatLog.firstChild);

    ui.mpChatMessages.appendChild(clone);
    ui.mpChatMessages.scrollTop = ui.mpChatMessages.scrollHeight;
    while (ui.mpChatMessages.children.length > 24) ui.mpChatMessages.removeChild(ui.mpChatMessages.firstChild);
  }

  function mpLeaveMatchToMenu() {
    mp.active = false;
    mp.downed = false;
    mp.spectating = false;
    mp.respawnTimer = 0;
    mp.chatOpen = false;
    mp.scoreboardOpen = false;
    mpClearRemotePlayers();
    ui.mpSquadPanel.classList.add('hidden');
    ui.mpPvpBanner.classList.add('hidden');
    ui.mpRevivePrompt.classList.add('hidden');
    ui.mpStatusOverlay.classList.add('hidden');
    ui.mpChatBox.classList.add('hidden');
    ui.mpScoreboard.classList.add('hidden');
    ui.mpMatchEndModal.classList.add('hidden');
    if (mpClient && mpClient.room) {
      mpClient.leaveRoom();
    }
  }

  // ==================== LOBBY MODAL UI LOGIC ====================
  function mpShowError(text) {
    if (!text) {
      ui.mpErrorBanner.classList.add('hidden');
      ui.mpErrorBanner.textContent = '';
      return;
    }
    ui.mpErrorBanner.textContent = `⚠️ ${text}`;
    ui.mpErrorBanner.classList.remove('hidden');
  }

  function mpRenderPublicRooms(list) {
    if (!mpClient.connected) {
      ui.mpPublicRoomsList.innerHTML = '<div class="mp-empty">Conecte ao servidor para ver salas abertas.</div>';
      return;
    }
    if (!list || list.length === 0) {
      ui.mpPublicRoomsList.innerHTML = '<div class="mp-empty">Nenhuma sala pública aberta ainda. Crie uma ao lado!</div>';
      return;
    }
    ui.mpPublicRoomsList.innerHTML = '';
    for (const r of list) {
      const meta = window.MP_MODES[r.mode] || { label: r.mode };
      const item = document.createElement('div');
      item.className = 'mp-room-item';
      const statusTxt = r.status === 'playing' ? '🔴 Em jogo' : '🟢 No lobby';
      item.innerHTML = `
        <div class="mp-room-item-info">
          <strong>${r.name} <span style="color:#38bdf8">[${r.code}]</span></strong>
          <div class="mp-room-item-meta">${meta.label} • ${statusTxt} • ${r.players}/${r.maxPlayers} jog.</div>
        </div>
        <button class="btn-secondary btn-xs">Entrar</button>
      `;
      item.querySelector('button').addEventListener('click', () => {
        mpShowError('');
        mpClient.saveName(ui.mpNameInput.value);
        mpClient.joinRoom(r.code);
      });
      ui.mpPublicRoomsList.appendChild(item);
    }
  }

  function mpRenderRoomLobby(room) {
    if (!room) {
      ui.mpBrowserView.classList.remove('hidden');
      ui.mpRoomView.classList.add('hidden');
      return;
    }
    ui.mpBrowserView.classList.add('hidden');
    ui.mpRoomView.classList.remove('hidden');

    const isHost = mpClient.isHost;
    const s = room.settings;
    const meta = window.MP_MODES[s.mode] || window.MP_MODES.endless;

    ui.mpRoomCode.textContent = room.code;
    ui.mpRoomTitle.textContent = room.name;
    ui.mpHostOnlyTag.textContent = isHost ? '(Você é o Host 👑)' : '(Somente o Host edita)';

    ui.mpLobbyModeGrid.querySelectorAll('.mp-mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mpMode === s.mode);
      btn.disabled = !isHost;
    });
    ui.mpModeDesc.textContent = meta.desc;

    ui.mpLobbyDiff.value = s.difficulty || 'normal';
    ui.mpLobbyDiff.disabled = !isHost;
    ui.mpLobbyMap.value = String(s.startMap || 0);
    ui.mpLobbyMap.disabled = !isHost;
    ui.mpLobbyChap.value = String(s.startChapter || 0);
    ui.mpLobbyChap.disabled = !isHost;
    ui.mpLobbyKills.value = String(s.killLimit || 15);
    ui.mpLobbyKills.disabled = !isHost;
    ui.mpLobbyFf.checked = !!s.friendlyFire;
    ui.mpLobbyFf.disabled = !isHost;

    ui.mpOptDiffWrap.classList.toggle('hidden', !meta.hasZombies);
    ui.mpOptMapWrap.classList.toggle('hidden', s.mode === 'story');
    ui.mpOptChapWrap.classList.toggle('hidden', s.mode !== 'story');
    ui.mpOptKillsWrap.classList.toggle('hidden', !meta.isPvp);
    ui.mpOptFfWrap.classList.toggle('hidden', !meta.isCoop);
    ui.mpTeamPicker.classList.toggle('hidden', s.mode !== 'pvp_tdm');

    // Players roster
    ui.mpPlayerCount.textContent = `${room.players.length}/${room.maxPlayers}`;
    ui.mpLobbyPlayers.innerHTML = room.players.map((p) => {
      const isMe = p.id === mpClient.myId;
      const dotCol = s.mode === 'pvp_tdm' ? (p.team === 'red' ? '#ef4444' : '#3b82f6') : (p.color || '#38bdf8');
      const teamTag = s.mode === 'pvp_tdm' ? (p.team === 'red' ? ' [VERM]' : ' [AZUL]') : '';
      return `<div class="mp-player-row">
        <div class="mp-player-left">
          <span class="mp-color-dot" style="background:${dotCol}"></span>
          <span>${p.isHost ? '👑 ' : ''}${p.name}${isMe ? ' (Você)' : ''}${teamTag}</span>
        </div>
        <span class="mp-ready-pill ${p.ready ? 'ok' : 'wait'}">${p.ready ? '✓ PRONTO' : 'Aguardando'}</span>
      </div>`;
    }).join('');

    const me = mpClient.myPlayer;
    ui.btnMpReady.textContent = me && me.ready ? '⏳ CANCELAR PRONTO' : '✅ MARCAR PRONTO';
    ui.btnMpStartMatch.classList.toggle('hidden', !isHost);
  }

  function mpShowMatchEnd(msg) {
    releaseLock();
    mouse.left = false;
    mouse.right = false;
    state.screen = 'gameover';
    ui.crosshair.classList.add('hidden');
    ui.adsScope.classList.add('hidden');
    ui.mpStatusOverlay.classList.add('hidden');
    ui.mpRevivePrompt.classList.add('hidden');
    ui.mpScoreboard.classList.add('hidden');

    const room = msg.room || mpClient.room;
    const isWipe = msg.reason === 'wipe';
    if (isWipe) {
      ui.mpEndBadge.textContent = 'ESQUADRÃO ABATIDO';
      ui.mpEndTitle.textContent = 'FIM DE JOGO CO-OP';
      ui.mpEndSubtitle.textContent = `O grupo alcançou a Onda ${state.wave}.`;
      window.soundEngine.playGameOver();
    } else if (msg.winnerTeam) {
      const ts = room.teamScores || { blue: 0, red: 0 };
      ui.mpEndBadge.textContent = 'VITÓRIA DE EQUIPE';
      ui.mpEndTitle.textContent = `🏆 ${msg.winnerName} VENCEU!`;
      ui.mpEndSubtitle.textContent = `Placar Final: Azul ${ts.blue} × ${ts.red} Vermelho`;
      window.soundEngine.playVictory();
    } else {
      ui.mpEndBadge.textContent = 'VITÓRIA PVP';
      ui.mpEndTitle.textContent = `🏆 ${msg.winnerName || 'VENCEDOR'} VENCEU A ARENA!`;
      ui.mpEndSubtitle.textContent = `Meta de ${room.settings.killLimit || 15} abates atingida!`;
      window.soundEngine.playVictory();
    }

    const sorted = [...(room ? room.players : [])].sort((a, b) => (b.kills - a.kills) || (b.score - a.score));
    ui.mpEndTbody.innerHTML = sorted.map((p, idx) => {
      const isMe = p.id === mpClient.myId;
      const teamTxt = mp.mode === 'pvp_tdm' ? (p.team === 'red' ? '🔴 Vermelho' : '🔵 Azul') : '—';
      return `<tr class="${isMe ? 'me-row' : ''}">
        <td>#${idx + 1}</td>
        <td>${p.isHost ? '👑 ' : ''}${p.name}${isMe ? ' (Você)' : ''}</td>
        <td>${teamTxt}</td>
        <td>${p.kills || 0}</td>
        <td>${p.headshots || 0}</td>
        <td>${p.deaths || 0}</td>
        <td>${(p.score || 0).toLocaleString('pt-BR')}</td>
      </tr>`;
    }).join('');

    const isHost = mpClient.isHost;
    ui.btnMpRematch.classList.toggle('hidden', !isHost);
    ui.btnMpBackLobby.classList.toggle('hidden', !isHost);
    ui.mpMatchEndModal.classList.remove('hidden');
  }

  // ==================== MP NETWORK EVENT HANDLERS ====================
  if (mpClient) {
    ui.mpNameInput.value = mpClient.myName;
    ui.mpServerInput.value = mpClient.serverUrl;

    mpClient.on('status', (st) => {
      if (st.state === 'connected') {
        ui.mpConnPill.textContent = '● Conectado';
        ui.mpConnPill.className = 'mp-conn-pill connected';
        mpShowError('');
      } else if (st.state === 'connecting') {
        ui.mpConnPill.textContent = '● Conectando...';
        ui.mpConnPill.className = 'mp-conn-pill connecting';
      } else if (st.state === 'error') {
        ui.mpConnPill.textContent = '● Falha';
        ui.mpConnPill.className = 'mp-conn-pill disconnected';
        mpShowError(st.message || 'Falha ao conectar. Verifique se o servidor (start-server.bat / node server.js) está rodando!');
      } else {
        ui.mpConnPill.textContent = '● Desconectado';
        ui.mpConnPill.className = 'mp-conn-pill disconnected';
        mpRenderRoomLobby(null);
        mpRenderPublicRooms([]);
        if (st.wasActive) {
          returnToMenu();
          ui.mpLobbyModal.classList.remove('hidden');
          mpShowError('Conexão com o servidor encerrada.');
        }
      }
    });

    mpClient.on('welcome', (msg) => {
      ui.mpNameInput.value = msg.name;
      mpRenderPublicRooms(msg.rooms || []);
    });

    mpClient.on('room_list', (list) => mpRenderPublicRooms(list));
    mpClient.on('error', (errMsg) => mpShowError(errMsg));

    mpClient.on('room_joined', (room) => {
      mpShowError('');
      ui.mpLobbyChatLog.innerHTML = '';
      ui.mpChatMessages.innerHTML = '';
      mpRenderRoomLobby(room);
    });

    mpClient.on('room_update', (room) => {
      if (!mp.active) mpRenderRoomLobby(room);
      else mpSyncRemoteRosterFromRoom(room);
    });

    mpClient.on('room_left', (list) => {
      mpRenderRoomLobby(null);
      mpRenderPublicRooms(list);
    });

    mpClient.on('chat', (msg) => mpAppendChat(msg));

    mpClient.on('match_start', (msg) => {
      mpStartMatch(msg.room, !!msg.lateJoin);
    });

    mpClient.on('return_lobby', (room) => {
      mp.active = false;
      mp.downed = false;
      mp.spectating = false;
      mp.respawnTimer = 0;
      mpClearRemotePlayers();
      releaseLock();
      clearDynamicObjects();
      state.screen = 'menu';
      ui.hud.classList.add('hidden');
      ui.crosshair.classList.add('hidden');
      ui.adsScope.classList.add('hidden');
      ui.pauseModal.classList.add('hidden');
      ui.shopModal.classList.add('hidden');
      ui.storybookModal.classList.add('hidden');
      ui.mpMatchEndModal.classList.add('hidden');
      ui.mpSquadPanel.classList.add('hidden');
      ui.mpPvpBanner.classList.add('hidden');
      ui.mpChatBox.classList.add('hidden');
      ui.mpStatusOverlay.classList.add('hidden');
      ui.startScreen.classList.remove('hidden');
      ui.mpLobbyModal.classList.remove('hidden');
      mpRenderRoomLobby(room);
    });

    mpClient.on('match_end', (msg) => mpShowMatchEnd(msg));

    mpClient.on('host_changed', (msg) => {
      if (msg.hostId === mpClient.myId && mp.active) {
        pushFeed('👑 VOCÊ ASSUMIU COMO HOST DA PARTIDA!', '#fbbf24');
      }
      if (!mp.active && mpClient.room) mpRenderRoomLobby(mpClient.room);
    });

    mpClient.on('player_left', (msg) => {
      const rp = mp.remotePlayers.get(msg.id);
      if (rp) {
        if (rp.meshObj && rp.meshObj.group) mpGroup.remove(rp.meshObj.group);
        mp.remotePlayers.delete(msg.id);
      }
      if (mp.active) pushFeed(`🚪 ${msg.name} saiu da partida`, '#94a3b8');
    });

    mpClient.on('p_state', (msg) => {
      if (!mp.active || msg.id === mpClient.myId) return;
      const roomPlayer = mpClient.room ? mpClient.room.players.find((p) => p.id === msg.id) : null;
      const rp = mpEnsureRemotePlayer(roomPlayer || { id: msg.id, name: 'Jogador', team: msg.team });
      if (!rp) return;
      rp.tx = msg.x;
      rp.ty = msg.y;
      rp.tz = msg.z;
      rp.vx = msg.vx || 0;
      rp.vz = msg.vz || 0;
      rp.tyaw = msg.yaw || 0;
      rp.pitch = msg.pitch || 0;
      rp.hp = msg.hp;
      rp.maxHp = msg.maxHp || 100;
      rp.weaponId = msg.weaponId || 'pistol';
      rp.ads = !!msg.ads;
      rp.crouching = !!msg.crouching;
      rp.flashlightOn = !!msg.flashlightOn;
      rp.alive = msg.alive !== false;
      rp.downed = !!msg.downed;
      rp.team = msg.team || rp.team;
      if (typeof msg.kills === 'number') rp.kills = msg.kills;
      if (typeof msg.deaths === 'number') rp.deaths = msg.deaths;
      if (typeof msg.score === 'number') rp.score = msg.score;
    });

    mpClient.on('shot', (msg) => {
      if (!mp.active) return;
      const rp = mp.remotePlayers.get(msg.fromId);
      if (rp) rp.muzzleTimer = 0.08;
      if (msg.isRocket) {
        const rocket = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xf43f5e })
        );
        rocket.position.set(msg.sx, msg.sy, msg.sz);
        dynamicGroup.add(rocket);
        state.projectiles.push({
          kind: 'rocket',
          mesh: rocket,
          vx: msg.vx, vy: msg.vy, vz: msg.vz,
          damage: 0,
          blastRadius: 7.5,
          life: 3.0,
          fromNet: true,
        });
      } else if (msg.ex !== undefined) {
        spawnTracer(new THREE.Vector3(msg.sx, msg.sy, msg.sz), new THREE.Vector3(msg.ex, msg.ey, msg.ez), msg.color || 0xfde047);
      }
      const dist = rp ? Math.hypot(rp.x - state.player.x, rp.z - state.player.z) : 15;
      if (dist < 42) window.soundEngine.playShot(msg.weaponId || 'pistol');
    });

    mpClient.on('grenade', (msg) => {
      if (!mp.active) return;
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x991b1b })
      );
      mesh.position.set(msg.x, msg.y, msg.z);
      dynamicGroup.add(mesh);
      state.grenades3D.push({
        mesh,
        vx: msg.vx, vy: msg.vy, vz: msg.vz,
        fuse: 1.35,
        radius: 8.5,
        damage: 0,
        fromNet: true,
      });
    });

    mpClient.on('turret', (msg) => {
      if (!mp.active) return;
      const group = new THREE.Group();
      group.position.set(msg.x, 0, msg.z);
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.52, 0.95, 8),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 })
      );
      base.position.y = 0.48;
      const head = new THREE.Group();
      head.position.y = 1.08;
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.34, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.5, roughness: 0.3 })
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
      state.turrets.push({ mesh: group, head, x: msg.x, z: msg.z, range: 25, fireCooldown: 0, life: 36, ownerId: msg.fromId });
    });

    mpClient.on('explosion', (msg) => {
      if (!mp.active) return;
      triggerExplosion3D(new THREE.Vector3(msg.x, msg.y, msg.z), msg.radius || 7, msg.damage || 100, !!msg.hurtsPlayer, true, msg.weaponId);
    });

    mpClient.on('p_hit', (msg) => {
      if (!mp.active) return;
      if (msg.knockX || msg.knockZ) {
        state.player.vx += (msg.knockX || 0) * 0.4;
        state.player.vz += (msg.knockZ || 0) * 0.4;
      }
      damagePlayer(msg.damage || 15, {
        fromPvp: true,
        fromId: msg.fromId,
        fromName: msg.fromName,
        weaponId: msg.weaponId,
        isHead: !!msg.isHead,
      });
    });

    mpClient.on('p_killed', (msg) => {
      if (!mp.active) return;
      if (msg.room) mpClient.room = msg.room;
      const wDef = WEAPONS.find((w) => w.id === msg.weaponId);
      const wName = wDef ? wDef.shortName : (msg.weaponId === 'grenade' ? 'Granada' : 'Arma');
      const hsIcon = msg.isHead ? '🎯 HS ' : '';
      pushFeed(`${hsIcon}${msg.killerName} [${wName}] ☠ ${msg.victimName}`, msg.killerId === mpClient.myId ? '#4ade80' : '#f87171');
      if (msg.killerId === mpClient.myId) {
        state.kills++;
        if (msg.isHead) state.headshots++;
        state.score += msg.isHead ? 150 : 100;
        state.cash += msg.isHead ? 110 : 80;
        window.soundEngine.playHeadshot();
      }
    });

    mpClient.on('player_revived', (msg) => {
      if (!mp.active) return;
      if (msg.targetId === mpClient.myId) {
        mpReviveLocalPlayer(Math.round(state.player.maxHp * 0.55), msg.byName);
      } else {
        pushFeed(`💚 ${msg.byName} reviveu ${msg.targetName}!`, '#4ade80');
      }
    });

    mpClient.on('p_status', (msg) => {
      if (!mp.active || msg.id === mpClient.myId) return;
      if (msg.downed) pushFeed(`🩸 ${msg.name} CAIU! Vá revivê-lo [E]!`, '#f87171');
      else if (!msg.alive) pushFeed(`☠ ${msg.name} foi abatido!`, '#fb923c');
    });

    // Host receives z_hit from a client
    mpClient.on('z_hit', (msg) => {
      if (!mp.isHost()) return;
      const z = mp.zombiesByNetId.get(msg.netId);
      if (!z || z.hp <= 0) return;
      damageZombie(z, msg.damage || 20, !!msg.isHead, msg.knockX || 0, msg.knockZ || 0, msg.part || 'torso', null, msg.weaponId || '', msg.fromId);
    });

    // Client receives kill credit from host
    mpClient.on('z_kill_credit', (msg) => {
      if (!mp.active) return;
      state.kills++;
      if (msg.wasHeadshot) state.headshots++;
      state.combo++;
      state.comboTimer = 3.8;
      state.score += msg.score || 100;
      state.cash += msg.cash || 20;
      if (msg.wasHeadshot) pushFeed(`🎯 HEADSHOT! +$${msg.cash}`, '#f87171');
      else if (msg.isBoss) pushFeed(`👑 CHEFE DERROTADO! +$${msg.cash}`, '#fbbf24');
    });

    // Client receives zombie snapshot from host
    mpClient.on('z_sync', (msg) => mpApplyZombieSync(msg));

    mpClient.on('boss_fx', (msg) => {
      if (!mp.isClientOnly()) return;
      if (msg.kind === 'slam') {
        window.soundEngine.playBossSlam();
        state.player.shake = Math.max(state.player.shake, 0.45);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.0, 36), ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(msg.x, 0.14, msg.z);
        dynamicGroup.add(ring);
        state.tracers.push({ mesh: ring, mat: ringMat, expandTo: msg.radius, life: 0.42, maxLife: 0.42 });
        const d = Math.hypot(state.player.x - msg.x, state.player.z - msg.z);
        if (d <= msg.radius && state.player.y < 1.05) {
          damagePlayer(msg.damage || 30);
        }
      }
    });

    mpClient.on('wave_event', (msg) => {
      if (!mp.isClientOnly()) return;
      if (msg.reviveSpectators && (mp.downed || mp.spectating)) {
        mpReviveLocalPlayer(Math.round(state.player.maxHp * 0.75));
      }
      if (msg.kind === 'endless_wave') {
        state.wave = msg.wave;
        window.soundEngine.playWaveStart();
        showBanner(`ONDA ${msg.wave}`, `${msg.count} INFECTADOS SE APROXIMANDO`, 3.0);
      } else if (msg.kind === 'endless_clear') {
        state.cash += msg.bonus || 60;
        state.score += (msg.wave || 1) * 300;
        window.soundEngine.playPickup();
        showBanner(`ONDA ${msg.wave} LIMPA!`, `BÔNUS +$${msg.bonus} • APERTE [B] PARA A LOJA`, 3.6);
      } else if (msg.kind === 'story_wave') {
        state.storyChapter = msg.chapter;
        state.storyWave = msg.storyWave;
        state.wave = msg.wave;
        window.soundEngine.playWaveStart();
        showBanner(`FASE ${msg.chapter + 1} — ONDA ${msg.storyWave + 1}`, 'SOBREVIVAM EM EQUIPE!', 3.0);
      } else if (msg.kind === 'story_clear') {
        state.cash += msg.bonus || 60;
        window.soundEngine.playPickup();
        showBanner(`ONDA ${msg.storyWave + 1}/${msg.totalWaves} LIMPA!`, 'PREPARE-SE PARA A PRÓXIMA ONDA!', 3.0);
      }
    });

    mpClient.on('portal_event', (msg) => {
      if (!mp.isClientOnly()) return;
      if (msg.action === 'spawn') {
        spawnPortal(msg.x, msg.z, msg.kind);
        window.soundEngine.playPortal();
        if (msg.bossBonus) state.cash += msg.bossBonus;
        if (msg.bonus) state.cash += msg.bonus;
        showBanner('PORTAL DIMENSIONAL ABERTO!', 'ENTRE NO PORTAL COM A EQUIPE!', 4.0);
      } else if (msg.action === 'enter_boss') {
        state.wave = msg.wave || state.wave;
        enterBossArena(true);
      } else if (msg.action === 'exit_boss') {
        exitBossArena(true);
      }
    });

    mpClient.on('portal_enter', (msg) => {
      if (!mp.isHost() || !state.portal) return;
      if (state.portal.kind === 'boss') enterBossArena();
      else if (state.portal.kind === 'return') exitBossArena();
      else if (state.portal.kind === 'story_next' || state.portal.kind === 'story_boss') advanceStoryToNextChapter();
      else if (state.portal.kind === 'story_victory') openStoryEpilogue();
    });

    mpClient.on('story_event', (msg) => {
      if (!mp.isClientOnly()) return;
      if (msg.action === 'launch') {
        state.storyChapter = msg.chapter || 0;
        state.bookEpilogue = !!msg.epilogue;
        launchCurrentStoryChapter(true);
      } else if (msg.action === 'advance') {
        advanceStoryToNextChapter(true);
      } else if (msg.action === 'epilogue') {
        openStoryEpilogue(true);
      } else if (msg.action === 'checkpoint_done' && state.storyCheckpoint) {
        dynamicGroup.remove(state.storyCheckpoint.group);
        state.storyCheckpoint = null;
        state.cash += 75;
        state.player.hp = Math.min(state.player.maxHp, state.player.hp + 15);
        window.soundEngine.playPickup();
        pushFeed('📍 PONTO DE CONTROLE ALCANÇADO! +$75 • +15 HP', '#38bdf8');
      }
    });

    mpClient.on('book_action', (msg) => {
      if (mp.isHost() && state.screen === 'book' && msg.action === 'launch') {
        launchCurrentStoryChapter();
      }
    });

    mpClient.on('checkpoint_enter', () => {
      if (mp.isHost() && state.storyCheckpoint) {
        dynamicGroup.remove(state.storyCheckpoint.group);
        state.storyCheckpoint = null;
        state.cash += 75;
        state.player.hp = Math.min(state.player.maxHp, state.player.hp + 15);
        mpClient.send({ type: 'story_event', action: 'checkpoint_done' });
        startStoryWave(state.storyWave + 1);
      }
    });

    mpClient.on('late_join_sync_req', (msg) => {
      if (!mp.isHost()) return;
      mpClient.send({
        type: 'world_sync',
        targetId: msg.targetId,
        wave: state.wave,
        mapIndex: state.mapIndex,
        inBossArena: state.inBossArena,
        storyChapter: state.storyChapter,
        storyWave: state.storyWave,
        portal: state.portal ? { x: state.portal.x, z: state.portal.z, kind: state.portal.kind } : null,
      });
    });

    mpClient.on('world_sync', (msg) => {
      if (!mp.isClientOnly()) return;
      state.wave = msg.wave || 1;
      if (msg.inBossArena && !state.inBossArena) {
        state.inBossArena = true;
        buildBossArena3D();
      } else if (!msg.inBossArena && msg.mapIndex !== state.mapIndex && config.mode !== 'story') {
        state.mapIndex = msg.mapIndex;
        buildArena3D(state.mapIndex);
      }
      if (msg.portal && !state.portal) {
        spawnPortal(msg.portal.x, msg.portal.z, msg.portal.kind);
      }
    });
  }

  // ==================== LOBBY BUTTON LISTENERS ====================
  if (ui.btnOpenMp) {
    ui.btnOpenMp.addEventListener('click', () => {
      mpShowError('');
      ui.mpLobbyModal.classList.remove('hidden');
      if (!mpClient.connected && !mpClient.connecting) {
        mpClient.saveName(ui.mpNameInput.value || mpClient.myName);
        mpClient.connect(ui.mpServerInput.value || mpClient.serverUrl);
      } else if (mpClient.connected) {
        mpClient.listRooms();
      }
    });
  }

  if (ui.btnMpClose) {
    ui.btnMpClose.addEventListener('click', () => {
      ui.mpLobbyModal.classList.add('hidden');
    });
  }

  if (ui.btnMpConnect) {
    ui.btnMpConnect.addEventListener('click', () => {
      mpShowError('');
      mpClient.saveName(ui.mpNameInput.value);
      mpClient.connect(ui.mpServerInput.value);
    });
  }

  if (ui.mpNameInput) {
    ui.mpNameInput.addEventListener('change', () => mpClient.saveName(ui.mpNameInput.value));
  }

  if (ui.btnMpCreate) {
    ui.btnMpCreate.addEventListener('click', () => {
      if (!mpClient.connected) {
        mpShowError('Conecte-se ao servidor primeiro!');
        return;
      }
      mpShowError('');
      mpClient.saveName(ui.mpNameInput.value);
      mpClient.createRoom({
        roomName: ui.mpCreateName.value.trim(),
        mode: ui.mpCreateMode.value,
        maxPlayers: Number(ui.mpCreateMax.value) || 6,
        isPublic: ui.mpCreatePublic.checked,
      });
    });
  }

  if (ui.btnMpJoinCode) {
    ui.btnMpJoinCode.addEventListener('click', () => {
      if (!mpClient.connected) {
        mpShowError('Conecte-se ao servidor primeiro!');
        return;
      }
      const code = ui.mpJoinCode.value.trim().toUpperCase();
      if (!code) {
        mpShowError('Digite o código da sala (ex: A4K9).');
        return;
      }
      mpShowError('');
      mpClient.saveName(ui.mpNameInput.value);
      mpClient.joinRoom(code);
    });
  }

  if (ui.btnMpRefresh) {
    ui.btnMpRefresh.addEventListener('click', () => mpClient.listRooms());
  }

  if (ui.btnMpCopyCode) {
    ui.btnMpCopyCode.addEventListener('click', () => {
      const code = ui.mpRoomCode.textContent;
      if (navigator.clipboard && code) {
        navigator.clipboard.writeText(code).catch(() => {});
        ui.btnMpCopyCode.textContent = '✅ Copiado!';
        setTimeout(() => { ui.btnMpCopyCode.textContent = '📋 Copiar'; }, 1400);
      }
    });
  }

  if (ui.btnMpLeave) {
    ui.btnMpLeave.addEventListener('click', () => mpClient.leaveRoom());
  }

  if (ui.mpLobbyModeGrid) {
    ui.mpLobbyModeGrid.querySelectorAll('.mp-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!mpClient.isHost) return;
        mpClient.updateSettings({ mode: btn.dataset.mpMode });
      });
    });
  }

  if (ui.mpLobbyDiff) ui.mpLobbyDiff.addEventListener('change', () => mpClient.updateSettings({ difficulty: ui.mpLobbyDiff.value }));
  if (ui.mpLobbyMap) ui.mpLobbyMap.addEventListener('change', () => mpClient.updateSettings({ startMap: Number(ui.mpLobbyMap.value) }));
  if (ui.mpLobbyChap) ui.mpLobbyChap.addEventListener('change', () => mpClient.updateSettings({ startChapter: Number(ui.mpLobbyChap.value) }));
  if (ui.mpLobbyKills) ui.mpLobbyKills.addEventListener('change', () => mpClient.updateSettings({ killLimit: Number(ui.mpLobbyKills.value) }));
  if (ui.mpLobbyFf) ui.mpLobbyFf.addEventListener('change', () => mpClient.updateSettings({ friendlyFire: ui.mpLobbyFf.checked }));
  if (ui.btnTeamBlue) ui.btnTeamBlue.addEventListener('click', () => mpClient.setTeam('blue'));
  if (ui.btnTeamRed) ui.btnTeamRed.addEventListener('click', () => mpClient.setTeam('red'));

  if (ui.btnMpReady) {
    ui.btnMpReady.addEventListener('click', () => {
      const me = mpClient.myPlayer;
      mpClient.setReady(!(me && me.ready));
    });
  }

  if (ui.btnMpStartMatch) {
    ui.btnMpStartMatch.addEventListener('click', () => {
      if (!mpClient.isHost) return;
      mpClient.startMatch();
    });
  }

  function sendLobbyChat() {
    const txt = ui.mpLobbyChatInput.value.trim();
    if (!txt) return;
    mpClient.sendChat(txt);
    ui.mpLobbyChatInput.value = '';
  }
  if (ui.btnMpLobbySend) ui.btnMpLobbySend.addEventListener('click', sendLobbyChat);
  if (ui.mpLobbyChatInput) {
    ui.mpLobbyChatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendLobbyChat();
      }
    });
  }

  if (ui.mpChatInput) {
    ui.mpChatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const txt = ui.mpChatInput.value.trim();
        if (txt) mpClient.sendChat(txt);
        mpCloseChat(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        mpCloseChat(true);
      }
    });
  }

  if (ui.btnPauseLobby) {
    ui.btnPauseLobby.addEventListener('click', () => {
      if (mp.isHost()) {
        mpClient.returnToLobby();
      } else {
        returnToMenu();
        ui.mpLobbyModal.classList.remove('hidden');
      }
    });
  }

  if (ui.btnMpRematch) ui.btnMpRematch.addEventListener('click', () => mpClient.startMatch());
  if (ui.btnMpBackLobby) ui.btnMpBackLobby.addEventListener('click', () => mpClient.returnToLobby());
  if (ui.btnMpExitMenu) ui.btnMpExitMenu.addEventListener('click', () => returnToMenu());

  // ==================== BOOT & MAIN LOOP ====================
  buildArena3D(0);
  buildWeaponViewmodels();
  refreshRecordsUI();
  renderChapterPicker();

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
