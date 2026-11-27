// 8×8 DCT-II and its inverse, as in JPEG:
//   F(u,v) = ¼ C(u) C(v) Σ_x Σ_y f(x,y) cos((2x+1)uπ/16) cos((2y+1)vπ/16),  C(0) = 1/√2, else 1
//   f(x,y) = ¼ Σ_u Σ_v C(u) C(v) F(u,v) cos((2x+1)uπ/16) cos((2y+1)vπ/16)
// Computed separably with a precomputed 8×8 basis table.

const B = new Float64Array(64);   // B[u*8 + x] = ½ C(u) cos((2x+1)uπ/16)
for (let u = 0; u < 8; u++) {
  const c = u === 0 ? Math.SQRT1_2 : 1;
  for (let x = 0; x < 8; x++) B[u * 8 + x] = 0.5 * c * Math.cos(((2 * x + 1) * u * Math.PI) / 16);
}
const tmp = new Float64Array(64);

/** block: 64 values row-major [y*8 + x] → out: 64 coefficients [v*8 + u]. */
export function dct8(block, out) {
  for (let y = 0; y < 8; y++) {           // rows: x → u
    for (let u = 0; u < 8; u++) {
      let s = 0;
      for (let x = 0; x < 8; x++) s += B[u * 8 + x] * block[y * 8 + x];
      tmp[y * 8 + u] = s;
    }
  }
  for (let u = 0; u < 8; u++) {           // columns: y → v
    for (let v = 0; v < 8; v++) {
      let s = 0;
      for (let y = 0; y < 8; y++) s += B[v * 8 + y] * tmp[y * 8 + u];
      out[v * 8 + u] = s;
    }
  }
  return out;
}

export function idct8(coef, out) {
  for (let v = 0; v < 8; v++) {           // u → x
    for (let x = 0; x < 8; x++) {
      let s = 0;
      for (let u = 0; u < 8; u++) s += B[u * 8 + x] * coef[v * 8 + u];
      tmp[v * 8 + x] = s;
    }
  }
  for (let x = 0; x < 8; x++) {           // v → y
    for (let y = 0; y < 8; y++) {
      let s = 0;
      for (let v = 0; v < 8; v++) s += B[v * 8 + y] * tmp[v * 8 + x];
      out[y * 8 + x] = s;
    }
  }
  return out;
}

/** Zero every coefficient except the `keep` largest in magnitude. Returns the mask used. */
export function keepStrongest(coef, keep, mask = new Uint8Array(64)) {
  const idx = Array.from({ length: 64 }, (_, i) => i).sort((a, b) => Math.abs(coef[b]) - Math.abs(coef[a]));
  mask.fill(0);
  for (let i = 0; i < keep; i++) mask[idx[i]] = 1;
  for (let i = 0; i < 64; i++) if (!mask[i]) coef[i] = 0;
  return mask;
}

/**
 * Compress a grayscale image (Float32/Uint8 values 0..255, width and height multiples of 8)
 * keeping `keep` coefficients per block. Returns the rebuilt image and all coefficients/masks.
 */
export function compress(pixels, w, h, keep) {
  const out = new Float32Array(w * h);
  const coefs = new Float32Array(w * h);
  const masks = new Uint8Array(w * h);
  const blk = new Float64Array(64), c = new Float64Array(64), r = new Float64Array(64), m = new Uint8Array(64);
  for (let by = 0; by < h; by += 8) {
    for (let bx = 0; bx < w; bx += 8) {
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) blk[y * 8 + x] = pixels[(by + y) * w + bx + x] - 128;
      dct8(blk, c);
      const base = ((by / 8) * (w / 8) + bx / 8) * 64;
      for (let i = 0; i < 64; i++) coefs[base + i] = c[i];
      keepStrongest(c, keep, m);
      for (let i = 0; i < 64; i++) masks[base + i] = m[i];
      idct8(c, r);
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        out[(by + y) * w + bx + x] = Math.max(0, Math.min(255, Math.round(r[y * 8 + x] + 128)));
      }
    }
  }
  return { out, coefs, masks };
}

/** Peak signal-to-noise ratio in dB for 8-bit images. */
export function psnr(a, b) {
  let mse = 0;
  for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; mse += d * d; }
  mse /= a.length;
  return mse === 0 ? Infinity : 10 * Math.log10((255 * 255) / mse);
}
