// Chapter VIII — ten puzzles.
// A bank of puzzles, at least one per chapter. Most are answered by looking (pick the wave
// that has this spectrum, count the circles, spot the compressed picture, click the hum) or by
// turning a dial (match the phase). Instant feedback with a one-line explanation; at the end a
// report with the chapters worth another look, "retry only the ones I missed" and a new set.
import { t, num, apply } from '../core/i18n.js';
import { on } from '../core/settings.js';
import { palette, el } from '../core/instrument.js';
import { terms, partialSum } from '../math/waves.js';
import { compress } from '../math/dct8.js';

const TAU = Math.PI * 2;
const COUNT = 10;
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const CHAPTER_ID = { 1: 'orrery', 2: 'phasor', 3: 'harmonics', 4: 'draw', 5: 'hear', 6: 'compress', 7: 'clean' };

// ── small drawings ──
function canvas(w = 220, h = 110) {
  const c = el('canvas', 'quiz__cv', { width: w * 2, height: h * 2, 'aria-hidden': 'true' });
  const g = c.getContext('2d');
  g.scale(2, 2);
  return { c, g, w, h };
}
const RECIPES = {
  sine: [1, 0, 0, 0, 0, 0, 0, 0],
  square: [1, 0, 1 / 3, 0, 1 / 5, 0, 1 / 7, 0],
  sawtooth: [1, 1 / 2, 1 / 3, 1 / 4, 1 / 5, 1 / 6, 1 / 7, 1 / 8],
};
function drawWave(recipe, C) {
  const { c, g, w, h } = canvas();
  g.strokeStyle = C.hair; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  const vals = [];
  let peak = 1e-6;
  for (let i = 0; i <= 300; i++) {
    const x = (i / 300) * 2 * TAU;
    let s = 0;
    recipe.forEach((a, k) => { s += a * Math.sin((k + 1) * x); });
    vals.push(s); peak = Math.max(peak, Math.abs(s));
  }
  g.strokeStyle = C.verdigris; g.lineWidth = 2; g.beginPath();
  vals.forEach((v, i) => { const x = 8 + (i / 300) * (w - 16), y = h / 2 - (v / peak) * h * 0.38; i ? g.lineTo(x, y) : g.moveTo(x, y); });
  g.stroke();
  return c;
}
function drawSpectrum(recipe, C) {
  const { c, g, w, h } = canvas();
  g.fillStyle = C.hair; g.fillRect(10, h - 16, w - 20, 1);
  const bw = (w - 20) / 8;
  recipe.forEach((a, k) => {
    if (a <= 0) return;
    const bh = a * (h - 30);
    g.fillStyle = C.brass; g.fillRect(10 + k * bw + bw * 0.3, h - 16 - bh, bw * 0.4, bh);
    g.fillStyle = C.ivory3; g.font = '11px "Atkinson Hyperlegible Next", sans-serif'; g.textAlign = 'center';
  });
  g.fillStyle = C.ivory3; g.font = '11px "Atkinson Hyperlegible Next", sans-serif'; g.textAlign = 'center';
  for (let k = 0; k < 8; k++) g.fillText(String(k + 1), 10 + k * bw + bw / 2, h - 3);
  return c;
}
function drawPartial(n, C) {
  const { c, g, w, h } = canvas(440, 130);
  const list = terms('square', n);
  g.strokeStyle = C.hair; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  g.strokeStyle = C.verdigris; g.lineWidth = 2; g.beginPath();
  for (let i = 0; i <= 600; i++) {
    const x = (i / 600) * 2 * TAU, y = h / 2 - partialSum(list, x) * h * 0.33;
    const px = 8 + (i / 600) * (w - 16);
    i ? g.lineTo(px, y) : g.moveTo(px, y);
  }
  g.stroke();
  return c;
}
let picture = null;
function smallPicture() {
  if (picture) return picture;
  const W = 96, c = document.createElement('canvas');
  c.width = c.height = W;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, W, W);
  grd.addColorStop(0, '#e0e0e0'); grd.addColorStop(1, '#303030');
  g.fillStyle = grd; g.fillRect(0, 0, W, W);
  g.strokeStyle = '#111'; g.lineWidth = 3;
  g.beginPath(); g.arc(48, 52, 30, 0, TAU); g.stroke();
  g.lineWidth = 1; g.strokeStyle = '#fafafa';
  for (let x = 0; x < W; x += 3) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 20, 24); g.stroke(); }
  g.fillStyle = '#111'; g.beginPath(); g.arc(48, 52, 6, 0, TAU); g.fill();
  const d = g.getImageData(0, 0, W, W).data;
  const px = new Float32Array(W * W);
  for (let i = 0; i < W * W; i++) px[i] = Math.round(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]);
  picture = { px, W };
  return picture;
}
function drawCompressed(keep) {
  const { px, W } = smallPicture();
  const out = compress(px, W, W, keep).out;
  const c = el('canvas', 'quiz__cv quiz__cv--img', { width: W, height: W, 'aria-hidden': 'true' });
  const g = c.getContext('2d');
  const img = g.createImageData(W, W);
  for (let i = 0; i < W * W; i++) { img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = out[i]; img.data[i * 4 + 3] = 255; }
  g.putImageData(img, 0, 0);
  return c;
}
function drawHumSpectrum(C) {
  const { c, g, w, h } = canvas(440, 140);
  const xOf = (f) => 10 + (Math.log(f / 20) / Math.log(16000 / 20)) * (w - 20);
  g.fillStyle = C.ivory3; g.font = '11px "Atkinson Hyperlegible Next", sans-serif'; g.textAlign = 'center';
  for (const f of [50, 200, 1000, 5000]) g.fillText(f >= 1000 ? `${f / 1000} kHz` : `${f} Hz`, xOf(f), h - 3);
  g.strokeStyle = C.verdigris; g.lineWidth = 1.5; g.beginPath();
  let seed = 3;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i <= 300; i++) {
    const f = 20 * Math.pow(800, i / 300);
    let v = 0.12 + 0.05 * rnd();
    for (const p of [50, 100, 150]) v += 0.7 * Math.exp(-Math.pow(Math.log(f / p) * 40, 2)) * (p === 50 ? 1 : 0.6);
    for (const p of [440, 523, 659, 880, 1046, 1318, 1760, 2093, 2637]) v += 0.45 * Math.exp(-Math.pow(Math.log(f / p) * 30, 2));
    const x = xOf(f), y = h - 18 - Math.min(1, v) * (h - 30);
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke();
  return { c, xOf, w };
}

