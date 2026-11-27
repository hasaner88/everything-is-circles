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

console.log(fails ? `\n${fails} test(s) failed.` : '\nAll math tests passed.');
process.exit(fails ? 1 : 0);
