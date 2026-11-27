// Chapter III — add circles, get corners.
// A chain of N circles; circle k has radius |a_k| and turns k times per period.
// The tip's height is the partial Fourier sum Σ a_k sin(kθ). Where the sum rises above
// the ideal wave's ±1 (the Gibbs overshoot next to each jump) the curve is drawn in garnet.
import { addTask } from '../core/loop.js';
import { ViewControls } from '../core/view-controls.js';
import { t, num } from '../core/i18n.js';
import { on } from '../core/settings.js';
import { infoButton } from '../core/tooltips.js';
import { frame, autoCanvas, slider, segmented, toggle, button, tex, lighter, palette, el, apply } from '../core/instrument.js';
import { terms, ideal, peak } from '../math/waves.js';

const TAU = Math.PI * 2;
const PERIOD = 4;       // seconds per turn of the first circle
const SHOWN = 2;        // periods visible on the time axis

const TEX = {
  square: (n) => String.raw`f_N(x)=\frac{4}{\pi}\sum_{k=1,3,5,\dots}^{\htmlClass{t-N}{${2 * n - 1}}}\frac{\sin kx}{k}`,
  sawtooth: (n) => String.raw`f_N(x)=\frac{2}{\pi}\sum_{k=1}^{\htmlClass{t-N}{${n}}}(-1)^{k+1}\,\frac{\sin kx}{k}`,
  triangle: (n) => String.raw`f_N(x)=\frac{8}{\pi^2}\sum_{k=1,3,5,\dots}^{\htmlClass{t-N}{${2 * n - 1}}}(-1)^{\frac{k-1}{2}}\,\frac{\sin kx}{k^2}`,
};

