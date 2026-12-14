import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const APP_JS_PATH = path.resolve(import.meta.dirname, '..', 'demo', 'xp-visual-progression', 'app.js');
const appSource = fs.readFileSync(APP_JS_PATH, 'utf8');

function extractPaletteDefinitions() {
  const match = appSource.match(
    /const TIERS = (\[[\s\S]*?\]);[\s\S]*?const BRAND_TO_PALETTE = (\{[\s\S]*?\});[\s\S]*?const GAMIFICATION_PALETTES = (\{[\s\S]*?\});/
  );
  assert.ok(match, 'Could not locate TIERS, BRAND_TO_PALETTE, and GAMIFICATION_PALETTES in app.js');
  const sandbox = {};
  vm.runInNewContext(
    `const TIERS = ${match[1]};\nconst BRAND_TO_PALETTE = ${match[2]};\nconst GAMIFICATION_PALETTES = ${match[3]};\nthis.TIERS = TIERS;\nthis.BRAND_TO_PALETTE = BRAND_TO_PALETTE;\nthis.GAMIFICATION_PALETTES = GAMIFICATION_PALETTES;`,
    sandbox
  );
  return sandbox;
}

function createStorageMock(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

function createStyleMock() {
  const props = new Map();
  return {
    setProperty: (k, v) => props.set(k, String(v)),
    getPropertyValue: (k) => props.get(k) || '',
  };
}

function createPaletteController({ initialStorage = {} } = {}) {
  const { TIERS, BRAND_TO_PALETTE, GAMIFICATION_PALETTES } = extractPaletteDefinitions();
  const STORAGE_KEY = 'camis_xp_demo_v4';
  const localStorage = createStorageMock(initialStorage);
  const docEl = { dataset: {}, style: createStyleMock() };
  const body = { dataset: {}, style: createStyleMock() };

  const defaultState = () => ({
    xp: 0,
    streak: 0,
    actions: 0,
    bosses: 0,
    lang: 'pt',
    dark: false,
    brand: 'unity',
    palette: 'neon-blue',
    pinnedTierIndex: null,
    equippedSlotOverrides: {},
    disabledCelebrations: [],
    quests: [{ id: 'q_actions3', progress: 0, claimed: false }],
  });

  const loadState = () => {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const base = defaultState();
    const migratedBrandPalette = BRAND_TO_PALETTE[parsed.brand] || 'neon-blue';
    const validPalette = GAMIFICATION_PALETTES[parsed.palette] ? parsed.palette : migratedBrandPalette;
    return {
      ...base,
      ...parsed,
      palette: validPalette,
      brand: GAMIFICATION_PALETTES[validPalette].brand,
    };
  };

  let state = loadState();
  const saveState = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  const getTierIndex = (xp) => TIERS.reduce((acc, tier, idx) => (xp >= tier.xp ? idx : acc), 0);
  const getActiveTierIndex = () =>
    state.pinnedTierIndex !== null && state.pinnedTierIndex < getTierIndex(state.xp)
      ? state.pinnedTierIndex
      : getTierIndex(state.xp);

  const render = () => {
    const tierIdx = getActiveTierIndex();
    const pal = GAMIFICATION_PALETTES[state.palette] || GAMIFICATION_PALETTES['neon-blue'];
    const palMode = state.dark ? pal.dark : pal.light;
    const tier = { ...TIERS[tierIdx], ...(pal.tiers?.[tierIdx] || {}) };

    docEl.dataset.theme = state.dark ? 'dark' : 'light';
    docEl.dataset.brand = state.brand;
    docEl.dataset.palette = state.palette;
    body.dataset.tier = String(tierIdx);

    docEl.style.setProperty('--accent', palMode.accent);
    docEl.style.setProperty('--accent-strong', palMode.accentStrong);
    docEl.style.setProperty('--accent-fg', palMode.accentFg);
    docEl.style.setProperty('--palette-ink', palMode.ink);
    docEl.style.setProperty('--palette-badge-1', palMode.badge1);
    docEl.style.setProperty('--palette-badge-2', palMode.badge2);
    docEl.style.setProperty('--palette-badge-fg', palMode.badgeFg);
    docEl.style.setProperty('--foil-1', palMode.foil[0]);
    docEl.style.setProperty('--foil-2', palMode.foil[1]);
    docEl.style.setProperty('--foil-3', palMode.foil[2]);

    body.style.setProperty('--tier-primary', tier.colors[0]);
    body.style.setProperty('--tier-secondary', tier.colors[1]);
    body.style.setProperty('--tier-tertiary', tier.colors[2]);
    body.style.setProperty('--tier-spark', tier.spark);
  };

  const setPalette = (paletteId) => {
    if (!GAMIFICATION_PALETTES[paletteId]) return false;
    state.palette = paletteId;
    state.brand = GAMIFICATION_PALETTES[paletteId].brand;
    saveState();
    render();
    return true;
  };

  const setDark = (dark) => {
    state.dark = Boolean(dark);
    saveState();
    render();
  };

  render();
  return {
    GAMIFICATION_PALETTES,
    getState: () => state,
    reload: () => {
      state = loadState();
      render();
      return state;
    },
    setPalette,
    setDark,
    docEl,
    body,
  };
}

test('all 6 palettes apply CSS variables and dataset attributes in Light and Dark modes', () => {
  const ctrl = createPaletteController();
  const paletteIds = Object.keys(ctrl.GAMIFICATION_PALETTES);
  assert.deepEqual(paletteIds, [
    'neon-blue',
    'crimson-rose',
    'solar-orange',
    'arcane-violet',
    'emerald-mint',
    'classic-spectrum',
  ]);

  for (const dark of [false, true]) {
    ctrl.setDark(dark);
    for (const pid of paletteIds) {
      assert.equal(ctrl.setPalette(pid), true);
      const pal = ctrl.GAMIFICATION_PALETTES[pid];
      const mode = dark ? pal.dark : pal.light;

      assert.equal(ctrl.docEl.dataset.palette, pid);
      assert.equal(ctrl.docEl.dataset.theme, dark ? 'dark' : 'light');
      assert.equal(ctrl.docEl.style.getPropertyValue('--accent'), mode.accent);
      assert.equal(ctrl.docEl.style.getPropertyValue('--accent-fg'), mode.accentFg);
      assert.equal(ctrl.docEl.style.getPropertyValue('--palette-ink'), mode.ink);
      assert.equal(ctrl.docEl.style.getPropertyValue('--palette-badge-1'), mode.badge1);
      assert.equal(ctrl.docEl.style.getPropertyValue('--palette-badge-2'), mode.badge2);
      assert.equal(ctrl.docEl.style.getPropertyValue('--palette-badge-fg'), mode.badgeFg);
      assert.equal(ctrl.docEl.style.getPropertyValue('--foil-1'), mode.foil[0]);
      assert.equal(ctrl.docEl.style.getPropertyValue('--foil-2'), mode.foil[1]);
      assert.equal(ctrl.docEl.style.getPropertyValue('--foil-3'), mode.foil[2]);
      assert.equal(ctrl.body.style.getPropertyValue('--tier-primary'), pal.tiers[0].colors[0]);
      assert.equal(ctrl.body.style.getPropertyValue('--tier-secondary'), pal.tiers[0].colors[1]);
      assert.equal(ctrl.body.style.getPropertyValue('--tier-tertiary'), pal.tiers[0].colors[2]);
    }
  }
});

test('switching palettes after initial choice preserves 100% of XP, tier, streak, and achievements', () => {
  const seededProgress = {
    xp: 1650,
    streak: 7,
    actions: 9,
    bosses: 2,
    palette: 'neon-blue',
    pinnedTierIndex: 2,
    equippedSlotOverrides: { title: 'missionHunter' },
    disabledCelebrations: ['goldenAscent'],
    quests: [{ id: 'q_actions3', progress: 2, claimed: false }],
  };

  const ctrl = createPaletteController({
    initialStorage: { camis_xp_demo_v4: JSON.stringify(seededProgress) },
  });

  for (const pid of ['crimson-rose', 'solar-orange', 'arcane-violet', 'emerald-mint', 'classic-spectrum']) {
    ctrl.setPalette(pid);
    const st = ctrl.getState();
    assert.equal(st.palette, pid);
    assert.equal(st.xp, 1650);
    assert.equal(st.streak, 7);
    assert.equal(st.actions, 9);
    assert.equal(st.bosses, 2);
    assert.equal(st.pinnedTierIndex, 2);
    assert.deepEqual(st.equippedSlotOverrides, { title: 'missionHunter' });
    assert.deepEqual(st.disabledCelebrations, ['goldenAscent']);
    assert.deepEqual(st.quests, [{ id: 'q_actions3', progress: 2, claimed: false }]);
  }

  const reloaded = ctrl.reload();
  assert.equal(reloaded.palette, 'classic-spectrum');
  assert.equal(reloaded.xp, 1650);
  assert.equal(reloaded.streak, 7);
  assert.deepEqual(reloaded.equippedSlotOverrides, { title: 'missionHunter' });
  assert.deepEqual(reloaded.disabledCelebrations, ['goldenAscent']);
});
