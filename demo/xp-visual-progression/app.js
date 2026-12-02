/* Camis GameDev · XP Visual Progression Engine (Reference Implementation) */
(() => {
  'use strict';

  const STORAGE_KEY = 'camis_xp_demo_v2';
  const PRESTIGE_STEP = 500;
  const SUBLEVELS_PER_TIER = 4;

  // ========================================================================
  // CONFIGURAÇÃO DOS MINI-AVATARES NO MOUSE (tamanhos ficam no topo do styles.css)
  // ========================================================================
  const AVATAR_CONFIG = {
    maxActiveSpawns: 28,                    // Máximo de mini-avatares simultâneos na tela
    pointerOffsetX: 22,                     // Distância X do líder em relação ao ponteiro
    pointerOffsetY: 22,                     // Distância Y do líder em relação ao ponteiro
    followSpeedLeader: 0.24,                // Suavidade do líder (0.1 = lento, 0.5 = rápido)
    followSpeedFollowers: 0.2,              // Suavidade dos seguidores
    spawnDistanceByTier: [130, 100, 80, 62, 48, 36], // Distância do mouse p/ brotar (Bronze -> Lendário)
    clickBurstBase: 2                       // Quantidade base ao clicar (+ tier atual)
  };

  const assetUrl = (relPath) => encodeURI(`../../assets/${relPath}`);

  const TIERS = [
    { id: 'bronze', xp: 0, colors: ['#C2410C', '#F59E0B', '#FDBA74'], spark: '#FDE047', glow: 'rgba(245, 158, 11, 0.28)', glowStrong: 'rgba(245, 158, 11, 0.5)', symbol: '+ AMARELO.png', symbolDark: '+ BRANCO.png' },
    { id: 'silver', xp: 100, colors: ['#3B82F6', '#38BDF8', '#C4B5FD'], spark: '#E0F2FE', glow: 'rgba(56, 189, 248, 0.34)', glowStrong: 'rgba(56, 189, 248, 0.58)', symbol: 'COLCHETE AZUL.png', symbolDark: 'COLCHETE BRANCO.png' },
    { id: 'gold', xp: 300, colors: ['#D97706', '#FACC15', '#FB7185'], spark: '#FEF08A', glow: 'rgba(250, 204, 21, 0.38)', glowStrong: 'rgba(250, 204, 21, 0.64)', symbol: 'ESTRELA AMARELA.png', symbolDark: 'ESTRELA AMARELA.png' },
    { id: 'platinum', xp: 700, colors: ['#06B6D4', '#38BDF8', '#A855F7'], spark: '#A5F3FC', glow: 'rgba(6, 182, 212, 0.4)', glowStrong: 'rgba(168, 85, 247, 0.62)', symbol: 'X AZUL.png', symbolDark: 'X BRANCO.png' },
    { id: 'diamond', xp: 1500, colors: ['#06B6D4', '#6366F1', '#EC4899'], spark: '#F5D0FE', glow: 'rgba(99, 102, 241, 0.44)', glowStrong: 'rgba(236, 72, 153, 0.66)', symbol: 'ESTRELA AZUL.png', symbolDark: 'ESTRELA AZUL.png' },
    { id: 'legend', xp: 3000, colors: ['#F59E0B', '#22D3EE', '#EC4899'], spark: '#FDE047', glow: 'rgba(168, 85, 247, 0.48)', glowStrong: 'rgba(34, 211, 238, 0.72)', symbol: 'ESTRELA ROXA.png', symbolDark: 'ESTRELA AMARELA.png' }
  ];

  // 8 conquistas distribuídas nos 4 slots cosméticos automáticos
  const ACHIEVEMENTS = [
    { id: 'firstStep', slot: 'title', metric: 'xp', goal: 20, rank: 1, icon: '+ AZUL.png', crest: '+ AZUL.png' },
    { id: 'missionHunter', slot: 'title', metric: 'xp', goal: 300, rank: 2, icon: 'COLCHETE ROXO.png', crest: 'COLCHETE ROXO.png' },
    { id: 'streak3', slot: 'aura', metric: 'streak', goal: 3, rank: 1, icon: 'ESTRELA AMARELA.png', crest: 'ESTRELA AMARELA.png' },
    { id: 'streak7', slot: 'aura', metric: 'streak', goal: 7, rank: 2, icon: 'ESTRELA ROXA.png', crest: 'ESTRELA ROXA.png' },
    { id: 'deepFocus', slot: 'crest', metric: 'actions', goal: 5, rank: 1, icon: 'COLCHETE AZUL.png', crest: 'COLCHETE AZUL.png' },
    { id: 'bossSlayer', slot: 'crest', metric: 'bosses', goal: 2, rank: 2, icon: 'X ROXO.png', crest: 'X ROXO.png' },
    { id: 'goldenAscent', slot: 'celebration', metric: 'xp', goal: 700, rank: 1, icon: 'ESTRELA AMARELA.png', crest: 'ESTRELA AMARELA.png' },
    { id: 'legendSovereign', slot: 'celebration', metric: 'xp', goal: 3000, rank: 2, icon: 'X AMARELO.png', crest: 'X AMARELO.png' }
  ];

  const I18N = {
    pt: {
      brandKicker: 'Identidade & Gamificação',
      appTitle: 'Progressão Visual por XP',
      brandUnity: 'Tema 1 · Neon Blue',
      brandRoblox: 'Tema 2 · Roblox',
      brandScratch: 'Tema 3 · Scratch',
      themeLight: '☀️ Claro',
      themeDark: '🌙 Escuro',
      kitRetro: 'Retro 8-bit',
      kitSuave: 'Suave',
      tier_bronze: 'Bronze',
      tier_silver: 'Prata',
      tier_gold: 'Ouro',
      tier_platinum: 'Platina',
      tier_diamond: 'Diamante',
      tier_legend: 'Lendário',
      sub_bronze: 'Piso digno e acolhedor: sua jornada começa limpa e legível.',
      sub_silver: 'Lapidação metálica ativada com barra viva e brilho especular.',
      sub_gold: 'Tipografia Foil Shimmer e badges vítreos destacam seu avanço.',
      sub_platinum: 'Cabeçalho Aurora prismático e moldura dupla translúcida.',
      sub_diamond: 'Atmosfera ambiente com orbes luminosos e feixe cristalino.',
      sub_legend: 'Moldura Conic-Gradient viva, constelação e Estrelas de Prestígio.',
      layer_0: 'Base Limpa',
      layer_1: 'Brilho & Barra Viva',
      layer_2: 'Foil Shimmer',
      layer_3: 'Cabeçalho Aurora',
      layer_4: 'Atmosfera & Sheen',
      layer_5: 'Moldura Lendária',
      levelWord: 'Nível',
      prestigeWord: 'Prestígio',
      streakWord: 'Streak',
      daysUnit: 'd',
      sublevelTxt: 'Subnível {s} de {total} · Gradiente de meta em {pct}%',
      xpNextTxt: 'Faltam {n} XP para {tier}',
      xpPrestigeTxt: 'Próxima Estrela ★ em {n} XP',
      nextKicker: 'Próxima evolução',
      nextMaxKicker: 'Endgame Infinito',
      nextMaxTitle: 'Estrela de Prestígio ★{n}',
      nextMaxDesc: 'Cada +500 XP concede uma nova estrela sem teto morto.',
      nextUnlockDesc: 'Ativa: {layer}',
      simTitle: 'Simulador de Ações Ponderadas',
      simSub: 'Ganhe XP por impacto real ou registre dias consecutivos para ativar os 4 slots cosméticos.',
      slotsCount: '{n}/4 slots cosméticos ativos',
      actHabit: 'Hábito-Âncora',
      actHabitDesc: 'Consistência diária essencial',
      actFocus: 'Sessão Deep Work',
      actFocusDesc: 'Bloco focado sem distrações',
      actQuest: 'Missão Semanal',
      actQuestDesc: 'Entrega de médio porte',
      actBoss: 'Boss Fight',
      actBossDesc: 'Marco difícil concluído',
      actStreakTag: '+1 Dia · +30 XP',
      actStreak: 'Registrar Streak',
      actStreakDesc: 'Ativa Aura do Avatar',
      sandboxTitle: 'Sandbox de Demonstração',
      sandboxNote: 'Salte entre tiers para inspecionar as camadas. Em produção, XP nunca regride.',
      sandboxJumpPrestige: '+500 XP Prestígio',
      sandboxReset: 'Reiniciar Demo',
      tiersTitle: 'Trilha dos 6 Tiers & Camadas Cumulativas',
      tiersSub: 'Cada tier soma profundidade luminosa mantendo contraste AA em Claro e Escuro.',
      tierCurrent: 'Tier Atual',
      tierUnlocked: 'Desbloqueado',
      tierLocked: 'Bloqueado · {xp} XP',
      achsTitle: 'Conquistas & Multiplicadores Cosméticos',
      achsSub: 'Conquistas equipam automaticamente Título, Aura, Selo de Canto e Partículas Especiais.',
      achCounterTxt: '{n}/{total} desbloqueadas',
      slot_title: 'Slot: Título Honorífico',
      slot_aura: 'Slot: Aura Orbital',
      slot_crest: 'Slot: Selo de Canto',
      slot_celebration: 'Slot: Celebração Especial',
      ach_firstStep: 'Primeiro Passo',
      ach_firstStep_d: 'Acumule 20 XP para ativar o título Iniciante Dedicado.',
      ach_missionHunter: 'Caçador de Missões',
      ach_missionHunter_d: 'Alcance 300 XP para exibir o título Mestre de Quests.',
      ach_streak3: 'Chama Constante',
      ach_streak3_d: 'Mantenha 3 dias de streak para ligar a Aura Orbital.',
      ach_streak7: 'Guardião da Chama',
      ach_streak7_d: 'Alcance 7 dias de streak para intensificar a Aura.',
      ach_deepFocus: 'Fluxo Focado',
      ach_deepFocus_d: 'Conclua 5 ações para estampar o Selo de Canto nos cards.',
      ach_bossSlayer: 'Matador de Boss',
      ach_bossSlayer_d: 'Vença 2 Boss Fights para evoluir o Selo de Canto.',
      ach_goldenAscent: 'Ascensão Prismática',
      ach_goldenAscent_d: 'Chegue a 700 XP para liberar partículas de símbolos.',
      ach_legendSovereign: 'Soberano Lendário',
      ach_legendSovereign_d: 'Chegue a 3.000 XP para pílulas +XP em estilo foil.',
      title_firstStep: 'Iniciante Dedicado',
      title_missionHunter: 'Mestre de Quests',
      statusActive: 'Ativo na UI',
      toastTierUp: 'Subiu para o Tier {tier}!',
      toastAch: 'Conquista desbloqueada: {name}',
      modalKicker: 'Evolução Visual Desbloqueada',
      modalTitle: 'Você alcançou {tier}!',
      modalLayer: 'Nova camada ativada automaticamente: {layer}',
      modalClose: 'Continuar jornada',
      footerText: 'Desenvolvido por',
      cursorOn: '👾 Mini-Avatares: ON',
      cursorOff: '👾 Mini-Avatares: OFF'
    },
    en: {
      brandKicker: 'Identity & Gamification',
      appTitle: 'XP Visual Progression',
      brandUnity: 'Theme 1 · Neon Blue',
      brandRoblox: 'Theme 2 · Roblox',
      brandScratch: 'Theme 3 · Scratch',
      themeLight: '☀️ Light',
      themeDark: '🌙 Dark',
      kitRetro: 'Retro 8-bit',
      kitSuave: 'Soft',
      tier_bronze: 'Bronze',
      tier_silver: 'Silver',
      tier_gold: 'Gold',
      tier_platinum: 'Platinum',
      tier_diamond: 'Diamond',
      tier_legend: 'Legendary',
      sub_bronze: 'Dignified baseline: your journey starts clean and readable.',
      sub_silver: 'Metallic bevel activated with animated bar and specular glow.',
      sub_gold: 'Foil shimmer typography and glassy badges highlight your progress.',
      sub_platinum: 'Prismatic Aurora header and frosted double-border surfaces.',
      sub_diamond: 'Ambient glowing orbs and diagonal crystalline card sheen.',
      sub_legend: 'Live conic-gradient frame, constellation and Prestige Stars.',
      layer_0: 'Clean Base',
      layer_1: 'Glow & Live Bar',
      layer_2: 'Foil Shimmer',
      layer_3: 'Aurora Header',
      layer_4: 'Ambient & Sheen',
      layer_5: 'Legendary Frame',
      levelWord: 'Level',
      prestigeWord: 'Prestige',
      streakWord: 'Streak',
      daysUnit: 'd',
      sublevelTxt: 'Sublevel {s} of {total} · Goal gradient at {pct}%',
      xpNextTxt: '{n} XP to {tier}',
      xpPrestigeTxt: 'Next Star ★ in {n} XP',
      nextKicker: 'Next evolution',
      nextMaxKicker: 'Infinite Endgame',
      nextMaxTitle: 'Prestige Star ★{n}',
      nextMaxDesc: 'Every +500 XP grants a new star with no dead ceiling.',
      nextUnlockDesc: 'Activates: {layer}',
      simTitle: 'Weighted Actions Simulator',
      simSub: 'Earn impact-weighted XP or log streak days to activate all 4 cosmetic slots.',
      slotsCount: '{n}/4 cosmetic slots active',
      actHabit: 'Anchor Habit',
      actHabitDesc: 'Essential daily consistency',
      actFocus: 'Deep Work Session',
      actFocusDesc: 'Focused distraction-free block',
      actQuest: 'Weekly Quest',
      actQuestDesc: 'Medium milestone delivery',
      actBoss: 'Boss Fight',
      actBossDesc: 'Hard milestone completed',
      actStreakTag: '+1 Day · +30 XP',
      actStreak: 'Log Streak Day',
      actStreakDesc: 'Activates Avatar Aura',
      sandboxTitle: 'Demo Sandbox',
      sandboxNote: 'Jump across tiers to inspect layers. In production, XP never regresses.',
      sandboxJumpPrestige: '+500 XP Prestige',
      sandboxReset: 'Reset Demo',
      tiersTitle: '6-Tier Track & Cumulative Layers',
      tiersSub: 'Each tier adds luminous depth while keeping AA contrast in Light & Dark.',
      tierCurrent: 'Current Tier',
      tierUnlocked: 'Unlocked',
      tierLocked: 'Locked · {xp} XP',
      achsTitle: 'Achievements & Cosmetic Multipliers',
      achsSub: 'Achievements auto-equip Title, Aura, Card Crest and Special Particles.',
      achCounterTxt: '{n}/{total} unlocked',
      slot_title: 'Slot: Honor Title',
      slot_aura: 'Slot: Orbital Aura',
      slot_crest: 'Slot: Card Crest',
      slot_celebration: 'Slot: Special Celebration',
      ach_firstStep: 'First Step',
      ach_firstStep_d: 'Reach 20 XP to activate the Dedicated Starter title.',
      ach_missionHunter: 'Quest Hunter',
      ach_missionHunter_d: 'Reach 300 XP to display the Quest Master title.',
      ach_streak3: 'Steady Flame',
      ach_streak3_d: 'Keep a 3-day streak to turn on the Orbital Aura.',
      ach_streak7: 'Flame Guardian',
      ach_streak7_d: 'Reach a 7-day streak to intensify the Avatar Aura.',
      ach_deepFocus: 'Deep Flow',
      ach_deepFocus_d: 'Complete 5 actions to stamp the Card Crest on cards.',
      ach_bossSlayer: 'Boss Slayer',
      ach_bossSlayer_d: 'Win 2 Boss Fights to upgrade the Card Crest.',
      ach_goldenAscent: 'Prismatic Ascent',
      ach_goldenAscent_d: 'Reach 700 XP to unlock brand symbol particles.',
      ach_legendSovereign: 'Legendary Sovereign',
      ach_legendSovereign_d: 'Reach 3,000 XP for foil-styled +XP pills.',
      title_firstStep: 'Dedicated Starter',
      title_missionHunter: 'Quest Master',
      statusActive: 'Active in UI',
      toastTierUp: 'Reached {tier} Tier!',
      toastAch: 'Achievement unlocked: {name}',
      modalKicker: 'Visual Evolution Unlocked',
      modalTitle: 'You reached {tier}!',
      modalLayer: 'New layer auto-equipped: {layer}',
      modalClose: 'Continue journey',
      footerText: 'Developed by',
      cursorOn: '👾 Mini-Avatars: ON',
      cursorOff: '👾 Mini-Avatars: OFF'
    }
  };

  const defaultState = () => ({
    xp: 0,
    streak: 0,
    actions: 0,
    bosses: 0,
    lang: 'pt',
    dark: false,
    brand: 'unity',
    sfx: false,
    sfxKit: 'retro',
    cursorFx: true
  });

  const loadState = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  };

  let state = loadState();
  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore storage quota errors */ }
  };

  const $ = (sel) => document.querySelector(sel);
  const t = (key, vars = {}) => {
    const dict = I18N[state.lang] || I18N.pt;
    let str = dict[key] ?? I18N.pt[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  };

  const getTierIndex = (xp) => TIERS.reduce((acc, tier, idx) => (xp >= tier.xp ? idx : acc), 0);
  const getPrestigeStars = (xp) => (xp >= 3000 ? Math.floor((xp - 3000) / PRESTIGE_STEP) : 0);
  const getGlobalLevel = (xp) => 1 + Math.floor(xp / 65);
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 6 Mascotes SVG morfológicos com gradiente tricolor e brilho especular
  function mascotSVG(stage) {
    const [c1, c2, c3] = TIERS[stage].colors;
    const crown = stage >= 3
      ? `<path d="M26 22 L35 10 L50 20 L65 10 L74 22 Z" fill="${c2}" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>`
      : '';
    const wings = stage >= 4
      ? `<path d="M16 52 Q3 37 14 26 Q22 35 22 48 Z M84 52 Q97 37 86 26 Q78 35 78 48 Z" fill="${c3}" opacity="0.92"/>`
      : '';
    const sparkles = stage >= 3
      ? `<path d="M12 22 L14 17 L16 22 L21 24 L16 26 L14 31 L12 26 L7 24 Z" fill="${TIERS[stage].spark}"/><path d="M84 18 L85.5 14 L87 18 L91 19.5 L87 21 L85.5 25 L84 21 L80 19.5 Z" fill="${c3}"/>`
      : '';
    const visor = stage >= 2
      ? `<rect x="28" y="40" width="44" height="14" rx="7" fill="#0F172A" opacity="0.9"/><circle cx="39" cy="47" r="3.6" fill="${TIERS[stage].spark}"/><circle cx="61" cy="47" r="3.6" fill="${TIERS[stage].spark}"/>`
      : `<circle cx="38" cy="46" r="5" fill="#0F172A"/><circle cx="62" cy="46" r="5" fill="#0F172A"/><circle cx="39.5" cy="44.5" r="1.6" fill="#fff"/><circle cx="63.5" cy="44.5" r="1.6" fill="#fff"/>`;
    const antenna = stage >= 1
      ? `<line x1="50" y1="26" x2="50" y2="15" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="13" r="4.5" fill="${c3}" stroke="#0F172A" stroke-width="2"/>`
      : '';
    const emblem = ['+', '[ ]', '★', 'X', '◆', '♛'][stage];
    const bodyRx = 18 + stage * 1.5;

    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="mGrad${stage}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c3}"/>
          <stop offset="52%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c1}"/>
        </linearGradient>
        <filter id="mGlow${stage}" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2" stdDeviation="${stage >= 3 ? 3 : 1.5}" flood-color="${c2}" flood-opacity="0.55"/>
        </filter>
      </defs>
      <g filter="url(#mGlow${stage})">
        ${sparkles}
        ${wings}
        ${stage >= 3 ? crown : antenna}
        <rect x="20" y="26" width="60" height="58" rx="${bodyRx}" fill="url(#mGrad${stage})" stroke="#0F172A" stroke-width="2.4"/>
        <path d="M27 32 Q50 28 73 32" stroke="rgba(255,255,255,0.6)" stroke-width="3" fill="none" stroke-linecap="round"/>
        ${visor}
        <path d="M38 64 Q50 73 62 64" stroke="#0F172A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <text x="50" y="79" text-anchor="middle" font-size="10" font-family="Bungee, sans-serif" fill="#FFFFFF">${emblem}</text>
      </g>
    </svg>`;
  }

  // Áudio real da marca com fallback Web Audio
  function playSfx(eventName) {
    if (!state.sfx) return;
    const kit = state.sfxKit === 'suave' ? 'suave' : 'retro';
    const audio = new Audio(assetUrl(`SFX/${kit}/${eventName}.ogg`));
    audio.volume = 0.45;
    audio.play().catch(() => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = kit === 'retro' ? 'square' : 'sine';
        osc.frequency.value = eventName === 'level_up' ? 784 : 587;
        gain.gain.value = 0.04;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.14);
      } catch { /* ignore audio context restrictions */ }
    });
  }

  function getActiveCosmetics() {
    const unlocked = ACHIEVEMENTS.filter((a) => state[a.metric] >= a.goal);
    const bestBySlot = {};
    for (const ach of unlocked) {
      if (!bestBySlot[ach.slot] || ach.rank > bestBySlot[ach.slot].rank) {
        bestBySlot[ach.slot] = ach;
      }
    }
    return { unlocked, bestBySlot };
  }

  function spawnFloatingXp(amount, originEl, isFoil) {
    if (reducedMotion()) return;
    const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    const pill = document.createElement('span');
    pill.className = `float-xp ${isFoil ? 'foil' : ''}`;
    pill.textContent = `+${amount} XP`;
    pill.style.left = `${rect.left + rect.width / 2}px`;
    pill.style.top = `${rect.top}px`;
    $('#floatingLayer').appendChild(pill);
    setTimeout(() => pill.remove(), 1000);
  }

  function pushToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    $('#toastStack').appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function burstConfetti(tierIdx, useSymbols, shockwave = false) {
    if (reducedMotion()) return;
    const canvas = $('#fxCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const palette = [...TIERS[tierIdx].colors, TIERS[tierIdx].spark, '#FDE047', '#2563EB', '#EC4899'];
    const shapes = ['+', '[ ]', '★', '✦', 'X'];
    const cx = canvas.width / 2;
    const cy = canvas.height * 0.32;
    const particles = Array.from({ length: 95 }, () => ({
      x: cx,
      y: cy,
      vx: (Math.random() - 0.5) * 16,
      vy: Math.random() * -14 - 2,
      size: 6 + Math.random() * 6,
      color: palette[Math.floor(Math.random() * palette.length)],
      sym: shapes[Math.floor(Math.random() * shapes.length)]
    }));
    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (shockwave && frame < 34) {
        const radius = frame * 14;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = TIERS[tierIdx].spark;
        ctx.globalAlpha = Math.max(0, 1 - frame / 34) * 0.7;
        ctx.lineWidth = 4;
        ctx.shadowColor = TIERS[tierIdx].colors[1];
        ctx.shadowBlur = 18;
        ctx.stroke();
        ctx.restore();
      }
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        ctx.save();
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 12;
        if (useSymbols) {
          ctx.font = `bold ${Math.round(p.size * 1.65)}px Bungee, sans-serif`;
          ctx.fillText(p.sym, p.x, p.y);
        } else {
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
        ctx.restore();
      }
      if (++frame < 110) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(tick);
  }

  function openTierModal(prevIdx, nextIdx) {
    const modal = $('#tierModal');
    const nextTier = TIERS[nextIdx];
    $('#modalTitle').textContent = t('modalTitle', { tier: t(`tier_${nextTier.id}`) });
    $('#modalBeforeAvatar').innerHTML = mascotSVG(prevIdx);
    $('#modalBeforeName').textContent = t(`tier_${TIERS[prevIdx].id}`);
    $('#modalAfterAvatar').innerHTML = mascotSVG(nextIdx);
    $('#modalAfterName').textContent = t(`tier_${nextTier.id}`);
    $('#modalLayerCopy').textContent = t('modalLayer', { layer: t(`layer_${nextIdx}`) });
    modal.hidden = false;
    $('#modalClose').focus();
  }

  function render() {
    const tierIdx = getTierIndex(state.xp);
    const tier = TIERS[tierIdx];
    const nextTier = TIERS[tierIdx + 1];
    const stars = getPrestigeStars(state.xp);
    const { unlocked, bestBySlot } = getActiveCosmetics();

    document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
    document.documentElement.dataset.theme = state.dark ? 'dark' : 'light';
    document.documentElement.dataset.brand = state.brand;
    document.body.dataset.tier = String(tierIdx);
    document.body.style.setProperty('--tier-primary', tier.colors[0]);
    document.body.style.setProperty('--tier-secondary', tier.colors[1]);
    document.body.style.setProperty('--tier-tertiary', tier.colors[2]);
    document.body.style.setProperty('--tier-spark', tier.spark);
    document.body.style.setProperty('--tier-glow', tier.glow);
    document.body.style.setProperty('--tier-glow-strong', tier.glowStrong);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    // Logo oficial por modo
    const logoFile = state.dark ? 'BRANCO E AMARELO.png' : 'AMARELO E AZUL.png';
    $('#brandLogo').src = assetUrl(`LOGOTIPO/RGB (USO PARA WEB)/SEM FUNDO/${logoFile}`);

    // Controles do cabeçalho
    document.querySelectorAll('[data-brand-opt]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.brandOpt === state.brand));
    });
    $('#themeToggle').textContent = state.dark ? t('themeDark') : t('themeLight');
    $('#themeToggle').setAttribute('aria-pressed', String(state.dark));
    $('#sfxToggle').textContent = state.sfx ? '🔊' : '🔇';
    $('#sfxToggle').setAttribute('aria-pressed', String(state.sfx));
    $('#sfxKit').value = state.sfxKit;
    $('#cursorFxToggle').textContent = state.cursorFx ? t('cursorOn') : t('cursorOff');
    $('#cursorFxToggle').setAttribute('aria-pressed', String(state.cursorFx));
    $('#cursorWorld').hidden = !state.cursorFx;

    // Avatar + Símbolo oficial
    $('#avatarMascot').innerHTML = mascotSVG(tierIdx);
    const symFile = state.dark ? tier.symbolDark : tier.symbol;
    $('#avatarSymbol').src = assetUrl(`SÍMBOLOS/${symFile}`);
    $('#levelChip').textContent = `${t('levelWord')} ${getGlobalLevel(state.xp)}`;

    // Slots cosméticos automáticos no Herói
    const avatarStage = $('#avatarStage');
    avatarStage.classList.toggle('has-aura', Boolean(bestBySlot.aura));
    avatarStage.classList.toggle('has-aura-intense', bestBySlot.aura?.rank >= 2);

    const honorPill = $('#honorPill');
    if (bestBySlot.title) {
      honorPill.hidden = false;
      honorPill.textContent = t(`title_${bestBySlot.title.id}`);
    } else {
      honorPill.hidden = true;
    }

    const crestEl = $('#cardCrest');
    if (bestBySlot.crest) {
      crestEl.src = assetUrl(`SÍMBOLOS/${bestBySlot.crest.crest}`);
      crestEl.classList.add('active');
    } else {
      crestEl.classList.remove('active');
    }

    const prestigePill = $('#prestigePill');
    if (stars > 0) {
      prestigePill.hidden = false;
      prestigePill.textContent = `${t('prestigeWord')} ★${stars}`;
    } else {
      prestigePill.hidden = true;
    }

    $('#tierBadge').textContent = `Tier ${tierIdx} · ${t(`tier_${tier.id}`)}`;
    $('#streakPill').textContent = `🔥 ${t('streakWord')}: ${state.streak}${t('daysUnit')}`;
    $('#tierHeading').textContent = t(`tier_${tier.id}`);
    $('#tierSubtitle').textContent = t(`sub_${tier.id}`);

    // Barra de XP, subníveis e gradiente de meta
    const span = nextTier ? nextTier.xp - tier.xp : PRESTIGE_STEP;
    const progressInSpan = nextTier ? state.xp - tier.xp : (state.xp - 3000) % PRESTIGE_STEP;
    const pct = Math.min(100, Math.max(0, (progressInSpan / span) * 100));
    const subIdx = Math.min(SUBLEVELS_PER_TIER, Math.floor((pct / 100) * SUBLEVELS_PER_TIER) + 1);

    document.body.dataset.goal = pct >= 90 ? 'imminent' : pct >= 75 ? 'near' : 'normal';
    $('#xpCurrent').textContent = `${state.xp.toLocaleString()} XP`;
    $('#xpGoal').textContent = nextTier
      ? t('xpNextTxt', { n: nextTier.xp - state.xp, tier: t(`tier_${nextTier.id}`) })
      : t('xpPrestigeTxt', { n: PRESTIGE_STEP - progressInSpan });
    $('#xpFill').style.width = `${pct.toFixed(1)}%`;
    $('#xpBar').setAttribute('aria-valuenow', String(Math.round(pct)));
    $('#sublevelLabel').textContent = t('sublevelTxt', { s: subIdx, total: SUBLEVELS_PER_TIER, pct: Math.round(pct) });
    $('#sublevelDots').innerHTML = Array.from({ length: SUBLEVELS_PER_TIER }, (_, idx) => {
      const cls = idx + 1 < subIdx ? 'done' : idx + 1 === subIdx ? 'current' : '';
      return `<span class="sub-dot ${cls}"></span>`;
    }).join('');

    // Camadas cumulativas
    $('#layersStrip').innerHTML = TIERS.map((_, i) => (
      `<span class="layer-chip ${i <= tierIdx ? 'on' : ''}">${i <= tierIdx ? '✓' : '○'} ${t(`layer_${i}`)}</span>`
    )).join('');

    // Prévia do próximo tier
    if (nextTier) {
      $('#nextThumb').innerHTML = mascotSVG(tierIdx + 1);
      $('#nextKicker').textContent = t('nextKicker');
      $('#nextTitle').textContent = t(`tier_${nextTier.id}`);
      $('#nextDesc').textContent = t('nextUnlockDesc', { layer: t(`layer_${tierIdx + 1}`) });
    } else {
      $('#nextThumb').innerHTML = mascotSVG(tierIdx);
      $('#nextKicker').textContent = t('nextMaxKicker');
      $('#nextTitle').textContent = t('nextMaxTitle', { n: stars + 1 });
      $('#nextDesc').textContent = t('nextMaxDesc');
    }

    $('#slotSummary').textContent = t('slotsCount', { n: Object.keys(bestBySlot).length });
    $('#achCounter').textContent = t('achCounterTxt', { n: unlocked.length, total: ACHIEVEMENTS.length });

    // Sandbox
    $('#sandboxPills').innerHTML = [
      ...TIERS.map((tr, i) => `<button type="button" class="sandbox-pill" data-jump-xp="${tr.xp}">${t(`tier_${tr.id}`)} (${tr.xp})</button>`),
      `<button type="button" class="sandbox-pill" data-add-xp="${PRESTIGE_STEP}">${t('sandboxJumpPrestige')}</button>`,
      `<button type="button" class="sandbox-pill danger" id="resetDemoBtn">${t('sandboxReset')}</button>`
    ].join('');

    // Trilha dos 6 Tiers
    $('#tiersGrid').innerHTML = TIERS.map((tr, i) => {
      const cls = i === tierIdx ? 'unlocked current' : i < tierIdx ? 'unlocked' : 'locked';
      const status = i === tierIdx ? t('tierCurrent') : i < tierIdx ? t('tierUnlocked') : t('tierLocked', { xp: tr.xp });
      const tileVars = `--tile-c1:${tr.colors[1]};--tile-c2:${tr.colors[2]};--tile-glow:${tr.glow}`;
      return `
        <article class="tier-tile ${cls}" style="${tileVars}">
          <div class="tier-tile-avatar">${mascotSVG(i)}</div>
          <strong>${t(`tier_${tr.id}`)}</strong>
          <span class="tier-tile-xp">${tr.xp} XP</span>
          <span class="muted">${t(`layer_${i}`)}</span>
          <span class="muted">${status}</span>
        </article>`;
    }).join('');

    // Conquistas
    $('#achsGrid').innerHTML = ACHIEVEMENTS.map((a) => {
      const val = Math.min(a.goal, state[a.metric]);
      const isUnlocked = val >= a.goal;
      const fillPct = Math.round((val / a.goal) * 100);
      return `
        <article class="ach-card ${isUnlocked ? 'unlocked' : 'locked'}" data-slot="${a.slot}">
          <img class="ach-icon" src="${assetUrl(`SÍMBOLOS/${a.icon}`)}" alt="">
          <div class="ach-body">
            <span class="ach-slot">${t(`slot_${a.slot}`)}</span>
            <h3>${t(`ach_${a.id}`)}</h3>
            <p>${t(`ach_${a.id}_d`)}</p>
            <div class="ach-mini-bar"><span style="width:${fillPct}%"></span></div>
            <span class="ach-status">${isUnlocked ? `✓ ${t('statusActive')}` : `${val} / ${a.goal}`}</span>
          </div>
        </article>`;
    }).join('');

    // Rodapé obrigatório da Camis GameDev
    $('#siteFooter').innerHTML = `${t('footerText')} <a href="http://cmbelem.vercel.app/" target="_blank" rel="noopener noreferrer">Camis GameDev</a>`;
  }

  function applyProgress({ xpDelta = 0, streakDelta = 0, isBoss = false, originEl = null, sfxName = 'xp', silentJump = false }) {
    const prevTier = getTierIndex(state.xp);
    const prevUnlocked = new Set(ACHIEVEMENTS.filter((a) => state[a.metric] >= a.goal).map((a) => a.id));

    state.xp = Math.max(0, state.xp + xpDelta);
    state.streak += streakDelta;
    if (xpDelta > 0) state.actions += 1;
    if (isBoss) state.bosses += 1;

    saveState();
    // Cursor Spotlight interativo nos cards
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (reducedMotion()) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  render();

    const nextTier = getTierIndex(state.xp);
    const { bestBySlot } = getActiveCosmetics();
    const foilPills = bestBySlot.celebration?.rank >= 2;
    const symbolConfetti = Boolean(bestBySlot.celebration);

    if (xpDelta > 0 && !silentJump) {
      spawnFloatingXp(xpDelta, originEl, foilPills);
      const stage = $('#avatarStage');
      stage.classList.add('react-xp');
      setTimeout(() => stage.classList.remove('react-xp'), 260);
    }

    let leveledUp = false;
    if (nextTier > prevTier) {
      leveledUp = true;
      playSfx('level_up');
      pushToast(t('toastTierUp', { tier: t(`tier_${TIERS[nextTier].id}`) }));
      burstConfetti(nextTier, symbolConfetti, true);
      openTierModal(prevTier, nextTier);
    } else if (!silentJump && xpDelta > 0) {
      playSfx(sfxName);
      if (xpDelta >= 140) burstConfetti(nextTier, symbolConfetti, false);
    }

    ACHIEVEMENTS.forEach((a) => {
      if (!prevUnlocked.has(a.id) && state[a.metric] >= a.goal) {
        if (!leveledUp) playSfx('conquista');
        pushToast(t('toastAch', { name: t(`ach_${a.id}`) }));
      }
    });
  }

  // Eventos de UI
  document.querySelectorAll('.action-btn[data-xp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const xp = Number(btn.dataset.xp);
      applyProgress({ xpDelta: xp, isBoss: xp >= 300, originEl: btn, sfxName: btn.dataset.sfx || 'xp' });
    });
  });

  $('#streakBtn').addEventListener('click', (e) => {
    applyProgress({ xpDelta: 30, streakDelta: 1, originEl: e.currentTarget, sfxName: 'streak' });
  });

  $('#sandboxPills').addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-xp]');
    if (jumpBtn) {
      const targetXp = Number(jumpBtn.dataset.jumpXp);
      const prevTier = getTierIndex(state.xp);
      state.xp = targetXp;
      saveState();
      // Cursor Spotlight interativo nos cards
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (reducedMotion()) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  render();
      const nextTier = getTierIndex(state.xp);
      if (nextTier > prevTier) {
        playSfx('level_up');
        burstConfetti(nextTier, Boolean(getActiveCosmetics().bestBySlot.celebration), true);
        openTierModal(prevTier, nextTier);
      } else {
        playSfx('clique');
      }
      return;
    }

    const addBtn = e.target.closest('[data-add-xp]');
    if (addBtn) {
      applyProgress({ xpDelta: Number(addBtn.dataset.addXp), originEl: addBtn, sfxName: 'missao' });
      return;
    }

    if (e.target.id === 'resetDemoBtn') {
      const preserved = { lang: state.lang, dark: state.dark, brand: state.brand, sfx: state.sfx, sfxKit: state.sfxKit };
      state = { ...defaultState(), ...preserved };
      saveState();
      // Cursor Spotlight interativo nos cards
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (reducedMotion()) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  render();
      playSfx('clique');
    }
  });

  document.querySelectorAll('[data-brand-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.brand = btn.dataset.brandOpt;
      saveState();
      // Cursor Spotlight interativo nos cards
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (reducedMotion()) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  render();
      playSfx('clique');
    });
  });

  $('#themeToggle').addEventListener('click', () => {
    state.dark = !state.dark;
    saveState();
    render();
    playSfx('clique');
  });

  $('#langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'pt' ? 'en' : 'pt';
    saveState();
    render();
    playSfx('clique');
  });

  $('#sfxToggle').addEventListener('click', () => {
    state.sfx = !state.sfx;
    saveState();
    render();
    if (state.sfx) playSfx('toggle_on');
  });

  $('#sfxKit').addEventListener('change', (e) => {
    state.sfxKit = e.target.value;
    saveState();
    if (state.sfx) playSfx('toggle_on');
  });

  $('#cursorFxToggle').addEventListener('click', () => {
    state.cursorFx = !state.cursorFx;
    saveState();
    render();
    if (!state.cursorFx) $('#cursorWorld').innerHTML = '';
    else initParty();
    playSfx('clique');
  });

  const closeModal = () => { $('#tierModal').hidden = true; };
  $('#modalClose').addEventListener('click', closeModal);
  $('#tierModal').addEventListener('click', (e) => {
    if (e.target.id === 'tierModal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#tierModal').hidden) closeModal();
  });

  // Cursor Spotlight interativo nos cards
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (reducedMotion()) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // ========================================================================
  // Chibis leves para o Cursor (sem <defs>/IDs duplicados no DOM)
  // ========================================================================
  function miniMascotSVG(stage) {
    const [c1, c2, c3] = TIERS[stage].colors;
    const spark = TIERS[stage].spark;
    const hat = stage >= 3
      ? `<path d="M24 24 L34 10 L50 20 L66 10 L76 24 Z" fill="${spark}" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>`
      : stage >= 1
        ? `<line x1="50" y1="26" x2="50" y2="12" stroke="#0F172A" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="11" r="6" fill="${spark}" stroke="#0F172A" stroke-width="3"/>`
        : '';
    const wings = stage >= 4
      ? `<path d="M16 54 Q2 36 14 24 Q24 34 24 48 Z M84 54 Q98 36 86 24 Q76 34 76 48 Z" fill="${c3}" stroke="#0F172A" stroke-width="3"/>`
      : '';
    const eyes = stage >= 2
      ? `<rect x="28" y="42" width="44" height="15" rx="7" fill="#0F172A"/><circle cx="39" cy="49.5" r="4" fill="${spark}"/><circle cx="61" cy="49.5" r="4" fill="${spark}"/>`
      : `<path d="M32 50 Q38 42 44 50 M56 50 Q62 42 68 50" stroke="#0F172A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${wings}${hat}<rect x="20" y="26" width="60" height="58" rx="22" fill="${c2}" stroke="#0F172A" stroke-width="4"/><path d="M24 30 H76 V42 Q50 36 24 42 Z" fill="${c3}" opacity="0.55"/><rect x="20" y="64" width="60" height="20" rx="12" fill="${c1}" opacity="0.45"/>${eyes}<path d="M40 67 Q50 75 60 67" stroke="#0F172A" stroke-width="4.5" fill="none" stroke-linecap="round"/></svg>`;
  }
  const MINI_MASCOTS = TIERS.map((_, i) => miniMascotSVG(i));

  // ========================================================================
  // Motor do Cenário de Jogo (#bgCanvas): Sprites por Tier, Cometas e Paralaxe
  // ========================================================================
  const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, lastX: window.innerWidth / 2, lastY: window.innerHeight / 2, dist: 0, active: false };
  const bgCanvas = $('#bgCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  let bgSprites = [];
  let comets = [];

  function resizeBg() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener('resize', resizeBg);

  function createBgSprites() {
    bgSprites = Array.from({ length: 52 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 7 + Math.random() * 14,
      speedY: -(0.22 + Math.random() * 0.65),
      speedX: (Math.random() - 0.5) * 0.35,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      depth: 0.4 + Math.random() * 0.9,
      kind: Math.floor(Math.random() * 4)
    }));
  }
  createBgSprites();

  function drawStageLoop() {
    const tierIdx = getTierIndex(state.xp);
    const tier = TIERS[tierIdx];
    const w = bgCanvas.width;
    const h = bgCanvas.height;
    bgCtx.clearRect(0, 0, w, h);

    const px = ((pointer.x / Math.max(1, w)) - 0.5) * 28;
    const py = ((pointer.y / Math.max(1, h)) - 0.5) * 20;
    const activeCount = Math.min(bgSprites.length, 18 + tierIdx * 7);
    const palette = [...tier.colors, tier.spark];
    const glyphsByTier = [
      ['+', '■', '+'],
      ['[ ]', '◆', '+'],
      ['★', '●', '[ ]'],
      ['◆', 'X', '★'],
      ['✦', '◆', '★'],
      ['♛', '✦', '★']
    ][tierIdx];

    if (!reducedMotion()) {
      for (let i = 0; i < activeCount; i++) {
        const s = bgSprites[i];
        s.y += s.speedY * (1 + tierIdx * 0.18);
        s.x += s.speedX;
        s.rot += s.rotSpeed * (1 + tierIdx * 0.2);
        if (s.y < -30) { s.y = h + 30; s.x = Math.random() * w; }
        if (s.x < -30) s.x = w + 30;
        if (s.x > w + 30) s.x = -30;

        const drawX = s.x - px * s.depth;
        const drawY = s.y - py * s.depth;
        const color = palette[i % palette.length];

        bgCtx.save();
        bgCtx.translate(drawX, drawY);
        bgCtx.rotate(s.rot);
        bgCtx.globalAlpha = state.dark ? 0.38 : 0.28;
        bgCtx.fillStyle = color;
        bgCtx.strokeStyle = color;
        bgCtx.shadowColor = color;
        bgCtx.shadowBlur = tierIdx >= 2 ? 10 : 4;

        if (s.kind === 0) {
          bgCtx.lineWidth = 2;
          bgCtx.strokeRect(-s.size / 2, -s.size / 2, s.size, s.size);
        } else if (s.kind === 1) {
          bgCtx.beginPath();
          bgCtx.moveTo(0, -s.size * 0.65);
          bgCtx.lineTo(s.size * 0.55, 0);
          bgCtx.lineTo(0, s.size * 0.65);
          bgCtx.lineTo(-s.size * 0.55, 0);
          bgCtx.closePath();
          bgCtx.fill();
        } else {
          bgCtx.font = `bold ${Math.round(s.size * 1.15)}px Bungee, sans-serif`;
          bgCtx.textAlign = 'center';
          bgCtx.textBaseline = 'middle';
          bgCtx.fillText(glyphsByTier[i % glyphsByTier.length], 0, 0);
        }
        bgCtx.restore();
      }

      // Cometas cadentes a partir do Tier 4 (Diamante)
      if (tierIdx >= 4 && Math.random() < (tierIdx === 5 ? 0.045 : 0.02)) {
        comets.push({
          x: Math.random() * w * 0.9,
          y: -20,
          vx: 6 + Math.random() * 5,
          vy: 4 + Math.random() * 4,
          life: 1,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
      comets = comets.filter((c) => c.life > 0);
      for (const c of comets) {
        bgCtx.save();
        bgCtx.strokeStyle = c.color;
        bgCtx.globalAlpha = c.life * (state.dark ? 0.85 : 0.6);
        bgCtx.lineWidth = 3;
        bgCtx.shadowColor = c.color;
        bgCtx.shadowBlur = 14;
        bgCtx.beginPath();
        bgCtx.moveTo(c.x, c.y);
        bgCtx.lineTo(c.x - c.vx * 6, c.y - c.vy * 6);
        bgCtx.stroke();
        bgCtx.restore();
        c.x += c.vx;
        c.y += c.vy;
        c.life -= 0.022;
      }
    }

    requestAnimationFrame(drawStageLoop);
  }
  requestAnimationFrame(drawStageLoop);

  // ========================================================================
  // Sistema Duplo de Mini-Avatares no Cursor (Party RPG + Spawner Arcade)
  // ========================================================================
  const cursorWorld = $('#cursorWorld');
  let party = [];
  let lastPartyCount = -1;
  let lastPartyTier = -1;

  function initParty() {
    if (!state.cursorFx || reducedMotion()) {
      cursorWorld.innerHTML = '';
      party = [];
      return;
    }
    const tierIdx = getTierIndex(state.xp);
    const count = tierIdx <= 1 ? 1 : tierIdx <= 3 ? 2 : tierIdx === 4 ? 3 : 4;
    if (count === lastPartyCount && tierIdx === lastPartyTier && party.length === count) return;
    lastPartyCount = count;
    lastPartyTier = tierIdx;

    cursorWorld.querySelectorAll('.cursor-pet').forEach((el) => el.remove());
    party = Array.from({ length: count }, (_, idx) => {
      const stage = Math.max(0, tierIdx - idx);
      const el = document.createElement('div');
      el.className = `cursor-pet ${idx > 0 ? 'sub' : ''}`;
      el.innerHTML = `<div class="cursor-pet-inner">${MINI_MASCOTS[stage]}</div>`;
      cursorWorld.appendChild(el);
      return { el, inner: el.firstElementChild, x: pointer.x, y: pointer.y, flip: 1 };
    });
  }

  function spawnMiniAvatarAt(x, y, burst = false) {
    if (!state.cursorFx || reducedMotion()) return;
    const activeSpawns = cursorWorld.querySelectorAll('.cursor-spawn');
    if (activeSpawns.length >= AVATAR_CONFIG.maxActiveSpawns) activeSpawns[0].remove();

    const tierIdx = getTierIndex(state.xp);
    const stage = Math.random() < 0.55 ? tierIdx : Math.floor(Math.random() * (tierIdx + 1));
    const el = document.createElement('div');
    el.className = 'cursor-spawn';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    const angle = burst ? Math.random() * Math.PI * 2 : (-Math.PI / 2 + (Math.random() - 0.5) * 1.4);
    const dist = burst ? 36 + Math.random() * 52 : 24 + Math.random() * 34;
    el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(angle) * dist - (burst ? 18 : 26)}px`);
    el.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 34)}deg`);

    const tags = ['+', '[ ]', '★', 'X', '✦', '♛'];
    const tagHtml = tierIdx >= 2 && Math.random() < 0.65
      ? `<span class="cursor-spawn-tag">${tags[stage]}</span>`
      : '';
    el.innerHTML = `${MINI_MASCOTS[stage]}${tagHtml}`;
    cursorWorld.appendChild(el);
    setTimeout(() => el.remove(), 860);
  }

  window.addEventListener('pointermove', (e) => {
    pointer.active = true;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    const dx = e.clientX - pointer.lastX;
    const dy = e.clientY - pointer.lastY;
    pointer.dist += Math.hypot(dx, dy);
    pointer.lastX = e.clientX;
    pointer.lastY = e.clientY;

    const tierIdx = getTierIndex(state.xp);
    const threshold = AVATAR_CONFIG.spawnDistanceByTier[tierIdx];
    if (pointer.dist >= threshold) {
      pointer.dist = 0;
      spawnMiniAvatarAt(e.clientX, e.clientY, false);
    }
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (!state.cursorFx || reducedMotion()) return;
    const tierIdx = getTierIndex(state.xp);
    const burstCount = AVATAR_CONFIG.clickBurstBase + tierIdx;
    for (let i = 0; i < burstCount; i++) {
      spawnMiniAvatarAt(e.clientX, e.clientY, true);
    }
  }, { passive: true });

  function updatePartyLoop() {
    if (state.cursorFx && !reducedMotion()) {
      initParty();
      const petGap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cursor-pet-gap')) || 26;
      let targetX = pointer.x + AVATAR_CONFIG.pointerOffsetX;
      let targetY = pointer.y + AVATAR_CONFIG.pointerOffsetY;
      party.forEach((pet, idx) => {
        const dx = targetX - pet.x;
        const dy = targetY - pet.y;
        const speed = Math.hypot(dx, dy);
        if (Math.abs(dx) > 1.5) pet.flip = dx < 0 ? -1 : 1;
        const ease = idx === 0 ? AVATAR_CONFIG.followSpeedLeader : AVATAR_CONFIG.followSpeedFollowers;
        pet.x += dx * ease;
        pet.y += dy * ease;
        pet.el.style.transform = `translate3d(${pet.x.toFixed(1)}px, ${pet.y.toFixed(1)}px, 0)`;
        pet.inner.style.transform = `scaleX(${pet.flip})`;
        pet.el.classList.toggle('moving', speed > 6);
        targetX = pet.x - pet.flip * petGap;
        targetY = pet.y + 4;
      });
    }
    requestAnimationFrame(updatePartyLoop);
  }
  requestAnimationFrame(updatePartyLoop);

  render();
})();