// ── the bank ── kind: 'choice' (text options), 'pick' (visual options), 'phase' (dial)
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function bank(C) {
  return [
    { id: 'epi', ch: 1, kind: 'choice', answer: 0 },
    { id: 'period', ch: 2, kind: 'choice', answer: 0 },
    { id: 'phase', ch: 2, kind: 'phase' },
    { id: 'count', ch: 3, kind: 'pick', make() {
      const ns = [1, 3, 15], pick = Math.floor(Math.random() * 3);
      return { figure: drawPartial(ns[pick], C), options: ns.map((n) => ({ label: num(n) })), answer: pick };
    } },
    { id: 'gibbs', ch: 3, kind: 'choice', answer: 0 },
    { id: 'dft', ch: 4, kind: 'choice', answer: 0 },
    { id: 'sizeOrder', ch: 4, kind: 'choice', answer: 0 },
    { id: 'specToWave', ch: 5, kind: 'pick', make() {
      const names = shuffle(Object.keys(RECIPES)), target = Math.floor(Math.random() * 3);
      return { figure: drawSpectrum(RECIPES[names[target]], C), options: names.map((n) => ({ canvas: drawWave(RECIPES[n], C) })), answer: target };
    } },
    { id: 'waveToSpec', ch: 5, kind: 'pick', make() {
      const names = shuffle(Object.keys(RECIPES)), target = Math.floor(Math.random() * 3);
      return { figure: drawWave(RECIPES[names[target]], C), options: names.map((n) => ({ canvas: drawSpectrum(RECIPES[n], C) })), answer: target };
    } },
    { id: 'jpegPick', ch: 6, kind: 'pick', make() {
      const few = Math.random() < 0.5 ? 0 : 1;
      const opts = few === 0 ? [3, 20] : [20, 3];
      return { options: opts.map((k) => ({ canvas: drawCompressed(k) })), answer: few };
    } },
    { id: 'jpegWhat', ch: 6, kind: 'choice', answer: 0 },
    { id: 'hum', ch: 7, kind: 'hum', answer: 0 },
  ];
}

