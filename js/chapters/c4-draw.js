// Chapter IV — draw anything.
// The drawing is resampled to N = 512 points along its length, transformed with the FFT,
// and redrawn by a chain of circles (one per frequency). The slider picks how many circles
// are used; "sort by size" chooses which ones: the largest (best for few circles) or the
// slowest (lowest frequencies first).
import { addTask } from '../core/loop.js';
import { ViewControls } from '../core/view-controls.js';
import { t, num } from '../core/i18n.js';
import { on, toast, state } from '../core/settings.js';
import { scrollToTarget } from '../core/motion.js';
import { ensureChapter } from '../core/chapters.js';
import { frame, autoCanvas, slider, segmented, toggle, button, tex, palette, el, apply } from '../core/instrument.js';
import { resampleClosed, circlesOf, byFrequency, curve, N } from '../math/dft-path.js';
import { PRESETS, normalise } from './presets.js';

const TAU = Math.PI * 2;
const LOOP = 10;            // seconds per loop at speed 1
const SPECTRUM_K = 48;      // spectrum shows k = −48 … 48

export function init(section) {
  const well = section.querySelector('.plate__well');
  const ui = frame(well, { labelKey: 'c4.canvasLabel', wide: true });
  const C = palette();
  let task = null;

  // ── state ──
  // on touch screens start in 'move' so a swipe over the board still scrolls the page
  let mode = state.coarse ? 'move' : 'draw';
  let source = null;          // normalised points of the current drawing
  let bySize = [], byFreq = [], recon = null;
  let stroke = null;          // points while the pointer is down
  let tt = 0;                 // loop position 0..1

  // ── panel ──
  const formula = el('div', 'formula formula--main');
  tex(formula, String.raw`\begin{aligned}X_k&=\frac1N\sum_{n=0}^{N-1}z_n\,e^{-2\pi i k n/N}\\[2pt]z(t)&\approx\sum_{k}X_k\,e^{2\pi i k t}\end{aligned}`);
  const modeSeg = segmented({
    labelKey: 'c4.mode', value: mode,
    options: [{ value: 'draw', key: 'c4.modeDraw' }, { value: 'move', key: 'c4.modeMove' }],
    onChange: (v) => setMode(v),
  });
  const presetRow = el('div', 'control');
  const presetLabel = el('span', 'control__name', { 'data-i18n': 'c4.presets' });
  const presetBtns = el('div', 'inst__chips');
  for (const name of ['star', 'heart', 'cat', 'vizja']) {
    presetBtns.append(button({ key: `c4.preset.${name}`, onClick: () => loadPreset(name) }));
  }
  presetBtns.append(button({ key: 'c4.clear', onClick: clear }));
  presetRow.append(presetLabel, presetBtns);

  const kS = slider({ key: 'c4.circles', min: 1, max: 200, step: 1, value: 40, format: (v) => num(v) });
  const sizeSort = toggle({ key: 'c4.sortBySize', pressed: true, onChange: () => rebuild() });
  const speedS = slider({ key: 'c4.speed', min: 0.25, max: 2, step: 0.25, value: 1, format: (v) => num(v, 2) + '×' });
  const kept = el('p', 'inst__readout');
  const play = toggle({ key: 'ui.play', keyOn: 'ui.pause', pressed: true, onChange: (v) => task.setAnimated(v) });
  const send = button({ key: 'c4.send', cls: 'btn btn--primary', onClick: sendToOrrery });
  const actions = el('div', 'inst__actions');
  actions.append(play.el, sizeSort.el);
  const sendRow = el('div', 'inst__actions');
  sendRow.append(send);

  const spectrum = el('canvas', 'inst__spectrum', { role: 'img', 'data-i18n-attr': 'aria-label:c4.spectrumLabel' });
  const specCap = el('p', 'inst__caption', { 'data-i18n': 'c4.spectrumCaption' });

  ui.panel.append(formula, modeSeg.el, presetRow, kS.el, speedS.el, kept, actions, sendRow);
  ui.view.after(spectrum);
  spectrum.after(specCap);
  ui.root.classList.add('inst--draw');

  const reset = button({ key: 'view.reset', onClick: () => {} });
  ui.buttons.append(reset);
  apply(ui.root);

  // ── canvases ──
  const { ctx, size } = autoCanvas(ui.canvas, () => task?.invalidate());
  const spec = autoCanvas(spectrum, () => drawSpectrum());
  const view = new ViewControls(ui.canvas, { minZoom: 0.5, maxZoom: 12, onChange: () => task?.invalidate(), resetButton: reset });

  const scale = () => Math.min(size.w, size.h) * 0.46;
  const toWorld = (e) => {
    const r = ui.canvas.getBoundingClientRect();
    const S = scale();
    return [((e.clientX - r.left - size.w / 2 - view.x) / view.zoom) / S, ((e.clientY - r.top - size.h / 2 - view.y) / view.zoom) / S];
  };

  function setMode(v) {
    mode = v;
    modeSeg.set(v, true);
    view.dragEnabled = v === 'move';
    ui.canvas.classList.toggle('is-drawing', v === 'draw');
    ui.hint.setAttribute('data-i18n', v === 'draw' ? 'c4.hintDraw' : 'view.hintPan');
    ui.hint.textContent = t(ui.hint.dataset.i18n);
  }

  function load(points) {
    source = points;
    const { xs, ys } = resampleClosed(points, N);
    bySize = circlesOf(xs, ys);
    byFreq = byFrequency(bySize);
    tt = 0;
    rebuild();
    send.disabled = false;
  }
  // presets fill the board: the wide word is fitted to the board's width, the rest to its height
  function loadPreset(name) {
    let r = 0.88;
    if (name === 'vizja') {
      const box = ui.canvas.getBoundingClientRect();   // (size may not be measured yet on first load)
      const halfW = (box.width / 2) * 0.9 / (Math.min(box.width, box.height) * 0.46 || 1);
      r = Math.min(1.55, halfW / 0.93);                 // the word's half-width is 0.93 of its radius
    }
    load(normalise(PRESETS[name], r));
  }
  function clear() {
    source = null; bySize = []; byFreq = []; recon = null;
    send.disabled = true;
    setMode('draw');
    describe();
    task?.invalidate();
    drawSpectrum();
  }

  function used() { return (sizeSort.pressed ? bySize : byFreq).slice(0, kS.value); }
  function rebuild() {
    if (!bySize.length) return;
    const list = used();
    recon = curve(list, list.length, 1024);
    describe();
    drawSpectrum();
    task?.invalidate();
  }
  function describe() {
    if (!bySize.length) { kept.textContent = t('c4.empty'); return; }
    // Parseval: the share of Σ|X_k|² carried by the circles in use
    let all = 0, part = 0;
    for (const c of bySize) all += c.r * c.r;
    for (const c of used()) part += c.r * c.r;
    // never show 100.0 unless every circle is used (rounding would overstate it)
    const share = part >= all ? 100 : Math.min(99.9, (100 * part) / (all || 1));
    kept.textContent = t('c4.kept', { n: num(kS.value), total: num(N), p: num(share, 1) });
  }
  kS.onInput(rebuild);
  speedS.onInput(() => task?.invalidate());
  on('langchange', () => { describe(); drawSpectrum(); });

  // ── drawing with the pointer (draw mode); two fingers still pinch-zoom ──
  ui.canvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'draw' || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
    stroke = [toWorld(e)];
    ui.canvas.setPointerCapture(e.pointerId);
    task.invalidate();
  }, { capture: true });
  ui.canvas.addEventListener('pointerdown', (e) => { if (!e.isPrimary) { stroke = null; task.invalidate(); } }, { capture: true });
  ui.canvas.addEventListener('pointermove', (e) => {
    if (!stroke) return;
    const p = toWorld(e);
    const q = stroke[stroke.length - 1];
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) * scale() * view.zoom >= 2) { stroke.push(p); task.invalidate(); }
  });
  const finish = () => {
    if (!stroke) return;
    const pts = stroke; stroke = null;
    let len = 0;
    for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (pts.length < 8 || len < 0.3) { toast(t('c4.tooShort')); task.invalidate(); return; }
    load(pts);
  };
  ui.canvas.addEventListener('pointerup', finish);
  ui.canvas.addEventListener('pointercancel', () => { stroke = null; task.invalidate(); });

  // ── send to the hero orrery ──
  async function sendToOrrery() {
    if (!bySize.length) return;
    const m = await ensureChapter('orrery');   // the hero may not have been opened yet
    if (!m) return;
    // the canvas's y points down; the orrery's plate is read from above with y up, so conjugate:
    // conj(X_k e^{2πikt}) = conj(X_k) e^{−2πikt}  →  frequency −k, phase −arg X_k
    const terms = bySize.slice(0, Math.min(kS.value, 14)).map((c) => ({ f: -c.k, r: c.r, p: -c.p }));
    if (!m.loadFigure(terms)) { toast(t('c4.noOrrery')); return; }
    toast(t('c4.sent'));
    scrollToTarget('#orrery');
  }

  // ── animation ──
  task = addTask({
    el: ui.canvas, animated: true,
    update(dt) { tt = (tt + (dt * speedS.value) / LOOP) % 1; draw(); },
  });

  function draw() {
    const { w, h, dpr } = size;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
    ctx.setTransform(dpr * view.zoom, 0, 0, dpr * view.zoom, dpr * (w / 2 + view.x), dpr * (h / 2 + view.y));
    const S = scale();
    const lw = 1 / view.zoom;

    // faint drawing-board cross
    ctx.strokeStyle = C.hair; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(-S, 0); ctx.lineTo(S, 0); ctx.moveTo(0, -S); ctx.lineTo(0, S); ctx.stroke();

    const path = (pts, close) => {
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * S, y * S) : ctx.moveTo(x * S, y * S)));
      if (close) ctx.closePath();
    };

    if (stroke) {
      ctx.strokeStyle = C.ivory; ctx.lineWidth = 2 * lw; ctx.lineJoin = ctx.lineCap = 'round';
      path(stroke, false); ctx.stroke();
      return;
    }
    if (!source) {
      ctx.fillStyle = C.ivory3; ctx.textAlign = 'center';
      ctx.font = `italic 300 ${20 * lw}px Spectral, Georgia, serif`;
      ctx.fillText(t('c4.empty'), 0, -S * 0.05);
      return;
    }

    // the visitor's line, faint
    ctx.strokeStyle = C.ivory3; ctx.lineWidth = 1.25 * lw; ctx.lineJoin = 'round';
    path(source, true); ctx.stroke();

    // the rebuilt curve: dim in full, bright for the last stretch behind the tip
    const n = recon.xs.length;
    ctx.strokeStyle = C.verdigrisDim; ctx.lineWidth = 1.5 * lw;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) { const j = i % n; i ? ctx.lineTo(recon.xs[j] * S, recon.ys[j] * S) : ctx.moveTo(recon.xs[j] * S, recon.ys[j] * S); }
    ctx.stroke();
    const head = Math.floor(tt * n), tail = Math.floor(n * 0.3);
    ctx.lineWidth = 2.5 * lw; ctx.lineCap = 'round';
    for (let s = tail; s > 0; s -= 4) {
      const a = 1 - s / tail;
      ctx.strokeStyle = `rgba(98,168,151,${(0.15 + 0.85 * a).toFixed(3)})`;
      ctx.beginPath();
      for (let q = Math.max(0, s - 5); q <= s; q++) {
        const j = (((head - q) % n) + n) % n;
        q === Math.max(0, s - 5) ? ctx.moveTo(recon.xs[j] * S, recon.ys[j] * S) : ctx.lineTo(recon.xs[j] * S, recon.ys[j] * S);
      }
      ctx.stroke();
    }

    // the chain of circles
    const list = used();
    let x = 0, y = 0;
    for (const c of list) {
      const a = TAU * c.k * tt;
      const cos = Math.cos(a), sin = Math.sin(a);
      const nx = x + c.re * cos - c.im * sin;
      const ny = y + c.re * sin + c.im * cos;
      const r = c.r * S;
      if (r * view.zoom > 0.6) {
        ctx.strokeStyle = C.brassFaint; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.arc(x * S, y * S, r, 0, TAU); ctx.stroke();
        ctx.strokeStyle = C.brass; ctx.lineWidth = 1.25 * lw;
        ctx.beginPath(); ctx.moveTo(x * S, y * S); ctx.lineTo(nx * S, ny * S); ctx.stroke();
      }
      x = nx; y = ny;
    }
    ctx.fillStyle = C.verdigris;
    ctx.beginPath(); ctx.arc(x * S, y * S, 4 * lw, 0, TAU); ctx.fill();
  }

  function drawSpectrum() {
    const { ctx: g, size: sz } = spec;
    g.setTransform(sz.dpr, 0, 0, sz.dpr, 0, 0);
    g.clearRect(0, 0, sz.w, sz.h);
    const m = 20;                                   // side margin inside the strip
    const base = sz.h - 18;
    const bw = (sz.w - 2 * m) / (2 * SPECTRUM_K + 1);
    g.fillStyle = C.ivory3;
    g.font = `12px "Atkinson Hyperlegible Next", system-ui, sans-serif`;
    g.textAlign = 'center';
    g.fillText(`−${SPECTRUM_K}`, m + bw * 0.5, sz.h - 3);
    g.fillText('0', sz.w / 2, sz.h - 3);
    g.fillText(`+${SPECTRUM_K}`, sz.w - m - bw * 0.5, sz.h - 3);
    g.fillRect(m, base, sz.w - 2 * m, 1);
    if (!bySize.length) return;
    const inUse = new Set(used().map((c) => c.k));
    const max = bySize[0].r || 1;
    for (const c of bySize) {
      if (Math.abs(c.k) > SPECTRUM_K) continue;
      const x = m + (c.k + SPECTRUM_K) * bw;
      const hgt = Math.sqrt(c.r / max) * (base - 4);
      g.fillStyle = inUse.has(c.k) ? C.brass : C.hair;
      g.fillRect(x + bw * 0.15, base - hgt, Math.max(1, bw * 0.7), hgt);
    }
  }

  setMode(mode);
  loadPreset('vizja');
}
