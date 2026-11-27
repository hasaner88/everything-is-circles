// Chapter VI — compress it.
// A grayscale picture (drawn by code: an engraving-style view of the orrery, so no photo
// is downloaded) is cut into 8×8 blocks. Each block → 64 DCT coefficients; only the
// strongest k are kept, the rest set to zero, and the block is rebuilt with the inverse DCT.
// Left of the divider: original; right: rebuilt. Click a block to inspect its 64 numbers.
// Real JPEG also quantises the coefficients and entropy-codes them; this shows the idea only.
import { addTask } from '../core/loop.js';
import { ViewControls } from '../core/view-controls.js';
import { t, num } from '../core/i18n.js';
import { on } from '../core/settings.js';
import { infoButton } from '../core/tooltips.js';
import { frame, autoCanvas, slider, toggle, button, tex, palette, el, apply } from '../core/instrument.js';
import { compress, psnr } from '../math/dct8.js';

const W = 320, H = 320;   // image size (40 × 40 blocks)

/** The test picture: smooth gradients, fine lines, text and hard edges, so every kind of loss shows. */
function makePicture() {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const sky = g.createRadialGradient(W * 0.45, H * 0.4, 10, W * 0.5, H * 0.5, W * 0.75);
  sky.addColorStop(0, '#d8d8d8'); sky.addColorStop(1, '#2a2a2a');
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  const cx = W * 0.5, cy = H * 0.54, R = W * 0.4;
  // plate with degree ticks
  g.fillStyle = '#5a5a5a'; g.beginPath(); g.ellipse(cx, cy, R, R * 0.42, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#e8e8e8'; g.lineWidth = 2; g.stroke();
  g.lineWidth = 1;
  for (let d = 0; d < 360; d += 5) {
    const a = (d * Math.PI) / 180, l = d % 30 ? 0.94 : 0.88;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * R * l, cy + Math.sin(a) * R * 0.42 * l);
    g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.42);
    g.stroke();
  }
  // engraved hatching (fine detail, high frequencies)
  g.strokeStyle = 'rgba(20,20,20,0.55)';
  for (let x = -H; x < W; x += 4) { g.beginPath(); g.moveTo(x, H * 0.82); g.lineTo(x + H * 0.18, H); g.stroke(); }
  // rings and arms
  g.strokeStyle = '#f2f2f2'; g.lineWidth = 1.5;
  g.beginPath(); g.ellipse(cx, cy, R * 0.55, R * 0.23, 0, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.ellipse(cx + R * 0.38, cy - R * 0.16, R * 0.3, R * 0.13, 0, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#111'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * 0.38, cy - R * 0.16); g.lineTo(cx + R * 0.62, cy - R * 0.32); g.stroke();
  g.fillStyle = '#111'; g.beginPath(); g.arc(cx, cy, 9, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + R * 0.62, cy - R * 0.32, 6, 0, Math.PI * 2); g.fill();
  // lettering
  g.fillStyle = '#f4f4f4';
  g.font = '300 34px Spectral, Georgia, serif';
  g.fillText('Σ  VIZJA', 18, 46);           // language-neutral lettering
  g.font = '12px "Atkinson Hyperlegible Next", sans-serif';
  g.fillText('0°   30°   60°   90°', 20, 70);
  const d = g.getImageData(0, 0, W, H).data;
  const px = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) px[i] = Math.round(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]);
  return px;
}

