// Chapter II — one circle, one wave.
// A phasor of length A turning f times per second, starting at angle φ.
// Its height is y(t) = A·sin(2π f t + φ); the wave on the right is that height over time
// (newest value next to the circle, older values further right).
import { addTask } from '../core/loop.js';
import { ViewControls } from '../core/view-controls.js';
import { t, num } from '../core/i18n.js';
import { on } from '../core/settings.js';
import { frame, autoCanvas, slider, toggle, button, tex, lighter, palette, el, apply } from '../core/instrument.js';

const TAU = Math.PI * 2;
const WINDOW = 4;   // seconds of history shown on the time axis
const SANS = '"Atkinson Hyperlegible Next", "Segoe UI", system-ui, sans-serif';

export function init(section) {
  const well = section.querySelector('.plate__well');
  const ui = frame(well, { labelKey: 'c2.canvasLabel' });
  const C = palette();

  // ── panel ──
  const formula = el('div', 'formula formula--main');
  tex(formula, String.raw`y(t)=\htmlClass{t-A}{A}\,\sin\!\big(2\pi\,\htmlClass{t-f}{f}\,t+\htmlClass{t-phi}{\varphi}\big)`);
  const now = el('p', 'inst__now');
  const light = lighter(formula);

  const fS = slider({ key: 'c2.freq', min: 0.1, max: 2, step: 0.05, value: 0.5, info: 'gloss.frequency', format: (v) => num(v, 2) + ' Hz' });
  const aS = slider({ key: 'c2.amp', min: 0, max: 1, step: 0.01, value: 0.8, info: 'gloss.amplitude', format: (v) => num(v, 2) });
  const pS = slider({ key: 'c2.phase', min: -180, max: 180, step: 5, value: 0, info: 'gloss.phase', format: (v) => num(v) + '°' });
  const period = el('p', 'inst__readout');

  const play = toggle({ key: 'ui.play', keyOn: 'ui.pause', pressed: true, onChange: (v) => task.setAnimated(v) });
  const actions = el('div', 'inst__actions');
  actions.append(play.el);
  ui.panel.append(formula, now, fS.el, aS.el, pS.el, period, actions);

  ui.hint.setAttribute('data-i18n', 'c2.hint');
  const reset = button({ key: 'view.reset', onClick: () => {} });
  ui.buttons.append(reset);
  apply(ui.root);

  const describe = () => {
    const f = fS.value, A = aS.value, ph = pS.value;
    now.textContent = `y(t) = ${num(A, 2)} · sin(2π · ${num(f, 2)} · t ${ph < 0 ? '−' : '+'} ${num(Math.abs(ph))}°)`;
    period.textContent = t('c2.period', { s: num(1 / f, 2) });
  };
  fS.onInput(() => { light('f'); describe(); task.invalidate(); });
  aS.onInput(() => { light('A'); describe(); task.invalidate(); });
  pS.onInput(() => { light('phi'); describe(); task.invalidate(); });
  on('langchange', describe);
  describe();

  // ── canvas ──
  const { ctx, size } = autoCanvas(ui.canvas, () => task?.invalidate());
  const view = new ViewControls(ui.canvas, { minZoom: 0.6, maxZoom: 4, onChange: () => task.invalidate(), resetButton: reset });

  let time = 0;
  const layout = () => {
    const { w, h } = size;
    const R = Math.max(40, Math.min(h * 0.36, w * 0.19));
    const pad = Math.max(16, w * 0.04);
    const cx = -w / 2 + pad + R;
    const x0 = cx + R + Math.max(24, w * 0.05);
    const x1 = w / 2 - pad;
    return { R, cx, x0, x1 };
  };
  const toWorld = (e) => {
    const r = ui.canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left - size.w / 2 - view.x) / view.zoom, y: (e.clientY - r.top - size.h / 2 - view.y) / view.zoom };
  };
  const tipAt = (L) => {
    const a = TAU * fS.value * time + (pS.value * Math.PI) / 180;
    return { x: L.cx + aS.value * L.R * Math.cos(a), y: -aS.value * L.R * Math.sin(a), a };
  };

  // drag the brass tip: sets amplitude and phase (captured before the pan gesture)
  let dragging = false, hover = false;
  ui.canvas.addEventListener('pointerdown', (e) => {
    const L = layout(), p = toWorld(e), tip = tipAt(L);
    if (Math.hypot(p.x - tip.x, p.y - tip.y) * view.zoom > 22) return;
    e.stopImmediatePropagation();
    dragging = true;
    ui.canvas.setPointerCapture(e.pointerId);
  }, { capture: true });
  ui.canvas.addEventListener('pointermove', (e) => {
    const L = layout(), p = toWorld(e);
    if (dragging) {
      e.stopImmediatePropagation();
      const dx = (p.x - L.cx) / L.R, dy = -p.y / L.R;
      const A = Math.min(1, Math.hypot(dx, dy));
      let ph = (Math.atan2(dy, dx) - TAU * fS.value * time) * 180 / Math.PI;
      ph = ((((ph + 180) % 360) + 360) % 360) - 180;
      aS.set(Math.round(A * 100) / 100, true);
      pS.set(Math.round(ph / 5) * 5, true);
      light('A phi');
      describe();
      task.invalidate();
    } else if (e.pointerType === 'mouse') {
      const tip = tipAt(L);
      const h = Math.hypot(p.x - tip.x, p.y - tip.y) * view.zoom < 22;
      if (h !== hover) { hover = h; ui.canvas.classList.toggle('is-handle', h); task.invalidate(); }
    }
  }, { capture: true });
  const end = (e) => { if (dragging) { dragging = false; e.stopImmediatePropagation(); } };
  ui.canvas.addEventListener('pointerup', end, { capture: true });
  ui.canvas.addEventListener('pointercancel', end, { capture: true });

  const task = addTask({
    el: ui.canvas,
    animated: true,
    update(dt) {
      if (!dragging) time += dt;
      draw();
    },
  });

  function draw() {
    const { w, h, dpr } = size;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
    ctx.setTransform(dpr * view.zoom, 0, 0, dpr * view.zoom, dpr * (w / 2 + view.x), dpr * (h / 2 + view.y));
    const L = layout();
    const A = aS.value, f = fS.value, phi = (pS.value * Math.PI) / 180;
    const lw = 1 / view.zoom;
    const speed = (L.x1 - L.x0) / WINDOW;   // px per second

    // axes and time ticks
    ctx.lineWidth = lw;
    ctx.strokeStyle = C.hair;
    ctx.beginPath();
    ctx.moveTo(L.cx - L.R * 1.15, 0); ctx.lineTo(L.x1, 0);
    ctx.moveTo(L.cx, -L.R * 1.15); ctx.lineTo(L.cx, L.R * 1.15);
    ctx.moveTo(L.x0, -L.R * 1.1); ctx.lineTo(L.x0, L.R * 1.1);
    ctx.stroke();
    ctx.fillStyle = C.ivory3;
    ctx.font = `${12 / view.zoom}px ${SANS}`;
    ctx.textAlign = 'center';
    const every = speed * view.zoom < 72 ? 2 : 1;   // fewer labels when the axis is short
    for (let s = 1; s <= WINDOW; s++) {
      const x = L.x0 + s * speed;
      ctx.beginPath(); ctx.moveTo(x, -4 * lw); ctx.lineTo(x, 4 * lw); ctx.strokeStyle = C.ivory3; ctx.stroke();
      ctx.textAlign = s === WINDOW ? 'right' : 'center';
      if (s % every === 0) ctx.fillText(t('c2.ago', { s: num(s) }), x, L.R * 1.1 + 18 / view.zoom);
    }

    // amplitude guides ±A
    ctx.setLineDash([3 * lw, 5 * lw]);
    ctx.strokeStyle = C.brassFaint;
    ctx.beginPath();
    ctx.moveTo(L.cx, -A * L.R); ctx.lineTo(L.x1, -A * L.R);
    ctx.moveTo(L.cx, A * L.R); ctx.lineTo(L.x1, A * L.R);
    ctx.stroke();
    ctx.setLineDash([]);

    // the circle the tip rides on
    ctx.strokeStyle = C.brassDim;
    ctx.lineWidth = 1.25 * lw;
    ctx.beginPath(); ctx.arc(L.cx, 0, Math.max(A * L.R, 0.5), 0, TAU); ctx.stroke();

    // starting position (t = 0) and the phase angle
    const sx = L.cx + A * L.R * Math.cos(phi), sy = -A * L.R * Math.sin(phi);
    ctx.strokeStyle = C.ivory3;
    ctx.beginPath(); ctx.arc(L.cx, 0, 20 / view.zoom, 0, -phi, phi > 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(sx, sy, 4.5 * lw, 0, TAU); ctx.stroke();

    // the wave: value now at x0, older to the right
    ctx.strokeStyle = C.verdigris;
    ctx.lineWidth = 2.25 * lw;
    ctx.beginPath();
    const steps = Math.max(200, Math.round((L.x1 - L.x0) / 2));
    for (let i = 0; i <= steps; i++) {
      const x = L.x0 + ((L.x1 - L.x0) * i) / steps;
      const tt = time - (x - L.x0) / speed;
      const y = -A * L.R * Math.sin(TAU * f * tt + phi);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();

    // arm, projection and dots
    const tip = tipAt(L);
    ctx.setLineDash([2 * lw, 4 * lw]);
    ctx.strokeStyle = C.ivory3; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(L.x0, tip.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = C.brass; ctx.lineWidth = 2.5 * lw;
    ctx.beginPath(); ctx.moveTo(L.cx, 0); ctx.lineTo(tip.x, tip.y); ctx.stroke();
    ctx.fillStyle = C.brass;
    ctx.beginPath(); ctx.arc(L.cx, 0, 3.5 * lw, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(tip.x, tip.y, (hover || dragging ? 8 : 6.5) * lw, 0, TAU); ctx.fill();
    if (hover || dragging) {
      ctx.strokeStyle = C.brassDim; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.arc(tip.x, tip.y, 14 * lw, 0, TAU); ctx.stroke();
    }
    ctx.fillStyle = C.verdigris;
    ctx.beginPath(); ctx.arc(L.x0, tip.y, 5 * lw, 0, TAU); ctx.fill();
  }
}
