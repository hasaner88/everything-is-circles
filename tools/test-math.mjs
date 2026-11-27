// Dev-only self-tests for the math modules.  Usage:  node tools/test-math.mjs
import { fft, naiveDft } from '../js/math/fft.js';
import { resampleClosed, circlesOf, evalAt, byFrequency } from '../js/math/dft-path.js';
import { terms, partialSum, ideal, peak } from '../js/math/waves.js';

let fails = 0;
const ok = (cond, msg) => { console.log((cond ? '  ✓ ' : '  ✗ ') + msg); if (!cond) fails++; };
const close = (a, b, tol) => Math.abs(a - b) <= tol;

// 1. FFT agrees with the naive DFT
{
  const n = 64;
  const re = Float64Array.from({ length: n }, (_, i) => Math.sin(i * 0.7) + (i % 5) * 0.1);
  const im = Float64Array.from({ length: n }, (_, i) => Math.cos(i * 1.3) - 0.2);
  const ref = naiveDft(re, im);
  fft(re, im);
  let err = 0;
  for (let k = 0; k < n; k++) err = Math.max(err, Math.abs(re[k] - ref.re[k]), Math.abs(im[k] - ref.im[k]));
  ok(err < 1e-9, `FFT matches naive DFT (max error ${err.toExponential(1)})`);
}

// 2. A circle of radius 2 turning 3 times gives exactly one circle k = 3, r = 2
{
  const pts = Array.from({ length: 300 }, (_, i) => {
    const a = (2 * Math.PI * 3 * i) / 300;
    return [2 * Math.cos(a), 2 * Math.sin(a)];
  });
  const { xs, ys } = resampleClosed(pts, 512);
  const c = circlesOf(xs, ys);
  ok(c[0].k === 3 && close(c[0].r, 2, 0.01) && c[1].r < 0.01, `pure circle → k=${c[0].k}, r=${c[0].r.toFixed(4)}, next r=${c[1].r.toExponential(1)}`);
}

// 3. With all N circles the drawing is reproduced at the samples
{
  const pts = [[0, 0], [4, 0], [4, 3], [1, 5], [0, 3]];
  const { xs, ys } = resampleClosed(pts, 512);
  const c = circlesOf(xs, ys);
  let err = 0;
  for (let s = 0; s < 512; s += 37) {
    const [x, y] = evalAt(c, c.length, s / 512);
    err = Math.max(err, Math.hypot(x - xs[s], y - ys[s]));
  }
  ok(err < 1e-9, `all circles reproduce the samples (max error ${err.toExponential(1)})`);
  const f = byFrequency(c);
  ok(f[0].k === 0 && f[1].k === 1 && f[2].k === -1 && f[3].k === 2, 'frequency order 0, 1, −1, 2, …');
}

// 4. Resampling is equally spaced along the length
{
  const { xs, ys, length } = resampleClosed([[0, 0], [10, 0], [10, 10], [0, 10]], 40);
  ok(close(length, 40, 1e-9) && close(xs[1] - xs[0], 1, 1e-9) && close(ys[11], 1, 1e-9), 'arc-length resampling of a 10×10 square');
}

// 5. Series converge to the ideal waves away from jumps
for (const shape of ['square', 'sawtooth', 'triangle']) {
  const list = terms(shape, 400);
  const x = 1.1;
  const v = partialSum(list, x), target = ideal(shape, x);
  ok(close(v, target, 0.01), `${shape}: partial sum ${v.toFixed(4)} ≈ ideal ${target.toFixed(4)} at x = 1.1`);
}

// 6. Gibbs: the square-wave peak tends to ≈ 1.179 and does not shrink
{
  const p10 = peak(terms('square', 10)), p50 = peak(terms('square', 50), 32768), p200 = peak(terms('square', 200), 131072);
  ok(close(p50, 1.179, 0.003) && close(p200, 1.179, 0.002) && p10 > 1.17,
    `square-wave peak: ${p10.toFixed(4)} (10 terms), ${p50.toFixed(4)} (50), ${p200.toFixed(4)} (200)`);
}