function toCanvas(px) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const img = g.createImageData(W, H);
  for (let i = 0; i < W * H; i++) {
    const v = px[i];
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

export async function init(section) {
  const well = section.querySelector('.plate__well');
  const ui = frame(well, { labelKey: 'c6.canvasLabel' });
  const C = palette();
  let task = null;
  await document.fonts?.ready;

  const original = makePicture();
  const origCanvas = toCanvas(original);
  let result = null, outCanvas = null;
  let divider = 0.5;                 // fraction of the image width shown as original
  let sel = { bx: 26, by: 19 };      // inspected block: where the brass arm crosses the ring

  // ── panel ──
  const formula = el('div', 'formula formula--main');
  tex(formula, String.raw`\begin{aligned}F(u,v)&=\tfrac14\,C(u)\,C(v)\sum_{x=0}^{7}\sum_{y=0}^{7}f(x,y)\\&\quad\times\cos\tfrac{(2x+1)u\pi}{16}\,\cos\tfrac{(2y+1)v\pi}{16}\end{aligned}`);
  const kS = slider({ key: 'c6.keep', min: 1, max: 64, step: 1, value: 6, info: 'gloss.dct',
    format: (v) => t('c6.keepValue', { k: num(v), p: num((100 * v) / 64) }) });
  const cmpS = slider({ key: 'c6.compare', min: 0, max: 100, step: 1, value: 50, format: (v) => t('c6.compareValue', { p: num(v) }) });
  const grid = toggle({ key: 'c6.grid', pressed: false, onChange: () => task?.invalidate() });
  const quality = el('p', 'inst__readout inst__readout--peak');
  const qText = el('span');
  quality.append(qText, infoButton('gloss.psnr'));

  // inspector: the block, its 64 numbers, the rebuilt block
  const insp = el('div', 'dct-inspect');
  const inspTitle = el('p', 'control__name');
  const cells = el('div', 'dct-inspect__row');
  const mk = (key) => {
    const fig = el('figure', 'dct-inspect__fig');
    const cv = el('canvas', 'dct-inspect__cv', { width: 96, height: 96, 'aria-hidden': 'true' });
    const cap = el('figcaption', '', { 'data-i18n': key });
    fig.append(cv, cap);
    cells.append(fig);
    return cv;
  };
  const cvBlock = mk('c6.inspBlock'), cvCoef = mk('c6.inspCoef'), cvBack = mk('c6.inspBack');
  insp.append(inspTitle, cells);
  const note = el('p', 'inst__caption inst__caption--panel', { 'data-i18n': 'c6.note' });
  const actions = el('div', 'inst__actions');
  actions.append(grid.el);
  ui.panel.append(formula, kS.el, quality, cmpS.el, actions, insp, note);

  ui.hint.setAttribute('data-i18n', 'c6.hint');
  const reset = button({ key: 'view.reset', onClick: () => {} });
  ui.buttons.append(reset);
  apply(ui.root);

  function recompute() {
    const k = kS.value;
    result = compress(original, W, H, k);
    outCanvas = toCanvas(result.out);
    const p = psnr(original, result.out);
    qText.textContent = t('c6.psnr', { db: Number.isFinite(p) ? num(p, 1) : '∞' });
    inspect();
    task?.invalidate();
  }
  function inspect() {
    const { bx, by } = sel;
    inspTitle.textContent = t('c6.inspTitle', { x: bx + 1, y: by + 1 });
    const base = (by * (W / 8) + bx) * 64;
    const draw8 = (cv, get) => {
      const g = cv.getContext('2d');
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        const v = Math.round(get(x, y));
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x * 12, y * 12, 12, 12);
      }
    };
    draw8(cvBlock, (x, y) => original[(by * 8 + y) * W + bx * 8 + x]);
    draw8(cvBack, (x, y) => result.out[(by * 8 + y) * W + bx * 8 + x]);
    const g = cvCoef.getContext('2d');
    g.fillStyle = C.deep; g.fillRect(0, 0, 96, 96);
    let max = 1e-6;
    for (let i = 0; i < 64; i++) max = Math.max(max, Math.abs(result.coefs[base + i]));
    for (let v = 0; v < 8; v++) for (let u = 0; u < 8; u++) {
      const i = v * 8 + u;
      const a = Math.log1p(Math.abs(result.coefs[base + i])) / Math.log1p(max);
      const kept = result.masks[base + i];
      g.fillStyle = kept ? `rgba(203,164,94,${0.25 + 0.75 * a})` : `rgba(230,232,224,${0.05 + 0.25 * a})`;
      g.fillRect(u * 12 + 1, v * 12 + 1, 10, 10);
    }
  }
  kS.onInput(recompute);
  cmpS.onInput((v) => { divider = v / 100; task?.invalidate(); });
  on('langchange', () => { recompute(); });

  // ── canvas ──
  const { ctx, size } = autoCanvas(ui.canvas, () => task?.invalidate());
  const view = new ViewControls(ui.canvas, { minZoom: 0.8, maxZoom: 16, onChange: () => task?.invalidate(), resetButton: reset });
  const fit = () => (Math.min(size.w, size.h) * 0.9) / W;     // CSS px per image px at zoom 1
  const toImage = (e) => {
    const r = ui.canvas.getBoundingClientRect();
    const s = fit() * view.zoom;
    return [(e.clientX - r.left - size.w / 2 - view.x) / s + W / 2, (e.clientY - r.top - size.h / 2 - view.y) / s + H / 2];
  };

  // drag the divider (captured before the pan gesture) or click a block
  let dragDiv = false, down = null;
  ui.canvas.addEventListener('pointerdown', (e) => {
    const [ix] = toImage(e);
    down = { x: e.clientX, y: e.clientY };
    if (Math.abs(ix - divider * W) * fit() * view.zoom < 12) {
      e.stopImmediatePropagation();
      dragDiv = true;
      ui.canvas.setPointerCapture(e.pointerId);
    }
  }, { capture: true });
  ui.canvas.addEventListener('pointermove', (e) => {
    if (dragDiv) {
      e.stopImmediatePropagation();
      const [ix] = toImage(e);
      divider = Math.max(0, Math.min(1, ix / W));
      cmpS.set(Math.round(divider * 100), true);
      task.invalidate();
    } else if (e.pointerType === 'mouse') {
      const [ix] = toImage(e);
      ui.canvas.classList.toggle('is-divider', Math.abs(ix - divider * W) * fit() * view.zoom < 12);
    }
  }, { capture: true });
  ui.canvas.addEventListener('pointerup', (e) => {
    if (dragDiv) { dragDiv = false; e.stopImmediatePropagation(); return; }
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 5) {
      const [ix, iy] = toImage(e);
      if (ix >= 0 && iy >= 0 && ix < W && iy < H) {
        sel = { bx: Math.floor(ix / 8), by: Math.floor(iy / 8) };
        inspect();
        task.invalidate();
      }
    }
    down = null;
  }, { capture: true });

  task = addTask({ el: ui.canvas, animated: false, update() { draw(); } });
  recompute();

  function draw() {
    const { w, h, dpr } = size;
    const s = fit();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ui.canvas.width, ui.canvas.height);
    ctx.setTransform(dpr * view.zoom * s, 0, 0, dpr * view.zoom * s, dpr * (w / 2 + view.x), dpr * (h / 2 + view.y));
    ctx.translate(-W / 2, -H / 2);
    ctx.imageSmoothingEnabled = false;   // keep blocks crisp when zoomed in
    const dx = divider * W;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, dx, H); ctx.clip(); ctx.drawImage(origCanvas, 0, 0); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(dx, 0, W - dx, H); ctx.clip(); ctx.drawImage(outCanvas, 0, 0); ctx.restore();
    const px = 1 / (s * view.zoom);      // one CSS pixel in image units
    if (grid.pressed) {
      ctx.strokeStyle = 'rgba(203,164,94,0.35)'; ctx.lineWidth = px;
      ctx.beginPath();
      for (let x = 8; x < W; x += 8) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (let y = 8; y < H; y += 8) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
    }
    // divider with a handle
    ctx.strokeStyle = C.brass; ctx.lineWidth = 2 * px;
    ctx.beginPath(); ctx.moveTo(dx, -6 * px); ctx.lineTo(dx, H + 6 * px); ctx.stroke();
    ctx.fillStyle = C.brass;
    ctx.beginPath(); ctx.arc(dx, H / 2, 7 * px, 0, Math.PI * 2); ctx.fill();
    // labels
    ctx.font = `${12 * px}px "Atkinson Hyperlegible Next", system-ui, sans-serif`;
    ctx.fillStyle = C.ivory2; ctx.textAlign = 'right';
    ctx.fillText(t('c6.before'), dx - 8 * px, H + 16 * px);
    ctx.textAlign = 'left';
    ctx.fillText(t('c6.after'), dx + 8 * px, H + 16 * px);
    // selected block
    ctx.strokeStyle = C.verdigris; ctx.lineWidth = 2 * px;
    ctx.strokeRect(sel.bx * 8, sel.by * 8, 8, 8);
  }
}
