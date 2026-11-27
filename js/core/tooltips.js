// One tooltip for the whole page.
// Triggers: <button class="info" data-tip="gloss.phase"> or <button class="term" data-tip="...">.
// Opens on hover (fine pointers, short delay; instant if another tip was just open),
// on keyboard focus, and on tap/click (toggles). Esc or an outside tap closes it.
import { t } from './i18n.js';
import { on } from './settings.js';

const tip = () => document.getElementById('tip');
let current = null;
let openTimer = 0, closeTimer = 0, lastClosed = 0;
let pinned = false;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

function content(key) {
  const title = t(key + '.term');
  const body = t(key + '.def');
  return `<strong>${title}</strong>${body}`;
}

function position(trigger) {
  const el = tip();
  const r = trigger.getBoundingClientRect();
  const w = el.offsetWidth, h = el.offsetHeight;
  const m = 10;
  let top = r.top - h - m;
  let originY = '100%';
  if (top < 64) { top = r.bottom + m; originY = '0%'; }
  let left = r.left + r.width / 2 - w / 2;
  left = Math.max(12, Math.min(left, window.innerWidth - w - 12));
  const originX = Math.round(r.left + r.width / 2 - left) + 'px';
  el.style.setProperty('--tip-origin', `${originX} ${originY}`);
  el.style.transform = '';
  el.style.left = `${Math.round(left)}px`;
  el.style.top = `${Math.round(top)}px`;
}

export function show(trigger, { instant = false } = {}) {
  clearTimeout(closeTimer); clearTimeout(openTimer);
  const el = tip();
  if (current && current !== trigger) current.setAttribute('aria-expanded', 'false');
  current = trigger;
  el.innerHTML = content(trigger.dataset.tip);
  el.classList.toggle('is-instant', instant);
  el.hidden = false;
  position(trigger);
  trigger.setAttribute('aria-expanded', 'true');
  trigger.setAttribute('aria-describedby', 'tip');
}

export function hide() {
  clearTimeout(openTimer);
  const el = tip();
  if (!current) return;
  current.setAttribute('aria-expanded', 'false');
  current.removeAttribute('aria-describedby');
  current = null; pinned = false;
  el.classList.remove('is-instant');
  el.hidden = true;
  lastClosed = performance.now();
}

function isTrigger(node) { return node instanceof Element ? node.closest('[data-tip]') : null; }

export function initTooltips() {
  document.addEventListener('pointerover', (e) => {
    if (!finePointer.matches || e.pointerType !== 'mouse') return;
    const trg = isTrigger(e.target);
    if (!trg || trg === current) return;
    if (pinned) return;
    clearTimeout(openTimer);
    const recently = performance.now() - lastClosed < 500 || current;
    if (recently) show(trg, { instant: true });
    else openTimer = setTimeout(() => show(trg), 320);
  });
  document.addEventListener('pointerout', (e) => {
    if (e.pointerType !== 'mouse') return;
    const trg = isTrigger(e.target);
    if (!trg) return;
    clearTimeout(openTimer);
    if (trg === current && !pinned) closeTimer = setTimeout(hide, 120);
  });
  document.addEventListener('focusin', (e) => {
    const trg = isTrigger(e.target);
    if (trg && trg.matches(':focus-visible')) show(trg);
  });
  document.addEventListener('focusout', (e) => {
    if (isTrigger(e.target) === current && !pinned) hide();
  });
  document.addEventListener('click', (e) => {
    const trg = isTrigger(e.target);
    if (trg) {
      e.preventDefault();
      if (current === trg && pinned) { hide(); return; }
      show(trg, { instant: !!current });
      pinned = true;
      return;
    }
    if (current && !tip().contains(e.target)) hide();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) { const c = current; hide(); c.focus?.(); } });
  window.addEventListener('scroll', () => { if (current) (pinned ? position(current) : hide()); }, { passive: true });
  window.addEventListener('resize', () => current && position(current));
  on('langchange', () => { if (current) { tip().innerHTML = content(current.dataset.tip); position(current); } });
}

/** Build an ⓘ button for a glossary/control key (expects key.term and key.def in the dictionary). */
export function infoButton(key) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'info';
  b.dataset.tip = key;
  b.setAttribute('aria-expanded', 'false');
  b.textContent = 'i';
  label(b);
  return b;
}
function label(b) { b.setAttribute('aria-label', t('ui.moreAbout', { term: t(b.dataset.tip + '.term') })); }
export function relabelInfo(root = document) { root.querySelectorAll('button.info[data-tip]').forEach(label); }
on('langchange', () => relabelInfo());
