// Chapter VII — radar: hearing motion.
// Top: a radar sends waves (brass) at a target; the echo (verdigris) comes back squeezed when
// the target approaches and stretched when it moves away (exaggerated, not to scale).
// Bottom: the radar mixes the echo with what it sent; what is left oscillates at the Doppler
// shift f_D = 2 v f₀ / c. We simulate that signal (with I and Q, so the sign of f_D shows,
// plus echoes from things standing still at 0 Hz and some noise), take its FFT and read the
// speed back from the peak.
import { addTask } from '../core/loop.js';
import { ViewControls } from '../core/view-controls.js';
import { t, num } from '../core/i18n.js';
import { on } from '../core/settings.js';
import { getAudio, audioSupported, ramp } from '../core/audio.js';
import { frame, autoCanvas, slider, segmented, toggle, button, tex, palette, el, apply } from '../core/instrument.js';
import { fft } from '../math/fft.js';
import { dopplerShift, speedFromShift, BANDS } from '../math/doppler.js';

const TAU = Math.PI * 2;
const N = 2048;
const FS = { car: 16384, rain: 4096 };    // sample rate of the simulated baseband signal per band
const SANS = '"Atkinson Hyperlegible Next", "Segoe UI", system-ui, sans-serif';

export function init(section) {
  const well = section.querySelector('.plate__well');
  const ui = frame(well, { labelKey: 'c7.canvasLabel' });
  const C = palette();
  let task = null;
  let kind = 'car';
  let audio = null, tone = null, toneGain = null;

  // ── panel ──
  const formula = el('div', 'formula formula--main');
  tex(formula, String.raw`f_D=\frac{2\,\htmlClass{t-A}{v}\,\htmlClass{t-f}{f_0}}{c}`);
  const now = el('p', 'inst__now');
  const kindSeg = segmented({
    labelKey: 'c7.target', value: kind,
    options: [{ value: 'car', key: 'c7.car' }, { value: 'rain', key: 'c7.rain' }],
    onChange: (v) => { kind = v; describe(); task?.invalidate(); },
  });
  const vS = slider({ key: 'c7.speed', min: -150, max: 150, step: 1, value: 100, info: 'gloss.doppler',
    format: (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${num(Math.abs(v))} km/h` });
  const meas = el('p', 'inst__readout', { 'aria-live': 'polite' });
  const play = toggle({ key: 'ui.play', keyOn: 'ui.pause', pressed: true, onChange: (v) => task.setAnimated(v) });
  const listen = toggle({ key: 'c7.listen', keyOn: 'c7.listenStop', pressed: false, onChange: (v) => (v ? startTone() : stopTone()) });
  const actions = el('div', 'inst__actions');
  actions.append(play.el, listen.el);
  const note = el('p', 'inst__caption inst__caption--panel', { 'data-i18n': 'c7.note' });
  ui.panel.append(formula, now, kindSeg.el, vS.el, meas, actions, note);
  if (!audioSupported()) listen.el.disabled = true;

  ui.hint.setAttribute('data-i18n', 'view.hintPan');
  const reset = button({ key: 'view.reset', onClick: () => {} });
  ui.buttons.append(reset);
  apply(ui.root);

  const fD = () => dopplerShift(vS.value / 3.6, BANDS[kind]);
  function describe() {
    const f0 = BANDS[kind];
    now.innerHTML = t('c7.now', {
      v: num(vS.value / 3.6, 1), f0: num(f0 / 1e9, kind === 'car' ? 3 : 1), fd: num(fD()),
    });
    if (tone) tone.frequency.setTargetAtTime(Math.max(20, Math.abs(fD())), audio.ctx.currentTime, 0.03);
  }
  vS.onInput(() => { describe(); task?.invalidate(); });
  on('langchange', () => { describe(); task?.invalidate(); });
  describe();

  // ── "listen to the shift": a sine at |f_D| ──
  async function startTone() {
    audio = await getAudio();
    if (!audio) return;
    tone = audio.ctx.createOscillator();
    tone.frequency.value = Math.max(20, Math.abs(fD()));
    toneGain = audio.ctx.createGain();
    toneGain.gain.value = 0;
    tone.connect(toneGain).connect(audio.master);
    tone.start();
    ramp(toneGain.gain, 0.12, 0.08);
  }
  function stopTone() {
    if (!tone) return;
    const o = tone;
    ramp(toneGain.gain, 0, 0.06);
    setTimeout(() => { o.stop(); o.disconnect(); }, 90);
    tone = null;
    listen.set(false);
  }
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) stopTone(); }, { rootMargin: '25% 0px' }).observe(section);

  // ── simulated radar signal → spectrum ──
  const re = new Float64Array(N), im = new Float64Array(N), db = new Float32Array(N);
  let seed = 1;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(TAU * rnd());
  function spectrum(frameNo) {
    const fs = FS[kind], fd = fD();
    seed = 1 + (frameNo % 997);
    for (let n = 0; n < N; n++) {
      const w = 0.5 - 0.5 * Math.cos((TAU * n) / (N - 1));      // Hann window
      const ph = (TAU * fd * n) / fs;
      // moving target + strong echo from things standing still (0 Hz) + receiver noise
      re[n] = w * (Math.cos(ph) + 3 + 0.012 * gauss());
      im[n] = w * (Math.sin(ph) + 0.012 * gauss());
    }
    fft(re, im);
    for (let k = 0; k < N; k++) {
      const j = (k + N / 2) % N;                                 // shift: −fs/2 … +fs/2
      db[k] = 20 * Math.log10(Math.hypot(re[j], im[j]) / (N / 4) + 1e-9);
    }
    // the moving target's peak: strongest bin away from the 0 Hz clutter, refined by a parabola
    let best = -1, bk = N / 2;
    for (let k = 1; k < N - 1; k++) {
      if (Math.abs(k - N / 2) <= 3) continue;
      if (db[k] > best || best === -1) { best = db[k]; bk = k; }
    }
    const a = db[bk - 1], b = db[bk], c = db[bk + 1];
    const den = a - 2 * b + c;
    const d = den ? (0.5 * (a - c)) / den : 0;
    const peakHz = ((bk + d - N / 2) * fs) / N;
    return { fs, peakHz, level: b, moving: Math.abs(vS.value) >= 1 };
  }

  // ── drawing ──
  const { ctx, size } = autoCanvas(ui.canvas, () => task?.invalidate());
  const view = new ViewControls(ui.canvas, { minZoom: 0.6, maxZoom: 6, onChange: () => task?.invalidate(), resetButton: reset });
  let time = 0, frameNo = 0, lastText = 0;

  task = addTask({ el: ui.canvas, animated: true, update(dt) { time += dt; frameNo++; draw(); } });

  function draw() {
    const { w, h, dpr } = size;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
    ctx.setTransform(dpr * view.zoom, 0, 0, dpr * view.zoom, dpr * (w / 2 + view.x - (w / 2) * view.zoom), dpr * (h / 2 + view.y - (h / 2) * view.zoom));
    const lw = 1 / view.zoom;
    ctx.font = `${12 * lw}px ${SANS}`;
    const pad = 20;
    const sceneH = Math.round((h - 2 * pad) * 0.5);
    const groundY = pad + sceneH * 0.72;
    const rx = pad + 46, tx = w - pad - Math.max(120, w * 0.16);
    const v = vS.value;

    // ── scene ──
    ctx.fillStyle = C.ivory3; ctx.textAlign = 'right';
    ctx.fillText(t('c7.notToScale'), w - pad, pad + 12);
    ctx.strokeStyle = C.hair; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(pad, groundY); ctx.lineTo(w - pad, groundY); ctx.stroke();
    // speed lines trail behind the target (positive v = towards the radar = moving left)
    if (v !== 0) {
      const len = 10 + 40 * (Math.abs(v) / 150), dir = v > 0 ? 1 : -1;
      const back = v > 0 ? tx + 70 : tx - 20;
      ctx.strokeStyle = C.ivory3; ctx.lineWidth = lw;
      ctx.beginPath();
      for (const [oy, k] of [[-24, 0.7], [-16, 1], [-8, 0.8]]) {
        const y = groundY + oy - (kind === 'rain' ? 56 : 0);
        ctx.moveTo(back, y); ctx.lineTo(back + dir * len * k, y);
      }
      ctx.stroke();
    }

    // radar unit
    ctx.fillStyle = C.brass;
    ctx.fillRect(rx - 30, groundY - 46, 6, 46);
    ctx.beginPath(); ctx.ellipse(rx - 14, groundY - 50, 10, 22, 0, -Math.PI / 2, Math.PI / 2); ctx.fill();
    ctx.fillStyle = C.ivory2; ctx.textAlign = 'center';
    ctx.fillText(t('c7.radar'), rx - 22, groundY + 28);

    // waves: sent (brass), echo (verdigris). Echo spacing λ_r = λ (c − u)/(c + u), u exaggerated.
    const cVis = 120, lam = 26;
    const u = (v / 150) * 0.33 * cVis;
    const lamR = (lam * (cVis - u)) / (cVis + u);
    const cy = groundY - 50;
    const arcSpread = (r) => Math.min(0.42, 34 / Math.max(r, 1));   // arcs stay about ±34 px tall
    ctx.save();
    ctx.beginPath(); ctx.rect(pad, pad, w - 2 * pad, sceneH); ctx.clip();
    const travel = (time * cVis) % lam;
    ctx.lineWidth = 1.5 * lw;
    for (let x = rx + travel; x < tx - 6; x += lam) {
      const r = x - (rx - 14);
      ctx.strokeStyle = `rgba(203,164,94,${0.75 - 0.45 * (r / (tx - rx))})`;
      ctx.beginPath(); ctx.arc(rx - 14, cy, r, -arcSpread(r), arcSpread(r)); ctx.stroke();
    }
    const travelR = (time * cVis) % lamR;
    for (let x = tx - 10 - travelR; x > rx; x -= lamR) {
      const r = tx - 10 - x;
      ctx.strokeStyle = `rgba(98,168,151,${0.85 - 0.5 * (r / (tx - rx))})`;
      ctx.beginPath(); ctx.arc(tx - 10, cy, r, Math.PI - arcSpread(r), Math.PI + arcSpread(r)); ctx.stroke();
    }
    ctx.restore();

    // target
    if (kind === 'car') {
      ctx.fillStyle = C.ivory2;
      ctx.beginPath();
      ctx.moveTo(tx - 12, groundY - 12); ctx.lineTo(tx - 4, groundY - 28); ctx.lineTo(tx + 30, groundY - 30);
      ctx.lineTo(tx + 46, groundY - 16); ctx.lineTo(tx + 62, groundY - 14); ctx.lineTo(tx + 62, groundY - 6);
      ctx.lineTo(tx - 12, groundY - 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.deep;
      for (const wx of [tx + 4, tx + 46]) { ctx.beginPath(); ctx.arc(wx, groundY - 6, 7, 0, TAU); ctx.fill(); ctx.strokeStyle = C.ivory2; ctx.stroke(); }
    } else {
      ctx.fillStyle = C.ivory3;
      for (const [ox, oy, r] of [[0, -78, 18], [20, -86, 22], [42, -78, 17], [20, -70, 18]]) { ctx.beginPath(); ctx.arc(tx + ox, groundY + oy, r, 0, TAU); ctx.fill(); }
      ctx.strokeStyle = C.ivory3; ctx.lineWidth = lw;
      ctx.beginPath();
      for (let i = 0; i < 9; i++) {
        const x = tx - 10 + i * 7, y0 = groundY - 58 + ((time * 60 + i * 13) % 50);
        ctx.moveTo(x, y0); ctx.lineTo(x - 2, y0 + 6);
      }
      ctx.stroke();
    }
    ctx.fillStyle = C.ivory2; ctx.textAlign = 'center';
    ctx.fillText(t(v > 0 ? 'c7.approaching' : v < 0 ? 'c7.leaving' : 'c7.still'), tx + 25, groundY + 28);

    // ── spectrum ──
    const sp = spectrum(frameNo);
    const box = { x: pad + 40, y: pad + sceneH + 24, w: w - 2 * pad - 40, h: h - pad - sceneH - 24 - 22 - 58 };
    const fx = (f) => box.x + ((f + sp.fs / 2) / sp.fs) * box.w;
    const dy = (d) => box.y + (1 - (Math.max(-90, Math.min(10, d)) + 90) / 100) * box.h;
    ctx.strokeStyle = C.hair; ctx.lineWidth = lw;
    ctx.strokeRect(box.x, box.y, box.w, box.h);
    ctx.fillStyle = C.ivory3; ctx.textAlign = 'center';
    // label spacing adapts to the width (every 2 kHz / 500 Hz, or every other one when narrow)
    let stepHz = sp.fs >= 16000 ? 2000 : 500;
    if ((box.w / sp.fs) * stepHz * view.zoom < 56) stepHz *= 2;
    for (let f = -Math.floor(sp.fs / 2 / stepHz) * stepHz; f <= sp.fs / 2; f += stepHz) {
      const x = fx(f);
      ctx.beginPath(); ctx.moveTo(x, box.y + box.h); ctx.lineTo(x, box.y + box.h + 4 * lw); ctx.stroke();
      ctx.fillText(Math.abs(f) >= 1000 ? `${num(f / 1000)} kHz` : `${num(f)} Hz`, x, box.y + box.h + 16 * lw);
    }
    ctx.textAlign = 'left';
    ctx.fillText(t('c7.spectrum'), box.x + 8, box.y + 16);
    // clutter label at 0 Hz
    ctx.fillStyle = C.ivory3; ctx.textAlign = 'center';
    ctx.fillText(t('c7.clutter'), fx(0), box.y + 32);
    ctx.strokeStyle = C.verdigris; ctx.lineWidth = 1.5 * lw;
    ctx.beginPath();
    for (let k = 0; k < N; k++) {
      const x = box.x + (k / (N - 1)) * box.w, y = dy(db[k]);
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
    if (sp.moving) {
      const x = fx(sp.peakHz), y = dy(sp.level);
      ctx.strokeStyle = C.brass; ctx.setLineDash([3 * lw, 4 * lw]);
      ctx.beginPath(); ctx.moveTo(x, box.y); ctx.lineTo(x, box.y + box.h); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = C.brass; ctx.beginPath(); ctx.arc(x, y, 4.5 * lw, 0, TAU); ctx.fill();
    }
    const nowMs = performance.now();
    if (nowMs - lastText > 200) {
      lastText = nowMs;
      meas.textContent = sp.moving
        ? t('c7.measured', { fd: num(sp.peakHz), v: num(speedFromShift(sp.peakHz, BANDS[kind]) * 3.6, 1) })
        : t('c7.measuredStill');
    }
  }
}
