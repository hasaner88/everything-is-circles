// Chapter V — hear it.
// Eight drawbars set the amplitudes a_h of harmonics 1…8 of a fundamental f₀:
//     s(t) = Σ_{h=1}^{8} a_h sin(2π h f₀ t)
// played with a Web Audio PeriodicWave. The top trace is the wave (oscilloscope), the bottom
// one its spectrum (AnalyserNode = FFT) on a log-frequency axis. Silent, both are computed
// from the sliders; playing, they are measured from the real audio. The microphone is used
// only after an explicit click and an explanation; nothing is recorded or sent.
import { addTask } from '../core/loop.js';
import { ViewControls } from '../core/view-controls.js';
import { t, num } from '../core/i18n.js';
import { on, toast } from '../core/settings.js';
import { getAudio, audioSupported, ramp, spectralPeak, noteOf } from '../core/audio.js';
import { frame, autoCanvas, slider, button, tex, palette, el, apply } from '../core/instrument.js';

const TAU = Math.PI * 2;
const F_MIN = 40, F_MAX = 8000;           // spectrum axis (log)
const DB_MIN = -100, DB_MAX = -10;
const FFT = 8192;
const SANS = '"Atkinson Hyperlegible Next", "Segoe UI", system-ui, sans-serif';
const PRESETS = {
  pure: [1, 0, 0, 0, 0, 0, 0, 0],
  odd: [1, 0, 1 / 3, 0, 1 / 5, 0, 1 / 7, 0],            // the square wave's recipe (chapter III)
  all: [1, 1 / 2, 1 / 3, 1 / 4, 1 / 5, 1 / 6, 1 / 7, 1 / 8], // the sawtooth's recipe
  soft: [1, 0.5, 0.25, 0.12, 0.06, 0, 0, 0],
};

