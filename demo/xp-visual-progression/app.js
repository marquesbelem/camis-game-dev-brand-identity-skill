/* Camis GameDev · XP Visual Progression & Everyday RPG Engine (Reference Implementation) */
(() => {
  'use strict';

  const STORAGE_KEY = 'camis_xp_demo_v4';
  const PRESTIGE_STEP = 500;
  const SUBLEVELS_PER_TIER = 4;
  const PIX_KEY = 'camisgamedev@gmail.com';

  // ========================================================================
  // CONFIGURAÇÃO DOS MINI-AVATARES NO MOUSE (tamanhos ficam no topo do styles.css)
  // ========================================================================
  const AVATAR_CONFIG = {
    maxActiveSpawns: 28,
    pointerOffsetX: 22,
    pointerOffsetY: 22,
    followSpeedLeader: 0.24,
    followSpeedFollowers: 0.2,
    spawnDistanceByTier: [130, 100, 80, 62, 48, 36],
    clickBurstBase: 2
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

  const BRAND_TO_PALETTE = {
    unity: 'neon-blue',
    roblox: 'crimson-rose',
    scratch: 'solar-orange'
  };

  const GAMIFICATION_PALETTES = {
    'neon-blue': {
      brand: 'unity',
      swatches: ['#1D4ED8', '#0284C7', '#38BDF8'],
      light: { accent: '#1D4ED8', accentStrong: '#1E40AF', accentSoft: 'rgba(29, 78, 216, 0.14)', accentFg: '#FFFFFF', ink: '#1D4ED8', badge1: '#1E40AF', badge2: '#0369A1', badgeFg: '#FFFFFF', foil: ['#1E3A8A', '#1D4ED8', '#0369A1'] },
      dark: { accent: '#2563EB', accentStrong: '#1D4ED8', accentSoft: 'rgba(37, 99, 235, 0.22)', accentFg: '#FFFFFF', ink: '#60A5FA', badge1: '#1D4ED8', badge2: '#0369A1', badgeFg: '#FFFFFF', foil: ['#93C5FD', '#38BDF8', '#67E8F9'] },
      supernovaBorder: 'linear-gradient(135deg, #FDE047, #22D3EE, #3B82F6, #6366F1, #38BDF8, #F59E0B)',
      supernovaConic: 'conic-gradient(#FDE047, #22D3EE, #3B82F6, #6366F1, #38BDF8, #F59E0B, #FDE047)',
      tiers: [
        { colors: ['#1E40AF', '#3B82F6', '#93C5FD'], spark: '#BAE6FD', glow: 'rgba(59, 130, 246, 0.28)', glowStrong: 'rgba(59, 130, 246, 0.5)', symbol: '+ AZUL.png', symbolDark: '+ BRANCO.png' },
        { colors: ['#1D4ED8', '#0EA5E9', '#7DD3FC'], spark: '#E0F2FE', glow: 'rgba(14, 165, 233, 0.34)', glowStrong: 'rgba(14, 165, 233, 0.58)', symbol: 'COLCHETE AZUL.png', symbolDark: 'COLCHETE BRANCO.png' },
        { colors: ['#0369A1', '#22D3EE', '#FACC15'], spark: '#FEF08A', glow: 'rgba(34, 211, 238, 0.38)', glowStrong: 'rgba(34, 211, 238, 0.62)', symbol: 'ESTRELA AZUL.png', symbolDark: 'ESTRELA AMARELA.png' },
        { colors: ['#1E3A8A', '#38BDF8', '#818CF8'], spark: '#A5F3FC', glow: 'rgba(56, 189, 248, 0.42)', glowStrong: 'rgba(129, 140, 248, 0.62)', symbol: 'X AZUL.png', symbolDark: 'X BRANCO.png' },
        { colors: ['#0284C7', '#4F46E5', '#22D3EE'], spark: '#E0F2FE', glow: 'rgba(79, 70, 229, 0.44)', glowStrong: 'rgba(34, 211, 238, 0.66)', symbol: 'ESTRELA AZUL.png', symbolDark: 'ESTRELA AZUL.png' },
        { colors: ['#2563EB', '#22D3EE', '#FACC15'], spark: '#FDE047', glow: 'rgba(34, 211, 238, 0.5)', glowStrong: 'rgba(37, 99, 235, 0.72)', symbol: 'ESTRELA AZUL.png', symbolDark: 'ESTRELA AMARELA.png' }
      ]
    },
    'crimson-rose': {
      brand: 'roblox',
      swatches: ['#BE123C', '#E11D48', '#FB7185'],
      light: { accent: '#BE123C', accentStrong: '#9F1239', accentSoft: 'rgba(190, 18, 60, 0.14)', accentFg: '#FFFFFF', ink: '#BE123C', badge1: '#9F1239', badge2: '#BE123C', badgeFg: '#FFFFFF', foil: ['#881337', '#BE123C', '#9A3412'] },
      dark: { accent: '#E11D48', accentStrong: '#BE123C', accentSoft: 'rgba(225, 29, 72, 0.22)', accentFg: '#FFFFFF', ink: '#FDA4AF', badge1: '#BE123C', badge2: '#E11D48', badgeFg: '#FFFFFF', foil: ['#FDA4AF', '#FB7185', '#FDE047'] },
      supernovaBorder: 'linear-gradient(135deg, #FB7185, #E11D48, #F59E0B, #EC4899, #A855F7, #FDE047)',
      supernovaConic: 'conic-gradient(#FB7185, #E11D48, #F59E0B, #EC4899, #A855F7, #FDE047, #FB7185)',
      tiers: [
        { colors: ['#9F1239', '#E11D48', '#FDA4AF'], spark: '#FFE4E6', glow: 'rgba(225, 29, 72, 0.28)', glowStrong: 'rgba(225, 29, 72, 0.5)', symbol: '+ AMARELO.png', symbolDark: '+ BRANCO.png' },
        { colors: ['#BE123C', '#F43F5E', '#FDBA74'], spark: '#FECDD3', glow: 'rgba(244, 63, 94, 0.34)', glowStrong: 'rgba(244, 63, 94, 0.58)', symbol: 'COLCHETE AMARELO.png', symbolDark: 'COLCHETE BRANCO.png' },
        { colors: ['#B91C1C', '#FB7185', '#FACC15'], spark: '#FEF08A', glow: 'rgba(251, 113, 133, 0.38)', glowStrong: 'rgba(250, 204, 21, 0.6)', symbol: 'ESTRELA AMARELA.png', symbolDark: 'ESTRELA AMARELA.png' },
        { colors: ['#9F1239', '#EC4899', '#A855F7'], spark: '#F5D0FE', glow: 'rgba(236, 72, 153, 0.42)', glowStrong: 'rgba(168, 85, 247, 0.62)', symbol: 'X ROXO.png', symbolDark: 'X BRANCO.png' },
        { colors: ['#BE123C', '#DB2777', '#F59E0B'], spark: '#FDE047', glow: 'rgba(219, 39, 119, 0.44)', glowStrong: 'rgba(245, 158, 11, 0.64)', symbol: 'ESTRELA ROXA.png', symbolDark: 'ESTRELA AMARELA.png' },
        { colors: ['#E11D48', '#F59E0B', '#A855F7'], spark: '#FDE047', glow: 'rgba(225, 29, 72, 0.5)', glowStrong: 'rgba(236, 72, 153, 0.72)', symbol: 'ESTRELA ROXA.png', symbolDark: 'ESTRELA AMARELA.png' }
      ]
    },
    'solar-orange': {
      brand: 'scratch',
      swatches: ['#C2410C', '#F59E0B', '#FDE047'],
      light: { accent: '#C2410C', accentStrong: '#9A3412', accentSoft: 'rgba(194, 65, 12, 0.14)', accentFg: '#FFFFFF', ink: '#B45309', badge1: '#9A3412', badge2: '#B45309', badgeFg: '#FFFFFF', foil: ['#7C2D12', '#C2410C', '#B45309'] },
      dark: { accent: '#F59E0B', accentStrong: '#FBBF24', accentSoft: 'rgba(245, 158, 11, 0.22)', accentFg: '#0F172A', ink: '#FCD34D', badge1: '#F59E0B', badge2: '#FBBF24', badgeFg: '#0F172A', foil: ['#FDE047', '#FBBF24', '#FDBA74'] },
      supernovaBorder: 'linear-gradient(135deg, #FDE047, #F97316, #EA580C, #FB7185, #FACC15, #F59E0B)',
      supernovaConic: 'conic-gradient(#FDE047, #F97316, #EA580C, #FB7185, #FACC15, #F59E0B, #FDE047)',
      tiers: [
        { colors: ['#9A3412', '#EA580C', '#FDBA74'], spark: '#FEF08A', glow: 'rgba(234, 88, 12, 0.28)', glowStrong: 'rgba(234, 88, 12, 0.5)', symbol: '+ AMARELO.png', symbolDark: '+ BRANCO.png' },
        { colors: ['#C2410C', '#F97316', '#FDE047'], spark: '#FEF9C3', glow: 'rgba(249, 115, 22, 0.34)', glowStrong: 'rgba(249, 115, 22, 0.58)', symbol: 'COLCHETE AMARELO.png', symbolDark: 'COLCHETE BRANCO.png' },
        { colors: ['#B45309', '#F59E0B', '#FDE047'], spark: '#FEF08A', glow: 'rgba(245, 158, 11, 0.38)', glowStrong: 'rgba(253, 224, 71, 0.62)', symbol: 'ESTRELA AMARELA.png', symbolDark: 'ESTRELA AMARELA.png' },
        { colors: ['#C2410C', '#F59E0B', '#FB7185'], spark: '#FDE047', glow: 'rgba(245, 158, 11, 0.42)', glowStrong: 'rgba(251, 113, 133, 0.62)', symbol: 'X AMARELO.png', symbolDark: 'X BRANCO.png' },
        { colors: ['#D97706', '#EA580C', '#FACC15'], spark: '#FEF08A', glow: 'rgba(234, 88, 12, 0.44)', glowStrong: 'rgba(250, 204, 21, 0.66)', symbol: 'ESTRELA AMARELA.png', symbolDark: 'ESTRELA AMARELA.png' },
        { colors: ['#EA580C', '#FACC15', '#FB7185'], spark: '#FEF08A', glow: 'rgba(245, 158, 11, 0.5)', glowStrong: 'rgba(234, 88, 12, 0.72)', symbol: 'ESTRELA AMARELA.png', symbolDark: 'ESTRELA AMARELA.png' }
      ]
    },
    'arcane-violet': {
      brand: 'unity',
      swatches: ['#6D28D9', '#A855F7', '#EC4899'],
      light: { accent: '#6D28D9', accentStrong: '#5B21B6', accentSoft: 'rgba(109, 40, 217, 0.14)', accentFg: '#FFFFFF', ink: '#6D28D9', badge1: '#5B21B6', badge2: '#7E22CE', badgeFg: '#FFFFFF', foil: ['#4C1D95', '#6D28D9', '#86198F'] },
      dark: { accent: '#7C3AED', accentStrong: '#6D28D9', accentSoft: 'rgba(124, 58, 237, 0.24)', accentFg: '#FFFFFF', ink: '#C4B5FD', badge1: '#6D28D9', badge2: '#7C3AED', badgeFg: '#FFFFFF', foil: ['#DDD6FE', '#C084FC', '#F472B6'] },
      supernovaBorder: 'linear-gradient(135deg, #C084FC, #7C3AED, #EC4899, #22D3EE, #FDE047, #A855F7)',
      supernovaConic: 'conic-gradient(#C084FC, #7C3AED, #EC4899, #22D3EE, #FDE047, #A855F7, #C084FC)',
      tiers: [
        { colors: ['#5B21B6', '#7C3AED', '#C4B5FD'], spark: '#EDE9FE', glow: 'rgba(124, 58, 237, 0.28)', glowStrong: 'rgba(124, 58, 237, 0.5)', symbol: '+ ROXO.png', symbolDark: '+ BRANCO.png' },
        { colors: ['#6D28D9', '#A855F7', '#E9D5FF'], spark: '#F3E8FF', glow: 'rgba(168, 85, 247, 0.34)', glowStrong: 'rgba(168, 85, 247, 0.58)', symbol: 'COLCHETE ROXO.png', symbolDark: 'COLCHETE BRANCO.png' },
        { colors: ['#7E22CE', '#C084FC', '#F472B6'], spark: '#FAE8FF', glow: 'rgba(192, 132, 252, 0.38)', glowStrong: 'rgba(244, 114, 182, 0.6)', symbol: 'ESTRELA ROXA.png', symbolDark: 'ESTRELA AMARELA.png' },
        { colors: ['#5B21B6', '#EC4899', '#38BDF8'], spark: '#F5D0FE', glow: 'rgba(236, 72, 153, 0.42)', glowStrong: 'rgba(56, 189, 248, 0.6)', symbol: 'X ROXO.png', symbolDark: 'X BRANCO.png' },
        { colors: ['#6D28D9', '#D946EF', '#22D3EE'], spark: '#FAE8FF', glow: 'rgba(217, 70, 239, 0.44)', glowStrong: 'rgba(34, 211, 238, 0.64)', symbol: 'ESTRELA ROXA.png', symbolDark: 'ESTRELA ROXA.png' },
        { colors: ['#7C3AED', '#EC4899', '#FACC15'], spark: '#FDE047', glow: 'rgba(168, 85, 247, 0.5)', glowStrong: 'rgba(236, 72, 153, 0.72)', symbol: 'ESTRELA ROXA.png', symbolDark: 'ESTRELA AMARELA.png' }
      ]
    },
    'emerald-mint': {
      brand: 'unity',
      swatches: ['#047857', '#10B981', '#2DD4BF'],
      light: { accent: '#047857', accentStrong: '#065F46', accentSoft: 'rgba(4, 120, 87, 0.14)', accentFg: '#FFFFFF', ink: '#047857', badge1: '#065F46', badge2: '#0F766E', badgeFg: '#FFFFFF', foil: ['#064E3B', '#047857', '#0F766E'] },
      dark: { accent: '#10B981', accentStrong: '#34D399', accentSoft: 'rgba(16, 185, 129, 0.22)', accentFg: '#022C22', ink: '#6EE7B7', badge1: '#10B981', badge2: '#34D399', badgeFg: '#022C22', foil: ['#A7F3D0', '#34D399', '#67E8F9'] },
      supernovaBorder: 'linear-gradient(135deg, #34D399, #10B981, #2DD4BF, #22D3EE, #FACC15, #059669)',
      supernovaConic: 'conic-gradient(#34D399, #10B981, #2DD4BF, #22D3EE, #FACC15, #059669, #34D399)',
      tiers: [
        { colors: ['#065F46', '#10B981', '#6EE7B7'], spark: '#D1FAE5', glow: 'rgba(16, 185, 129, 0.28)', glowStrong: 'rgba(16, 185, 129, 0.5)', symbol: '+ AZUL.png', symbolDark: '+ BRANCO.png' },
        { colors: ['#047857', '#2DD4BF', '#A7F3D0'], spark: '#CCFBF1', glow: 'rgba(45, 212, 191, 0.34)', glowStrong: 'rgba(45, 212, 191, 0.58)', symbol: 'COLCHETE AZUL.png', symbolDark: 'COLCHETE BRANCO.png' },
        { colors: ['#0F766E', '#10B981', '#FACC15'], spark: '#FEF08A', glow: 'rgba(16, 185, 129, 0.38)', glowStrong: 'rgba(250, 204, 21, 0.58)', symbol: 'ESTRELA AMARELA.png', symbolDark: 'ESTRELA AMARELA.png' },
        { colors: ['#047857', '#06B6D4', '#34D399'], spark: '#A5F3FC', glow: 'rgba(6, 182, 212, 0.42)', glowStrong: 'rgba(52, 211, 153, 0.6)', symbol: 'X AZUL.png', symbolDark: 'X BRANCO.png' },
        { colors: ['#059669', '#22D3EE', '#A7F3D0'], spark: '#CCFBF1', glow: 'rgba(34, 211, 238, 0.44)', glowStrong: 'rgba(16, 185, 129, 0.64)', symbol: 'ESTRELA AZUL.png', symbolDark: 'ESTRELA AZUL.png' },
        { colors: ['#10B981', '#22D3EE', '#FACC15'], spark: '#FDE047', glow: 'rgba(16, 185, 129, 0.5)', glowStrong: 'rgba(34, 211, 238, 0.7)', symbol: 'ESTRELA AMARELA.png', symbolDark: 'ESTRELA AMARELA.png' }
      ]
    },
    'classic-spectrum': {
      brand: 'unity',
      swatches: ['#C2410C', '#2563EB', '#A855F7'],
      light: { accent: '#1D4ED8', accentStrong: '#1E40AF', accentSoft: 'rgba(29, 78, 216, 0.14)', accentFg: '#FFFFFF', ink: '#1D4ED8', badge1: '#1E40AF', badge2: '#1D4ED8', badgeFg: '#FFFFFF', foil: ['#9A3412', '#1D4ED8', '#6D28D9'] },
      dark: { accent: '#2563EB', accentStrong: '#1D4ED8', accentFg: '#FFFFFF', accentSoft: 'rgba(37, 99, 235, 0.22)', ink: '#60A5FA', badge1: '#1D4ED8', badge2: '#2563EB', badgeFg: '#FFFFFF', foil: ['#FDE047', '#38BDF8', '#C084FC'] },
      supernovaBorder: 'linear-gradient(135deg, #FDE047, #22D3EE, #3B82F6, #A855F7, #EC4899, #F59E0B)',
      supernovaConic: 'conic-gradient(#FDE047, #22D3EE, #3B82F6, #A855F7, #EC4899, #F59E0B, #FDE047)',
      tiers: TIERS.map(({ colors, spark, glow, glowStrong, symbol, symbolDark }) => ({
        colors, spark, glow, glowStrong, symbol, symbolDark
      }))
    }
  };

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

  const BOSS_PRESETS = [
    { id: 'inbox', maxHp: 300, steps: [95, 100, 105] },
    { id: 'finance', maxHp: 330, steps: [110, 110, 110] },
    { id: 'study', maxHp: 360, steps: [120, 120, 120] }
  ];

  const QUEST_POOL = [
    { id: 'q_actions3', track: 'actions', goal: 3, xp: 45 },
    { id: 'q_focus2', track: 'focus', goal: 2, xp: 55 },
    { id: 'q_habit2', track: 'habits', goal: 2, xp: 45 },
    { id: 'q_boss2', track: 'bossHits', goal: 2, xp: 60 },
    { id: 'q_combo3', track: 'maxCombo', goal: 3, xp: 55 },
    { id: 'q_crit1', track: 'crits', goal: 1, xp: 65 }
  ];

  const CARD_REWARDS = [
    { id: 'overdrive', icon: '⚡' },
    { id: 'bossStrike', icon: '💥' },
    { id: 'supplies', icon: '🔥' },
    { id: 'jackpot', icon: '💎' }
  ];

  const I18N = {
    pt: {
      brandKicker: 'Identidade & Gamificação',
      appTitle: 'Cotidiano RPG · XP & Conquistas',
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
      comboBadge: 'Combo {mult}x',
      overdriveBadge: '⚡ Overdrive 2x ({n})',
      campfireBadge: '🔥 Na Fogueira',
      sublevelTxt: 'Subnível {s} de {total} · Gradiente de meta em {pct}%',
      xpNextTxt: 'Faltam {n} XP para {tier}',
      xpPrestigeTxt: 'Próxima Estrela ★ em {n} XP',
      dailyLabel: 'Meta Diária (75% Streak · 100% Cartas)',
      dailyStatus: '{xp} / {goal} XP ({pct}%)',
      dailyGuaranteed: ' · Dia Garantido!',
      dailyPerfect: ' · Dia Perfeito!',
      campfireBtn: '🔥 Descansar na Fogueira ({n})',
      campfireActiveBtn: '🔥 Descansando (Clique p/ voltar)',
      newDayBtn: '🌅 Novo Ciclo Diário',
      nextKicker: 'Próxima evolução',
      nextMaxKicker: 'Endgame Infinito',
      nextMaxTitle: 'Estrela de Prestígio ★{n}',
      nextMaxDesc: 'Cada +500 XP concede uma nova estrela sem teto morto.',
      nextUnlockDesc: 'Ativa: {layer}',
      bossSectionTitle: '⚔️ Boss Fight do Cotidiano',
      bossSectionSub: 'Transforme um problema real em Chefe. Conclua etapas ou ações para causar dano com Combo!',
      boss_inbox: 'Dragão da Caixa de Entrada',
      boss_inbox_s1: 'Arquivar 15 e-mails antigos',
      boss_inbox_s2: 'Responder 3 pendências urgentes',
      boss_inbox_s3: 'Cancelar 2 newsletters inúteis',
      boss_finance: 'Golem das Contas do Mês',
      boss_finance_s1: 'Listar gastos da semana',
      boss_finance_s2: 'Pagar ou agendar boletos',
      boss_finance_s3: 'Separar reserva da meta',
      boss_study: 'Hidra da Procrastinação',
      boss_study_s1: 'Preparar ambiente sem celular',
      boss_study_s2: 'Estudar 25 min sem pausa',
      boss_study_s3: 'Anotar 3 aprendizados práticos',
      bossPreset_inbox: '📧 E-mails',
      bossPreset_finance: '💳 Finanças',
      bossPreset_study: '📚 Foco',
      bossHpTxt: 'HP: {hp} / {max}',
      bossRewardHint: 'Derrotar dá +200 XP e abre as 3 Cartas!',
      bossDefeatedTag: '🏆 DERROTADO!',
      bossNextBtn: '⚔️ Invocar Próximo Boss',
      bossCreateToggle: '+ Criar Boss com meu problema real',
      bossNamePh: 'Nome do Boss (ex.: Monstro da Bagunça)',
      bossStep1Ph: 'Etapa 1 (ex.: Separar papéis)',
      bossStep2Ph: 'Etapa 2 (ex.: Organizar mesa)',
      bossStep3Ph: 'Etapa 3 (ex.: Jogar lixo fora)',
      bossCreateSubmit: 'Invocar Boss',
      simTitle: 'Ações Ponderadas & Missões',
      simSub: '15% de chance de CRÍTICO 2x em qualquer ação. Complete missões ou use 🎲 Reroll.',
      slotsCount: '{n}/4 slots cosméticos ativos',
      actHabit: 'Hábito-Âncora',
      actHabitDesc: 'Consistência diária essencial',
      actFocus: 'Sessão Deep Work',
      actFocusDesc: 'Bloco focado sem distrações',
      actQuest: 'Missão Semanal',
      actQuestDesc: 'Entrega de médio porte',
      actBoss: 'Super Golpe',
      actBossDesc: 'Ataque direto + marco difícil',
      actStreakTag: '+1 Dia · +30 XP',
      actStreak: 'Registrar Streak',
      actStreakDesc: 'Ativa Aura do Avatar',
      questsTitle: 'Missões Rápidas do Dia',
      rerollsTxt: '🎲 Dados de Reroll: {n}',
      rerollBtn: '🎲 Trocar',
      questDone: '✓ Concluída (+{xp} XP)',
      q_actions3: 'Fazer 3 ações hoje',
      q_focus2: 'Completar 2 sessões Deep Work',
      q_habit2: 'Cumprir 2 Hábitos-Âncora',
      q_boss2: 'Acertar 2 golpes no Boss',
      q_combo3: 'Alcançar Combo 3x em sequência',
      q_crit1: 'Acertar 1 Golpe Crítico (2x)',
      sandboxTitle: 'Sandbox de Demonstração',
      sandboxNote: 'Salte entre tiers ou abra o minigame para testar. Em produção, XP nunca regride.',
      sandboxJumpPrestige: '+500 XP Prestígio',
      sandboxOpenCards: '🃏 Abrir 3 Cartas',
      sandboxReset: 'Reiniciar Demo',
      tiersTitle: 'Trilha dos 6 Tiers & Camadas Cumulativas',
      tiersSub: 'Clique em qualquer tier desbloqueado para usar o visual dele (pausa o XP até selecionar seu último tier desbloqueado).',
      tierCurrent: 'Tier Atual',
      tierUnlocked: 'Desbloqueado',
      tierLocked: 'Bloqueado · {xp} XP',
      tierEquippedLocked: '🔒 Visual Ativo',
      tierSelectToUnlockXp: '🔓 Retomar XP',
      tierUseLook: '👁️ Usar visual',
      xpPausedBadge: '🔒 XP Pausado',
      xpLockedGoalTxt: '🔒 XP pausado ({cur}) · Selecione {max}',
      xpLockedBannerTxt: '🔒 Evolução de XP bloqueada no visual {cur}. Clique no card {max} para voltar a evoluir.',
      resumeMaxTierBtn: '🔓 Ativar {tier}',
      toastTierPinned: '🎨 Visual {tier} ativado! XP bloqueado até selecionar {maxTier}.',
      toastTierResumed: '🔓 Tier {tier} selecionado! Evolução de XP liberada.',
      toastXpBlocked: '🔒 XP bloqueado! Na Trilha dos 6 Tiers, selecione {maxTier} para voltar a ganhar XP.',
      toastTierLockedNeedXp: '🔒 Alcance {xp} XP para desbloquear o tier {tier}.',
      m_tierPinned: 'Visual {tier} ativado! Seu XP fica pausado até você selecionar {maxTier}.',
      m_tierResumed: 'De volta ao tier {tier}! Evolução de XP liberada!',
      achsTitle: 'Conquistas & Multiplicadores Cosméticos',
      achsSub: 'Toque em qualquer conquista desbloqueada para ativar ou desativar seu efeito na interface.',
      achCounterTxt: '{n}/{total} desbloqueadas',
      achActiveCountTxt: '{n} efeito(s) ativo(s)',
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
      statusToggleOff: '✓ Ativo · Toque p/ desativar',
      statusToggleOn: '○ Desativado · Toque p/ ativar',
      toastTierUp: 'Subiu para o Tier {tier}!',
      toastAch: 'Conquista desbloqueada: {name}',
      toastAchEnabled: '✨ Efeito ativado: {name}',
      toastAchDisabled: '💤 Efeito desativado: {name}',
      toastAchStillLocked: '🔒 Conquista bloqueada: {desc}',
      toastCrit: '💥 ACERTO CRÍTICO 2x!',
      toastDaily75: '🔥 75% do dia! Streak garantido sem culpa.',
      toastDaily100: '🏆 100% do dia! +1 Carga de Fogueira e 3 Cartas!',
      toastBossWin: '⚔️ Boss derrotado! +200 XP e Baú das 3 Cartas!',
      toastQuestDone: '🎯 Missão cumprida: {name} (+{xp} XP)',
      toastCampfire: '🔥 Modo Fogueira ativo! Streak protegido (+25 XP).',
      cardsKicker: 'Recompensa Surpresa',
      cardsTitle: 'Escolha 1 Carta Dourada',
      cardsSub: 'Toque em uma carta para revelar seu Power-Up (e ver o que havia nas outras).',
      cardsClose: 'Coletar & continuar',
      cardFront: 'Carta Misteriosa',
      card_overdrive_t: 'Overdrive 2x XP',
      card_overdrive_d: 'Suas próximas 3 ações dão o dobro de XP!',
      card_bossStrike_t: 'Mega Golpe Relâmpago',
      card_bossStrike_d: 'Causa 160 de dano direto no Boss + 60 XP!',
      card_supplies_t: 'Kit Fogueira + Dados',
      card_supplies_d: '+1 Carga de Fogueira, +2 Dados Reroll e +50 XP!',
      card_jackpot_t: 'Jackpot Prismático',
      card_jackpot_d: 'Explosão imediata de +180 XP na sua barra!',
      modalKicker: 'Evolução Visual Desbloqueada',
      modalTitle: 'Você alcançou {tier}!',
      modalLayer: 'Nova camada ativada automaticamente: {layer}',
      modalClose: 'Continuar jornada',
      footerText: 'Desenvolvido por',
      pixKicker: '💚 Apoio Opcional · Pix',
      pixTitle: 'Curtiu o projeto? Apoie com Pix',
      pixDesc: 'Contribuição 100% voluntária (sem XP ou vantagens) para impulsionar novos projetos abertos da Camis GameDev.',
      pixCopyBtn: '📋 Copiar chave Pix',
      pixCopiedBtn: '✓ Chave Pix copiada!',
      toastPixCopied: '💚 Chave Pix copiada: camisgamedev@gmail.com',
      m_pixThanks: 'Muito obrigado pelo carinho! Seu apoio fortalece novos projetos da Camis GameDev! 💚',
      cursorOn: '👾 Mini-Avatares: ON',
      cursorOff: '👾 Mini-Avatares: OFF',
      topbarOptSticky: '📌 Topo: Fixo (Sticky)',
      topbarOptStatic: '📄 Topo: Estático',
      heroOptCompact: '🪶 Card: Simplificado',
      heroOptFull: '🛡️ Card: Completo',
      heroOptNone: '🚫 Sem Card',
      topbarAvatarAria: 'Abrir Hub do Jogador (Nível {lvl} · {tier})',
      topbarAvatarSummary: 'Nv. {lvl} · {tier}',
      topbarLvlShort: 'Nv. {lvl}',
      avatarModalKicker: 'Hub do Jogador',
      avatarModalTitle: 'Avatar, Tiers & Conquistas',
      avatarModalCloseAria: 'Fechar Hub do Jogador',
      hubTabOverview: 'Resumo / Avatar',
      hubTabTiers: '6 Tiers',
      hubTabAchs: 'Conquistas ({n}/{total})',
      fxOptGlobalT0: '✨ UI: Global (Tier 0+)',
      fxOptMilestone: '🏆 UI: Marcos (T2/T4)',
      fxOptAvatar: '🎯 UI: Só Avatar',
      paletteBarLabel: '🎨 Paleta Progressiva',
      'pal_neon-blue': 'Paleta: Neon Blue',
      'pal_crimson-rose': 'Paleta: Carmesim',
      'pal_solar-orange': 'Paleta: Laranja Solar',
      'pal_arcane-violet': 'Paleta: Violeta Arcano',
      'pal_emerald-mint': 'Paleta: Menta Esmeralda',
      'pal_classic-spectrum': 'Paleta: Clássica (6 Tiers)',
      toastPaletteChanged: '🎨 Paleta alterada para {name} (progresso preservado)',
      heroExpandBtn: 'Detalhes ▾',
      heroCollapseBtn: 'Recolher ▴',
      m_welcome: 'Pronto para transformar o dia em jogo? Clique em mim ou ataque o Boss!',
      m_crit: 'ACERTO CRÍTICO! O dobro de XP e dano no Boss!',
      m_combo: 'Combo {mult}x pegando fogo! Continue na sequência!',
      m_bossLow: 'O Boss está quase caindo! Só mais um golpe!',
      m_bossWin: 'VITÓRIA! Você destruiu o Boss e abriu as 3 Cartas!',
      m_campfire: 'Respira fundo na fogueira. Seu streak está seguro hoje.',
      m_overdrive: 'Overdrive ativo! Aproveite o XP em dobro!',
      m_nearTier: 'Falta pouquinho para evoluir de Tier! Você consegue!',
      m_pet1: 'Ei! Cada pequena tarefa já conta como XP real.',
      m_pet2: 'Lembre-se: 75% do dia já garante a sua vitória!',
      m_pet3: 'Se cansar hoje, acenda a Fogueira sem culpa!',
      hordeKicker: 'Arena .io × Survivors (35s)',
      hordeLauncherTitle: 'Modo Horda do Cotidiano',
      hordeLauncherSub: 'Aspire gemas, engula bolhas menores e evolua armas automáticas. Tarefas de hoje fortalecem você na Arena!',
      hordeStartBtn: '🕹️ Jogar Modo Horda (35s)',
      hordeBuffSize: 'Tamanho Inicial: +{n}%',
      hordeBuffPower: 'Poder de Arma: +{n}%',
      hordeBest: '🏆 Recorde: {n}',
      hordeDailyReady: '🎁 1ª do dia: dá XP + Dano no Boss',
      hordeDailyDone: '🎮 Modo Recorde Livre',
      hordeModalTitle: 'Arena Horda 35s',
      hordeScoreLbl: 'Score: {n}',
      hordeMassLbl: 'Massa .io: {n}',
      hordeQuit: '✕ Sair',
      hordeUpKicker: 'Level Up na Arena!',
      hordeUpTitle: 'Escolha 1 Arma Automática',
      hordeReplay: '🔄 Jogar de Novo',
      hordeDone: '✓ Voltar às Tarefas',
      hordeEndWin: 'Tempo Esgotado!',
      hordeEndRecord: '🏆 NOVO RECORDE!',
      hordeEndFree: 'Partida Livre Concluída',
      hordeEndBonus: 'Bônus Diário: +{xp} XP e -{dmg} HP no Boss!',
      hordeEndNoBonus: 'Bônus diário já coletado hoje. Bata seu recorde!',
      hordeStatGems: '💎 Gemas: {n}',
      hordeStatSwallow: '🫧 Engolidos: {n}',
      hordeStatScore: '⭐ Score: {n}',
      w_orbitals_t: 'Lâminas Orbitais',
      w_orbitals_d: '+2 lâminas giratórias ao redor do mascote.',
      w_lightning_t: 'Raio em Cadeia',
      w_lightning_d: 'Dispara raios que saltam entre inimigos próximos.',
      w_nova_t: 'Aura de Pulso',
      w_nova_d: 'Onda expansiva periódica que derrete enxames.',
      w_magnet_t: 'Super Ímã & Turbo',
      w_magnet_d: 'Puxa todas as gemas da arena + velocidade.',
      toastHordeBonus: '🕹️ Bônus da Arena: +{xp} XP e -{dmg} HP no Boss!',
      portfolioKicker: 'Portfólio Interativo · Camis GameDev Skill v2.3',
      fpsBudgetBadge: '⚡ 60/120 FPS · GPU Compositor',
      physicsBadge_unity: '🔹 Física Unity · Snappy (380 / 32)',
      physicsBadge_roblox: '🔺 Física Roblox · Arcade (340 / 20)',
      physicsBadge_scratch: '🔸 Física Scratch · Macia (240 / 22)',
      viewTabPlayground: '🎮 Playground Interativo',
      viewTabTech: '⚙️ Técnica & Arquitetura',
      techArchKicker: 'Decisão Arquitetural · Plugin Híbrido Leve',
      techArchTitle: 'Skill Modular + Subagente Auditor (Por que Híbrido?)',
      techArchSub: 'Mantemos o núcleo como Skill Modular para conversa direta e economia de tokens, delegando apenas varreduras pesadas de FPS para um subagente read-only.',
      techArchBadge: 'Progressive Disclosure',
      techStep1Title: 'Plugin & Router Universal',
      techStep1Desc: 'SKILL.md e plugin.json expõem comandos dedicados (/cami-init, /cami-gamification, /cami-motion, /cami-update) sem regras always_on.',
      techStep2Title: 'Economia Cirúrgica de Tokens',
      techStep2Desc: 'cami_sync.py carrega apenas os módulos ativos de references/ e calcula git diff recortado para o /cami-update.',
      techStep3Title: 'Subagente Auditor Read-Only',
      techStep3Desc: 'agents/cami-motion-auditor.md varre dezenas de .tsx/.css em background (Next.js/React) sem poluir o contexto principal.',
      techCompareTitle: 'Comparativo Objetivo: Agente Único vs. Plugin Híbrido Leve',
      techCompareAgentLabel: '❌ Agente Único Isolado',
      techCompareAgentDesc: 'Subagentes não conversam direto no onboarding, re-exploram arquivos do zero e perdem portabilidade entre ferramentas.',
      techCompareHybridLabel: '✅ Plugin Híbrido Leve (Adotado)',
      techCompareHybridDesc: 'Onboarding direto em 2 turnos, economia máxima de tokens via cami_sync.py, portável e com auditoria pesada isolada.',
      techLabKicker: 'Laboratório Ao Vivo · CSS linear() Springs (0 KB JS)',
      techLabTitle: 'Física Derivada do Tema & Stagger Contido',
      techLabSub: 'Cada tema da marca calibra automaticamente a mola CSS nativa linear(...) sem bibliotecas JS. Teste e compare abaixo em tempo real.',
      motionProfSubtle: 'Subtle',
      motionProfBalanced: 'Balanced',
      motionProfExpressive: 'Expressive',
      simReducedBtn: '♿ Simular Reduced Motion',
      runSpringBtn: '▶ Disparar Comparativo das 3 Molas',
      runStaggerBtn: '✦ Testar Entrada Stagger',
      springUnityTitle: '🔹 Tema 1 · Unity (Snappy / Analítica)',
      springRobloxTitle: '🔺 Tema 2 · Roblox (Arcade Elástica)',
      springScratchTitle: '🔸 Tema 3 · Scratch (Macia / Pedagógica)',
      staggerTitle: 'Coreografia de Entrada Escalonada (Teto <= 260ms)',
      staggerSub: 'Cada item entra com atraso curto sem travar leitura ou cliques consecutivos.',
      staggerChip1: 'Topbar & HUD',
      staggerChip2: 'Hero / Foco',
      staggerChip3: 'Cards de Ação',
      staggerChip4: 'Badges & Rodapé',
      techFpsKicker: 'Agnóstico × Next.js / React · Governança de FPS',
      techFpsTitle: 'Escalonamento em 2 Camadas & Orçamento 60/120 FPS',
      techFpsSub: '85% das interações rodam em CSS nativo (0 KB JS); receitas GSAP/useGSAP entram apenas sob demanda em cenas complexas de Next.js.',
      layer1Title: 'Camada 1 · CSS-First Agnóstica (0 KB JS)',
      layer1Desc: 'Tokens --motion-*, molas linear(), View Transitions API e @starting-style. Mapeamento direto para Flutter, React Native, Unity e Godot.',
      layer2Title: 'Camada 2 · Opt-in Next.js / React',
      layer2Desc: 'useGSAP({ scope }) + gsap.matchMedia() para scroll narrativo/SVG (ou LazyMotion único se já existir no projeto, sem misturar engines).',
      cmdInitDesc: 'Onboarding 2 turnos + manifesto',
      cmdGamDesc: 'XP, conquistas, paletas & loops',
      cmdMotionDesc: 'Molas, FPS & /cami-motion audit',
      cmdUpdateDesc: 'Diff cirúrgico por commit',
      cmdTopbarDesc: 'Barra sticky/static + mini-avatar',
      guardrailGpu: '✓ GPU-Only (transform/opacity)',
      guardrailVisibility: '✓ Pausa em aba oculta (visibilitychange)',
      guardrailViewport: '✓ Pausa fora da tela (IntersectionObserver)',
      guardrailReduced: '✓ Fallback prefers-reduced-motion'
    },
    en: {
      brandKicker: 'Identity & Gamification',
      appTitle: 'Everyday RPG · XP & Achievements',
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
      comboBadge: 'Combo {mult}x',
      overdriveBadge: '⚡ Overdrive 2x ({n})',
      campfireBadge: '🔥 Campfire Mode',
      sublevelTxt: 'Sublevel {s} of {total} · Goal gradient at {pct}%',
      xpNextTxt: '{n} XP to {tier}',
      xpPrestigeTxt: 'Next Star ★ in {n} XP',
      dailyLabel: 'Daily Goal (75% Streak · 100% Cards)',
      dailyStatus: '{xp} / {goal} XP ({pct}%)',
      dailyGuaranteed: ' · Day Secured!',
      dailyPerfect: ' · Perfect Day!',
      campfireBtn: '🔥 Rest at Campfire ({n})',
      campfireActiveBtn: '🔥 Resting (Click to resume)',
      newDayBtn: '🌅 New Daily Cycle',
      nextKicker: 'Next evolution',
      nextMaxKicker: 'Infinite Endgame',
      nextMaxTitle: 'Prestige Star ★{n}',
      nextMaxDesc: 'Every +500 XP grants a new star with no dead ceiling.',
      nextUnlockDesc: 'Activates: {layer}',
      bossSectionTitle: '⚔️ Everyday Boss Fight',
      bossSectionSub: 'Turn a real-life problem into a Boss. Finish steps or actions to deal Combo damage!',
      boss_inbox: 'Inbox Overload Dragon',
      boss_inbox_s1: 'Archive 15 old emails',
      boss_inbox_s2: 'Reply to 3 urgent threads',
      boss_inbox_s3: 'Unsubscribe from 2 noisy lists',
      boss_finance: 'Monthly Bills Golem',
      boss_finance_s1: 'Review weekly expenses',
      boss_finance_s2: 'Pay or schedule due bills',
      boss_finance_s3: 'Move savings to goal',
      boss_study: 'Procrastination Hydra',
      boss_study_s1: 'Clear desk & silence phone',
      boss_study_s2: 'Study 25 min distraction-free',
      boss_study_s3: 'Write 3 practical takeaways',
      bossPreset_inbox: '📧 Inbox',
      bossPreset_finance: '💳 Bills',
      bossPreset_study: '📚 Focus',
      bossHpTxt: 'HP: {hp} / {max}',
      bossRewardHint: 'Defeat for +200 XP & 3 Mystery Cards!',
      bossDefeatedTag: '🏆 DEFEATED!',
      bossNextBtn: '⚔️ Summon Next Boss',
      bossCreateToggle: '+ Create Boss from my real problem',
      bossNamePh: 'Boss name (e.g., Messy Desk Monster)',
      bossStep1Ph: 'Step 1 (e.g., Sort papers)',
      bossStep2Ph: 'Step 2 (e.g., Clear cables)',
      bossStep3Ph: 'Step 3 (e.g., Take out trash)',
      bossCreateSubmit: 'Summon Boss',
      simTitle: 'Weighted Actions & Quests',
      simSub: '15% chance of 2x CRIT on any action. Complete quests or use 🎲 Reroll.',
      slotsCount: '{n}/4 cosmetic slots active',
      actHabit: 'Anchor Habit',
      actHabitDesc: 'Essential daily consistency',
      actFocus: 'Deep Work Session',
      actFocusDesc: 'Focused distraction-free block',
      actQuest: 'Weekly Quest',
      actQuestDesc: 'Medium milestone delivery',
      actBoss: 'Power Strike',
      actBossDesc: 'Direct hit + hard milestone',
      actStreakTag: '+1 Day · +30 XP',
      actStreak: 'Log Streak Day',
      actStreakDesc: 'Activates Avatar Aura',
      questsTitle: 'Daily Quick Quests',
      rerollsTxt: '🎲 Reroll Dice: {n}',
      rerollBtn: '🎲 Reroll',
      questDone: '✓ Completed (+{xp} XP)',
      q_actions3: 'Complete 3 actions today',
      q_focus2: 'Finish 2 Deep Work sessions',
      q_habit2: 'Complete 2 Anchor Habits',
      q_boss2: 'Land 2 hits on the Boss',
      q_combo3: 'Reach a 3x Combo streak',
      q_crit1: 'Land 1 Critical Hit (2x)',
      sandboxTitle: 'Demo Sandbox',
      sandboxNote: 'Jump across tiers or open cards to test. In production, XP never regresses.',
      sandboxJumpPrestige: '+500 XP Prestige',
      sandboxOpenCards: '🃏 Open 3 Cards',
      sandboxReset: 'Reset Demo',
      tiersTitle: '6-Tier Track & Cumulative Layers',
      tiersSub: 'Click any unlocked tier to equip its look (pauses XP until you select your highest unlocked tier).',
      tierCurrent: 'Current Tier',
      tierUnlocked: 'Unlocked',
      tierLocked: 'Locked · {xp} XP',
      tierEquippedLocked: '🔒 Active Look',
      tierSelectToUnlockXp: '🔓 Resume XP',
      tierUseLook: '👁️ Equip look',
      xpPausedBadge: '🔒 XP Paused',
      xpLockedGoalTxt: '🔒 XP paused ({cur}) · Select {max}',
      xpLockedBannerTxt: '🔒 XP progression is locked on the {cur} look. Click the {max} card to resume leveling.',
      resumeMaxTierBtn: '🔓 Select {tier}',
      toastTierPinned: '🎨 {tier} look active! XP locked until you select {maxTier}.',
      toastTierResumed: '🔓 {tier} tier selected! XP progression unlocked.',
      toastXpBlocked: '🔒 XP locked! In the 6-Tier Track, select {maxTier} to earn XP again.',
      toastTierLockedNeedXp: '🔒 Reach {xp} XP to unlock {tier} tier.',
      m_tierPinned: '{tier} look active! Your XP stays paused until you select {maxTier}.',
      m_tierResumed: 'Back to {tier} tier! XP progression unlocked!',
      achsTitle: 'Achievements & Cosmetic Multipliers',
      achsSub: 'Tap any unlocked achievement to toggle its cosmetic effect on or off in the UI.',
      achCounterTxt: '{n}/{total} unlocked',
      achActiveCountTxt: '{n} active effect(s)',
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
      statusToggleOff: '✓ Active · Tap to disable',
      statusToggleOn: '○ Disabled · Tap to enable',
      toastTierUp: 'Reached {tier} Tier!',
      toastAch: 'Achievement unlocked: {name}',
      toastAchEnabled: '✨ Effect enabled: {name}',
      toastAchDisabled: '💤 Effect disabled: {name}',
      toastAchStillLocked: '🔒 Locked achievement: {desc}',
      toastCrit: '💥 CRITICAL HIT 2x!',
      toastDaily75: '🔥 75% reached! Daily Streak secured.',
      toastDaily100: '🏆 100% reached! +1 Campfire Charge & 3 Cards!',
      toastBossWin: '⚔️ Boss defeated! +200 XP & 3 Mystery Cards!',
      toastQuestDone: '🎯 Quest cleared: {name} (+{xp} XP)',
      toastCampfire: '🔥 Campfire Mode on! Streak protected (+25 XP).',
      cardsKicker: 'Surprise Reward',
      cardsTitle: 'Pick 1 Golden Card',
      cardsSub: 'Tap a card to reveal your Power-Up (and peek at what the others held).',
      cardsClose: 'Collect & continue',
      cardFront: 'Mystery Card',
      card_overdrive_t: 'Overdrive 2x XP',
      card_overdrive_d: 'Your next 3 actions grant double XP!',
      card_bossStrike_t: 'Lightning Mega Strike',
      card_bossStrike_d: 'Deals 160 direct damage to Boss + 60 XP!',
      card_supplies_t: 'Campfire + Dice Kit',
      card_supplies_d: '+1 Campfire Charge, +2 Reroll Dice & +50 XP!',
      card_jackpot_t: 'Prismatic Jackpot',
      card_jackpot_d: 'Instant +180 XP boost to your bar!',
      modalKicker: 'Visual Evolution Unlocked',
      modalTitle: 'You reached {tier}!',
      modalLayer: 'New layer auto-equipped: {layer}',
      modalClose: 'Continue journey',
      footerText: 'Developed by',
      pixKicker: '💚 Optional Tip · Pix (Brazil)',
      pixTitle: 'Enjoying this project? Support via Pix (Brazil)',
      pixDesc: '100% optional tip (zero XP or gameplay perks) to fuel new open projects by Camis GameDev.',
      pixCopyBtn: '📋 Copy Pix key',
      pixCopiedBtn: '✓ Pix key copied!',
      toastPixCopied: '💚 Pix key copied: camisgamedev@gmail.com',
      m_pixThanks: 'Thank you so much! Your support fuels new projects by Camis GameDev! 💚',
      cursorOn: '👾 Mini-Avatars: ON',
      cursorOff: '👾 Mini-Avatars: OFF',
      topbarOptSticky: '📌 Topbar: Sticky',
      topbarOptStatic: '📄 Topbar: Static',
      heroOptCompact: '🪶 Card: Compact',
      heroOptFull: '🛡️ Card: Full Hero',
      heroOptNone: '🚫 No Card',
      topbarAvatarAria: 'Open Player Hub (Level {lvl} · {tier})',
      topbarAvatarSummary: 'Lv. {lvl} · {tier}',
      topbarLvlShort: 'Lv. {lvl}',
      avatarModalKicker: 'Player Hub',
      avatarModalTitle: 'Avatar, Tiers & Achievements',
      avatarModalCloseAria: 'Close Player Hub',
      hubTabOverview: 'Summary / Avatar',
      hubTabTiers: '6 Tiers',
      hubTabAchs: 'Achievements ({n}/{total})',
      fxOptGlobalT0: '✨ UI: Global (Tier 0+)',
      fxOptMilestone: '🏆 UI: Milestones (T2/T4)',
      fxOptAvatar: '🎯 UI: Avatar Only',
      paletteBarLabel: '🎨 Progressive Palette',
      'pal_neon-blue': 'Palette: Neon Blue',
      'pal_crimson-rose': 'Palette: Crimson Rose',
      'pal_solar-orange': 'Palette: Solar Orange',
      'pal_arcane-violet': 'Palette: Arcane Violet',
      'pal_emerald-mint': 'Palette: Emerald Mint',
      'pal_classic-spectrum': 'Palette: Classic (6 Tiers)',
      toastPaletteChanged: '🎨 Palette switched to {name} (progress preserved)',
      heroExpandBtn: 'Details ▾',
      heroCollapseBtn: 'Collapse ▴',
      m_welcome: 'Ready to turn today into a game? Pet me or strike the Boss!',
      m_crit: 'CRITICAL HIT! Double XP and massive Boss damage!',
      m_combo: 'Combo {mult}x on fire! Keep the streak rolling!',
      m_bossLow: 'The Boss is almost down! One more push!',
      m_bossWin: 'VICTORY! You crushed the Boss and unlocked 3 Cards!',
      m_campfire: 'Take a breather by the campfire. Your streak is safe today.',
      m_overdrive: 'Overdrive active! Enjoy double XP!',
      m_nearTier: 'Almost at the next Tier! You got this!',
      m_pet1: 'Hey! Every small step counts as real XP.',
      m_pet2: 'Remember: hitting 75% already secures your day!',
      m_pet3: 'Low energy today? Light the Campfire guilt-free!',
      hordeKicker: 'Arena .io × Survivors (35s)',
      hordeLauncherTitle: 'Everyday Horde Mode',
      hordeLauncherSub: 'Vacuum gems, swallow smaller blobs and evolve auto-weapons. Today’s tasks boost your starting power!',
      hordeStartBtn: '🕹️ Play Horde Mode (35s)',
      hordeBuffSize: 'Start Size: +{n}%',
      hordeBuffPower: 'Weapon Power: +{n}%',
      hordeBest: '🏆 Best: {n}',
      hordeDailyReady: '🎁 1st today: grants XP + Boss Damage',
      hordeDailyDone: '🎮 Free Record Mode',
      hordeModalTitle: 'Horde Arena 35s',
      hordeScoreLbl: 'Score: {n}',
      hordeMassLbl: 'Mass .io: {n}',
      hordeQuit: '✕ Quit',
      hordeUpKicker: 'Arena Level Up!',
      hordeUpTitle: 'Pick 1 Auto-Weapon',
      hordeReplay: '🔄 Play Again',
      hordeDone: '✓ Back to Tasks',
      hordeEndWin: 'Time Up!',
      hordeEndRecord: '🏆 NEW RECORD!',
      hordeEndFree: 'Free Run Complete',
      hordeEndBonus: 'Daily Bonus: +{xp} XP and -{dmg} Boss HP!',
      hordeEndNoBonus: 'Daily bonus already claimed today. Beat your record!',
      hordeStatGems: '💎 Gems: {n}',
      hordeStatSwallow: '🫧 Swallowed: {n}',
      hordeStatScore: '⭐ Score: {n}',
      w_orbitals_t: 'Orbital Blades',
      w_orbitals_d: '+2 spinning blades orbiting your mascot.',
      w_lightning_t: 'Chain Lightning',
      w_lightning_d: 'Zaps nearby foes and arcs across targets.',
      w_nova_t: 'Pulse Aura',
      w_nova_d: 'Periodic shockwave melting nearby swarms.',
      w_magnet_t: 'Super Magnet & Haste',
      w_magnet_d: 'Pulls all arena gems + movement speed.',
      toastHordeBonus: '🕹️ Arena Bonus: +{xp} XP & -{dmg} Boss HP!',
      portfolioKicker: 'Interactive Portfolio · Camis GameDev Skill v2.3',
      fpsBudgetBadge: '⚡ 60/120 FPS · GPU Compositor',
      physicsBadge_unity: '🔹 Unity Physics · Snappy (380 / 32)',
      physicsBadge_roblox: '🔺 Roblox Physics · Arcade (340 / 20)',
      physicsBadge_scratch: '🔸 Scratch Physics · Gentle (240 / 22)',
      viewTabPlayground: '🎮 Interactive Playground',
      viewTabTech: '⚙️ Technical & Architecture',
      techArchKicker: 'Architecture Decision · Lightweight Hybrid Plugin',
      techArchTitle: 'Modular Skill + Auditor Subagent (Why Hybrid?)',
      techArchSub: 'The core stays a Modular Skill for direct onboarding and token savings, delegating heavy FPS scans to a read-only subagent.',
      techArchBadge: 'Progressive Disclosure',
      techStep1Title: 'Plugin & Universal Router',
      techStep1Desc: 'SKILL.md and plugin.json expose dedicated commands (/cami-init, /cami-gamification, /cami-motion, /cami-update) with zero always_on cost.',
      techStep2Title: 'Surgical Token Economy',
      techStep2Desc: 'cami_sync.py loads only active references/ modules and computes scoped git diffs during /cami-update.',
      techStep3Title: 'Read-Only Auditor Subagent',
      techStep3Desc: 'agents/cami-motion-auditor.md scans dozens of .tsx/.css files in background (Next.js/React) without polluting main context.',
      techCompareTitle: 'Objective Comparison: Single Agent vs. Lightweight Hybrid Plugin',
      techCompareAgentLabel: '❌ Isolated Single Agent',
      techCompareAgentDesc: 'Subagents cannot interview users directly during onboarding, re-scan files from scratch, and lose cross-tool portability.',
      techCompareHybridLabel: '✅ Lightweight Hybrid Plugin (Adopted)',
      techCompareHybridDesc: 'Direct 2-turn onboarding, maximum token savings via cami_sync.py, portable, with heavy audits offloaded cleanly.',
      techLabKicker: 'Live Lab · CSS linear() Springs (0 KB JS)',
      techLabTitle: 'Theme-Derived Physics & Bounded Stagger',
      techLabSub: 'Each brand theme automatically calibrates native CSS linear(...) springs with zero JS libraries. Test and compare live below.',
      motionProfSubtle: 'Subtle',
      motionProfBalanced: 'Balanced',
      motionProfExpressive: 'Expressive',
      simReducedBtn: '♿ Simulate Reduced Motion',
      runSpringBtn: '▶ Run 3-Spring Comparison',
      runStaggerBtn: '✦ Test Stagger Entrance',
      springUnityTitle: '🔹 Theme 1 · Unity (Snappy / Analytical)',
      springRobloxTitle: '🔺 Theme 2 · Roblox (Bouncy Arcade)',
      springScratchTitle: '🔸 Theme 3 · Scratch (Gentle / Pedagogic)',
      staggerTitle: 'Staggered Entrance Choreography (Cap <= 260ms)',
      staggerSub: 'Each item enters with a short offset without delaying reading or rapid clicks.',
      staggerChip1: 'Topbar & HUD',
      staggerChip2: 'Hero / Focus',
      staggerChip3: 'Action Cards',
      staggerChip4: 'Badges & Footer',
      techFpsKicker: 'Agnostic × Next.js / React · FPS Governance',
      techFpsTitle: '2-Layer Escalation & 60/120 FPS Budget',
      techFpsSub: '85% of interactions run on native CSS (0 KB JS); GSAP/useGSAP recipes are opt-in only for complex Next.js scenes.',
      layer1Title: 'Layer 1 · Agnostic CSS-First (0 KB JS)',
      layer1Desc: '--motion-* tokens, linear() springs, View Transitions API, and @starting-style. Direct mapping for Flutter, React Native, Unity & Godot.',
      layer2Title: 'Layer 2 · Opt-in Next.js / React',
      layer2Desc: 'useGSAP({ scope }) + gsap.matchMedia() for scroll narratives/SVG (or single LazyMotion if already installed, never mixing engines).',
      cmdInitDesc: '2-step onboarding + manifest',
      cmdGamDesc: 'XP, achievements, palettes & loops',
      cmdMotionDesc: 'Springs, FPS & /cami-motion audit',
      cmdUpdateDesc: 'Commit-scoped surgical diff',
      cmdTopbarDesc: 'Sticky/static bar + mini-avatar',
      guardrailGpu: '✓ GPU-Only (transform/opacity)',
      guardrailVisibility: '✓ Hidden-tab pause (visibilitychange)',
      guardrailViewport: '✓ Offscreen pause (IntersectionObserver)',
      guardrailReduced: '✓ prefers-reduced-motion fallback'
    }
  };

  function makePresetBoss(presetIdx = 0) {
    const p = BOSS_PRESETS[presetIdx % BOSS_PRESETS.length];
    return {
      presetIdx: presetIdx % BOSS_PRESETS.length,
      id: p.id,
      customName: '',
      maxHp: p.maxHp,
      hp: p.maxHp,
      defeated: false,
      steps: p.steps.map((dmg, idx) => ({ key: `boss_${p.id}_s${idx + 1}`, custom: '', dmg, done: false }))
    };
  }

  function pickInitialQuests() {
    return QUEST_POOL.slice(0, 3).map((q) => ({ ...q, progress: 0, claimed: false }));
  }

  const defaultState = () => ({
    xp: 0,
    streak: 0,
    actions: 0,
    bosses: 0,
    lang: 'pt',
    dark: false,
    brand: 'unity',
    palette: 'neon-blue',
    sfx: false,
    sfxKit: 'retro',
    cursorFx: true,
    topbarMode: 'sticky',
    heroMode: 'compact',
    heroExpanded: false,
    fxScope: 'global-t0',
    comboCount: 0,
    overdriveCharges: 0,
    campfireCharges: 2,
    campfireActive: false,
    rerolls: 3,
    dailyXp: 0,
    dailyGoal: 150,
    daily75Done: false,
    daily100Done: false,
    mascotMsgKey: 'm_welcome',
    mascotMsgVars: {},
    boss: makePresetBoss(0),
    quests: pickInitialQuests(),
    hordeBestScore: 0,
    hordeDailyClaimed: false,
    pinnedTierIndex: null,
    equippedSlotOverrides: {},
    disabledCelebrations: [],
    activeMainView: 'playground',
    motionProfile: 'balanced',
    simReducedMotion: false
  });

  const VALID_ACH_IDS = new Set(ACHIEVEMENTS.map((a) => a.id));

  const loadState = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const base = defaultState();
      const loadedXp = Math.max(0, Number(parsed.xp) || 0);
      const maxTier = TIERS.reduce((acc, tr, idx) => (loadedXp >= tr.xp ? idx : acc), 0);
      const pinned =
        typeof parsed.pinnedTierIndex === 'number' &&
        Number.isInteger(parsed.pinnedTierIndex) &&
        parsed.pinnedTierIndex >= 0 &&
        parsed.pinnedTierIndex < maxTier
          ? parsed.pinnedTierIndex
          : null;

      const cleanOverrides = {};
      if (parsed.equippedSlotOverrides && typeof parsed.equippedSlotOverrides === 'object') {
        ['title', 'aura', 'crest'].forEach((slot) => {
          const val = parsed.equippedSlotOverrides[slot];
          if (val === null) cleanOverrides[slot] = null;
          else if (typeof val === 'string' && VALID_ACH_IDS.has(val)) cleanOverrides[slot] = val;
        });
      }
      const cleanDisabledCelebrations = Array.isArray(parsed.disabledCelebrations)
        ? parsed.disabledCelebrations.filter((id) => typeof id === 'string' && VALID_ACH_IDS.has(id))
        : [];

      const validTopbar = parsed.topbarMode === 'static' ? 'static' : 'sticky';
      const validHero = ['compact', 'full', 'none'].includes(parsed.heroMode) ? parsed.heroMode : 'compact';
      const validMainView = parsed.activeMainView === 'tech' ? 'tech' : 'playground';
      const validMotionProfile = ['subtle', 'balanced', 'expressive'].includes(parsed.motionProfile) ? parsed.motionProfile : 'balanced';
      const migratedBrandPalette = BRAND_TO_PALETTE[parsed.brand] || 'neon-blue';
      const validPalette = GAMIFICATION_PALETTES[parsed.palette] ? parsed.palette : migratedBrandPalette;

      return {
        ...base,
        ...parsed,
        xp: loadedXp,
        topbarMode: validTopbar,
        heroMode: validHero,
        activeMainView: validMainView,
        motionProfile: validMotionProfile,
        simReducedMotion: Boolean(parsed.simReducedMotion),
        palette: validPalette,
        brand: GAMIFICATION_PALETTES[validPalette].brand,
        boss: parsed.boss?.steps ? parsed.boss : base.boss,
        quests: Array.isArray(parsed.quests) && parsed.quests.length === 3 ? parsed.quests : base.quests,
        pinnedTierIndex: pinned,
        equippedSlotOverrides: cleanOverrides,
        disabledCelebrations: cleanDisabledCelebrations
      };
    } catch {
      return defaultState();
    }
  };

  let state = loadState();
  let pendingCardsAfterTierModal = false;
  let pixJustCopied = false;
  let pixCopyTimer = null;
  let activeHubTab = 'overview';

  async function copyPixKey() {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(PIX_KEY);
        return true;
      } catch { /* fallback abaixo */ }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = PIX_KEY;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }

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
  const getUnlockedTierIndex = () => getTierIndex(state.xp);
  const isXpLocked = () => state.pinnedTierIndex !== null && state.pinnedTierIndex < getUnlockedTierIndex();
  const getActiveTierIndex = () => (isXpLocked() ? state.pinnedTierIndex : getUnlockedTierIndex());
  const getActivePalette = () => GAMIFICATION_PALETTES[state.palette] || GAMIFICATION_PALETTES['neon-blue'];
  const getPaletteTier = (stage, paletteId = state.palette) => {
    const pal = GAMIFICATION_PALETTES[paletteId] || GAMIFICATION_PALETTES['neon-blue'];
    const base = TIERS[stage] || TIERS[0];
    const override = (pal.tiers && pal.tiers[stage]) || {};
    return { ...base, ...override };
  };
  const getPrestigeStars = (xp) => (xp >= 3000 ? Math.floor((xp - 3000) / PRESTIGE_STEP) : 0);
  const getGlobalLevel = (xp) => 1 + Math.floor(xp / 65);
  const getComboMult = (count) => (count >= 4 ? 1.5 : count === 3 ? 1.3 : count === 2 ? 1.15 : 1);
  const reducedMotion = () => Boolean(state.simReducedMotion) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = () => window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const isCompactViewport = () => window.innerWidth <= 640;

  function getVisibleAvatarOrigin() {
    if (!$('#avatarModal').hidden) return $('#heroCard');
    if (state.heroMode !== 'none' && $('#topbarAvatarBtn')) return $('#topbarAvatarBtn');
    if (!$('#cardsModal').hidden) return $('#cardsModal');
    return $('#topbar');
  }

  function pulseAvatarFeedback() {
    if (reducedMotion()) return;
    [$('#avatarStage'), $('#topbarAvatarBtn')].forEach((el) => {
      if (!el) return;
      el.classList.remove('react-xp');
      void el.offsetWidth;
      el.classList.add('react-xp');
      setTimeout(() => el.classList.remove('react-xp'), 340);
    });
  }

  function setActiveHubTab(tab) {
    activeHubTab = ['overview', 'tiers', 'achievements'].includes(tab) ? tab : 'overview';
    const map = {
      overview: { btn: $('#hubTabBtnOverview'), panel: $('#hubPanelOverview') },
      tiers: { btn: $('#hubTabBtnTiers'), panel: $('#hubPanelTiers') },
      achievements: { btn: $('#hubTabBtnAchs'), panel: $('#hubPanelAchs') }
    };
    Object.entries(map).forEach(([key, pair]) => {
      const selected = key === activeHubTab;
      pair.btn.setAttribute('aria-selected', String(selected));
      pair.panel.hidden = !selected;
    });
  }

  function openAvatarModal(tab = activeHubTab) {
    if (state.heroMode === 'none') return;
    setActiveHubTab(tab);
    $('#avatarModal').hidden = false;
    $('#topbarAvatarBtn').setAttribute('aria-expanded', 'true');
    $('#avatarModalClose').focus();
  }

  function closeAvatarModal(restoreFocus = true) {
    if ($('#avatarModal').hidden) return;
    $('#avatarModal').hidden = true;
    $('#topbarAvatarBtn').setAttribute('aria-expanded', 'false');
    if (restoreFocus && state.heroMode !== 'none') $('#topbarAvatarBtn').focus();
  }

  function setMascotSpeech(key, vars = {}) {
    state.mascotMsgKey = key;
    state.mascotMsgVars = vars;
  }

  function mascotSVG(stage) {
    const palTier = getPaletteTier(stage);
    const [c1, c2, c3] = palTier.colors;
    const crown = stage >= 3
      ? `<path d="M26 22 L35 10 L50 20 L65 10 L74 22 Z" fill="${c2}" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>`
      : '';
    const wings = stage >= 4
      ? `<path d="M16 52 Q3 37 14 26 Q22 35 22 48 Z M84 52 Q97 37 86 26 Q78 35 78 48 Z" fill="${c3}" opacity="0.92"/>`
      : '';
    const sparkles = stage >= 3
      ? `<path d="M12 22 L14 17 L16 22 L21 24 L16 26 L14 31 L12 26 L7 24 Z" fill="${palTier.spark}"/><path d="M84 18 L85.5 14 L87 18 L91 19.5 L87 21 L85.5 25 L84 21 L80 19.5 Z" fill="${c3}"/>`
      : '';
    const visor = stage >= 2
      ? `<rect x="28" y="40" width="44" height="14" rx="7" fill="#0F172A" opacity="0.9"/><circle cx="39" cy="47" r="3.6" fill="${palTier.spark}"/><circle cx="61" cy="47" r="3.6" fill="${palTier.spark}"/>`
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

  function bossSpriteSVG(defeated) {
    const eyes = defeated
      ? `<path d="M30 42 L40 52 M40 42 L30 52 M60 42 L70 52 M70 42 L60 52" stroke="#F8FAFC" stroke-width="4" stroke-linecap="round"/>`
      : `<polygon points="28,42 44,48 30,52" fill="#FDE047"/><polygon points="72,42 56,48 70,52" fill="#FDE047"/>`;
    const body = defeated ? '#64748B' : '#E11D48';
    const horn = defeated ? '#94A3B8' : '#F59E0B';
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M22 30 L12 10 L36 22 Z M78 30 L88 10 L64 22 Z" fill="${horn}" stroke="#0F172A" stroke-width="3" stroke-linejoin="round"/>
      <rect x="18" y="24" width="64" height="58" rx="18" fill="${body}" stroke="#0F172A" stroke-width="3"/>
      ${eyes}
      <path d="M32 68 L40 62 L50 68 L60 62 L68 68" stroke="#0F172A" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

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
      } catch { /* ignore */ }
    });
  }

  let gemToneTimer = null;
  let gemToneStep = 0;
  function playGemPickupTone() {
    if (!state.sfx) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const freq = Math.min(1120, 340 + gemToneStep * 48);
      gemToneStep = Math.min(16, gemToneStep + 1);
      clearTimeout(gemToneTimer);
      gemToneTimer = setTimeout(() => { gemToneStep = 0; }, 450);
      osc.type = state.sfxKit === 'retro' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.055, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.095);
    } catch { /* ignore */ }
  }

  function getActiveCosmetics() {
    const unlocked = ACHIEVEMENTS.filter((a) => state[a.metric] >= a.goal);
    const bestBySlot = {};
    const activeIds = new Set();

    ['title', 'aura', 'crest'].forEach((slot) => {
      const slotUnlocked = unlocked.filter((a) => a.slot === slot);
      if (slotUnlocked.length === 0) return;
      const override = state.equippedSlotOverrides?.[slot];
      if (override === null) return;

      let chosen = typeof override === 'string' ? slotUnlocked.find((a) => a.id === override) : null;
      if (!chosen) {
        chosen = slotUnlocked.reduce((best, cur) => (cur.rank > best.rank ? cur : best));
      }
      bestBySlot[slot] = chosen;
      activeIds.add(chosen.id);
    });

    const disabledSet = new Set(state.disabledCelebrations || []);
    unlocked
      .filter((a) => a.slot === 'celebration' && !disabledSet.has(a.id))
      .forEach((ach) => {
        activeIds.add(ach.id);
        if (!bestBySlot.celebration || ach.rank > bestBySlot.celebration.rank) {
          bestBySlot.celebration = ach;
        }
      });

    return { unlocked, bestBySlot, activeIds };
  }

  let lastLockNoticeAt = 0;
  function notifyXpLocked() {
    const now = Date.now();
    if (now - lastLockNoticeAt < 4000) return;
    lastLockNoticeAt = now;
    const maxTier = TIERS[getUnlockedTierIndex()];
    pushToast(t('toastXpBlocked', { maxTier: t(`tier_${maxTier.id}`) }));
  }

  function selectTier(targetIdx) {
    const maxIdx = getUnlockedTierIndex();
    const targetTier = TIERS[targetIdx];
    if (!targetTier) return;
    if (targetIdx > maxIdx) {
      playSfx('clique');
      pushToast(t('toastTierLockedNeedXp', { xp: targetTier.xp, tier: t(`tier_${targetTier.id}`) }));
      return;
    }
    const maxTier = TIERS[maxIdx];
    if (targetIdx === maxIdx) {
      const wasLocked = isXpLocked();
      state.pinnedTierIndex = null;
      if (wasLocked) {
        setMascotSpeech('m_tierResumed', { tier: t(`tier_${maxTier.id}`) });
        playSfx('toggle_on');
        pushToast(t('toastTierResumed', { tier: t(`tier_${maxTier.id}`) }));
      } else {
        playSfx('clique');
      }
    } else {
      state.pinnedTierIndex = targetIdx;
      setMascotSpeech('m_tierPinned', { tier: t(`tier_${targetTier.id}`), maxTier: t(`tier_${maxTier.id}`) });
      playSfx('toggle_off');
      pushToast(t('toastTierPinned', { tier: t(`tier_${targetTier.id}`), maxTier: t(`tier_${maxTier.id}`) }));
    }
    saveState();
    render();
  }

  function toggleAchievement(achId) {
    const ach = ACHIEVEMENTS.find((a) => a.id === achId);
    if (!ach) return;
    if (state[ach.metric] < ach.goal) {
      playSfx('clique');
      pushToast(t('toastAchStillLocked', { desc: t(`ach_${ach.id}_d`) }));
      return;
    }
    const achName = t(`ach_${ach.id}`);
    if (ach.slot === 'celebration') {
      const list = state.disabledCelebrations || [];
      const isDisabled = list.includes(ach.id);
      state.disabledCelebrations = isDisabled ? list.filter((id) => id !== ach.id) : [...list, ach.id];
      playSfx(isDisabled ? 'toggle_on' : 'toggle_off');
      pushToast(t(isDisabled ? 'toastAchEnabled' : 'toastAchDisabled', { name: achName }));
    } else {
      const currentlyActive = getActiveCosmetics().activeIds.has(ach.id);
      state.equippedSlotOverrides = {
        ...(state.equippedSlotOverrides || {}),
        [ach.slot]: currentlyActive ? null : ach.id
      };
      playSfx(currentlyActive ? 'toggle_off' : 'toggle_on');
      pushToast(t(currentlyActive ? 'toastAchDisabled' : 'toastAchEnabled', { name: achName }));
    }
    saveState();
    render();
  }

  function spawnFloatingText(text, originEl, isFoil = false) {
    if (reducedMotion()) return;
    const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    const pill = document.createElement('span');
    pill.className = `float-xp ${isFoil ? 'foil' : ''}`;
    pill.textContent = text;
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
    const palTier = getPaletteTier(tierIdx);
    const palette = [...palTier.colors, palTier.spark, palModeAccent(), '#FDE047'];
    function palModeAccent() {
      const pal = getActivePalette();
      return (state.dark ? pal.dark : pal.light).accent;
    }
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
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, frame * 14, 0, Math.PI * 2);
        ctx.strokeStyle = palTier.spark;
        ctx.globalAlpha = Math.max(0, 1 - frame / 34) * 0.7;
        ctx.lineWidth = 4;
        ctx.shadowColor = palTier.colors[1];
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

  function openMysteryCardsModal() {
    if (!$('#tierModal').hidden) {
      pendingCardsAfterTierModal = true;
      return;
    }
    const modal = $('#cardsModal');
    const grid = $('#mysteryCardsGrid');
    const closeBtn = $('#cardsModalClose');
    closeBtn.hidden = true;

    const shuffled = [...CARD_REWARDS].sort(() => Math.random() - 0.5).slice(0, 3);
    const frontSym = assetUrl(`SÍMBOLOS/ESTRELA AMARELA.png`);
    let picked = false;

    grid.innerHTML = shuffled.map((r, idx) => `
      <button type="button" class="mystery-card" data-card-idx="${idx}">
        <div class="mystery-card-inner">
          <div class="card-face front">
            <img src="${frontSym}" alt="">
            <strong>${t('cardFront')}</strong>
          </div>
          <div class="card-face back">
            <span class="card-reward-icon">${r.icon}</span>
            <strong class="card-reward-title">${t(`card_${r.id}_t`)}</strong>
            <span class="card-reward-desc">${t(`card_${r.id}_d`)}</span>
          </div>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('.mystery-card').forEach((cardEl) => {
      cardEl.addEventListener('click', () => {
        if (picked) return;
        picked = true;
        const chosenIdx = Number(cardEl.dataset.cardIdx);
        const reward = shuffled[chosenIdx];
        cardEl.classList.add('is-flipped', 'is-chosen');
        playSfx('moeda');

        setTimeout(() => {
          grid.querySelectorAll('.mystery-card').forEach((other, i) => {
            if (i !== chosenIdx) other.classList.add('is-unpicked');
          });
          applyCardReward(reward);
          closeBtn.hidden = false;
          closeBtn.focus();
        }, 420);
      });
    });

    modal.hidden = false;
  }

  function applyCardReward(reward) {
    if (reward.id === 'overdrive') {
      state.overdriveCharges += 3;
      setMascotSpeech('m_overdrive');
      saveState();
      render();
      playSfx('conquista');
    } else if (reward.id === 'bossStrike') {
      dealBossDamage(160, $('#bossArena'));
      applyProgress({ xpDelta: 60, originEl: $('#bossArena'), sfxName: 'missao', skipBossDmg: true });
    } else if (reward.id === 'supplies') {
      state.campfireCharges = Math.min(5, state.campfireCharges + 1);
      state.rerolls += 2;
      applyProgress({ xpDelta: 50, originEl: getVisibleAvatarOrigin(), sfxName: 'conquista', skipBossDmg: true });
    } else if (reward.id === 'jackpot') {
      applyProgress({ xpDelta: 180, originEl: getVisibleAvatarOrigin(), sfxName: 'conquista', skipBossDmg: true });
    }
  }

  function dealBossDamage(rawDmg, originEl) {
    if (!state.boss || state.boss.defeated) return;
    state.boss.hp = Math.max(0, state.boss.hp - rawDmg);
    const arena = $('#bossArena');
    if (arena && !reducedMotion()) {
      arena.classList.remove('boss-hit');
      void arena.offsetWidth;
      arena.classList.add('boss-hit');
    }
    spawnFloatingText(`-${rawDmg} HP`, originEl || arena, false);

    if (state.boss.hp === 0 && !state.boss.defeated) {
      state.boss.defeated = true;
      state.bosses += 1;
      if (!isXpLocked()) state.xp += 200;
      else notifyXpLocked();
      setMascotSpeech('m_bossWin');
      playSfx('dia_100');
      pushToast(t('toastBossWin'));
      burstConfetti(getActiveTierIndex(), getActiveCosmetics().activeIds.has('goldenAscent'), true);
      saveState();
      render();
      setTimeout(() => openMysteryCardsModal(), 350);
    } else if (state.boss.hp / state.boss.maxHp <= 0.3) {
      setMascotSpeech('m_bossLow');
    }
  }

  function advanceQuests(events) {
    let bonusXp = 0;
    state.quests.forEach((q) => {
      if (q.claimed) return;
      if (q.track === 'maxCombo') {
        q.progress = Math.max(q.progress, state.comboCount);
      } else if (events[q.track]) {
        q.progress = Math.min(q.goal, q.progress + events[q.track]);
      }
      if (q.progress >= q.goal) {
        q.claimed = true;
        bonusXp += q.xp;
        playSfx('missao');
        pushToast(t('toastQuestDone', { name: t(q.id), xp: q.xp }));
      }
    });
    if (bonusXp > 0) {
      state.xp += bonusXp;
    }
  }

  function setPalette(paletteId, announce = false) {
    if (!GAMIFICATION_PALETTES[paletteId]) return;
    state.palette = paletteId;
    state.brand = GAMIFICATION_PALETTES[paletteId].brand;
    saveState();
    lastPartyTier = -1;
    render();
    if (announce) {
      pushToast(t('toastPaletteChanged', { name: t(`pal_${paletteId}`).replace(/^[^:]+:\s*/, '') }));
    }
  }

  function render() {
    const unlockedTierIdx = getUnlockedTierIndex();
    const xpLocked = isXpLocked();
    const tierIdx = getActiveTierIndex();
    const pal = getActivePalette();
    const palMode = state.dark ? pal.dark : pal.light;
    const tier = getPaletteTier(tierIdx);
    const nextTier = TIERS[tierIdx + 1];
    const stars = getPrestigeStars(state.xp);
    const { unlocked, bestBySlot, activeIds } = getActiveCosmetics();

    document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
    document.documentElement.dataset.theme = state.dark ? 'dark' : 'light';
    document.documentElement.dataset.brand = state.brand;
    document.documentElement.dataset.palette = state.palette;
    document.body.dataset.tier = String(tierIdx);
    document.body.dataset.topbar = state.topbarMode || 'sticky';
    document.body.dataset.hero = state.heroMode || 'compact';
    document.body.dataset.fxScope = state.fxScope || 'global-t0';
    document.body.dataset.campfire = String(Boolean(state.campfireActive));
    document.body.dataset.cursorFx = String(Boolean(state.cursorFx));
    document.body.dataset.motionProfile = state.motionProfile || 'balanced';
    document.body.dataset.reducedMotion = String(Boolean(state.simReducedMotion));
    $('#heroCard').classList.toggle('is-expanded', Boolean(state.heroExpanded));

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--accent', palMode.accent);
    rootStyle.setProperty('--accent-strong', palMode.accentStrong);
    rootStyle.setProperty('--accent-soft', palMode.accentSoft);
    rootStyle.setProperty('--accent-fg', palMode.accentFg);
    rootStyle.setProperty('--palette-ink', palMode.ink);
    rootStyle.setProperty('--palette-badge-1', palMode.badge1);
    rootStyle.setProperty('--palette-badge-2', palMode.badge2);
    rootStyle.setProperty('--palette-badge-fg', palMode.badgeFg);
    rootStyle.setProperty('--foil-1', palMode.foil[0]);
    rootStyle.setProperty('--foil-2', palMode.foil[1]);
    rootStyle.setProperty('--foil-3', palMode.foil[2]);
    rootStyle.setProperty('--palette-supernova-border', pal.supernovaBorder);
    rootStyle.setProperty('--palette-supernova-conic', pal.supernovaConic);

    document.body.style.setProperty('--tier-primary', tier.colors[0]);
    document.body.style.setProperty('--tier-secondary', tier.colors[1]);
    document.body.style.setProperty('--tier-tertiary', tier.colors[2]);
    document.body.style.setProperty('--tier-spark', tier.spark);
    document.body.style.setProperty('--tier-glow', tier.glow);
    document.body.style.setProperty('--tier-glow-strong', tier.glowStrong);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    const logoFile = state.dark ? 'BRANCO E AMARELO.png' : 'AMARELO E AZUL.png';
    $('#brandLogo').src = assetUrl(`LOGOTIPO/RGB (USO PARA WEB)/SEM FUNDO/${logoFile}`);

    document.querySelectorAll('[data-brand-opt]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(BRAND_TO_PALETTE[btn.dataset.brandOpt] === state.palette));
    });
    const physicsBadge = $('#activePhysicsBadge');
    if (physicsBadge) physicsBadge.textContent = t(`physicsBadge_${state.brand}`);

    document.querySelectorAll('[data-motion-profile-opt]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.motionProfileOpt === (state.motionProfile || 'balanced')));
    });
    const simReducedBtn = $('#simReducedMotionBtn');
    if (simReducedBtn) simReducedBtn.setAttribute('aria-pressed', String(Boolean(state.simReducedMotion)));

    const isTechView = state.activeMainView === 'tech';
    const tabPg = $('#viewTabPlayground');
    const tabTech = $('#viewTabTech');
    const panelPg = $('#viewPanelPlayground');
    const panelTech = $('#viewPanelTech');
    if (tabPg && tabTech && panelPg && panelTech) {
      tabPg.setAttribute('aria-selected', String(!isTechView));
      tabTech.setAttribute('aria-selected', String(isTechView));
      panelPg.hidden = isTechView;
      panelTech.hidden = !isTechView;
    }
    const paletteSelect = $('#paletteSelect');
    if (paletteSelect) paletteSelect.value = state.palette;
    const paletteSwatches = $('#paletteSwatches');
    if (paletteSwatches) {
      paletteSwatches.innerHTML = Object.entries(GAMIFICATION_PALETTES).map(([id, cfg]) => {
        const active = id === state.palette;
        const shortLabel = t(`pal_${id}`).replace(/^[^:]+:\s*/, '');
        const dots = cfg.swatches.map((hex) => `<i style="background:${hex}"></i>`).join('');
        return `<button type="button" class="palette-swatch-btn" data-palette-opt="${id}" aria-pressed="${String(active)}"><span class="palette-swatch-dots" aria-hidden="true">${dots}</span><span>${shortLabel}</span></button>`;
      }).join('');
    }
    $('#themeToggle').textContent = state.dark ? t('themeDark') : t('themeLight');
    $('#themeToggle').setAttribute('aria-pressed', String(state.dark));
    $('#sfxToggle').textContent = state.sfx ? '🔊' : '🔇';
    $('#sfxToggle').setAttribute('aria-pressed', String(state.sfx));
    $('#sfxKit').value = state.sfxKit;
    $('#cursorFxToggle').textContent = state.cursorFx ? t('cursorOn') : t('cursorOff');
    $('#cursorFxToggle').setAttribute('aria-pressed', String(state.cursorFx));
    $('#cursorWorld').hidden = !state.cursorFx;
    $('#topbarModeSelect').value = state.topbarMode || 'sticky';
    $('#heroModeSelect').value = state.heroMode || 'compact';
    $('#fxScopeSelect').value = state.fxScope || 'global-t0';
    $('#heroDetailsToggle').textContent = state.heroExpanded ? t('heroCollapseBtn') : t('heroExpandBtn');
    $('#heroDetailsToggle').setAttribute('aria-expanded', String(Boolean(state.heroExpanded)));

    // Avatar + Mascote Falante
    $('#avatarMascot').innerHTML = mascotSVG(tierIdx);
    const symFile = state.dark ? tier.symbolDark : tier.symbol;
    $('#avatarSymbol').src = assetUrl(`SÍMBOLOS/${symFile}`);
    $('#levelChip').textContent = `${t('levelWord')} ${getGlobalLevel(state.xp)}`;
    $('#mascotBubble').textContent = t(state.mascotMsgKey, state.mascotMsgVars);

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
    document.querySelectorAll('.tech-card-crest').forEach((el) => {
      if (bestBySlot.crest) {
        el.src = assetUrl(`SÍMBOLOS/${bestBySlot.crest.crest}`);
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    const prestigePill = $('#prestigePill');
    if (stars > 0) {
      prestigePill.hidden = false;
      prestigePill.textContent = `${t('prestigeWord')} ★${stars}`;
    } else {
      prestigePill.hidden = true;
    }

    const comboMult = getComboMult(state.comboCount);
    const comboPill = $('#comboPill');
    if (comboMult > 1) {
      comboPill.hidden = false;
      comboPill.classList.toggle('hot', comboMult >= 1.3);
      comboPill.textContent = `🔥 ${t('comboBadge', { mult: comboMult })}`;
    } else {
      comboPill.hidden = true;
    }

    const odPill = $('#overdrivePill');
    if (state.overdriveCharges > 0) {
      odPill.hidden = false;
      odPill.textContent = t('overdriveBadge', { n: state.overdriveCharges });
    } else {
      odPill.hidden = true;
    }

    $('#campfirePill').hidden = !state.campfireActive;
    $('#campfirePill').textContent = t('campfireBadge');

    $('#tierBadge').textContent = `Tier ${tierIdx} · ${t(`tier_${tier.id}`)}`;
    const lockPill = $('#xpLockPill');
    lockPill.hidden = !xpLocked;
    if (xpLocked) lockPill.textContent = t('xpPausedBadge');
    $('#streakPill').textContent = `🔥 ${t('streakWord')}: ${state.streak}${t('daysUnit')}`;
    $('#tierHeading').textContent = t(`tier_${tier.id}`);
    $('#tierSubtitle').textContent = t(`sub_${tier.id}`);

    // Barra de XP
    const span = nextTier ? nextTier.xp - tier.xp : PRESTIGE_STEP;
    const progressInSpan = nextTier ? state.xp - tier.xp : (state.xp - 3000) % PRESTIGE_STEP;
    const pct = Math.min(100, Math.max(0, (progressInSpan / span) * 100));
    const subIdx = Math.min(SUBLEVELS_PER_TIER, Math.floor((pct / 100) * SUBLEVELS_PER_TIER) + 1);

    document.body.dataset.goal = pct >= 90 ? 'imminent' : pct >= 75 ? 'near' : 'normal';
    const globalLvl = getGlobalLevel(state.xp);
    const tierName = t(`tier_${tier.id}`);

    // Mini-Avatar HUD na Barra Superior + Controle de Visibilidade (Sem Card)
    const topbarAvatarBtn = $('#topbarAvatarBtn');
    if (state.heroMode === 'none') {
      topbarAvatarBtn.hidden = true;
      closeAvatarModal(false);
    } else {
      topbarAvatarBtn.hidden = false;
      topbarAvatarBtn.setAttribute('aria-label', t('topbarAvatarAria', { lvl: globalLvl, tier: tierName }));
      $('#topbarAvatarMascot').innerHTML = mascotSVG(tierIdx);
      $('#topbarAvatarRing').classList.toggle('has-aura', Boolean(bestBySlot.aura));
      $('#topbarLockDot').hidden = !xpLocked;
      $('#topbarAvatarLabel').textContent = t('topbarAvatarSummary', { lvl: globalLvl, tier: tierName });
      $('#topbarLevelMobile').textContent = t('topbarLvlShort', { lvl: globalLvl });
      $('#topbarXpFill').style.width = `${pct.toFixed(1)}%`;
      $('#topbarXpFill').classList.toggle('is-locked', xpLocked);
    }

    $('#avatarModalClose').setAttribute('aria-label', t('avatarModalCloseAria'));
    $('#hubTabBtnOverview').textContent = t('hubTabOverview');
    $('#hubTabBtnTiers').textContent = xpLocked ? `🔒 ${t('hubTabTiers')}` : t('hubTabTiers');
    $('#hubTabBtnAchs').textContent = t('hubTabAchs', { n: unlocked.length, total: ACHIEVEMENTS.length });
    setActiveHubTab(activeHubTab);

    $('#xpCurrent').textContent = `${state.xp.toLocaleString()} XP`;
    $('#xpGoal').textContent = xpLocked
      ? t('xpLockedGoalTxt', { cur: t(`tier_${tier.id}`), max: t(`tier_${TIERS[unlockedTierIdx].id}`) })
      : nextTier
        ? t('xpNextTxt', { n: nextTier.xp - state.xp, tier: t(`tier_${nextTier.id}`) })
        : t('xpPrestigeTxt', { n: PRESTIGE_STEP - progressInSpan });
    $('#xpBar').classList.toggle('is-locked', xpLocked);
    $('#xpFill').style.width = `${pct.toFixed(1)}%`;
    $('#xpBar').setAttribute('aria-valuenow', String(Math.round(pct)));
    $('#sublevelLabel').textContent = t('sublevelTxt', { s: subIdx, total: SUBLEVELS_PER_TIER, pct: Math.round(pct) });
    $('#sublevelDots').innerHTML = Array.from({ length: SUBLEVELS_PER_TIER }, (_, idx) => {
      const cls = idx + 1 < subIdx ? 'done' : idx + 1 === subIdx ? 'current' : '';
      return `<span class="sub-dot ${cls}"></span>`;
    }).join('');

    // Meta Diária (75% / 100%) + Fogueira
    const dailyPct = Math.min(100, Math.round((state.dailyXp / state.dailyGoal) * 100));
    const dailyBlock = $('#dailyBlock');
    dailyBlock.classList.toggle('reached-75', dailyPct >= 75);
    dailyBlock.classList.toggle('reached-100', dailyPct >= 100);
    $('#dailyLabel').textContent = t('dailyLabel');
    const dailyTag = dailyPct >= 100 ? t('dailyPerfect') : dailyPct >= 75 ? t('dailyGuaranteed') : '';
    $('#dailyStatus').textContent = t('dailyStatus', { xp: state.dailyXp, goal: state.dailyGoal, pct: dailyPct }) + dailyTag;
    $('#dailyFill').style.width = `${dailyPct}%`;
    const campBtn = $('#campfireBtn');
    campBtn.textContent = state.campfireActive ? t('campfireActiveBtn') : t('campfireBtn', { n: state.campfireCharges });
    campBtn.disabled = !state.campfireActive && state.campfireCharges <= 0;
    $('#newDayBtn').hidden = !state.daily100Done;
    $('#newDayBtn').textContent = t('newDayBtn');

    $('#layersStrip').innerHTML = TIERS.map((_, i) => (
      `<span class="layer-chip ${i <= tierIdx ? 'on' : ''}">${i <= tierIdx ? '✓' : '○'} ${t(`layer_${i}`)}</span>`
    )).join('');

    if (nextTier) {
      $('#compactNextThumb').innerHTML = mascotSVG(tierIdx + 1);
      $('#nextThumb').innerHTML = mascotSVG(tierIdx + 1);
      $('#nextKicker').textContent = t('nextKicker');
      $('#nextTitle').textContent = t(`tier_${nextTier.id}`);
      $('#nextDesc').textContent = t('nextUnlockDesc', { layer: t(`layer_${tierIdx + 1}`) });
    } else {
      $('#compactNextThumb').innerHTML = mascotSVG(tierIdx);
      $('#nextThumb').innerHTML = mascotSVG(tierIdx);
      $('#nextKicker').textContent = t('nextMaxKicker');
      $('#nextTitle').textContent = t('nextMaxTitle', { n: stars + 1 });
      $('#nextDesc').textContent = t('nextMaxDesc');
    }

    // Launcher da Arena Modo Horda (.io x Survivors)
    const sizeBonusPct = tierIdx * 10 + Math.min(50, Math.floor(state.dailyXp / 30) * 5);
    const powerBonusPct = tierIdx * 12 + Math.min(60, state.actions * 5);
    $('#hordeBuffSize').textContent = t('hordeBuffSize', { n: sizeBonusPct });
    $('#hordeBuffPower').textContent = t('hordeBuffPower', { n: powerBonusPct });
    $('#hordeBestScore').textContent = t('hordeBest', { n: state.hordeBestScore });
    $('#hordeDailyBadge').textContent = state.hordeDailyClaimed ? t('hordeDailyDone') : t('hordeDailyReady');

    // Boss Fight do Cotidiano
    const b = state.boss;
    const hpPct = Math.max(0, Math.round((b.hp / b.maxHp) * 100));
    $('#bossPresets').innerHTML = BOSS_PRESETS.map((p, idx) => (
      `<button type="button" class="sandbox-pill" data-boss-preset="${idx}">${t(`bossPreset_${p.id}`)}</button>`
    )).join('');
    $('#bossSprite').innerHTML = bossSpriteSVG(b.defeated);
    $('#bossName').textContent = b.customName || t(`boss_${b.id}`);
    $('#bossComboTag').textContent = b.defeated ? t('bossDefeatedTag') : t('comboBadge', { mult: comboMult });
    $('#bossHpGhost').style.width = `${hpPct}%`;
    $('#bossHpFill').style.width = `${hpPct}%`;
    $('#bossHpBar').setAttribute('aria-valuenow', String(hpPct));
    $('#bossHpText').textContent = t('bossHpTxt', { hp: b.hp, max: b.maxHp });
    $('#bossRewardHint').textContent = t('bossRewardHint');
    $('#bossSteps').innerHTML = b.steps.map((st, idx) => `
      <button type="button" class="boss-step-btn ${st.done ? 'done' : ''}" data-boss-step="${idx}" ${st.done || b.defeated ? 'disabled' : ''}>
        <span>${st.custom || t(st.key)}</span>
        <span class="boss-step-dmg">-${st.dmg} HP</span>
      </button>
    `).join('');
    $('#nextBossBtn').hidden = !b.defeated;
    $('#nextBossBtn').textContent = t('bossNextBtn');
    $('#customBossName').placeholder = t('bossNamePh');
    $('#customStep1').placeholder = t('bossStep1Ph');
    $('#customStep2').placeholder = t('bossStep2Ph');
    $('#customStep3').placeholder = t('bossStep3Ph');

    // Missões com Reroll
    $('#rerollsBadge').textContent = t('rerollsTxt', { n: state.rerolls });
    $('#questsGrid').innerHTML = state.quests.map((q, idx) => {
      const qPct = Math.min(100, Math.round((q.progress / q.goal) * 100));
      return `
        <article class="quest-card subcard ${q.claimed ? 'done' : ''}">
          <div class="quest-top">
            <span class="quest-title">${t(q.id)}</span>
            <button type="button" class="reroll-btn" data-reroll="${idx}" ${q.claimed || state.rerolls <= 0 ? 'disabled' : ''}>${t('rerollBtn')}</button>
          </div>
          <div class="ach-mini-bar"><span style="width:${qPct}%"></span></div>
          <div class="quest-foot">
            <span>${q.claimed ? t('questDone', { xp: q.xp }) : `${q.progress} / ${q.goal}`}</span>
            <span>+${q.xp} XP</span>
          </div>
        </article>`;
    }).join('');

    $('#slotSummary').textContent = t('slotsCount', { n: Object.keys(bestBySlot).length });
    $('#achActiveCounter').textContent = t('achActiveCountTxt', { n: activeIds.size });
    $('#achCounter').textContent = t('achCounterTxt', { n: unlocked.length, total: ACHIEVEMENTS.length });

    // Sandbox
    $('#sandboxPills').innerHTML = [
      ...TIERS.map((tr) => `<button type="button" class="sandbox-pill" data-jump-xp="${tr.xp}">${t(`tier_${tr.id}`)} (${tr.xp})</button>`),
      `<button type="button" class="sandbox-pill" data-add-xp="${PRESTIGE_STEP}">${t('sandboxJumpPrestige')}</button>`,
      `<button type="button" class="sandbox-pill" id="openCardsSandboxBtn">${t('sandboxOpenCards')}</button>`,
      `<button type="button" class="sandbox-pill danger" id="resetDemoBtn">${t('sandboxReset')}</button>`
    ].join('');

    // Banner de trava + Trilha dos 6 Tiers clicável
    const lockBanner = $('#xpLockBanner');
    lockBanner.hidden = !xpLocked;
    if (xpLocked) {
      const maxTierName = t(`tier_${TIERS[unlockedTierIdx].id}`);
      lockBanner.innerHTML = `
        <span>${t('xpLockedBannerTxt', { cur: t(`tier_${tier.id}`), max: maxTierName })}</span>
        <button type="button" class="xp-lock-resume-btn" id="resumeMaxTierBtn">${t('resumeMaxTierBtn', { tier: maxTierName })}</button>
      `;
    } else {
      lockBanner.innerHTML = '';
    }

    $('#tiersGrid').innerHTML = TIERS.map((tr, i) => {
      const palTr = getPaletteTier(i);
      const unlockedTile = i <= unlockedTierIdx;
      const isCur = i === tierIdx;
      const isResumeTarget = xpLocked && i === unlockedTierIdx;
      const cls = isCur && xpLocked
        ? 'unlocked current pinned-active'
        : isCur
          ? 'unlocked current'
          : isResumeTarget
            ? 'unlocked resume-target'
            : unlockedTile
              ? 'unlocked'
              : 'locked';
      const status = isCur && xpLocked
        ? t('tierEquippedLocked')
        : isCur
          ? t('tierCurrent')
          : isResumeTarget
            ? t('tierSelectToUnlockXp')
            : unlockedTile
              ? t('tierUseLook')
              : t('tierLocked', { xp: tr.xp });
      const tileVars = `--tile-c1:${palTr.colors[1]};--tile-c2:${palTr.colors[2]};--tile-glow:${palTr.glow}`;
      return `
        <button type="button" class="tier-tile subcard ${cls}" data-select-tier="${i}" aria-pressed="${String(isCur)}" style="${tileVars}">
          <div class="tier-tile-avatar">${mascotSVG(i)}</div>
          <strong>${t(`tier_${tr.id}`)}</strong>
          <span class="tier-tile-xp">${tr.xp} XP</span>
          <span class="muted">${t(`layer_${i}`)}</span>
          <span class="muted">${status}</span>
        </button>`;
    }).join('');

    // Conquistas clicáveis (ativar/desativar individualmente quando desbloqueadas)
    $('#achsGrid').innerHTML = ACHIEVEMENTS.map((a) => {
      const val = Math.min(a.goal, state[a.metric]);
      const isUnlocked = val >= a.goal;
      const isActive = isUnlocked && activeIds.has(a.id);
      const fillPct = Math.round((val / a.goal) * 100);
      const stateCls = isActive ? 'unlocked is-active' : isUnlocked ? 'unlocked is-inactive' : 'locked';
      const statusTxt = isActive
        ? t('statusToggleOff')
        : isUnlocked
          ? t('statusToggleOn')
          : `${val} / ${a.goal}`;
      return `
        <button type="button" class="ach-card subcard ${stateCls}" data-slot="${a.slot}" data-ach-id="${a.id}" ${isUnlocked ? `aria-pressed="${String(isActive)}"` : ''}>
          <img class="ach-icon" src="${assetUrl(`SÍMBOLOS/${a.icon}`)}" alt="">
          <div class="ach-body">
            <span class="ach-slot">${t(`slot_${a.slot}`)}</span>
            <h3>${t(`ach_${a.id}`)}</h3>
            <p>${t(`ach_${a.id}_d`)}</p>
            <div class="ach-mini-bar"><span style="width:${fillPct}%"></span></div>
            <span class="ach-status">${statusTxt}</span>
          </div>
        </button>`;
    }).join('');

    const copyPixBtn = $('#copyPixBtn');
    if (copyPixBtn) {
      copyPixBtn.textContent = pixJustCopied ? t('pixCopiedBtn') : t('pixCopyBtn');
      copyPixBtn.classList.toggle('is-copied', pixJustCopied);
    }

    $('#siteFooter').innerHTML = `${t('footerText')} <a href="http://cmbelem.vercel.app/" target="_blank" rel="noopener noreferrer">Camis GameDev</a>`;
  }

  function applyProgress({
    xpDelta = 0,
    streakDelta = 0,
    isBoss = false,
    bossDmg = 0,
    questTrack = null,
    originEl = null,
    sfxName = 'xp',
    skipBossDmg = false,
    allowCrit = true
  }) {
    if (isXpLocked()) {
      notifyXpLocked();
      return;
    }
    const prevTier = getTierIndex(state.xp);
    const prevUnlocked = new Set(ACHIEVEMENTS.filter((a) => state[a.metric] >= a.goal).map((a) => a.id));

    state.campfireActive = false;
    state.comboCount += 1;
    const comboMult = getComboMult(state.comboCount);
    const isCrit = allowCrit && xpDelta > 0 && Math.random() < 0.15;
    const critMult = isCrit ? 2 : 1;
    const hasOverdrive = state.overdriveCharges > 0 && xpDelta > 0;
    if (hasOverdrive) state.overdriveCharges -= 1;
    const odMult = hasOverdrive ? 2 : 1;

    const finalXp = Math.round(xpDelta * comboMult * critMult * odMult);
    state.xp = Math.max(0, state.xp + finalXp);
    state.dailyXp += finalXp;
    state.streak += streakDelta;
    if (finalXp > 0) state.actions += 1;
    if (isBoss) state.bosses += 1;

    const questEvents = { actions: 1, crits: isCrit ? 1 : 0, bossHits: 0 };
    if (questTrack) questEvents[questTrack] = 1;

    const dmgBase = bossDmg > 0 ? bossDmg : (!skipBossDmg && xpDelta > 0 ? Math.min(60, Math.round(xpDelta * 0.45)) : 0);
    const finalDmg = Math.round(dmgBase * comboMult * critMult);
    if (finalDmg > 0 && state.boss && !state.boss.defeated) {
      questEvents.bossHits = 1;
      dealBossDamage(finalDmg, originEl);
    }

    advanceQuests(questEvents);

    // Marcos da Meta Diária (75% e 100%)
    const dailyPct = (state.dailyXp / state.dailyGoal) * 100;
    if (!state.daily75Done && dailyPct >= 75) {
      state.daily75Done = true;
      state.streak += 1;
      playSfx('dia_75');
      pushToast(t('toastDaily75'));
    }
    if (!state.daily100Done && dailyPct >= 100) {
      state.daily100Done = true;
      state.campfireCharges = Math.min(5, state.campfireCharges + 1);
      playSfx('dia_100');
      pushToast(t('toastDaily100'));
      setTimeout(() => openMysteryCardsModal(), 450);
    }

    // Reação contextual do Mascote
    if (isCrit) {
      setMascotSpeech('m_crit');
      pushToast(t('toastCrit'));
      playSfx('moeda');
    } else if (state.overdriveCharges > 0) {
      setMascotSpeech('m_overdrive');
    } else if (comboMult >= 1.3) {
      setMascotSpeech('m_combo', { mult: comboMult });
    } else {
      const nt = TIERS[getTierIndex(state.xp) + 1];
      if (nt && (nt.xp - state.xp) <= 60) setMascotSpeech('m_nearTier');
    }

    const newlyUnlocked = [];
    ACHIEVEMENTS.forEach((a) => {
      if (!prevUnlocked.has(a.id) && state[a.metric] >= a.goal) {
        newlyUnlocked.push(a);
        if (a.slot !== 'celebration' && typeof state.equippedSlotOverrides?.[a.slot] === 'string') {
          delete state.equippedSlotOverrides[a.slot];
        }
      }
    });

    saveState();
    render();

    const nextTier = getTierIndex(state.xp);
    const { activeIds } = getActiveCosmetics();
    const foilPills = isCrit || hasOverdrive || activeIds.has('legendSovereign');
    const symbolConfetti = activeIds.has('goldenAscent');

    if (finalXp > 0) {
      const label = isCrit ? `💥 +${finalXp} XP (2x!)` : `+${finalXp} XP`;
      spawnFloatingText(label, originEl, foilPills);
      spawnFieldGems(originEl, Math.min(28, Math.max(8, Math.round(finalXp / 6))));
      pulseAvatarFeedback();
    }

    let leveledUp = false;
    if (nextTier > prevTier) {
      leveledUp = true;
      playSfx('level_up');
      pushToast(t('toastTierUp', { tier: t(`tier_${TIERS[nextTier].id}`) }));
      burstConfetti(nextTier, symbolConfetti, true);
      openTierModal(prevTier, nextTier);
    } else if (finalXp > 0 && !isCrit) {
      playSfx(sfxName);
      if (finalXp >= 140) burstConfetti(nextTier, symbolConfetti, false);
    }

    newlyUnlocked.forEach((a) => {
      if (!leveledUp) playSfx('conquista');
      pushToast(t('toastAch', { name: t(`ach_${a.id}`) }));
    });
  }

  // Eventos do Mascote, Fogueira e Meta Diária
  const petMascot = () => {
    const keys = ['m_pet1', 'm_pet2', 'm_pet3'];
    setMascotSpeech(keys[Math.floor(Math.random() * keys.length)]);
    saveState();
    render();
    playSfx('clique');
    pulseAvatarFeedback();
  };
  $('#avatarFrame').addEventListener('click', petMascot);
  $('#avatarFrame').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); petMascot(); }
  });

  $('#campfireBtn').addEventListener('click', (e) => {
    if (state.campfireActive) {
      state.campfireActive = false;
      setMascotSpeech('m_welcome');
      saveState();
      render();
      playSfx('clique');
      return;
    }
    if (state.campfireCharges <= 0) return;
    if (isXpLocked()) {
      notifyXpLocked();
      return;
    }
    state.campfireCharges -= 1;
    state.campfireActive = true;
    state.comboCount = 0;
    state.streak += 1;
    state.xp += 25;
    setMascotSpeech('m_campfire');
    playSfx('streak');
    pushToast(t('toastCampfire'));
    spawnFloatingText('+25 XP 🔥', e.currentTarget, true);
    saveState();
    render();
  });

  $('#newDayBtn').addEventListener('click', () => {
    state.dailyXp = 0;
    state.daily75Done = false;
    state.daily100Done = false;
    state.hordeDailyClaimed = false;
    state.quests = pickInitialQuests();
    saveState();
    render();
    playSfx('clique');
  });

  // Eventos do Boss Fight
  $('#bossSteps').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-boss-step]');
    if (!btn || state.boss.defeated) return;
    const idx = Number(btn.dataset.bossStep);
    const step = state.boss.steps[idx];
    if (!step || step.done) return;
    step.done = true;
    applyProgress({ xpDelta: 40, bossDmg: step.dmg, questTrack: 'bossHits', originEl: btn, sfxName: 'missao' });
  });

  $('#bossPresets').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-boss-preset]');
    if (!btn) return;
    state.boss = makePresetBoss(Number(btn.dataset.bossPreset));
    saveState();
    render();
    playSfx('clique');
  });

  $('#nextBossBtn').addEventListener('click', () => {
    state.boss = makePresetBoss((state.boss.presetIdx ?? 0) + 1);
    saveState();
    render();
    playSfx('clique');
  });

  $('#bossForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.boss = {
      presetIdx: 0,
      id: 'custom',
      customName: $('#customBossName').value.trim(),
      maxHp: 300,
      hp: 300,
      defeated: false,
      steps: [
        { key: '', custom: $('#customStep1').value.trim(), dmg: 100, done: false },
        { key: '', custom: $('#customStep2').value.trim(), dmg: 100, done: false },
        { key: '', custom: $('#customStep3').value.trim(), dmg: 100, done: false }
      ]
    };
    e.target.reset();
    $('#bossCreator').open = false;
    saveState();
    render();
    playSfx('missao');
  });

  // Eventos das Ações Ponderadas e Missões com Reroll
  document.querySelectorAll('.action-btn[data-xp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const xp = Number(btn.dataset.xp);
      const track = xp === 20 ? 'habits' : xp === 60 ? 'focus' : null;
      applyProgress({ xpDelta: xp, isBoss: xp >= 300, questTrack: track, originEl: btn, sfxName: btn.dataset.sfx || 'xp' });
    });
  });

  $('#streakBtn').addEventListener('click', (e) => {
    applyProgress({ xpDelta: 30, streakDelta: 1, originEl: e.currentTarget, sfxName: 'streak' });
  });

  $('#questsGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-reroll]');
    if (!btn || state.rerolls <= 0) return;
    const idx = Number(btn.dataset.reroll);
    const activeIds = new Set(state.quests.map((q) => q.id));
    const candidates = QUEST_POOL.filter((q) => !activeIds.has(q.id));
    if (candidates.length === 0) return;
    const nextQuest = candidates[Math.floor(Math.random() * candidates.length)];
    state.quests[idx] = { ...nextQuest, progress: 0, claimed: false };
    state.rerolls -= 1;
    saveState();
    render();
    playSfx('clique');
  });

  $('#tiersGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-select-tier]');
    if (!btn) return;
    selectTier(Number(btn.dataset.selectTier));
  });

  $('#xpLockBanner').addEventListener('click', (e) => {
    if (e.target.closest('#resumeMaxTierBtn')) {
      selectTier(getUnlockedTierIndex());
    }
  });

  $('#achsGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ach-id]');
    if (!btn) return;
    toggleAchievement(btn.dataset.achId);
  });

  // Sandbox & Controles Globais
  $('#sandboxPills').addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-xp]');
    if (jumpBtn) {
      const targetXp = Number(jumpBtn.dataset.jumpXp);
      const prevTier = getTierIndex(state.xp);
      state.xp = targetXp;
      state.pinnedTierIndex = null;
      saveState();
      render();
      const nextTier = getTierIndex(state.xp);
      if (nextTier > prevTier) {
        playSfx('level_up');
        burstConfetti(nextTier, getActiveCosmetics().activeIds.has('goldenAscent'), true);
        openTierModal(prevTier, nextTier);
      } else {
        playSfx('clique');
      }
      return;
    }

    const addBtn = e.target.closest('[data-add-xp]');
    if (addBtn) {
      applyProgress({ xpDelta: Number(addBtn.dataset.addXp), originEl: addBtn, sfxName: 'missao', allowCrit: false });
      return;
    }

    if (e.target.id === 'openCardsSandboxBtn') {
      openMysteryCardsModal();
      playSfx('clique');
      return;
    }

    if (e.target.id === 'resetDemoBtn') {
      const preserved = { lang: state.lang, dark: state.dark, brand: state.brand, palette: state.palette, sfx: state.sfx, sfxKit: state.sfxKit, cursorFx: state.cursorFx, topbarMode: state.topbarMode, heroMode: state.heroMode, fxScope: state.fxScope };
      state = { ...defaultState(), ...preserved };
      saveState();
      render();
      playSfx('clique');
    }
  });

  document.querySelectorAll('[data-brand-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextPalette = BRAND_TO_PALETTE[btn.dataset.brandOpt] || 'neon-blue';
      setPalette(nextPalette, false);
      playSfx('clique');
    });
  });

  $('#paletteSelect')?.addEventListener('change', (e) => {
    setPalette(e.target.value, true);
    playSfx('clique');
  });

  $('#paletteSwatches')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-palette-opt]');
    if (!btn) return;
    setPalette(btn.dataset.paletteOpt, true);
    playSfx('clique');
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
    if (!state.cursorFx) {
      $('#cursorWorld').innerHTML = '';
      party = [];
      fieldGems = [];
      gemSparks = [];
      orbitalTimer = 0;
      ioBoost = 0;
      document.documentElement.style.setProperty('--io-scale', '1');
    } else {
      initParty();
    }
    playSfx('clique');
  });

  $('#topbarModeSelect').addEventListener('change', (e) => {
    state.topbarMode = e.target.value;
    saveState();
    render();
    playSfx('clique');
  });

  $('#topbarAvatarBtn').addEventListener('click', () => {
    if ($('#avatarModal').hidden) openAvatarModal();
    else closeAvatarModal();
    playSfx('clique');
  });

  $('#avatarModalClose').addEventListener('click', () => {
    closeAvatarModal();
    playSfx('clique');
  });

  $('#avatarModal').addEventListener('click', (e) => {
    if (e.target.id === 'avatarModal') {
      closeAvatarModal();
      playSfx('clique');
    }
  });

  $('.avatar-hub-tabs').addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-hub-tab]');
    if (!tabBtn) return;
    setActiveHubTab(tabBtn.dataset.hubTab);
    playSfx('clique');
  });

  $('#heroModeSelect').addEventListener('change', (e) => {
    state.heroMode = e.target.value;
    if (state.heroMode === 'none') closeAvatarModal(false);
    saveState();
    render();
    playSfx('clique');
  });

  $('#fxScopeSelect').addEventListener('change', (e) => {
    state.fxScope = e.target.value;
    saveState();
    render();
    playSfx('clique');
  });

  $('#heroDetailsToggle').addEventListener('click', () => {
    state.heroExpanded = !state.heroExpanded;
    saveState();
    render();
    playSfx('clique');
  });

  const closeTierModal = () => {
    $('#tierModal').hidden = true;
    if (pendingCardsAfterTierModal) {
      pendingCardsAfterTierModal = false;
      openMysteryCardsModal();
    }
  };
  $('#modalClose').addEventListener('click', closeTierModal);
  $('#tierModal').addEventListener('click', (e) => {
    if (e.target.id === 'tierModal') closeTierModal();
  });

  const closeCardsModal = () => { $('#cardsModal').hidden = true; };
  $('#cardsModalClose').addEventListener('click', closeCardsModal);
  $('#cardsModal').addEventListener('click', (e) => {
    if (e.target.id === 'cardsModal' && !$('#cardsModalClose').hidden) closeCardsModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('#tierModal').hidden) closeTierModal();
      else if (!$('#cardsModal').hidden && !$('#cardsModalClose').hidden) closeCardsModal();
      else if (!$('#hordeModal').hidden) closeHordeMatch();
      else if (!$('#avatarModal').hidden) closeAvatarModal();
    }
  });

  $('#copyPixBtn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    await copyPixKey();
    pixJustCopied = true;
    clearTimeout(pixCopyTimer);
    pixCopyTimer = setTimeout(() => {
      pixJustCopied = false;
      render();
    }, 2400);

    setMascotSpeech('m_pixThanks');
    saveState();
    render();
    playSfx('moeda');
    pushToast(t('toastPixCopied'));
    spawnFloatingText('💚 Pix!', btn, true);
    pulseAvatarFeedback();
  });

  // Cursor Spotlight interativo em TODOS os cards e subcards (delegação global)
  window.addEventListener('pointermove', (e) => {
    if (!state.cursorFx || reducedMotion()) return;
    let el = e.target;
    while (el && el !== document.body) {
      if (el.classList?.contains('card') || el.classList?.contains('subcard')) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
        el.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
      }
      el = el.parentElement;
    }
  }, { passive: true });

  // Resposta Tátil Mobile (Delegação global de toque sem bloquear click nem causar CLS)
  function initTouchFeedback() {
    const TOUCH_INTERACTIVE_SELECTOR = [
      '.btn-primary', '.btn-horde', '.pill-btn', '.seg-btn', '.palette-swatch-btn', '.topbar-avatar-btn',
      '.sandbox-pill', '.campfire-btn', '.reroll-btn', '.xp-lock-resume-btn',
      '.avatar-hub-tab', '.avatar-modal-close', '.action-btn', '.boss-step-btn:not(.done)',
      '.tier-tile.unlocked', '.ach-card.unlocked', '.horde-up-card',
      '.mystery-card:not(.is-flipped):not(.is-unpicked)', '.avatar-frame'
    ].join(', ');
    const NO_RIPPLE_SELECTOR = '.mystery-card, .avatar-frame, .topbar-avatar-btn, select';
    const MIN_HOLD_MS = 90;
    const DRAG_CANCEL_PX = 10;

    let activeTouch = null;
    const pressTimers = new WeakMap();
    const glowTimers = new WeakMap();

    const clearGlow = (cardEl) => {
      if (!cardEl) return;
      clearTimeout(glowTimers.get(cardEl));
      cardEl.classList.remove('is-touch-glow');
    };

    const releasePressed = (el, glowEl, immediate = false) => {
      if (!el) return;
      clearTimeout(pressTimers.get(el));
      const elapsed = activeTouch && activeTouch.el === el ? performance.now() - activeTouch.startTime : MIN_HOLD_MS;
      const delay = immediate ? 0 : Math.max(0, MIN_HOLD_MS - elapsed);

      const finish = () => {
        el.classList.remove('is-touch-pressed');
        el.removeAttribute('data-touch-pressed');
      };

      if (delay === 0) finish();
      else pressTimers.set(el, setTimeout(finish, delay));

      if (glowEl) {
        clearTimeout(glowTimers.get(glowEl));
        if (immediate) glowEl.classList.remove('is-touch-glow');
        else glowTimers.set(glowEl, setTimeout(() => glowEl.classList.remove('is-touch-glow'), delay + 240));
      }
    };

    const spawnTouchRipple = (el, clientX, clientY) => {
      if (reducedMotion() || el.matches(NO_RIPPLE_SELECTOR)) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const existing = document.querySelectorAll('.camis-touch-ripple');
      if (existing.length >= 4) existing[0].remove();

      const size = Math.round(Math.min(260, Math.max(rect.width, rect.height) * 1.15));
      const ripple = document.createElement('span');
      ripple.className = 'camis-touch-ripple';
      ripple.setAttribute('aria-hidden', 'true');
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${Math.round(clientX - rect.left)}px`;
      ripple.style.top = `${Math.round(clientY - rect.top)}px`;
      el.appendChild(ripple);

      const cleanup = () => ripple.remove();
      ripple.addEventListener('animationend', cleanup, { once: true });
      setTimeout(cleanup, 320);
    };

    window.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      const target = e.target.closest?.(TOUCH_INTERACTIVE_SELECTOR);
      if (!target || target.disabled || target.getAttribute('aria-disabled') === 'true') return;

      if (activeTouch && activeTouch.el !== target) {
        releasePressed(activeTouch.el, activeTouch.glowEl, true);
      }

      clearTimeout(pressTimers.get(target));
      target.classList.add('is-touch-pressed');
      target.setAttribute('data-touch-pressed', 'true');

      const cardEl = target.closest('.card, .subcard');
      if (cardEl) {
        const cr = cardEl.getBoundingClientRect();
        cardEl.style.setProperty('--mx', `${Math.round(e.clientX - cr.left)}px`);
        cardEl.style.setProperty('--my', `${Math.round(e.clientY - cr.top)}px`);
        if (state.cursorFx && !reducedMotion()) {
          clearTimeout(glowTimers.get(cardEl));
          cardEl.classList.add('is-touch-glow');
        }
      }

      spawnTouchRipple(target, e.clientX, e.clientY);
      activeTouch = {
        pointerId: e.pointerId,
        el: target,
        glowEl: cardEl,
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now()
      };
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      if (!activeTouch || e.pointerId !== activeTouch.pointerId) return;
      if (Math.hypot(e.clientX - activeTouch.startX, e.clientY - activeTouch.startY) > DRAG_CANCEL_PX) {
        const { el, glowEl } = activeTouch;
        activeTouch = null;
        releasePressed(el, glowEl, true);
        clearGlow(glowEl);
      }
    }, { passive: true });

    const handleRelease = (immediate) => (e) => {
      if (!activeTouch || (e.pointerId !== undefined && e.pointerId !== activeTouch.pointerId)) return;
      const { el, glowEl } = activeTouch;
      releasePressed(el, glowEl, immediate);
      activeTouch = null;
    };

    window.addEventListener('pointerup', handleRelease(false), { passive: true });
    window.addEventListener('pointercancel', handleRelease(true), { passive: true });
    window.addEventListener('blur', () => {
      if (!activeTouch) return;
      const { el, glowEl } = activeTouch;
      activeTouch = null;
      releasePressed(el, glowEl, true);
    });
  }
  initTouchFeedback();

  // ========================================================================
  // Chibis leves para o Cursor (sem <defs>/IDs duplicados no DOM)
  // ========================================================================
  function miniMascotSVG(stage, paletteId = state.palette) {
    const palTier = getPaletteTier(stage, paletteId);
    const [c1, c2, c3] = palTier.colors;
    const spark = palTier.spark;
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
  // Motor do Cenário de Jogo (#bgCanvas) + Mini-Avatares no Cursor (#cursorWorld)
  // ========================================================================
  const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, lastX: window.innerWidth / 2, lastY: window.innerHeight / 2, dist: 0 };
  const bgCanvas = $('#bgCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  let bgSprites = [];
  let comets = [];

  const resizeBg = () => { bgCanvas.width = window.innerWidth; bgCanvas.height = window.innerHeight; };
  resizeBg();
  window.addEventListener('resize', resizeBg);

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

    function drawStageLoop() {
    if (document.hidden) {
      stageRaf = 0;
      return;
    }
    const tierIdx = getActiveTierIndex();
    const tier = getPaletteTier(tierIdx);
    const w = bgCanvas.width;
    const h = bgCanvas.height;
    bgCtx.clearRect(0, 0, w, h);

    const px = ((pointer.x / Math.max(1, w)) - 0.5) * 28;
    const py = ((pointer.y / Math.max(1, h)) - 0.5) * 20;
    const baseCount = Math.min(bgSprites.length, 18 + tierIdx * 7);
    const activeCount = isCompactViewport() ? Math.min(baseCount, 24) : baseCount;
    const palette = [...tier.colors, tier.spark];
    const glyphsByTier = [['+', '■', '+'], ['[ ]', '◆', '+'], ['★', '●', '[ ]'], ['◆', 'X', '★'], ['✦', '◆', '★'], ['♛', '✦', '★']][tierIdx];

    if (!reducedMotion()) {
      for (let i = 0; i < activeCount; i++) {
        const s = bgSprites[i];
        s.y += s.speedY * (1 + tierIdx * 0.18);
        s.x += s.speedX;
        s.rot += s.rotSpeed * (1 + tierIdx * 0.2);
        if (s.y < -30) { s.y = h + 30; s.x = Math.random() * w; }
        if (s.x < -30) s.x = w + 30;
        if (s.x > w + 30) s.x = -30;

        const color = palette[i % palette.length];
        bgCtx.save();
        bgCtx.translate(s.x - px * s.depth, s.y - py * s.depth);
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

      if (tierIdx >= 4 && Math.random() < (tierIdx === 5 ? 0.045 : 0.02)) {
        comets.push({ x: Math.random() * w * 0.9, y: -20, vx: 6 + Math.random() * 5, vy: 4 + Math.random() * 4, life: 1, color: palette[Math.floor(Math.random() * palette.length)] });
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
    stageRaf = requestAnimationFrame(drawStageLoop);
  }
  let stageRaf = requestAnimationFrame(drawStageLoop);

  const cursorWorld = $('#cursorWorld');
  let party = [];
  let lastPartyCount = -1;
  let lastPartyTier = -1;
  let lastPartyPalette = '';

  function initParty() {
    if (!state.cursorFx || reducedMotion() || isCoarsePointer()) {
      cursorWorld.querySelectorAll('.cursor-pet').forEach((el) => el.remove());
      party = [];
      lastPartyCount = -1;
      lastPartyTier = -1;
      lastPartyPalette = '';
      return;
    }
    const tierIdx = getActiveTierIndex();
    const count = tierIdx <= 1 ? 1 : tierIdx <= 3 ? 2 : tierIdx === 4 ? 3 : 4;
    if (count === lastPartyCount && tierIdx === lastPartyTier && state.palette === lastPartyPalette && party.length === count) return;
    lastPartyCount = count;
    lastPartyTier = tierIdx;
    lastPartyPalette = state.palette;

    cursorWorld.querySelectorAll('.cursor-pet').forEach((el) => el.remove());
    party = Array.from({ length: count }, (_, idx) => {
      const stage = Math.max(0, tierIdx - idx);
      const el = document.createElement('div');
      el.className = `cursor-pet ${idx > 0 ? 'sub' : ''}`;
      el.innerHTML = `<div class="cursor-pet-inner">${miniMascotSVG(stage)}</div>`;
      cursorWorld.appendChild(el);
      return { el, inner: el.firstElementChild, x: pointer.x, y: pointer.y, flip: 1 };
    });
  }

  function spawnMiniAvatarAt(x, y, burst = false) {
    if (!state.cursorFx || reducedMotion()) return;
    const activeSpawns = cursorWorld.querySelectorAll('.cursor-spawn');
    if (activeSpawns.length >= AVATAR_CONFIG.maxActiveSpawns) activeSpawns[0].remove();

    const tierIdx = getActiveTierIndex();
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
    const tagHtml = tierIdx >= 2 && Math.random() < 0.65 ? `<span class="cursor-spawn-tag">${tags[stage]}</span>` : '';
    el.innerHTML = `${miniMascotSVG(stage)}${tagHtml}`;
    cursorWorld.appendChild(el);
    setTimeout(() => el.remove(), 860);
  }

  window.addEventListener('pointermove', (e) => {
    if (!state.cursorFx || reducedMotion()) return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.dist += Math.hypot(e.clientX - pointer.lastX, e.clientY - pointer.lastY);
    pointer.lastX = e.clientX;
    pointer.lastY = e.clientY;

    const tierIdx = getActiveTierIndex();
    if (pointer.dist >= AVATAR_CONFIG.spawnDistanceByTier[tierIdx]) {
      pointer.dist = 0;
      spawnMiniAvatarAt(e.clientX, e.clientY, false);
    }
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (!state.cursorFx || reducedMotion()) return;
    const rawCount = AVATAR_CONFIG.clickBurstBase + getActiveTierIndex();
    const burstCount = (e.pointerType === 'touch' || isCompactViewport()) ? Math.min(3, rawCount) : rawCount;
    for (let i = 0; i < burstCount; i++) spawnMiniAvatarAt(e.clientX, e.clientY, true);
  }, { passive: true });

  function updatePartyLoop() {
    if (document.hidden) {
      partyRaf = 0;
      return;
    }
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
    partyRaf = requestAnimationFrame(updatePartyLoop);
  }
  let partyRaf = requestAnimationFrame(updatePartyLoop);

  // Orçamento 60/120 FPS: Pausa automática em aba oculta e cards fora da viewport
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('is-page-hidden', document.hidden);
    if (!document.hidden) {
      if (!stageRaf) stageRaf = requestAnimationFrame(drawStageLoop);
      if (!partyRaf) partyRaf = requestAnimationFrame(updatePartyLoop);
    }
  });

  if (typeof IntersectionObserver !== 'undefined') {
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-offscreen-paused', !entry.isIntersecting);
        });
      },
      { rootMargin: '80px 0px' }
    );
    document.querySelectorAll('.card').forEach((cardEl) => cardObserver.observe(cardEl));
  }

  // Portfólio Switcher (View Transitions API + fallback) & Laboratório de Física
  let springAtEnd = false;
  function switchMainView(viewName) {
    const nextView = viewName === 'tech' ? 'tech' : 'playground';
    if (state.activeMainView === nextView) return;
    const apply = () => {
      state.activeMainView = nextView;
      saveState();
      render();
      const activePanel = nextView === 'tech' ? $('#viewPanelTech') : $('#viewPanelPlayground');
      if (activePanel && !reducedMotion()) {
        activePanel.classList.remove('is-entering');
        void activePanel.offsetWidth;
        activePanel.classList.add('is-entering');
      }
    };
    if (typeof document.startViewTransition === 'function' && !reducedMotion()) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
    playSfx('xp');
  }

  document.querySelectorAll('[data-main-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchMainView(btn.dataset.mainView));
  });

  document.querySelectorAll('[data-motion-profile-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.motionProfile = btn.dataset.motionProfileOpt;
      saveState();
      render();
      playSfx('xp');
    });
  });

  const simReducedBtn = $('#simReducedMotionBtn');
  if (simReducedBtn) {
    simReducedBtn.addEventListener('click', () => {
      state.simReducedMotion = !state.simReducedMotion;
      saveState();
      render();
      playSfx('xp');
    });
  }

  const runSpringBtn = $('#runSpringCompareBtn');
  if (runSpringBtn) {
    runSpringBtn.addEventListener('click', () => {
      springAtEnd = !springAtEnd;
      document.querySelectorAll('.spring-lane').forEach((lane) => {
        const puck = lane.querySelector('.spring-puck');
        if (!puck) return;
        const travel = Math.max(80, lane.clientWidth - 42);
        puck.style.setProperty('--lane-travel', `${travel}px`);
        puck.classList.toggle('is-at-end', springAtEnd);
      });
      playSfx('xp');
    });
  }

  const runStaggerBtn = $('#runStaggerDemoBtn');
  if (runStaggerBtn) {
    runStaggerBtn.addEventListener('click', () => {
      document.querySelectorAll('.stagger-demo-chip').forEach((chip) => {
        chip.classList.remove('is-animating');
        void chip.offsetWidth;
        chip.classList.add('is-animating');
      });
      playSfx('missao');
    });
  }

  // ========================================================================
  // Sistema 1: Gemas Magnéticas + Crescimento .io + Orbitais na Tela Viva
  // ========================================================================
  const gemCanvas = $('#gemCanvas');
  const gemCtx = gemCanvas.getContext('2d');
  const resizeGem = () => { gemCanvas.width = window.innerWidth; gemCanvas.height = window.innerHeight; };
  resizeGem();
  window.addEventListener('resize', resizeGem);

  let fieldGems = [];
  let gemSparks = [];
  let ioBoost = 0;
  let orbitalTimer = 0;
  let orbitalAngle = 0;

  function spawnFieldGems(originEl, count = 12) {
    if (!state.cursorFx || reducedMotion()) return;
    const cappedCount = isCompactViewport() ? Math.min(count, 8) : count;
    const rect = originEl ? originEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const palTier = getPaletteTier(getActiveTierIndex());
    const colors = [...palTier.colors, palTier.spark];
    for (let i = 0; i < cappedCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 5.5;
      fieldGems.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 1.5,
        age: 0,
        magnetized: false,
        isMagnetOrb: i === 0 && Math.random() < 0.25,
        color: colors[i % colors.length],
        size: 5 + Math.random() * 4
      });
    }
  }

  function updateGemLoop() {
    gemCtx.clearRect(0, 0, gemCanvas.width, gemCanvas.height);
    const tierIdx = getActiveTierIndex();
    const topbarBtn = state.heroMode !== 'none' ? $('#topbarAvatarBtn') : null;
    let leader = party[0] || { x: pointer.x, y: pointer.y };
    if (isCoarsePointer() && topbarBtn && !topbarBtn.hidden) {
      const tr = topbarBtn.getBoundingClientRect();
      if (tr.width > 0 && tr.height > 0) {
        leader = { x: tr.left + tr.width / 2, y: tr.top + tr.height / 2 };
      }
    }

    if (!reducedMotion() && $('#hordeModal').hidden) {
      for (let i = fieldGems.length - 1; i >= 0; i--) {
        const g = fieldGems[i];
        g.age += 0.016;
        if (!g.magnetized) {
          g.x += g.vx;
          g.y += g.vy;
          g.vx *= 0.92;
          g.vy *= 0.92;
          const dist = Math.hypot(pointer.x - g.x, pointer.y - g.y);
          if (dist < 140 || g.age > 3.8) g.magnetized = true;
        } else {
          const dx = leader.x - g.x;
          const dy = leader.y - g.y;
          const dist = Math.hypot(dx, dy);
          const pull = Math.min(24, 9 + g.age * 4);
          if (dist < 18) {
            if (g.isMagnetOrb) fieldGems.forEach((other) => { other.magnetized = true; });
            ioBoost = Math.min(0.45, ioBoost + 0.035);
            orbitalTimer = Math.max(orbitalTimer, 5.5);
            playGemPickupTone();
            for (let k = 0; k < 4; k++) {
              const a = Math.random() * Math.PI * 2;
              gemSparks.push({ x: g.x, y: g.y, vx: Math.cos(a) * 3, vy: Math.sin(a) * 3, life: 1, c: g.color });
            }
            fieldGems.splice(i, 1);
            continue;
          }
          g.x += (dx / dist) * pull;
          g.y += (dy / dist) * pull;
        }

        gemCtx.save();
        gemCtx.translate(g.x, g.y);
        gemCtx.shadowColor = g.color;
        gemCtx.shadowBlur = 12;
        if (g.isMagnetOrb) {
          gemCtx.font = '18px sans-serif';
          gemCtx.textAlign = 'center';
          gemCtx.textBaseline = 'middle';
          gemCtx.fillText('🧲', 0, 0);
        } else {
          gemCtx.fillStyle = g.color;
          gemCtx.beginPath();
          gemCtx.moveTo(0, -g.size);
          gemCtx.lineTo(g.size * 0.75, 0);
          gemCtx.lineTo(0, g.size);
          gemCtx.lineTo(-g.size * 0.75, 0);
          gemCtx.closePath();
          gemCtx.fill();
        }
        gemCtx.restore();
      }

      for (let i = gemSparks.length - 1; i >= 0; i--) {
        const s = gemSparks[i];
        s.x += s.vx; s.y += s.vy; s.life -= 0.06;
        if (s.life <= 0) { gemSparks.splice(i, 1); continue; }
        gemCtx.save();
        gemCtx.globalAlpha = s.life;
        gemCtx.fillStyle = s.c;
        gemCtx.fillRect(s.x, s.y, 4, 4);
        gemCtx.restore();
      }

      ioBoost = Math.max(0, ioBoost - 0.0018);
      document.documentElement.style.setProperty('--io-scale', (1 + ioBoost).toFixed(3));
      if (orbitalTimer > 0 && state.cursorFx && party.length > 0 && getActiveCosmetics().activeIds.has('goldenAscent')) {
        orbitalTimer = Math.max(0, orbitalTimer - 0.016);
        orbitalAngle += 0.075;
        const orbCount = Math.min(4, 1 + Math.floor(tierIdx / 2) + (ioBoost > 0.2 ? 1 : 0));
        const orbSymbols = ['+', '[ ]', '★', 'X'];
        for (let i = 0; i < orbCount; i++) {
          const a = orbitalAngle + (i * Math.PI * 2) / orbCount;
          const ox = leader.x + Math.cos(a) * (28 + ioBoost * 24);
          const oy = leader.y + Math.sin(a) * (28 + ioBoost * 24);
          gemCtx.save();
          gemCtx.globalAlpha = Math.min(1, orbitalTimer);
          const gemTier = getPaletteTier(tierIdx);
          gemCtx.fillStyle = gemTier.spark;
          gemCtx.shadowColor = gemTier.colors[1];
          gemCtx.shadowBlur = 10;
          gemCtx.font = 'bold 13px Bungee, sans-serif';
          gemCtx.textAlign = 'center';
          gemCtx.textBaseline = 'middle';
          gemCtx.fillText(orbSymbols[i % orbSymbols.length], ox, oy);
          gemCtx.restore();
        }
      }
    }
    requestAnimationFrame(updateGemLoop);
  }
  requestAnimationFrame(updateGemLoop);

  // ========================================================================
  // Sistema 2: Arena Jogável "Modo Horda 35s" (.io x Vampire Survivors)
  // ========================================================================
  const hordeModal = $('#hordeModal');
  const hordeCanvas = $('#hordeCanvas');
  const hCtx = hordeCanvas.getContext('2d');
  let hordeGame = null;
  let hordeRaf = null;

  const WEAPON_KEYS = ['orbitals', 'lightning', 'nova', 'magnet'];

  function createHordeGame() {
    const tierIdx = getTierIndex(state.xp);
    const startRadius = 18 + tierIdx * 2 + Math.min(10, Math.floor(state.dailyXp / 30));
    const powerMult = 1 + tierIdx * 0.12 + Math.min(0.6, state.actions * 0.05);
    return {
      running: true,
      paused: false,
      finishing: false,
      timeLeft: 35.0,
      lastTs: performance.now(),
      score: 0,
      gemsCount: 0,
      swallowed: 0,
      nextUpgradeAt: 12,
      upgradesTaken: 0,
      powerMult,
      mouse: { x: hordeCanvas.width / 2, y: hordeCanvas.height / 2 },
      player: { x: hordeCanvas.width / 2, y: hordeCanvas.height / 2, r: startRadius, speed: 3.8, invuln: 0, orbitAngle: 0 },
      weapons: { orbitals: 1, lightning: tierIdx >= 2 ? 1 : 0, nova: 0, magnet: 0 },
      timers: { spawn: 0, lightning: 0.4, nova: 1.0 },
      enemies: [],
      gems: [],
      fx: []
    };
  }

  function updateHordeHud() {
    if (!hordeGame) return;
    $('#hordeTimer').textContent = `${Math.max(0, hordeGame.timeLeft).toFixed(1)}s`;
    $('#hordeScore').textContent = t('hordeScoreLbl', { n: hordeGame.score });
    $('#hordeMass').textContent = t('hordeMassLbl', { n: Math.round(hordeGame.player.r) });
    const prevGate = hordeGame.upgradesTaken === 0 ? 0 : 12;
    const span = Math.max(1, hordeGame.nextUpgradeAt - prevGate);
    const pct = Math.min(100, Math.round(((hordeGame.gemsCount - prevGate) / span) * 100));
    $('#hordeXpFill').style.width = `${pct}%`;

    const icons = { orbitals: '🌀', lightning: '⚡', nova: '💥', magnet: '🧲' };
    $('#hordeWeaponsHud').innerHTML = WEAPON_KEYS
      .filter((k) => hordeGame.weapons[k] > 0)
      .map((k) => `<span class="horde-weapon-pill">${icons[k]} ${hordeGame.weapons[k]}</span>`)
      .join('');
  }

  function showHordeUpgrades() {
    hordeGame.paused = true;
    const picks = [...WEAPON_KEYS].sort(() => Math.random() - 0.5).slice(0, 3);
    const icons = { orbitals: '🌀', lightning: '⚡', nova: '💥', magnet: '🧲' };
    $('#hordeUpgradeGrid').innerHTML = picks.map((k) => `
      <button type="button" class="horde-up-card subcard" data-weapon="${k}">
        <span class="horde-up-icon">${icons[k]}</span>
        <strong>${t(`w_${k}_t`)} (Nv.${hordeGame.weapons[k] + 1})</strong>
        <small>${t(`w_${k}_d`)}</small>
      </button>
    `).join('');
    $('#hordeUpgradeOverlay').hidden = false;
    playSfx('level_up');
  }

  function endHordeMatch() {
    if (!hordeGame || hordeGame.finishing) return;
    hordeGame.finishing = true;
    hordeGame.gems.forEach((g) => { g.magnetized = true; });

    setTimeout(() => {
      if (!hordeGame) return;
      hordeGame.running = false;
      const g = hordeGame;
      const isRecord = g.score > state.hordeBestScore;
      if (isRecord) state.hordeBestScore = g.score;

      let bonusMsg = t('hordeEndNoBonus');
      if (isXpLocked()) {
        notifyXpLocked();
        saveState();
        render();
      } else if (!state.hordeDailyClaimed) {
        state.hordeDailyClaimed = true;
        const xpGain = Math.min(200, 40 + Math.round(g.gemsCount * 2.2));
        const bossDmg = Math.min(180, g.gemsCount * 3);
        bonusMsg = t('hordeEndBonus', { xp: xpGain, dmg: bossDmg });
        applyProgress({ xpDelta: xpGain, bossDmg, originEl: $('#hordeLauncher'), sfxName: 'dia_100', allowCrit: false });
        pushToast(t('toastHordeBonus', { xp: xpGain, dmg: bossDmg }));
      } else {
        saveState();
        render();
      }

      $('#hordeResultKicker').textContent = isRecord ? t('hordeEndRecord') : t('hordeEndFree');
      $('#hordeResultTitle').textContent = t('hordeEndWin');
      $('#hordeResultSummary').textContent = bonusMsg;
      $('#hordeResultStats').innerHTML = [
        `<span class="horde-hud-stat">${t('hordeStatScore', { n: g.score })}</span>`,
        `<span class="horde-hud-stat">${t('hordeStatGems', { n: g.gemsCount })}</span>`,
        `<span class="horde-hud-stat">${t('hordeStatSwallow', { n: g.swallowed })}</span>`
      ].join('');
      $('#hordeResultOverlay').hidden = false;
      playSfx('conquista');
    }, 450);
  }

  function spawnHordeEnemy(g) {
    const W = hordeCanvas.width;
    const H = hordeCanvas.height;
    const side = Math.floor(Math.random() * 4);
    const x = side === 0 ? -20 : side === 1 ? W + 20 : Math.random() * W;
    const y = side === 2 ? -20 : side === 3 ? H + 20 : Math.random() * H;
    const roll = Math.random();
    const late = g.timeLeft < 10;
    const r = roll < 0.62 ? 10 + Math.random() * 5 : roll < 0.9 ? 16 + Math.random() * 6 : 26 + Math.random() * 6;
    const color = r < 15 ? '#22D3EE' : r < 23 ? '#F97316' : '#A855F7';
    const hp = Math.round((r * 1.4) * (late ? 1.2 : 1));
    g.enemies.push({ x, y, r, color, hp, maxHp: hp, speed: (late ? 1.55 : 1.15) + Math.random() * 0.6 });
  }

  function killHordeEnemy(g, idx, swallowed = false) {
    const e = g.enemies[idx];
    if (!e) return;
    g.score += Math.round(e.r * (swallowed ? 3 : 2));
    if (swallowed) g.swallowed += 1;
    const gemDrops = e.r > 22 ? 3 : 1;
    for (let k = 0; k < gemDrops; k++) {
      g.gems.push({
        x: e.x + (Math.random() - 0.5) * 14,
        y: e.y + (Math.random() - 0.5) * 14,
        c: e.r > 22 ? '#FACC15' : '#38BDF8',
        magnetized: false
      });
    }
    g.fx.push({ type: 'ring', x: e.x, y: e.y, r: e.r, maxR: e.r * 2.2, c: e.color, life: 1 });
    g.enemies.splice(idx, 1);
  }

  function stepHordeLoop(now) {
    if (!hordeGame || !hordeGame.running) return;
    const g = hordeGame;
    const dt = Math.min(0.05, (now - g.lastTs) / 1000);
    g.lastTs = now;

    if (!g.paused) {
      if (!g.finishing) {
        g.timeLeft = Math.max(0, g.timeLeft - dt);
        if (g.timeLeft === 0) endHordeMatch();
      }

      const p = g.player;
      const moveSpeed = p.speed * (1 + g.weapons.magnet * 0.18);
      const dx = g.mouse.x - p.x;
      const dy = g.mouse.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 4) {
        p.x += (dx / dist) * Math.min(dist, moveSpeed);
        p.y += (dy / dist) * Math.min(dist, moveSpeed);
      }
      p.x = Math.max(p.r, Math.min(hordeCanvas.width - p.r, p.x));
      p.y = Math.max(p.r, Math.min(hordeCanvas.height - p.r, p.y));
      p.invuln = Math.max(0, p.invuln - dt);

      if (!g.finishing) {
        g.timers.spawn -= dt;
        if (g.timers.spawn <= 0) {
          g.timers.spawn = g.timeLeft < 9 ? 0.16 : 0.34;
          if (g.enemies.length < 48) spawnHordeEnemy(g);
        }
      }

      p.orbitAngle += dt * (3.2 + g.weapons.orbitals * 0.6);
      const bladeCount = 1 + g.weapons.orbitals * 2;
      const orbitDist = p.r + 24;
      const blades = Array.from({ length: bladeCount }, (_, i) => {
        const a = p.orbitAngle + (i * Math.PI * 2) / bladeCount;
        return { x: p.x + Math.cos(a) * orbitDist, y: p.y + Math.sin(a) * orbitDist };
      });

      if (g.weapons.lightning > 0 && !g.finishing) {
        g.timers.lightning -= dt;
        if (g.timers.lightning <= 0 && g.enemies.length > 0) {
          g.timers.lightning = Math.max(0.45, 0.9 - g.weapons.lightning * 0.12);
          const targets = [...g.enemies].sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, 1 + g.weapons.lightning);
          targets.forEach((target) => {
            target.hp -= Math.round(28 * g.powerMult);
            g.fx.push({ type: 'bolt', x1: p.x, y1: p.y, x2: target.x, y2: target.y, life: 1 });
          });
        }
      }

      if (g.weapons.nova > 0 && !g.finishing) {
        g.timers.nova -= dt;
        if (g.timers.nova <= 0) {
          g.timers.nova = Math.max(0.95, 1.7 - g.weapons.nova * 0.2);
          const novaR = 95 + g.weapons.nova * 25;
          g.fx.push({ type: 'ring', x: p.x, y: p.y, r: p.r, maxR: novaR, c: '#EC4899', life: 1 });
          g.enemies.forEach((e) => {
            if (Math.hypot(e.x - p.x, e.y - p.y) <= novaR + e.r) e.hp -= Math.round(22 * g.powerMult);
          });
        }
      }

      for (let i = g.enemies.length - 1; i >= 0; i--) {
        const e = g.enemies[i];
        const ex = p.x - e.x;
        const ey = p.y - e.y;
        const ed = Math.max(1, Math.hypot(ex, ey));
        e.x += (ex / ed) * e.speed;
        e.y += (ey / ed) * e.speed;

        for (const bl of blades) {
          if (Math.hypot(bl.x - e.x, bl.y - e.y) < e.r + 10) e.hp -= Math.round(16 * g.powerMult * dt * 12);
        }
        if (e.hp <= 0) { killHordeEnemy(g, i, false); continue; }

        if (ed < p.r + e.r) {
          if (e.r < p.r * 0.85) {
            p.r = Math.min(54, p.r + 0.55);
            killHordeEnemy(g, i, true);
          } else if (p.invuln <= 0) {
            p.invuln = 0.75;
            p.r = Math.max(16, p.r - 1.5);
            e.x -= (ex / ed) * 26;
            e.y -= (ey / ed) * 26;
          }
        }
      }

      const pullRadius = 90 + p.r + g.weapons.magnet * 90;
      for (let i = g.gems.length - 1; i >= 0; i--) {
        const gm = g.gems[i];
        const gx = p.x - gm.x;
        const gy = p.y - gm.y;
        const gd = Math.hypot(gx, gy);
        if (gd < pullRadius) gm.magnetized = true;
        if (gm.magnetized) {
          if (gd < p.r + 8) {
            g.gemsCount += 1;
            g.score += 15;
            p.r = Math.min(54, p.r + 0.16);
            playGemPickupTone();
            g.gems.splice(i, 1);
            if (!g.finishing && g.upgradesTaken < 2 && g.gemsCount >= g.nextUpgradeAt) {
              g.upgradesTaken += 1;
              g.nextUpgradeAt = 32;
              showHordeUpgrades();
            }
            continue;
          }
          gm.x += (gx / gd) * 11;
          gm.y += (gy / gd) * 11;
        }
      }

      g.fx = g.fx.filter((f) => (f.life -= dt * 3.5) > 0);
      updateHordeHud();
    }

    const tierColors = getPaletteTier(getActiveTierIndex()).colors;
    hCtx.clearRect(0, 0, hordeCanvas.width, hordeCanvas.height);
    hCtx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
    hCtx.lineWidth = 1;
    for (let x = 0; x < hordeCanvas.width; x += 44) { hCtx.beginPath(); hCtx.moveTo(x, 0); hCtx.lineTo(x, hordeCanvas.height); hCtx.stroke(); }
    for (let y = 0; y < hordeCanvas.height; y += 44) { hCtx.beginPath(); hCtx.moveTo(0, y); hCtx.lineTo(hordeCanvas.width, y); hCtx.stroke(); }

    for (const gm of g.gems) {
      hCtx.save();
      hCtx.fillStyle = gm.c;
      hCtx.shadowColor = gm.c;
      hCtx.shadowBlur = 10;
      hCtx.beginPath();
      hCtx.moveTo(gm.x, gm.y - 6);
      hCtx.lineTo(gm.x + 5, gm.y);
      hCtx.lineTo(gm.x, gm.y + 6);
      hCtx.lineTo(gm.x - 5, gm.y);
      hCtx.closePath();
      hCtx.fill();
      hCtx.restore();
    }

    for (const e of g.enemies) {
      hCtx.save();
      hCtx.fillStyle = e.color;
      hCtx.shadowColor = e.color;
      hCtx.shadowBlur = 10;
      hCtx.beginPath();
      hCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      hCtx.fill();
      if (e.r < g.player.r * 0.85) {
        hCtx.strokeStyle = '#FFFFFF';
        hCtx.lineWidth = 1.5;
        hCtx.stroke();
      }
      hCtx.restore();
    }

    for (const f of g.fx) {
      hCtx.save();
      hCtx.globalAlpha = Math.max(0, f.life);
      if (f.type === 'ring') {
        const curR = f.r + (f.maxR - f.r) * (1 - f.life);
        hCtx.strokeStyle = f.c;
        hCtx.lineWidth = 3;
        hCtx.beginPath();
        hCtx.arc(f.x, f.y, curR, 0, Math.PI * 2);
        hCtx.stroke();
      } else if (f.type === 'bolt') {
        hCtx.strokeStyle = '#FDE047';
        hCtx.shadowColor = '#22D3EE';
        hCtx.shadowBlur = 12;
        hCtx.lineWidth = 3;
        hCtx.beginPath();
        hCtx.moveTo(f.x1, f.y1);
        hCtx.lineTo((f.x1 + f.x2) / 2 + (Math.random() - 0.5) * 20, (f.y1 + f.y2) / 2 + (Math.random() - 0.5) * 20);
        hCtx.lineTo(f.x2, f.y2);
        hCtx.stroke();
      }
      hCtx.restore();
    }

    const bladeCount = 1 + g.weapons.orbitals * 2;
    const orbitDist = g.player.r + 24;
    for (let i = 0; i < bladeCount; i++) {
      const a = g.player.orbitAngle + (i * Math.PI * 2) / bladeCount;
      const bx = g.player.x + Math.cos(a) * orbitDist;
      const by = g.player.y + Math.sin(a) * orbitDist;
      hCtx.save();
      hCtx.fillStyle = '#FDE047';
      hCtx.shadowColor = '#22D3EE';
      hCtx.shadowBlur = 12;
      hCtx.font = 'bold 16px Bungee, sans-serif';
      hCtx.textAlign = 'center';
      hCtx.textBaseline = 'middle';
      hCtx.fillText('✦', bx, by);
      hCtx.restore();
    }

    const p = g.player;
    hCtx.save();
    if (p.invuln > 0 && Math.floor(now / 80) % 2 === 0) hCtx.globalAlpha = 0.45;
    const grad = hCtx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 4, p.x, p.y, p.r);
    grad.addColorStop(0, tierColors[2]);
    grad.addColorStop(1, tierColors[0]);
    hCtx.fillStyle = grad;
    hCtx.shadowColor = tierColors[1];
    hCtx.shadowBlur = 18;
    hCtx.beginPath();
    hCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    hCtx.fill();
    hCtx.strokeStyle = '#FFFFFF';
    hCtx.lineWidth = 2.5;
    hCtx.stroke();
    hCtx.fillStyle = '#0F172A';
    hCtx.beginPath();
    hCtx.arc(p.x - p.r * 0.25, p.y - p.r * 0.1, Math.max(2.5, p.r * 0.12), 0, Math.PI * 2);
    hCtx.arc(p.x + p.r * 0.25, p.y - p.r * 0.1, Math.max(2.5, p.r * 0.12), 0, Math.PI * 2);
    hCtx.fill();
    hCtx.restore();

    hordeRaf = requestAnimationFrame(stepHordeLoop);
  }

  function startHordeMatch() {
    cancelAnimationFrame(hordeRaf);
    $('#hordeUpgradeOverlay').hidden = true;
    $('#hordeResultOverlay').hidden = true;
    hordeGame = createHordeGame();
    hordeModal.hidden = false;
    updateHordeHud();
    hordeRaf = requestAnimationFrame(stepHordeLoop);
    playSfx('missao');
  }

  function closeHordeMatch() {
    cancelAnimationFrame(hordeRaf);
    if (hordeGame) hordeGame.running = false;
    hordeGame = null;
    hordeModal.hidden = true;
  }

  $('#startHordeBtn').addEventListener('click', startHordeMatch);
  $('#hordeReplayBtn').addEventListener('click', startHordeMatch);
  $('#hordeQuitBtn').addEventListener('click', closeHordeMatch);
  $('#hordeDoneBtn').addEventListener('click', closeHordeMatch);

  const updateHordePointer = (e) => {
    if (!hordeGame) return;
    const r = hordeCanvas.getBoundingClientRect();
    hordeGame.mouse.x = ((e.clientX - r.left) / r.width) * hordeCanvas.width;
    hordeGame.mouse.y = ((e.clientY - r.top) / r.height) * hordeCanvas.height;
  };
  hordeCanvas.addEventListener('pointerdown', updateHordePointer, { passive: true });
  hordeCanvas.addEventListener('pointermove', updateHordePointer, { passive: true });

  $('#hordeUpgradeGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-weapon]');
    if (!btn || !hordeGame) return;
    const key = btn.dataset.weapon;
    hordeGame.weapons[key] += 1;
    if (key === 'magnet') hordeGame.gems.forEach((gm) => { gm.magnetized = true; });
    $('#hordeUpgradeOverlay').hidden = true;
    hordeGame.paused = false;
    hordeGame.lastTs = performance.now();
    playGemPickupTone();
  });

  render();
})();
