// Progress indicator + chapter navigation.
// Desktop: an engraved arc scale on the right edge; a brass bead rides along it with scroll,
// each chapter is a numbered tick (link) placed where that chapter starts in the document.
// Narrow screens: a bottom "pocket" bar with a progress line and a chapter list.
import { t, apply } from './i18n.js';
import { on } from './settings.js';
import { scrollToTarget } from './motion.js';

export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const svgNS = 'http://www.w3.org/2000/svg';

let chapters = [];
let geo = null;
let current = -1;
let ticking = false;

function maxScroll() { return Math.max(1, document.documentElement.scrollHeight - innerHeight); }

function measure() {
  const max = maxScroll();
  chapters.forEach((c) => {
    const top = c.el.getBoundingClientRect().top + scrollY;
    c.frac = Math.min(1, Math.max(0, top / max));
  });
  layoutArc();
  update(true);
}

function pt(p) {
  const th = -geo.a + 2 * geo.a * p;
  return { x: geo.cx + geo.R * Math.cos(th), y: geo.cy + geo.R * Math.sin(th) };
}
function normal(p) {
  const th = -geo.a + 2 * geo.a * p;
  return { x: Math.cos(th), y: Math.sin(th) };
}
function arcPath(p0, p1) {
  const A = pt(p0), B = pt(p1);
  return `M${A.x.toFixed(2)} ${A.y.toFixed(2)} A${geo.R.toFixed(2)} ${geo.R.toFixed(2)} 0 0 1 ${B.x.toFixed(2)} ${B.y.toFixed(2)}`;
}

function layoutArc() {
  const scale = document.getElementById('scale');
  if (!scale || getComputedStyle(scale).display === 'none') { geo = null; return; }
  const W = scale.clientWidth, H = scale.clientHeight;
  const s = 16;                                    // bulge (sagitta) of the arc
  const R = (H * H / 4 + s * s) / (2 * s);
  const xm = W * 0.52 + s / 2;
  geo = { W, H, R, cx: xm - R, cy: H / 2, a: Math.asin(H / 2 / R) };

  const svg = scale.querySelector('.scale__arc');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.replaceChildren();
  const base = document.createElementNS(svgNS, 'path');
  base.setAttribute('class', 'arc-base');
  base.setAttribute('d', arcPath(0, 1));
  svg.appendChild(base);
  for (let i = 0; i <= 40; i++) {               // minor graduations
    const p = pt(i / 40), n = normal(i / 40), len = i % 5 === 0 ? 7 : 4;
    const tick = document.createElementNS(svgNS, 'line');
    tick.setAttribute('class', 'arc-minor');
    tick.setAttribute('x1', p.x.toFixed(2)); tick.setAttribute('y1', p.y.toFixed(2));
    tick.setAttribute('x2', (p.x + n.x * len).toFixed(2)); tick.setAttribute('y2', (p.y + n.y * len).toFixed(2));
    svg.appendChild(tick);
  }
  geo.fill = document.createElementNS(svgNS, 'path');
  geo.fill.setAttribute('class', 'arc-fill');
  svg.appendChild(geo.fill);

  scale.querySelectorAll('.scale__item').forEach((li, i) => {
    const p = pt(chapters[i].frac);
    li.style.transform = `translate(${(p.x - 18).toFixed(1)}px, ${p.y.toFixed(1)}px)`;
  });
}

function update(force = false) {
  ticking = false;
  const prog = Math.min(1, Math.max(0, scrollY / maxScroll()));

  let idx = 0;
  chapters.forEach((c, i) => { if (c.el.getBoundingClientRect().top <= innerHeight * 0.4) idx = i; });

  document.querySelector('.scale__meter')?.setAttribute('aria-valuenow', String(Math.round(prog * 100)));
  if (geo) {
    const p = pt(prog);
    document.querySelector('.scale__bead').style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
    geo.fill.setAttribute('d', prog > 0.002 ? arcPath(0, prog) : '');
  }
  const fill = document.querySelector('.pocket__fill');
  if (fill) fill.style.transform = `scaleX(${prog.toFixed(4)})`;

  document.getElementById('scale')?.classList.toggle('is-quiet', scrollY < innerHeight * 0.5);
  document.querySelector('.topbar')?.classList.toggle('is-scrolled', scrollY > 24);

  if (idx !== current || force) {
    current = idx;
    document.querySelectorAll('[data-chapter-link]').forEach((a) => {
      if (Number(a.dataset.chapterLink) === idx) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    });
    document.querySelector('.pocket__num').textContent = ROMAN[idx];
    document.querySelector('.pocket__name').textContent = t(chapters[idx].key);
  }
}

function build() {
  const list = document.querySelector('.scale__list');
  const plist = document.getElementById('pocket-list');
  list.replaceChildren(); plist.replaceChildren();
  chapters.forEach((c, i) => {
    const li = document.createElement('li');
    li.className = 'scale__item';
    li.innerHTML = `<a class="scale__link" href="#${c.el.id}" data-chapter-link="${i}">`
      + `<span class="scale__label" data-i18n="${c.key}"></span>`
      + `<span class="scale__num" aria-hidden="true">${ROMAN[i]}</span></a>`;
    list.appendChild(li);
    const pli = document.createElement('li');
    pli.innerHTML = `<a href="#${c.el.id}" data-chapter-link="${i}"><span class="pocket__num" aria-hidden="true">${ROMAN[i]}</span><span data-i18n="${c.key}"></span></a>`;
    plist.appendChild(pli);
  });
  apply(list); apply(plist);
}

function closePocket() {
  const btn = document.querySelector('.pocket__btn');
  if (btn?.getAttribute('aria-expanded') === 'true') {
    btn.setAttribute('aria-expanded', 'false');
    document.getElementById('pocket-list').hidden = true;
  }
}

function debounce(fn, ms) { let id; return () => { clearTimeout(id); id = setTimeout(fn, ms); }; }

export function initScale() {
  chapters = [...document.querySelectorAll('[data-chapter]')].map((el) => ({
    el, key: `nav.c${el.dataset.chapter}`, frac: 0,
  }));
  build();

  // In-page links scroll smoothly (or instantly with reduced motion)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2 || !document.querySelector(id)) return;
    e.preventDefault();
    closePocket();
    scrollToTarget(id);
    history.replaceState(null, '', id);
    if (a.matches('.skip-link')) document.querySelector(id).querySelector('h2')?.focus?.();
  });

  const btn = document.querySelector('.pocket__btn');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    document.getElementById('pocket-list').hidden = !open;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePocket(); });

  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => update()); }
  }, { passive: true });
  const re = debounce(measure, 150);
  addEventListener('resize', re);
  new ResizeObserver(re).observe(document.getElementById('story'));
  document.fonts?.ready.then(measure);
  on('langchange', () => update(true));
  measure();
}
