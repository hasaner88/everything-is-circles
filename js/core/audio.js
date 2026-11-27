// One shared AudioContext, created only after a user gesture (browsers require it).
// Everything goes through a limiter-ish master gain so nothing can get loud.
let ctx = null;
let master = null;

export function audioSupported() {
  return !!(window.AudioContext || window.webkitAudioContext);
}

/** Call from a click handler. Returns {ctx, master} or null. */
export async function getAudio() {
  if (!audioSupported()) return null;
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12;
    comp.ratio.value = 8;
    master = ctx.createGain();
    master.gain.value = 0.8;
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === 'suspended') await ctx.resume();
  return { ctx, master };
}

/** Smooth gain change (no clicks). */
export function ramp(param, value, seconds = 0.04) {
  const now = ctx.currentTime;
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  param.linearRampToValueAtTime(value, now + seconds);
}

/**
 * Peak of a spectrum in dB (Float32Array from AnalyserNode) between two frequencies,
 * refined by fitting a parabola through the top bin and its neighbours:
 *   δ = ½ (α − γ) / (α − 2β + γ),  f = (k + δ) · fs / N
 */
export function spectralPeak(db, sampleRate, fftSize, fMin, fMax) {
  const binHz = sampleRate / fftSize;
  const k0 = Math.max(1, Math.floor(fMin / binHz));
  const k1 = Math.min(db.length - 2, Math.ceil(fMax / binHz));
  let k = k0;
  for (let i = k0; i <= k1; i++) if (db[i] > db[k]) k = i;
  const a = db[k - 1], b = db[k], c = db[k + 1];
  const den = a - 2 * b + c;
  const d = den !== 0 ? (0.5 * (a - c)) / den : 0;
  return { freq: (k + Math.max(-0.5, Math.min(0.5, d))) * binHz, level: b };
}

/** Nearest musical note name (A4 = 440 Hz, equal temperament) and the offset in cents. */
export function noteOf(freq) {
  const names = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const n = 12 * Math.log2(freq / 440) + 57;          // 57 = A4 counted from C0
  const r = Math.round(n);
  return { name: names[((r % 12) + 12) % 12] + Math.floor(r / 12), cents: Math.round((n - r) * 100) };
}