export function init(section) {
  const well = section.querySelector('.plate__well');
  const ui = frame(well, { labelKey: 'c5.canvasLabel' });
  const C = palette();
  let task = null;

  // ── audio state ──
  let audio = null, osc = null, vol = null, synthAn = null;
  let mic = null, micAn = null, micStream = null;
  const bufT = new Float32Array(FFT), bufF = new Float32Array(FFT / 2);

  // ── panel ──
  const formula = el('div', 'formula formula--main');
  tex(formula, String.raw`s(t)=\sum_{h=1}^{8}a_h\,\sin(2\pi\,h f_0\,t)`);

  const playBtn = button({ key: 'c5.play', cls: 'btn btn--primary', onClick: () => (osc ? stopSynth() : startSynth()) });
  const f0S = slider({ key: 'c5.f0', min: 110, max: 440, step: 1, value: 220, info: 'gloss.frequency', format: (v) => num(v) + ' Hz' });

  const barsWrap = el('div', 'control');
  const barsLabel = el('span', 'control__name', { 'data-i18n': 'c5.drawbars' });
  const bars = el('div', 'drawbars', { role: 'group' });
  const amps = PRESETS.odd.slice();
  const barInputs = amps.map((a, i) => {
    const cell = el('label', 'drawbar');
    const input = el('input', 'range range--v', { type: 'range', min: 0, max: 1, step: 0.01, value: a });
    const n = el('span', 'drawbar__n');
    n.textContent = `${i + 1}`;
    input.addEventListener('input', () => { amps[i] = Number(input.value); paintBar(i); changed(); });
    cell.append(input, n);
    bars.append(cell);
    return input;
  });
  const paintBar = (i) => {
    const inp = barInputs[i];
    inp.style.setProperty('--p', `${Number(inp.value) * 100}%`);
    inp.setAttribute('aria-label', t('c5.barLabel', { h: i + 1, f: num((i + 1) * f0S.value) }));
  };
  barsWrap.append(barsLabel, bars);
  const presetRow = el('div', 'inst__chips');
  for (const k of Object.keys(PRESETS)) {
    presetRow.append(button({ key: `c5.preset.${k}`, onClick: () => {
      PRESETS[k].forEach((v, i) => { amps[i] = v; barInputs[i].value = v; paintBar(i); });
      changed();
    } }));
  }
  const volS = slider({ key: 'c5.volume', min: 0, max: 1, step: 0.01, value: 0.5, format: (v) => num(v * 100) + ' %' });

  // microphone: explanation first, then the browser's own permission prompt
  const micBtn = button({ key: 'c5.mic', onClick: () => (mic ? stopMic() : explain.hidden = false) });
  const explain = el('div', 'mic-note');
  explain.hidden = true;
  const explainText = el('p', '', { 'data-i18n': 'c5.micExplain' });
  const explainRow = el('div', 'inst__actions');
  explainRow.append(
    button({ key: 'c5.micAllow', cls: 'btn btn--primary', onClick: () => { explain.hidden = true; startMic(); } }),
    button({ key: 'c5.micCancel', onClick: () => { explain.hidden = true; micBtn.focus(); } }),
  );
  explain.append(explainText, explainRow);
  const readout = el('p', 'inst__readout', { 'aria-live': 'polite' });

  const actions = el('div', 'inst__actions');
  actions.append(playBtn);
  const micRow = el('div', 'inst__actions');
  micRow.append(micBtn);
  ui.panel.append(formula, actions, f0S.el, barsWrap, presetRow, volS.el, micRow, explain, readout);

  ui.hint.setAttribute('data-i18n', 'view.hintPan');
  const reset = button({ key: 'view.reset', onClick: () => {} });
  ui.buttons.append(reset);
  apply(ui.root);
  barInputs.forEach((_, i) => paintBar(i));

  if (!audioSupported()) { playBtn.disabled = true; micBtn.disabled = true; }

  // ── audio ──
  function wave() {
    const real = new Float32Array(9), imag = new Float32Array(9);
    amps.forEach((a, i) => { imag[i + 1] = a; });
    return audio.ctx.createPeriodicWave(real, imag);   // normalised: the peak stays the same
  }
  async function startSynth() {
    audio = await getAudio();
    if (!audio) return;
    osc = audio.ctx.createOscillator();
    osc.frequency.value = f0S.value;
    osc.setPeriodicWave(wave());
    vol = audio.ctx.createGain();
    vol.gain.value = 0;
    synthAn = audio.ctx.createAnalyser();
    synthAn.fftSize = FFT;
    synthAn.smoothingTimeConstant = 0.5;
    // analyse before the volume, so the traces stay readable at any volume
    osc.connect(synthAn).connect(vol).connect(audio.master);
    osc.start();
    ramp(vol.gain, 0.35 * volS.value, 0.06);
    playBtn.textContent = t('c5.stop'); playBtn.dataset.i18n = 'c5.stop';
    sync();
  }
  function stopSynth() {
    if (!osc) return;
    const o = osc;
    ramp(vol.gain, 0, 0.06);
    setTimeout(() => { o.stop(); o.disconnect(); }, 90);
    osc = null; synthAn = null;
    playBtn.textContent = t('c5.play'); playBtn.dataset.i18n = 'c5.play';
    sync();
  }
  async function startMic() {
    if (!navigator.mediaDevices?.getUserMedia) { toast(t('c5.micInsecure')); return; }
    try {
      audio = await getAudio();
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch (err) {
      toast(t(err?.name === 'NotAllowedError' ? 'c5.micDenied' : 'c5.micNone'));
      return;
    }
    mic = audio.ctx.createMediaStreamSource(micStream);
    micAn = audio.ctx.createAnalyser();
    micAn.fftSize = FFT;
    micAn.smoothingTimeConstant = 0.6;
    mic.connect(micAn);                 // not connected to the speakers: no feedback, nothing stored
    micBtn.textContent = t('c5.micStop'); micBtn.dataset.i18n = 'c5.micStop';
    sync();
  }
  function stopMic() {
    micStream?.getTracks().forEach((tr) => tr.stop());
    mic?.disconnect();
    mic = null; micAn = null; micStream = null;
    micBtn.textContent = t('c5.mic'); micBtn.dataset.i18n = 'c5.mic';
    sync();
  }
  // stop sound when the chapter scrolls far away
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) { stopSynth(); } }, { rootMargin: '25% 0px' }).observe(section);

  function changed() {
    if (osc) osc.setPeriodicWave(wave());
    task?.invalidate();
  }
  f0S.onInput((v) => {
    if (osc) osc.frequency.setTargetAtTime(v, audio.ctx.currentTime, 0.02);
    barInputs.forEach((_, i) => paintBar(i));
    task?.invalidate();
  });
  volS.onInput((v) => { if (vol) ramp(vol.gain, 0.35 * v, 0.05); });
  on('langchange', () => { barInputs.forEach((_, i) => paintBar(i)); task?.invalidate(); });

  function sync() {
    task?.setAnimated(!!(osc || mic));
    task?.invalidate();
    if (!mic) readout.textContent = osc ? t('c5.measuring') : t('c5.computed');
  }

  // ── drawing ──
  const { ctx, size } = autoCanvas(ui.canvas, () => task?.invalidate());
  const view = new ViewControls(ui.canvas, { minZoom: 0.6, maxZoom: 6, onChange: () => task?.invalidate(), resetButton: reset });
  let lastReadout = 0;

  task = addTask({ el: ui.canvas, animated: false, update() { draw(); } });
  sync();

  function draw() {
    const { w, h, dpr } = size;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
    ctx.setTransform(dpr * view.zoom, 0, 0, dpr * view.zoom, dpr * (w / 2 + view.x - (w / 2) * view.zoom), dpr * (h / 2 + view.y - (h / 2) * view.zoom));
    const lw = 1 / view.zoom;
    const pad = 20, gap = 28;
    const scopeH = Math.round((h - 2 * pad - gap) * 0.42);
    const spec = { x: pad + 36, y: pad + scopeH + gap, w: w - 2 * pad - 36, h: h - 2 * pad - scopeH - gap - 18 };
    const scope = { x: pad, y: pad, w: w - 2 * pad, h: scopeH };
    const an = micAn || synthAn;
    ctx.font = `${12 * lw}px ${SANS}`;
    ctx.lineWidth = lw;

    // ── oscilloscope ──
    ctx.strokeStyle = C.hair;
    ctx.strokeRect(scope.x, scope.y, scope.w, scope.h);
    ctx.beginPath(); ctx.moveTo(scope.x, scope.y + scope.h / 2); ctx.lineTo(scope.x + scope.w, scope.y + scope.h / 2); ctx.stroke();
    ctx.fillStyle = C.ivory3; ctx.textAlign = 'left';
    ctx.fillText(t(mic ? 'c5.scopeMic' : 'c5.scope'), scope.x + 8, scope.y + 16);
    ctx.strokeStyle = C.brass; ctx.lineWidth = 2 * lw;
    ctx.beginPath();
    if (an) {
      an.getFloatTimeDomainData(bufT);
      // trigger on a rising zero crossing so the trace stands still
      let start = 0;
      for (let i = 1; i < FFT / 2; i++) if (bufT[i - 1] < 0 && bufT[i] >= 0) { start = i; break; }
      const shown = Math.min(FFT - start, Math.round((audio.ctx.sampleRate / f0S.value) * 3));
      let peakAbs = 0.05;
      for (let i = 0; i < shown; i++) peakAbs = Math.max(peakAbs, Math.abs(bufT[start + i]));
      for (let i = 0; i < shown; i++) {
        const x = scope.x + (i / (shown - 1)) * scope.w;
        const y = scope.y + scope.h / 2 - (bufT[start + i] / peakAbs) * scope.h * 0.42;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
    } else {
      // computed: three periods of s(t), scaled to its own peak
      const n = 600;
      const vals = new Float32Array(n);
      let peakAbs = 1e-6;
      for (let i = 0; i < n; i++) {
        const ph = (i / (n - 1)) * 3 * TAU;
        let s = 0;
        for (let k = 0; k < 8; k++) s += amps[k] * Math.sin((k + 1) * ph);
        vals[i] = s; peakAbs = Math.max(peakAbs, Math.abs(s));
      }
      for (let i = 0; i < n; i++) {
        const x = scope.x + (i / (n - 1)) * scope.w;
        const y = scope.y + scope.h / 2 - (vals[i] / peakAbs) * scope.h * 0.42;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
    }
    ctx.stroke();

    // ── spectrum, log-frequency axis ──
    const fx = (f) => spec.x + (Math.log(f / F_MIN) / Math.log(F_MAX / F_MIN)) * spec.w;
    const dy = (db) => spec.y + (1 - (Math.max(DB_MIN, Math.min(DB_MAX, db)) - DB_MIN) / (DB_MAX - DB_MIN)) * spec.h;
    ctx.lineWidth = lw; ctx.strokeStyle = C.hair; ctx.fillStyle = C.ivory3;
    ctx.strokeRect(spec.x, spec.y, spec.w, spec.h);
    ctx.textAlign = 'center';
    let lastLabel = -Infinity;
    for (const f of [50, 100, 200, 500, 1000, 2000, 5000]) {
      const x = fx(f);
      ctx.beginPath(); ctx.moveTo(x, spec.y); ctx.lineTo(x, spec.y + spec.h); ctx.stroke();
      if ((x - lastLabel) * view.zoom < 56) continue;          // skip labels that would collide
      ctx.fillText(f >= 1000 ? `${num(f / 1000)} kHz` : `${f} Hz`, x, spec.y + spec.h + 15 * lw);
      lastLabel = x;
    }
    ctx.textAlign = 'right';
    for (const db of [-20, -50, -80]) ctx.fillText(`${db} dB`, spec.x - 6 * lw, dy(db) + 4 * lw);
    ctx.textAlign = 'left';
    ctx.fillText(t('c5.spectrum'), spec.x + 8, spec.y + 16);

    ctx.strokeStyle = C.verdigris; ctx.lineWidth = 2 * lw;
    if (an) {
      an.getFloatFrequencyData(bufF);
      const binHz = audio.ctx.sampleRate / FFT;
      ctx.beginPath();
      let started = false;
      for (let k = 1; k < bufF.length; k++) {
        const f = k * binHz;
        if (f < F_MIN) continue;
        if (f > F_MAX) break;
        const x = fx(f), y = dy(bufF[k]);
        started ? ctx.lineTo(x, y) : (ctx.moveTo(x, y), started = true);
      }
      ctx.stroke();
      if (mic) {
        const p = spectralPeak(bufF, audio.ctx.sampleRate, FFT, 150, 5000);
        const now = performance.now();
        if (p.level > -75) {
          ctx.fillStyle = C.verdigris;
          ctx.beginPath(); ctx.arc(fx(p.freq), dy(p.level), 5 * lw, 0, TAU); ctx.fill();
          if (now - lastReadout > 250) {
            const nt = noteOf(p.freq);
            readout.textContent = t('c5.peak', { f: num(p.freq), note: nt.name, c: (nt.cents >= 0 ? '+' : '−') + Math.abs(nt.cents) });
            lastReadout = now;
          }
        } else if (now - lastReadout > 250) { readout.textContent = t('c5.listening'); lastReadout = now; }
      }
    } else {
      // computed: one line per harmonic at h·f₀, height = 20·log10(a_h) relative to the loudest
      const top = Math.max(...amps, 1e-6);
      for (let k = 0; k < 8; k++) {
        if (amps[k] <= 0.001) continue;
        const f = (k + 1) * f0S.value;
        const db = -20 + 20 * Math.log10(amps[k] / top);
        ctx.beginPath(); ctx.moveTo(fx(f), spec.y + spec.h); ctx.lineTo(fx(f), dy(db)); ctx.stroke();
        ctx.fillStyle = C.verdigris;
        ctx.beginPath(); ctx.arc(fx(f), dy(db), 3.5 * lw, 0, TAU); ctx.fill();
      }
    }
  }
}
