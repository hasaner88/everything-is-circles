// Fourier series of three classic waves, all with period 2π and peak value 1.
//   square    (4/π)  Σ_{k odd}            sin(kx) / k
//   sawtooth  (2/π)  Σ_{k≥1} (−1)^{k+1}  sin(kx) / k          (ramp from −1 to 1, drops at x = π)
//   triangle  (8/π²) Σ_{k odd} (−1)^{(k−1)/2} sin(kx) / k²
// `terms(shape, n)` returns the first n non-zero terms as {k, a} with the
// partial sum  Σ a · sin(k x).

export const SHAPES = ['square', 'sawtooth', 'triangle'];

export function terms(shape, n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    if (shape === 'square') {
      const k = 2 * i + 1;
      out.push({ k, a: 4 / (Math.PI * k) });
    } else if (shape === 'sawtooth') {
      const k = i + 1;
      out.push({ k, a: ((k % 2 ? 1 : -1) * 2) / (Math.PI * k) });
    } else {
      const k = 2 * i + 1;
      out.push({ k, a: ((i % 2 ? -1 : 1) * 8) / (Math.PI * Math.PI * k * k) });
    }
  }
  return out;
}

export function partialSum(list, x) {
  let s = 0;
  for (const { k, a } of list) s += a * Math.sin(k * x);
  return s;
}

/** The ideal wave (the limit of the series). */
export function ideal(shape, x) {
  const u = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);   // 0..2π
  if (shape === 'square') return u < Math.PI ? 1 : -1;
  if (shape === 'sawtooth') return u < Math.PI ? u / Math.PI : u / Math.PI - 2;
  // triangle: 0 at 0, 1 at π/2, 0 at π, −1 at 3π/2
  if (u < Math.PI / 2) return u / (Math.PI / 2);
  if (u < (3 * Math.PI) / 2) return 1 - (u - Math.PI / 2) / (Math.PI / 2);
  return -1 + (u - (3 * Math.PI) / 2) / (Math.PI / 2);
}

/** Highest value of the partial sum over one period (numerical, fine grid). */
export function peak(list, samples = 8192) {
  let best = -Infinity;
  for (let s = 0; s < samples; s++) {
    const v = partialSum(list, (s / samples) * 2 * Math.PI);
    if (v > best) best = v;
  }
  return best;
}
