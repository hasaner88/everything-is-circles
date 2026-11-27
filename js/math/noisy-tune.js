// A short tune with three kinds of noise on top, and a Fourier filter to clean it.
//   tune   eight notes (equal temperament, A4 = 440 Hz), each with harmonics 1–4
//   hum    50 Hz mains hum (the mains frequency in Europe) with harmonics at 100 and 150 Hz
//   whine  a steady 3 kHz tone, like a whistle from nearby electronics
//   hiss   white noise (equal strength at every frequency)
// Filtering: X = FFT(x); Y(f) = H(f)·X(f); y = IFFT(Y). H is 0 where the visitor has painted.
import { fft, ifft } from './fft.js';

export const RATE = 32768;          // samples per second
export const LEN = 1 << 17;         // 131 072 samples = 4 s, a power of two for the FFT
export const F_LO = 20, F_HI = 16000;
export const BANDS = 160;           // filter resolution: log-spaced bands from 20 Hz to 16 kHz

const note = (n) => 440 * Math.pow(2, n / 12);   // n semitones from A4
const TUNE = [0, 3, 7, 5, 3, 0, -2, 0];          // A4 C5 E5 D5 C5 A4 G4 A4

export function makeSignals() {
  const tune = new Float64Array(LEN), noise = new Float64Array(LEN);
  const step = LEN / TUNE.length;
  TUNE.forEach((n, i) => {
    const f = note(n), start = Math.round(i * step);
    for (let s = 0; s < step; s++) {
      const t = s / RATE;
      const env = Math.min(1, t / 0.01) * Math.exp(-2.2 * t);
      let v = 0;
      [1, 0.5, 0.25, 0.12].forEach((a, h) => { v += a * Math.sin(2 * Math.PI * f * (h + 1) * t); });
      tune[start + s] = 0.42 * env * v;
    }
  });
  let seed = 12345;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let s = 0; s < LEN; s++) {
    const t = s / RATE;
    const hum = 0.22 * Math.sin(2 * Math.PI * 50 * t) + 0.1 * Math.sin(2 * Math.PI * 100 * t) + 0.06 * Math.sin(2 * Math.PI * 150 * t);
    const whine = 0.07 * Math.sin(2 * Math.PI * 3000 * t);
    noise[s] = hum + whine + 0.05 * rnd();
  }
  const noisy = new Float64Array(LEN);
  for (let s = 0; s < LEN; s++) noisy[s] = tune[s] + noise[s];
  return { tune, noise, noisy };
}

export const bandOf = (f) => {
  if (f <= F_LO) return 0;
  return Math.min(BANDS - 1, Math.floor((Math.log(f / F_LO) / Math.log(F_HI / F_LO)) * BANDS));
};
export const bandEdge = (b) => F_LO * Math.pow(F_HI / F_LO, b / BANDS);

/** Forward transform of the noisy signal, done once. */
export function spectrumOf(x) {
  const re = Float64Array.from(x), im = new Float64Array(LEN);
  fft(re, im);
  return { re, im };
}

/** Apply the band mask (0..1 per band) and transform back. Returns the filtered signal. */
export function applyFilter(X, mask) {
  const re = new Float64Array(LEN), im = new Float64Array(LEN);
  for (let k = 0; k <= LEN / 2; k++) {
    const g = mask[bandOf((k * RATE) / LEN)];
    re[k] = X.re[k] * g; im[k] = X.im[k] * g;
    if (k > 0 && k < LEN / 2) { re[LEN - k] = X.re[LEN - k] * g; im[LEN - k] = X.im[LEN - k] * g; }
  }
  ifft(re, im);
  return re;
}

/** Signal-to-noise ratio in dB of `y` measured against the clean tune. */
export function snr(tune, y) {
  let s = 0, e = 0;
  for (let i = 0; i < LEN; i++) { s += tune[i] * tune[i]; const d = y[i] - tune[i]; e += d * d; }
  return 10 * Math.log10(s / (e || 1e-12));
}