// 7. DCT: constant block → only DC = 8·value; round trip; energy preserved (orthonormal)
{
  const { dct8, idct8, compress, psnr } = await import('../js/math/dct8.js');
  const flat = new Float64Array(64).fill(10), c = new Float64Array(64);
  dct8(flat, c);
  const rest = c.slice(1).reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  ok(close(c[0], 80, 1e-9) && rest < 1e-9, `DCT of a flat block: DC = ${c[0].toFixed(3)}, others ≤ ${rest.toExponential(1)}`);
  const blk = Float64Array.from({ length: 64 }, (_, i) => Math.sin(i * 1.7) * 50 + (i % 7) * 9);
  const back = new Float64Array(64);
  dct8(blk, c); idct8(c, back);
  let err = 0, e1 = 0, e2 = 0;
  for (let i = 0; i < 64; i++) { err = Math.max(err, Math.abs(back[i] - blk[i])); e1 += blk[i] ** 2; e2 += c[i] ** 2; }
  ok(err < 1e-9 && close(e1, e2, 1e-6), `DCT round trip (error ${err.toExponential(1)}), energy ${e1.toFixed(2)} = ${e2.toFixed(2)}`);
  const img = Float32Array.from({ length: 16 * 16 }, (_, i) => 128 + 60 * Math.sin(i * 0.3));
  ok(psnr(img, compress(img, 16, 16, 64).out) > 45, 'keeping all 64 coefficients rebuilds the image (PSNR > 45 dB)');
}

// 8. Fourier filter: an all-pass mask gives the signal back; cutting the hum and the
//    whine (and hiss above the tune) makes the result closer to the clean tune
{
  const { makeSignals, spectrumOf, applyFilter, snr, bandOf, bandEdge, BANDS } = await import('../js/math/noisy-tune.js');
  const { tune, noisy } = makeSignals();
  const X = spectrumOf(noisy);
  const all = new Float64Array(BANDS).fill(1);
  const back = applyFilter(X, all);
  let err = 0;
  for (let i = 0; i < back.length; i += 97) err = Math.max(err, Math.abs(back[i] - noisy[i]));
  ok(err < 1e-9, `all-pass filter returns the signal (max error ${err.toExponential(1)})`);
  const m = new Float64Array(BANDS).fill(1);
  for (let b = 0; b < BANDS; b++) { const f0 = bandEdge(b), f1 = bandEdge(b + 1); if (f1 < 300 || f0 > 2800) m[b] = 0; }
  const before = snr(tune, noisy), after = snr(tune, applyFilter(X, m));
  ok(after > before + 6, `cutting below 300 Hz and above 2.8 kHz: SNR ${before.toFixed(1)} dB → ${after.toFixed(1)} dB`);
  ok(bandOf(50) < bandOf(300) && bandOf(3000) > bandOf(2800), 'band index grows with frequency');
}

// 9. Peak finder with parabolic interpolation, and note names
{
  const { spectralPeak, noteOf } = await import('../js/core/audio.js');
  const fs = 48000, n = 4096, f0 = 1234.5;
  const re = Float64Array.from({ length: n }, (_, i) => Math.sin((2 * Math.PI * f0 * i) / fs) * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n)));
  const im = new Float64Array(n);
  fft(re, im);
  const db = Float32Array.from({ length: n / 2 }, (_, k) => 20 * Math.log10(Math.hypot(re[k], im[k]) + 1e-12));
  const p = spectralPeak(db, fs, n, 100, 5000);
  ok(Math.abs(p.freq - f0) < 2, `peak of a ${f0} Hz tone found at ${p.freq.toFixed(1)} Hz (bin width ${(fs / n).toFixed(1)} Hz)`);
  ok(noteOf(440).name === 'A4' && noteOf(261.63).name === 'C4', 'note names: 440 Hz = A4, 261.63 Hz = C4');
}

console.log(fails ? `\n${fails} test(s) failed.` : '\nAll math tests passed.');
process.exit(fails ? 1 : 0);