export function init(section) {
  const root = section.querySelector('#quiz-root');
  const C = palette();
  let all = bank(C);
  let set = [], i = 0, results = [], answered = false;

  const choose = (pool) => {
    // one per chapter first, then fill to COUNT at random
    const byCh = {};
    shuffle(pool.slice()).forEach((q) => { (byCh[q.ch] ||= []).push(q); });
    const first = Object.values(byCh).map((qs) => qs[0]);
    const rest = shuffle(pool.filter((q) => !first.includes(q)));
    return shuffle(first).concat(rest).slice(0, Math.min(COUNT, pool.length));
  };

  function start(pool) {
    set = choose(pool);
    i = 0; results = [];
    render();
  }

  function ticks() {
    const row = el('ol', 'quiz__ticks', { 'aria-hidden': 'true' });
    set.forEach((_, k) => {
      const li = el('li', 'quiz__tick' + (k < results.length ? (results[k] ? ' is-right' : ' is-wrong') : k === i ? ' is-now' : ''));
      row.append(li);
    });
    return row;
  }

  function render() {
    answered = false;
    const q = set[i];
    const card = el('div', 'quiz__card');
    const head = el('p', 'quiz__count');
    head.textContent = t('quiz.progress', { n: i + 1, total: set.length });
    const text = el('h3', 'quiz__q');
    text.textContent = t(`quiz.${q.id}.q`);
    card.append(ticks(), head, text);
    const feedback = el('p', 'quiz__feedback', { 'aria-live': 'polite' });
    const next = el('button', 'btn btn--primary quiz__next', { type: 'button' });
    next.textContent = t(i + 1 < set.length ? 'quiz.next' : 'quiz.finish');
    next.hidden = true;
    next.addEventListener('click', () => { i++; if (i < set.length) render(); else report(); });

    const finish = (ok) => {
      if (answered) return;
      answered = true;
      results.push(ok);
      feedback.innerHTML = `<strong>${t(ok ? 'quiz.right' : 'quiz.wrong')}</strong> ${t(`quiz.${q.id}.why`)}`;
      feedback.className = 'quiz__feedback ' + (ok ? 'is-right' : 'is-wrong');
      next.hidden = false;
      next.focus({ preventScroll: true });
    };
    const optionRow = (opts, answer, cls = '') => {
      const row = el('div', 'quiz__opts ' + cls, { role: 'group', 'aria-label': t('quiz.options') });
      opts.forEach((o, k) => {
        const b = el('button', 'quiz__opt', { type: 'button' });
        const letter = el('span', 'quiz__letter');
        letter.textContent = 'ABC'[k];
        b.append(letter);
        if (o.canvas) b.append(o.canvas);
        if (o.label !== undefined) { const s = el('span', 'quiz__label'); s.textContent = o.label; b.append(s); }
        b.addEventListener('click', () => {
          if (answered) return;
          b.classList.add(k === answer ? 'is-right' : 'is-wrong');
          row.children[answer].classList.add('is-right');
          [...row.children].forEach((c) => { c.disabled = true; });
          finish(k === answer);
        });
        row.append(b);
      });
      return row;
    };

    if (q.kind === 'choice' || q.kind === 'hum') {
      if (q.kind === 'hum') {
        const { c, xOf, w } = drawHumSpectrum(C);
        c.classList.add('quiz__figure', 'quiz__figure--click');
        c.addEventListener('click', (e) => {
          if (answered) return;
          const r = c.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width) * w;
          const pickK = x < xOf(250) ? 0 : x < xOf(3500) ? 1 : 2;
          row.children[pickK].click();
        });
        card.append(c);
      }
      // text options in a random order; the answer moves with them
      const order = shuffle([0, 1, 2]);
      const opts = order.map((k) => ({ label: t(`quiz.${q.id}.o${k + 1}`) }));
      const row = optionRow(opts, order.indexOf(q.answer), 'quiz__opts--text');
      card.append(row);
    } else if (q.kind === 'pick') {
      const made = q.make();
      if (made.figure) { made.figure.classList.add('quiz__figure'); card.append(made.figure); }
      card.append(optionRow(made.options, made.answer, made.options.length === 2 ? 'quiz__opts--two' : ''));
    } else if (q.kind === 'phase') {
      // match the green wave to the dashed target by turning the phase
      const target = (Math.round(Math.random() * 10) - 5) * 30 || 90;
      const { c, g, w, h } = canvas(440, 130);
      c.classList.add('quiz__figure');
      const input = el('input', 'range', { type: 'range', min: -180, max: 180, step: 5, value: 0, 'aria-label': t('quiz.phaseLabel') });
      const out = el('output', 'control__value');
      const draw = () => {
        const ph = Number(input.value);
        input.style.setProperty('--p', `${((ph + 180) / 360) * 100}%`);
        out.textContent = `${num(ph)}°`;
        g.clearRect(0, 0, w, h);
        g.strokeStyle = C.hair; g.lineWidth = 1; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
        const wave = (deg, style, dash, lwid) => {
          g.setLineDash(dash); g.strokeStyle = style; g.lineWidth = lwid; g.beginPath();
          for (let k = 0; k <= 300; k++) {
            const x = (k / 300) * 2 * TAU, y = h / 2 - Math.sin(x + (deg * Math.PI) / 180) * h * 0.36;
            const px = 8 + (k / 300) * (w - 16);
            k ? g.lineTo(px, y) : g.moveTo(px, y);
          }
          g.stroke(); g.setLineDash([]);
        };
        wave(target, C.ivory2, [5, 5], 1.5);
        wave(ph, C.verdigris, [], 2.25);
      };
      input.addEventListener('input', draw);
      draw();
      const ctl = el('div', 'control quiz__dial');
      const row = el('div', 'control__row');
      const name = el('span', 'control__name');
      name.textContent = t('quiz.phaseLabel');
      row.append(name, out);
      ctl.append(row, input);
      const check = el('button', 'btn btn--quiet', { type: 'button' });
      check.textContent = t('quiz.check');
      check.addEventListener('click', () => {
        const d = Math.abs(((Number(input.value) - target + 540) % 360) - 180);
        input.disabled = true; check.disabled = true;
        finish(d <= 15);
      });
      card.append(c, ctl, check);
    }
    card.append(feedback, next);
    root.replaceChildren(card);
  }

  function report() {
    const right = results.filter(Boolean).length;
    const card = el('div', 'quiz__card quiz__report');
    const h = el('h3', 'quiz__q');
    h.textContent = t('quiz.score', { s: right, n: set.length });
    card.append(ticks(), h);
    const missed = set.filter((_, k) => !results[k]);
    if (missed.length) {
      const p = el('p', 'quiz__count');
      p.textContent = t('quiz.missedTitle');
      const ul = el('ul', 'quiz__missed');
      for (const q of missed) {
        const li = el('li');
        const a = el('a', '', { href: `#${CHAPTER_ID[q.ch]}`, 'data-chapter-link': '' });
        a.textContent = `${ROMAN[q.ch - 1]}. ${t(`nav.c${q.ch}`)}`;
        const s = el('span');
        s.textContent = ` — ${t(`quiz.${q.id}.q`)}`;
        li.append(a, s);
        ul.append(li);
      }
      card.append(p, ul);
    } else {
      const p = el('p', 'quiz__count');
      p.textContent = t('quiz.allRight');
      card.append(p);
    }
    const actions = el('div', 'inst__actions');
    if (missed.length) {
      const retry = el('button', 'btn btn--primary', { type: 'button' });
      retry.textContent = t('quiz.retry');
      retry.addEventListener('click', () => { set = missed; i = 0; results = []; render(); });
      actions.append(retry);
    }
    const again = el('button', 'btn btn--quiet', { type: 'button' });
    again.textContent = t('quiz.restart');
    again.addEventListener('click', () => start(all));
    actions.append(again);
    card.append(actions);
    root.replaceChildren(card);
    h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }

  // language change: redraw the current card (the answer so far is kept)
  on('langchange', () => {
    if (!set.length) return;
    if (i >= set.length) report();
    else if (!answered) render();
  });

  start(all);
}
