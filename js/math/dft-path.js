// A closed drawing → circles.
//  1. Resample the path to N points equally spaced along its length (the closing
//     segment from the last point back to the first is included).
//  2. Treat each point as a complex number z_n = x_n + i·y_n and take the DFT
//        X_k = (1/N) Σ_{n=0}^{N−1} z_n e^{−2πi k n / N}
//  3. Then  z(t) ≈ Σ_k X_k e^{2πi k t},  t ∈ [0, 1),  with signed frequencies
//     k = 0, ±1, ±2, …  Each term is one circle: radius |X_k|, turning k times
//     per loop, starting at angle arg X_k.
import { fft } from './fft.js';

export const N = 512;

/** points: [[x, y], …] (at least 3). Returns Float64Arrays xs, ys of length n. */
export function resampleClosed(points, n = N) {
  const pts = points.slice();
  const m = pts.length;
  const seg = new Float64Array(m);
  let total = 0;
  for (let i = 0; i < m; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[(i + 1) % m];
    seg[i] = Math.hypot(x1 - x0, y1 - y0);
    total += seg[i];
  }
  const xs = new Float64Array(n), ys = new Float64Array(n);
  if (total === 0) { xs.fill(pts[0][0]); ys.fill(pts[0][1]); return { xs, ys, length: 0 }; }
  let i = 0, acc = 0;
  for (let s = 0; s < n; s++) {
    const target = (s / n) * total;
    while (acc + seg[i] < target && i < m - 1) { acc += seg[i]; i++; }
    const f = seg[i] > 0 ? (target - acc) / seg[i] : 0;
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[(i + 1) % m];
    xs[s] = x0 + (x1 - x0) * f;
    ys[s] = y0 + (y1 - y0) * f;
  }
  return { xs, ys, length: total };
}

/**
 * Returns the circles as [{k, re, im, r, p}], sorted by radius (largest first).
 * Frequencies are signed: k ∈ [−N/2, N/2).
 */
export function circlesOf(xs, ys) {
  const n = xs.length;
  const re = Float64Array.from(xs), im = Float64Array.from(ys);
  fft(re, im);
  const out = [];
  for (let j = 0; j < n; j++) {
    const k = j < n / 2 ? j : j - n;
    const cr = re[j] / n, ci = im[j] / n;
    out.push({ k, re: cr, im: ci, r: Math.hypot(cr, ci), p: Math.atan2(ci, cr) });
  }
  out.sort((a, b) => b.r - a.r);
  return out;
}

/** Order circles by frequency: 0, 1, −1, 2, −2, … */
export function byFrequency(circles) {
  const key = (k) => (k === 0 ? 0 : k > 0 ? 2 * k - 1 : -2 * k);
  return circles.slice().sort((a, b) => key(a.k) - key(b.k));
}

/** Point of the partial sum of the given circles at t ∈ [0,1). */
export function evalAt(circles, count, t) {
  let x = 0, y = 0;
  for (let i = 0; i < count; i++) {
    const c = circles[i];
    const a = 2 * Math.PI * c.k * t;
    const cos = Math.cos(a), sin = Math.sin(a);
    x += c.re * cos - c.im * sin;
    y += c.re * sin + c.im * cos;
  }
  return [x, y];
}

/** The whole reconstructed curve with `count` circles, sampled at `samples` points. */
export function curve(circles, count, samples = 1024) {
  const xs = new Float32Array(samples), ys = new Float32Array(samples);
  for (let s = 0; s < samples; s++) {
    const [x, y] = evalAt(circles, count, s / samples);
    xs[s] = x; ys[s] = y;
  }
  return { xs, ys };
}