export function init(section) {
  const well = section.querySelector('.plate__well');
  const ui = frame(well, { labelKey: 'c3.canvasLabel' });
  const C = palette();

  let task = null;
  let shape = 'square';
  let list = terms(shape, 5);
  let top = peak(list);

  // ── panel ──
  const formula = el('div', 'formula formula--main');
  const light = lighter(formula);
  const shapeSeg = segmented({
    labelKey: 'c3.shape', value: shape,
    options: [{ value: 'square', key: 'c3.square' }, { value: 'sawtooth', key: 'c3.sawtooth' }, { value: 'triangle', key: 'c3.triangle' }],
    onChange: (v) => { shape = v; rebuild(); },
  });
  const nS = slider({ key: 'c3.circles', min: 1, max: 50, step: 1, value: 5, info: 'gloss.harmonic' });
  const peakRow = el('p', 'inst__readout inst__readout--peak');
  const peakText = el('span');
  peakRow.append(peakText, infoButton('gloss.gibbs'));
  const each = toggle({ key: 'c3.showEach', pressed: false, onChange: () => task.invalidate() });
  const play = toggle({ key: 'ui.play', keyOn: 'ui.pause', pressed: true, onChange: (v) => task.setAnimated(v) });
  const actions = el('div', 'inst__actions');
  actions.append(play.el, each.el);
  ui.panel.append(formula, shapeSeg.el, nS.el, peakRow, actions);

  ui.hint.setAttribute('data-i18n', 'view.hintPan');
  const reset = button({ key: 'view.reset', onClick: () => {} });
  ui.buttons.append(reset);
  apply(ui.root);

  function describe() {
    const over = ((top - 1) / 2) * 100;      // overshoot as a share of the jump (−1 → +1)
    peakText.textContent = shape === 'triangle'
      ? t('c3.peakSmooth', { v: num(top, 3) })
      : t('c3.peak', { v: num(top, 3), p: num(Math.max(0, over), 1) });
    peakRow.lastChild.hidden = shape === 'triangle';
  }
  function rebuild() {
    list = terms(shape, nS.value);
    top = peak(list);
    tex(formula, TEX[shape](nS.value));
    describe();
    task?.invalidate();
  }
  nS.onInput(() => { rebuild(); light('N'); });
  on('langchange', describe);
  rebuild();

  // ── canvas ──
  const { ctx, size } = autoCanvas(ui.canvas, () => task?.invalidate());
  const view = new ViewControls(ui.canvas, { minZoom: 0.6, maxZoom: 8, onChange: () => task.invalidate(), resetButton: reset });
  let time = 0;

  task = addTask({
    el: ui.canvas, animated: true,
    update(dt) { time += dt; draw(); },
  });

  function draw() {
    const { w, h, dpr } = size;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
    ctx.setTransform(dpr * view.zoom, 0, 0, dpr * view.zoom, dpr * (w / 2 + view.x), dpr * (h / 2 + view.y));
    const lw = 1 / view.zoom;
    const U = Math.max(30, Math.min(h * 0.3, w * 0.13));       // one unit of height in px
    const pad = Math.max(16, w * 0.04);
    const cx = -w / 2 + pad + U * 1.3;
    const x0 = cx + U * 1.45;
    const x1 = w / 2 - pad;
    const th = (TAU * time) / PERIOD;
    const perPx = (SHOWN * TAU) / (x1 - x0);                  // radians of θ per px

    // axes, ±1 guides
    ctx.lineWidth = lw;
    ctx.strokeStyle = C.hair;
    ctx.beginPath();
    ctx.moveTo(cx - U * 1.35, 0); ctx.lineTo(x1, 0);
    ctx.moveTo(x0, -U * 1.35); ctx.lineTo(x0, U * 1.35);
    ctx.stroke();
    ctx.setLineDash([3 * lw, 5 * lw]);
    ctx.beginPath(); ctx.moveTo(x0, -U); ctx.lineTo(x1, -U); ctx.moveTo(x0, U); ctx.lineTo(x1, U); ctx.stroke();
    ctx.setLineDash([]);

    // the ideal wave, faint
    const steps = Math.max(300, Math.round((x1 - x0) / 1.5));
    ctx.strokeStyle = C.ivory3; ctx.lineWidth = lw;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const y = -U * ideal(shape, th - (x - x0) * perPx);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();

    // each harmonic on its own (optional)
    if (each.pressed) {
      ctx.strokeStyle = C.brassFaint; ctx.lineWidth = lw;
      for (const { k, a } of list) {
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const x = x0 + ((x1 - x0) * i) / steps;
          const y = -U * a * Math.sin(k * (th - (x - x0) * perPx));
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
    }

    // the partial sum: verdigris, garnet on the Gibbs spikes (the upper part of the overshoot,
    // so the small ripples along the flat parts stay green)
    const spike = 1 + 0.55 * Math.max(0, top - 1);
    if (shape !== 'triangle' && top > 1.01) {
      ctx.setLineDash([2 * lw, 4 * lw]); ctx.strokeStyle = C.garnet; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(x0, -U * top); ctx.lineTo(x1, -U * top); ctx.moveTo(x0, U * top); ctx.lineTo(x1, U * top); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.lineWidth = 2.25 * lw;
    let prev = null, prevOver = false;
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const a = th - (x - x0) * perPx;
      let v = 0;
      for (const { k, a: c } of list) v += c * Math.sin(k * a);
      const over = shape !== 'triangle' && Math.abs(v) > spike;
      const p = [x, -U * v];
      if (prev) {
        ctx.strokeStyle = over && prevOver ? C.garnet : C.verdigris;
        ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
      }
      prev = p; prevOver = over;
    }

    // the chain of circles
    let px = cx, py = 0;
    ctx.lineWidth = lw;
    for (const { k, a } of list) {
      const r = Math.abs(a) * U;
      const ang = k * th + (a < 0 ? Math.PI : 0);
      ctx.strokeStyle = C.brassFaint;
      ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.stroke();
      const nx = px + r * Math.cos(ang), ny = py - r * Math.sin(ang);
      ctx.strokeStyle = C.brass; ctx.lineWidth = 1.5 * lw;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke();
      ctx.lineWidth = lw;
      px = nx; py = ny;
    }
    ctx.fillStyle = C.brass;
    ctx.beginPath(); ctx.arc(cx, 0, 3 * lw, 0, TAU); ctx.fill();
    ctx.setLineDash([2 * lw, 4 * lw]);
    ctx.strokeStyle = C.ivory3;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x0, py); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = C.verdigris;
    ctx.beginPath(); ctx.arc(px, py, 4 * lw, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(x0, py, 4.5 * lw, 0, TAU); ctx.fill();
  }
}
