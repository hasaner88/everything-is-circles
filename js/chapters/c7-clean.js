// Chapter VII — clean it.
// A short tune buried under 50 Hz hum, a 3 kHz whine and hiss. The spectrum shows them at
// their own frequencies. The visitor paints over the spectrum to switch bands off (brass);
// the filtered sound is rebuilt with the inverse FFT, and can be played and compared.
// SNR is measured against the clean tune, so cutting the tune's own notes is punished too.
import { addTask } from '../core/loop.js';
import { ViewControls } from '../core/view-controls.js';
import { t, num } from '../core/i18n.js';
import { on, toast } from '../core/settings.js';
import { getAudio, audioSupported, ramp } from '../core/audio.js';
import { frame, autoCanvas, segmented, button, tex, palette, el, apply } from '../core/instrument.js';
import { makeSignals, spectrumOf, applyFilter, snr, bandOf, bandEdge, RATE, LEN, BANDS, F_LO, F_HI } from '../math/noisy-tune.js';

const TAU = Math.PI * 2;
const SANS = '"Atkinson Hyperlegible Next", "Segoe UI", system-ui, sans-serif';
const COLS = 360;                         // display columns of the spectrum
const WIN = Math.round(RATE * 0.06);      // 60 ms shown in the wave view

export function init(section) {
  const well = section.querySelector('.plate__well');
  const ui = frame(well, { labelKey: 'c7.canvasLabel' });
  const C = palette();
  let task = null;

  // ── signals (computed once) ──
  const { tune, noisy } = makeSignals();
  const X = spectrumOf(noisy);
  const mask = new Float64Array(BANDS).fill(1);
  let cleaned = Float64Array.from(noisy);
  const snrBefore = snr(tune, noisy);
  let snrAfter = snrBefore;

  // display spectrum: dB per log-spaced column, max over the bins it covers
  const colDb = new Float32Array(COLS), colBand = new Int16Array(COLS);
  {
    const fAt = (c) => F_LO * Math.pow(F_HI / F_LO, c / COLS);
    for (let c = 0; c < COLS; c++) {
      const k0 = Math.max(1, Math.floor((fAt(c) * LEN) / RATE)), k1 = Math.max(k0 + 1, Math.floor((fAt(c + 1) * LEN) / RATE));
      let m = 0;
      for (let k = k0; k < k1 && k <= LEN / 2; k++) m = Math.max(m, Math.hypot(X.re[k], X.im[k]));
      colDb[c] = 20 * Math.log10((2 * m) / LEN + 1e-9);
      colBand[c] = bandOf(fAt(c + 0.5));
    }
  }

  // ── panel ──
  const formula = el('div', 'formula formula--main');
  tex(formula, String.raw`y=\mathcal{F}^{-1}\big\{\,H(f)\cdot\mathcal{F}\{x\}\,\big\}`);
  const brush = segmented({
    labelKey: 'c7.brush', value: 'cut',
    options: [{ value: 'cut', key: 'c7.brushCut' }, { value: 'keep', key: 'c7.brushKeep' }],
  });
  const presetLabel = el('span', 'control__name', { 'data-i18n': 'c7.presets' });
  const presets = el('div', 'inst__chips');
  const setRange = (f0, f1, v) => { for (let b = 0; b < BANDS; b++) if (bandEdge(b + 1) > f0 && bandEdge(b) < f1) mask[b] = v; };
  presets.append(
    button({ key: 'c7.pHum', onClick: () => { setRange(0, 260, 0); refilter(); } }),
    button({ key: 'c7.pWhine', onClick: () => { setRange(2850, 3150, 0); refilter(); } }),
    button({ key: 'c7.pHiss', onClick: () => { setRange(2750, F_HI, 0); refilter(); } }),
    button({ key: 'c7.pReset', onClick: () => { mask.fill(1); refilter(); } }),
  );
  const presetWrap = el('div', 'control');
  presetWrap.append(presetLabel, presets);
  const listen = segmented({
    labelKey: 'c7.listen', value: 'cleaned',
    options: [{ value: 'noisy', key: 'c7.listenNoisy' }, { value: 'cleaned', key: 'c7.listenClean' }],
    onChange: () => swapSource(),
  });
  const playBtn = button({ key: 'c7.play', cls: 'btn btn--primary', onClick: () => (src ? stop() : play()) });
  const score = el('p', 'inst__readout', { 'aria-live': 'polite' });
  const actions = el('div', 'inst__actions');
  actions.append(playBtn);
  ui.panel.append(formula, brush.el, presetWrap, listen.el, actions, score);
  if (!audioSupported()) playBtn.disabled = true;

  ui.hint.setAttribute('data-i18n', 'c7.hint');
  const reset = button({ key: 'view.reset', onClick: () => {} });
  ui.buttons.append(reset);
  apply(ui.root);

  const describe = () => {
    score.textContent = t('c7.snr', { a: num(snrBefore, 1), b: num(snrAfter, 1) });
  };
  on('langchange', () => { describe(); task?.invalidate(); });

  // ── filtering (inverse FFT): at most every 120 ms while painting, and once at the end ──
  let pending = 0, lastRun = 0;
  function refilter(now = true) {
    clearTimeout(pending);
    const run = () => {
      cleaned = applyFilter(X, mask);
      snrAfter = snr(tune, cleaned);
      lastRun = performance.now();
      describe();
      if (src && listen.value === 'cleaned') swapSource();
      task?.invalidate();
    };
    if (now || performance.now() - lastRun > 120) run();
    else pending = setTimeout(run, 120);
    task?.invalidate();
  }
  describe();

  // ── audio: loop the chosen version, keep the position when switching ──
  let audio = null, src = null, gain = null, startedAt = 0;
  const toBuffer = (x) => {
    const b = audio.ctx.createBuffer(1, LEN, RATE);
    const d = b.getChannelData(0);
    for (let i = 0; i < LEN; i++) d[i] = Math.max(-1, Math.min(1, x[i]));
    return b;
  };
  async function play() {
    audio = await getAudio();
    if (!audio) return;
    gain = audio.ctx.createGain();
    gain.gain.value = 0;
    gain.connect(audio.master);
    startedAt = audio.ctx.currentTime;
    startSource(0);
    ramp(gain.gain, 0.5, 0.08);
    playBtn.textContent = t('c7.stop'); playBtn.dataset.i18n = 'c7.stop';
    task.setAnimated(true);
  }
  function startSource(offset) {
    src = audio.ctx.createBufferSource();
    src.buffer = toBuffer(listen.value === 'cleaned' ? cleaned : noisy);
    src.loop = true;
    src.connect(gain);
    src.start(0, offset);
  }
  function swapSource() {
    if (!src) return;
    const offset = (audio.ctx.currentTime - startedAt) % (LEN / RATE);
    const old = src;
    old.stop(audio.ctx.currentTime + 0.02);
    startSource(offset);
    startedAt = audio.ctx.currentTime - offset;
    task?.invalidate();
  }
  function stop() {
    if (!src) return;
    ramp(gain.gain, 0, 0.06);
    const s = src;
    setTimeout(() => { s.stop(); s.disconnect(); }, 90);
    src = null;
    playBtn.textContent = t('c7.play'); playBtn.dataset.i18n = 'c7.play';
    task.setAnimated(false);
  }
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); }, { rootMargin: '25% 0px' }).observe(section);

  // ── canvas ──
  const { ctx, size } = autoCanvas(ui.canvas, () => task?.invalidate());
  const view = new ViewControls(ui.canvas, { minZoom: 0.6, maxZoom: 6, onChange: () => task?.invalidate(), resetButton: reset });
  let geom = null;   // spectrum box in canvas coordinates (set by draw)

  const toCanvas = (e) => {
    const r = ui.canvas.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    // undo the view transform (zoom about the centre + pan)
    return [(px - size.w / 2 - view.x) / view.zoom + size.w / 2, (py - size.h / 2 - view.y) / view.zoom + size.h / 2];
  };
  const inSpectrum = ([x, y]) => geom && x >= geom.x && x <= geom.x + geom.w && y >= geom.y - 6 && y <= geom.y + geom.h + 6;
  const paintAt = ([x]) => {
    const c = Math.floor(((x - geom.x) / geom.w) * COLS);
    const v = brush.value === 'cut' ? 0 : 1;
    // a brush about 1/40 of the axis wide
    for (let d = -4; d <= 4; d++) {
      const cc = c + d;
      if (cc >= 0 && cc < COLS) mask[colBand[cc]] = v;
    }
  };
  let painting = false;
  ui.canvas.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const p = toCanvas(e);
    if (!inSpectrum(p)) return;
    e.stopImmediatePropagation();          // the brush, not the pan gesture
    painting = true;
    ui.canvas.setPointerCapture(e.pointerId);
    paintAt(p); refilter(false);
  }, { capture: true });
  ui.canvas.addEventListener('pointermove', (e) => {
    const p = toCanvas(e);
    if (painting) { e.stopImmediatePropagation(); paintAt(p); refilter(false); return; }
    if (e.pointerType === 'mouse') ui.canvas.classList.toggle('is-brush', inSpectrum(p));
  }, { capture: true });
  const endPaint = (e) => { if (painting) { painting = false; e.stopImmediatePropagation(); refilter(true); } };
  ui.canvas.addEventListener('pointerup', endPaint, { capture: true });
  ui.canvas.addEventListener('pointercancel', endPaint, { capture: true });

  task = addTask({ el: ui.canvas, animated: false, update() { draw(); } });

  function draw() {
    const { w, h, dpr } = size;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
    ctx.setTransform(dpr * view.zoom, 0, 0, dpr * view.zoom, dpr * (w / 2 + view.x - (w / 2) * view.zoom), dpr * (h / 2 + view.y - (h / 2) * view.zoom));
    const lw = 1 / view.zoom;
    ctx.font = `${12 * lw}px ${SANS}`;
    const pad = 20;
    const waveH = Math.round((h - 2 * pad) * 0.3);
    const wave = { x: pad, y: pad, w: w - 2 * pad, h: waveH };
    geom = { x: pad + 40, y: pad + waveH + 30, w: w - 2 * pad - 40, h: h - pad - waveH - 30 - 22 - 58 };

    // ── wave: 60 ms of noisy (faint) and cleaned (verdigris); follows playback ──
    ctx.strokeStyle = C.hair; ctx.lineWidth = lw;
    ctx.strokeRect(wave.x, wave.y, wave.w, wave.h);
    const at = src ? Math.floor((((audio.ctx.currentTime - startedAt) % (LEN / RATE)) * RATE)) : Math.round(RATE * 1.02);
    const start = Math.min(LEN - WIN, Math.max(0, at));
    const trace = (x, style, width) => {
      ctx.strokeStyle = style; ctx.lineWidth = width * lw;
      ctx.beginPath();
      for (let i = 0; i < WIN; i += 2) {
        const px = wave.x + (i / WIN) * wave.w, py = wave.y + wave.h / 2 - x[start + i] * wave.h * 0.45;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke();
    };
    trace(noisy, C.ivory3, 1);
    trace(cleaned, C.verdigris, 2);
    ctx.fillStyle = C.ivory3; ctx.textAlign = 'left';
    ctx.fillText(t('c7.waveLabel'), wave.x + 8, wave.y + 16);

    // ── spectrum with the painted mask ──
    const g = geom;
    const dbMin = -110, dbMax = -10;
    const yOf = (db) => g.y + (1 - (Math.max(dbMin, Math.min(dbMax, db)) - dbMin) / (dbMax - dbMin)) * g.h;
    const xOf = (f) => g.x + (Math.log(f / F_LO) / Math.log(F_HI / F_LO)) * g.w;
    ctx.strokeStyle = C.hair; ctx.lineWidth = lw;
    ctx.strokeRect(g.x, g.y, g.w, g.h);
    // muted bands: brass hatching
    for (let c = 0; c < COLS; c++) {
      if (mask[colBand[c]] > 0.5) continue;
      ctx.fillStyle = 'rgba(203,164,94,0.16)';
      ctx.fillRect(g.x + (c / COLS) * g.w, g.y, g.w / COLS + 0.5, g.h);
    }
    // frequency grid and labels (skip labels that would collide)
    ctx.fillStyle = C.ivory3; ctx.textAlign = 'center';
    let lastLabel = -Infinity;
    for (const f of [50, 100, 200, 500, 1000, 2000, 5000, 10000]) {
      const x = xOf(f);
      ctx.beginPath(); ctx.moveTo(x, g.y); ctx.lineTo(x, g.y + g.h); ctx.strokeStyle = C.hair; ctx.stroke();
      if ((x - lastLabel) * view.zoom < 52) continue;
      ctx.fillText(f >= 1000 ? `${num(f / 1000)} kHz` : `${f} Hz`, x, g.y + g.h + 15 * lw);
      lastLabel = x;
    }
    // original spectrum (faint) and what is left after the filter (verdigris)
    const line = (style, width, keep) => {
      ctx.strokeStyle = style; ctx.lineWidth = width * lw;
      ctx.beginPath();
      let pen = false;
      for (let c = 0; c < COLS; c++) {
        const x = g.x + ((c + 0.5) / COLS) * g.w;
        const on_ = keep ? mask[colBand[c]] > 0.5 : true;
        const y = on_ ? yOf(colDb[c]) : g.y + g.h;
        pen ? ctx.lineTo(x, y) : (ctx.moveTo(x, y), pen = true);
      }
      ctx.stroke();
    };
    line(C.ivory3, 1, false);
    line(C.verdigris, 1.75, true);
    // name the three kinds of noise where they live
    ctx.fillStyle = C.ivory2; ctx.textAlign = 'center';
    ctx.fillText(t('c7.tagHum'), xOf(80), g.y + 16);
    ctx.fillText(t('c7.tagTune'), xOf(800), g.y + 16);
    ctx.fillText(t('c7.tagWhine'), xOf(3000), g.y + 16);
    ctx.fillText(t('c7.tagHiss'), xOf(9000), g.y + 16);
  }
}
