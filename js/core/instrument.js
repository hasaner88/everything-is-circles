// Building blocks shared by the 2D instruments (chapters II–VII):
// a crisp auto-sizing canvas, labelled sliders, segmented choices, toggle buttons,
// a stage bar with Reset view, and KaTeX rendering with highlightable terms.
import { t, num, apply } from './i18n.js';
import { on } from './settings.js';
import { infoButton } from './tooltips.js';

let uid = 0;
const el = (tag, cls, attrs = {}) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};

/** Colours read once from the CSS tokens so canvases match the page. */
export function palette() {
  const s = getComputedStyle(document.documentElement);
  const v = (n) => s.getPropertyValue(n).trim();
  return {
    enamel: v('--enamel'), deep: v('--enamel-deep'), brass: v('--brass'), verdigris: v('--verdigris'),
    ivory: v('--ivory'), garnet: v('--garnet'),
    ivory2: 'rgba(230,232,224,0.74)', ivory3: 'rgba(230,232,224,0.44)', hair: 'rgba(230,232,224,0.16)',
    brassDim: 'rgba(203,164,94,0.45)', brassFaint: 'rgba(203,164,94,0.22)', verdigrisDim: 'rgba(98,168,151,0.35)',
  };
}

/**
 * The instrument frame inside a .plate__well:
 *   .inst  ├ .inst__view (canvas + stage bar with Reset view)
 *          └ .inst__panel (formula, controls)
 */
export function frame(well, { labelKey, wide = false } = {}) {
  const root = el('div', 'inst' + (wide ? ' inst--wide' : ''));
  const view = el('figure', 'inst__view stage');
  const canvas = el('canvas', 'instrument-canvas', { tabindex: '0', role: 'img' });
  if (labelKey) canvas.setAttribute('data-i18n-attr', `aria-label:${labelKey}`);
  const bar = el('figcaption', 'stage__bar');
  const hint = el('span', 'stage__hint');
  const buttons = el('span', 'stage__buttons');
  bar.append(hint, buttons);
  view.append(canvas, bar);
  const panel = el('div', 'inst__panel');
  root.append(view, panel);
  well.replaceChildren(root);
  well.classList.add('is-built');
  return { root, view, canvas, bar, hint, buttons, panel };
}

/** Keeps a canvas's backing store matched to its CSS size (DPR capped at 2). */
export function autoCanvas(canvas, onResize) {
  const ctx = canvas.getContext('2d');
  const size = { w: 1, h: 1, dpr: 1 };
  const ro = new ResizeObserver(() => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (w === size.w && h === size.h && dpr === size.dpr) return;
    Object.assign(size, { w, h, dpr });
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    onResize?.(size);
  });
  ro.observe(canvas);
  return { ctx, size };
}

/** Labelled range slider. format(v) → display string. */
export function slider({ key, min, max, step, value, format = (v) => num(v), info, unitKey }) {
  const id = `ctl-${++uid}`;
  const wrap = el('div', 'control');
  const row = el('div', 'control__row');
  const name = el('label', 'control__name', { for: id, 'data-i18n': key });
  row.append(name);
  if (info) row.append(infoButton(info));
  const out = el('output', 'control__value', { for: id });
  row.append(out);
  const input = el('input', 'range', { id, type: 'range', min, max, step, value });
  wrap.append(row, input);
  const listeners = new Set();
  const paint = () => {
    const v = Number(input.value);
    input.style.setProperty('--p', `${((v - min) / (max - min)) * 100}%`);
    out.textContent = format(v) + (unitKey ? ' ' + t(unitKey) : '');
    input.setAttribute('aria-valuetext', out.textContent);
  };
  input.addEventListener('input', () => { paint(); listeners.forEach((fn) => fn(Number(input.value))); });
  on('langchange', paint);
  paint();
  return {
    el: wrap, input,
    get value() { return Number(input.value); },
    set(v, silent = false) { input.value = v; paint(); if (!silent) listeners.forEach((fn) => fn(Number(input.value))); },
    onInput(fn) { listeners.add(fn); return this; },
    refresh: paint,
  };
}

/** Segmented single choice. options: [{value, key}] */
export function segmented({ labelKey, options, value, onChange }) {
  const wrap = el('div', 'control control--seg');
  const label = el('span', 'control__name', { id: `seg-${++uid}`, 'data-i18n': labelKey });
  const group = el('div', 'seg', { role: 'group', 'aria-labelledby': label.id });
  const buttons = options.map((o) => {
    const b = el('button', '', { type: 'button', 'data-i18n': o.key, 'aria-pressed': String(o.value === value) });
    b.addEventListener('click', () => api.set(o.value));
    group.append(b);
    return b;
  });
  wrap.append(label, group);
  const api = {
    el: wrap, value,
    set(v, silent = false) {
      api.value = v;
      options.forEach((o, i) => buttons[i].setAttribute('aria-pressed', String(o.value === v)));
      if (!silent) onChange?.(v);
    },
  };
  return api;
}

/**
 * A quiet on/off button.
 *  - With only `key` it is a real toggle (aria-pressed), e.g. "Show each circle's wave".
 *  - With `keyOn` it is an action button whose label names the next action
 *    (Play ↔ Pause); it then has no aria-pressed, so the label and state never disagree.
 */
export function toggle({ key, pressed = false, onChange, keyOn }) {
  let on_ = pressed;
  const b = el('button', 'btn btn--quiet', { type: 'button' });
  const paint = () => {
    if (keyOn) b.textContent = t(on_ ? keyOn : key);
    else { b.textContent = t(key); b.setAttribute('aria-pressed', String(on_)); }
  };
  b.addEventListener('click', () => { on_ = !on_; paint(); onChange?.(on_); });
  on('langchange', paint);
  paint();
  return {
    el: b,
    get pressed() { return on_; },
    set(v) { on_ = v; paint(); },
  };
}

export function button({ key, cls = 'btn btn--quiet', onClick }) {
  const b = el('button', cls, { type: 'button', 'data-i18n': key });
  b.textContent = t(key);
  b.addEventListener('click', onClick);
  return b;
}

/** Renders TeX with KaTeX. \htmlClass{t-x}{…} marks a term that can be lit. */
export function tex(target, src, { display = true } = {}) {
  if (!window.katex) { target.textContent = src; return; }
  window.katex.render(src, target, { displayMode: display, throwOnError: false, trust: true, strict: 'ignore', output: 'htmlAndMathml' });
}

/** Lights one term of a formula for a moment (the term the moved slider changes). */
export function lighter(formulaEl) {
  let timer = 0;
  return (name) => {
    formulaEl.dataset.lit = name;
    clearTimeout(timer);
    timer = setTimeout(() => { delete formulaEl.dataset.lit; }, 1400);
  };
}

export { el, apply };
