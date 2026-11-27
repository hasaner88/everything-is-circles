// Shared gesture layer for every canvas/3D view.
//  - Wheel zoom only after the view is "engaged" (clicked/tapped/focused) or with Ctrl/⌘,
//    so that scrolling the page never gets trapped by an instrument.
//  - Drag pans (2D) — 3D views use OrbitControls but share the same engage + reset logic.
//  - Two-finger pinch zooms, double-click / double-tap resets, Reset view button resets.
//  - Keyboard when focused: arrows pan, + / − zoom, 0 resets.
import { t } from './i18n.js';
import { state } from './settings.js';

/** Adds the "click first, then wheel" behaviour and the hint bubble to a view element. */
export function makeEngageable(el, { hintKey = 'view.engageHint', onEngageChange } = {}) {
  let engaged = false;
  let hintTimer = 0;
  const host = el.closest('.stage') || el.parentElement;
  const notice = document.createElement('div');
  notice.className = 'stage__notice';
  notice.setAttribute('aria-hidden', 'true');
  host.appendChild(notice);

  const set = (v) => {
    if (engaged === v) return;
    engaged = v;
    el.toggleAttribute('data-engaged', v);
    onEngageChange?.(v);
  };
  const hint = () => {
    notice.textContent = t(hintKey);
    notice.classList.add('is-on');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => notice.classList.remove('is-on'), 1400);
  };

  el.addEventListener('pointerdown', () => set(true));
  el.addEventListener('focus', () => set(true));
  el.addEventListener('blur', () => set(false));
  el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') set(false); });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); el.blur(); } });

  return {
    get engaged() { return engaged; },
    /** Returns true when this wheel event should zoom the view. */
    accepts(e) {
      if (engaged || e.ctrlKey || e.metaKey) return true;
      hint();
      return false;
    },
  };
}

/** 2D pan/zoom controller. Consumers read view.x, view.y (CSS px) and view.zoom. */
export class ViewControls {
  constructor(el, { minZoom = 0.5, maxZoom = 6, pan = true, onChange = () => {}, resetButton = null } = {}) {
    this.el = el;
    this.opts = { minZoom, maxZoom, pan };
    this.onChange = onChange;
    this.x = 0; this.y = 0; this.zoom = 1;
    this.pointers = new Map();
    this.gesture = null;
    this.dragEnabled = pan;
    this.engage = makeEngageable(el);
    if (!el.hasAttribute('tabindex')) el.tabIndex = 0;

    el.addEventListener('wheel', (e) => this.#wheel(e), { passive: false });
    el.addEventListener('pointerdown', (e) => this.#down(e));
    el.addEventListener('pointermove', (e) => this.#move(e));
    el.addEventListener('pointerup', (e) => this.#up(e));
    el.addEventListener('pointercancel', (e) => this.#up(e));
    el.addEventListener('dblclick', (e) => { e.preventDefault(); this.reset(); });
    el.addEventListener('keydown', (e) => this.#key(e));
    resetButton?.addEventListener('click', () => this.reset());
  }

  get isDefault() { return this.x === 0 && this.y === 0 && this.zoom === 1; }

  zoomAt(factor, cx, cy) {
    const z = clamp(this.zoom * factor, this.opts.minZoom, this.opts.maxZoom);
    const f = z / this.zoom;
    // keep the point under the cursor fixed (cx, cy relative to element centre)
    this.x = cx - (cx - this.x) * f;
    this.y = cy - (cy - this.y) * f;
    this.zoom = z;
    this.onChange(this);
  }

  reset() {
    const from = { x: this.x, y: this.y, zoom: this.zoom };
    if (state.reducedMotion || this.isDefault) {
      this.x = 0; this.y = 0; this.zoom = 1; this.onChange(this); return;
    }
    const start = performance.now(), dur = 420;
    const step = (now) => {
      const k = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      this.x = from.x * (1 - e); this.y = from.y * (1 - e);
      this.zoom = from.zoom + (1 - from.zoom) * e;
      this.onChange(this);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  #local(e) {
    const r = this.el.getBoundingClientRect();
    return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
  }

  #wheel(e) {
    if (!this.engage.accepts(e)) return;
    e.preventDefault();
    const p = this.#local(e);
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    this.zoomAt(Math.exp(-dy * 0.0015), p.x, p.y);
  }

  #down(e) {
    if (this.pointers.size >= 2) return;           // ignore third finger
    this.pointers.set(e.pointerId, this.#local(e));
    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      this.gesture = { type: 'pinch', dist: dist(a, b), mid: mid(a, b) };
    } else if (this.dragEnabled && (e.pointerType !== 'mouse' || e.button === 0 || e.button === 1 || e.button === 2)) {
      this.gesture = { type: 'pan', last: this.pointers.get(e.pointerId) };
      this.el.setPointerCapture?.(e.pointerId);
    }
  }

  #move(e) {
    if (!this.pointers.has(e.pointerId)) return;
    const p = this.#local(e);
    this.pointers.set(e.pointerId, p);
    if (this.gesture?.type === 'pinch' && this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      const d = dist(a, b), m = mid(a, b);
      this.x += m.x - this.gesture.mid.x; this.y += m.y - this.gesture.mid.y;
      this.zoomAt(d / this.gesture.dist, m.x, m.y);
      this.gesture.dist = d; this.gesture.mid = m;
    } else if (this.gesture?.type === 'pan') {
      this.x += p.x - this.gesture.last.x; this.y += p.y - this.gesture.last.y;
      this.gesture.last = p;
      this.onChange(this);
    }
  }

  #up(e) {
    this.pointers.delete(e.pointerId);
    if (this.pointers.size === 1 && this.dragEnabled) {
      this.gesture = { type: 'pan', last: [...this.pointers.values()][0] };
    } else if (this.pointers.size === 0) this.gesture = null;
  }

  #key(e) {
    const step = 24;
    const map = {
      ArrowLeft: () => { this.x += step; }, ArrowRight: () => { this.x -= step; },
      ArrowUp: () => { this.y += step; }, ArrowDown: () => { this.y -= step; },
      '+': () => this.zoomAt(1.2, 0, 0), '=': () => this.zoomAt(1.2, 0, 0),
      '-': () => this.zoomAt(1 / 1.2, 0, 0), _: () => this.zoomAt(1 / 1.2, 0, 0),
      '0': () => this.reset(),
    };
    const fn = map[e.key];
    if (!fn) return;
    e.preventDefault();
    fn();
    this.onChange(this);
  }
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) || 1;
const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
