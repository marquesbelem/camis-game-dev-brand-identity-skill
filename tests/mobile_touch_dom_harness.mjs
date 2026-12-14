import test from 'node:test';
import assert from 'node:assert/strict';

function createClassList(el) {
  const set = new Set();
  return {
    add: (...cls) => cls.forEach((c) => set.add(c)),
    remove: (...cls) => cls.forEach((c) => set.delete(c)),
    contains: (c) => set.has(c),
    toggle: (c, force) => (force === undefined ? (set.has(c) ? (set.delete(c), false) : (set.add(c), true)) : (force ? (set.add(c), true) : (set.delete(c), false))),
  };
}

function createElement(tag, classes = [], rect = { left: 0, top: 0, width: 120, height: 48 }) {
  const attrs = new Map();
  const children = [];
  const styleProps = new Map();
  const listeners = new Map();

  const el = {
    tagName: tag.toUpperCase(),
    classList: createClassList(null),
    children,
    parentElement: null,
    disabled: false,
    style: {
      setProperty: (k, v) => styleProps.set(k, v),
      getPropertyValue: (k) => styleProps.get(k) || '',
      set width(v) { styleProps.set('width', v); },
      get width() { return styleProps.get('width') || ''; },
      set height(v) { styleProps.set('height', v); },
      get height() { return styleProps.get('height') || ''; },
      set left(v) { styleProps.set('left', v); },
      get left() { return styleProps.get('left') || ''; },
      set top(v) { styleProps.set('top', v); },
      get top() { return styleProps.get('top') || ''; },
    },
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    removeAttribute: (k) => attrs.delete(k),
    getBoundingClientRect: () => rect,
    appendChild(child) {
      child.parentElement = el;
      children.push(child);
      return child;
    },
    remove() {
      if (!el.parentElement) return;
      const idx = el.parentElement.children.indexOf(el);
      if (idx >= 0) el.parentElement.children.splice(idx, 1);
      el.parentElement = null;
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatchEvent(evt) {
      for (const fn of listeners.get(evt.type) || []) fn(evt);
    },
    matches(sel) {
      const tokens = sel.split(',').map((s) => s.trim());
      return tokens.some((tok) => {
        if (tok === 'select') return el.tagName === 'SELECT';
        if (tok.startsWith('.')) {
          const base = tok.slice(1).split(':')[0];
          return el.classList.contains(base);
        }
        return false;
      });
    },
    closest(sel) {
      let cur = el;
      while (cur) {
        if (cur.matches(sel)) return cur;
        cur = cur.parentElement;
      }
      return null;
    },
  };
  classes.forEach((c) => el.classList.add(c));
  return el;
}

function createHarness({ reducedMotion = false, cursorFx = true } = {}) {
  const windowListeners = new Map();
  const root = createElement('div', ['root']);

  const win = {
    addEventListener(type, fn) {
      if (!windowListeners.has(type)) windowListeners.set(type, []);
      windowListeners.get(type).push(fn);
    },
    dispatch(type, evt) {
      for (const fn of windowListeners.get(type) || []) fn({ ...evt, type });
    },
  };

  const doc = {
    createElement: (tag) => createElement(tag),
    querySelectorAll(sel) {
      const res = [];
      const walk = (node) => {
        for (const ch of node.children) {
          if (ch.matches(sel)) res.push(ch);
          walk(ch);
        }
      };
      walk(root);
      return res;
    },
  };

  // Mirror of the delegated touch state machine from app.js
  const TOUCH_INTERACTIVE_SELECTOR = '.btn-primary, .action-btn, .mystery-card, .avatar-frame';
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
    if (reducedMotion || el.matches(NO_RIPPLE_SELECTOR)) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const existing = doc.querySelectorAll('.camis-touch-ripple');
    if (existing.length >= 4) existing[0].remove();

    const size = Math.round(Math.min(260, Math.max(rect.width, rect.height) * 1.15));
    const ripple = doc.createElement('span');
    ripple.classList.add('camis-touch-ripple');
    ripple.setAttribute('aria-hidden', 'true');
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${Math.round(clientX - rect.left)}px`;
    ripple.style.top = `${Math.round(clientY - rect.top)}px`;
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 320);
  };

  win.addEventListener('pointerdown', (e) => {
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
      if (cursorFx && !reducedMotion) {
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
      startTime: performance.now(),
    };
  });

  win.addEventListener('pointermove', (e) => {
    if (!activeTouch || e.pointerId !== activeTouch.pointerId) return;
    if (Math.hypot(e.clientX - activeTouch.startX, e.clientY - activeTouch.startY) > DRAG_CANCEL_PX) {
      const { el, glowEl } = activeTouch;
      activeTouch = null;
      releasePressed(el, glowEl, true);
      clearGlow(glowEl);
    }
  });

  const handleRelease = (immediate) => (e) => {
    if (!activeTouch || (e.pointerId !== undefined && e.pointerId !== activeTouch.pointerId)) return;
    const { el, glowEl } = activeTouch;
    releasePressed(el, glowEl, immediate);
    activeTouch = null;
  };

  win.addEventListener('pointerup', handleRelease(false));
  win.addEventListener('pointercancel', handleRelease(true));
  win.addEventListener('blur', () => {
    if (!activeTouch) return;
    const { el, glowEl } = activeTouch;
    activeTouch = null;
    releasePressed(el, glowEl, true);
  });

  return { root, win, doc };
}

test('touch tap activates pressed state, sets spotlight coords, spawns ripple, and releases after hold', async () => {
  const { root, win, doc } = createHarness({ reducedMotion: false, cursorFx: true });
  const card = createElement('section', ['card'], { left: 10, top: 20, width: 320, height: 180 });
  const btn = createElement('button', ['btn-primary'], { left: 30, top: 60, width: 140, height: 48 });
  card.appendChild(btn);
  root.appendChild(card);

  win.dispatch('pointerdown', { isPrimary: true, pointerType: 'touch', pointerId: 1, clientX: 80, clientY: 84, target: btn });

  assert.equal(btn.classList.contains('is-touch-pressed'), true);
  assert.equal(btn.getAttribute('data-touch-pressed'), 'true');
  assert.equal(card.classList.contains('is-touch-glow'), true);
  assert.equal(card.style.getPropertyValue('--mx'), '70px');
  assert.equal(card.style.getPropertyValue('--my'), '64px');
  assert.equal(doc.querySelectorAll('.camis-touch-ripple').length, 1);

  win.dispatch('pointerup', { pointerId: 1, target: btn });
  assert.equal(btn.classList.contains('is-touch-pressed'), true, 'holds minimum ~90ms for fast tap');

  await new Promise((r) => setTimeout(r, 120));
  assert.equal(btn.classList.contains('is-touch-pressed'), false);
  assert.equal(btn.getAttribute('data-touch-pressed'), null);
});

test('scroll drag (>10px) and pointercancel immediately clear pressed and glow states', () => {
  const { root, win } = createHarness();
  const card = createElement('div', ['subcard', 'action-btn'], { left: 0, top: 0, width: 200, height: 90 });
  root.appendChild(card);

  win.dispatch('pointerdown', { isPrimary: true, pointerType: 'touch', pointerId: 2, clientX: 50, clientY: 50, target: card });
  assert.equal(card.classList.contains('is-touch-pressed'), true);
  assert.equal(card.classList.contains('is-touch-glow'), true);

  win.dispatch('pointermove', { pointerId: 2, clientX: 50, clientY: 66 });
  assert.equal(card.classList.contains('is-touch-pressed'), false);
  assert.equal(card.classList.contains('is-touch-glow'), false);

  win.dispatch('pointerdown', { isPrimary: true, pointerType: 'touch', pointerId: 3, clientX: 50, clientY: 50, target: card });
  assert.equal(card.classList.contains('is-touch-pressed'), true);
  win.dispatch('pointercancel', { pointerId: 3 });
  assert.equal(card.classList.contains('is-touch-pressed'), false);
});

test('rapid consecutive taps cap active ripples at 4 and never block click', () => {
  const { root, win, doc } = createHarness();
  const btn = createElement('button', ['btn-primary'], { left: 0, top: 0, width: 160, height: 48 });
  root.appendChild(btn);

  let clicks = 0;
  btn.addEventListener('click', () => { clicks += 1; });

  for (let i = 1; i <= 7; i++) {
    win.dispatch('pointerdown', { isPrimary: true, pointerType: 'touch', pointerId: i, clientX: 40, clientY: 20, target: btn });
    win.dispatch('pointerup', { pointerId: i, target: btn });
    btn.dispatchEvent({ type: 'click' });
  }

  assert.equal(clicks, 7);
  assert.ok(doc.querySelectorAll('.camis-touch-ripple').length <= 4);
});

test('prefers-reduced-motion disables ripples and glow while keeping instant non-animated pressed state', async () => {
  const { root, win, doc } = createHarness({ reducedMotion: true, cursorFx: true });
  const card = createElement('section', ['card'], { left: 0, top: 0, width: 300, height: 150 });
  const btn = createElement('button', ['btn-primary'], { left: 10, top: 10, width: 140, height: 48 });
  card.appendChild(btn);
  root.appendChild(card);

  win.dispatch('pointerdown', { isPrimary: true, pointerType: 'touch', pointerId: 4, clientX: 50, clientY: 30, target: btn });
  assert.equal(btn.classList.contains('is-touch-pressed'), true);
  assert.equal(card.classList.contains('is-touch-glow'), false);
  assert.equal(doc.querySelectorAll('.camis-touch-ripple').length, 0);

  win.dispatch('pointerup', { pointerId: 4, target: btn });
  await new Promise((r) => setTimeout(r, 110));
  assert.equal(btn.classList.contains('is-touch-pressed'), false);
});

test('3D mystery-card and avatar-frame do not receive ripple spans', () => {
  const { root, win, doc } = createHarness();
  const mystery = createElement('button', ['mystery-card'], { left: 0, top: 0, width: 180, height: 180 });
  const avatar = createElement('div', ['avatar-frame'], { left: 0, top: 200, width: 120, height: 120 });
  root.appendChild(mystery);
  root.appendChild(avatar);

  win.dispatch('pointerdown', { isPrimary: true, pointerType: 'touch', pointerId: 5, clientX: 40, clientY: 40, target: mystery });
  assert.equal(mystery.classList.contains('is-touch-pressed'), true);
  assert.equal(doc.querySelectorAll('.camis-touch-ripple').length, 0);

  win.dispatch('pointerdown', { isPrimary: true, pointerType: 'touch', pointerId: 6, clientX: 40, clientY: 240, target: avatar });
  assert.equal(avatar.classList.contains('is-touch-pressed'), true);
  assert.equal(doc.querySelectorAll('.camis-touch-ripple').length, 0);
});
