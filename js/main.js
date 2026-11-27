// Boot order: settings → i18n → motion → navigation/progress → tooltips → chapters (lazy).
import { initI18n, t, apply } from './core/i18n.js';
import { initMotion } from './core/motion.js';
import { initScale } from './core/scale.js';
import { initTooltips } from './core/tooltips.js';
import { state, setPaused, setSound, on, toast } from './core/settings.js';
import { glossaryKeys, sources } from '../i18n/dictionary.js';
import { initLazyChapters } from './core/chapters.js';
import { initDeeper } from './core/deeper.js';


function renderGlossary() {
  const dl = document.getElementById('glossary');
  dl.replaceChildren();
  for (const key of glossaryKeys) {
    const dt = document.createElement('dt');
    dt.id = 'g-' + key.split('.')[1];
    dt.textContent = t(key + '.term');
    const dd = document.createElement('dd');
    dd.textContent = t(key + '.def');
    dl.append(dt, dd);
  }
}

function renderSources() {
  const ul = document.getElementById('sources');
  ul.replaceChildren();
  for (const s of sources) {
    const li = document.createElement('li');
    const note = s.noteKey ? ` <span class="sources__note">${t(s.noteKey)}</span>` : '';
    li.innerHTML = s.url
      ? `<a href="${s.url}" rel="noopener" target="_blank">${s.title}</a>${s.by ? ', ' + s.by : ''}${note}`
      : `${s.title}${s.by ? ', ' + s.by : ''}${note}`;
    ul.appendChild(li);
  }
}

function initToggles() {
  const sound = document.getElementById('toggle-sound');
  const motion = document.getElementById('toggle-motion');
  // Labels are static ("Sound effects", "Pause all animations"); aria-pressed carries the state.
  const sync = () => {
    sound.setAttribute('aria-pressed', String(state.sound));
    motion.setAttribute('aria-pressed', String(state.paused));
  };
  sound.addEventListener('click', () => { setSound(!state.sound); sync(); });
  motion.addEventListener('click', () => {
    setPaused(!state.paused); sync();
    toast(t(state.paused ? 'ui.paused' : 'ui.resumed'));
  });
  sync();
}

function boot() {
  document.documentElement.classList.add('js');
  if (state.reducedMotion) document.documentElement.classList.add('reduced-motion');
  initI18n();
  renderGlossary();
  renderSources();
  on('langchange', () => { renderGlossary(); renderSources(); });
  initMotion();
  initScale();
  initTooltips();
  initToggles();
  initLazyChapters();
  initDeeper();
  apply();
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('is-ready')));
  // the hero title draws in with the orrery; never leave it hidden if 3D is slow or fails
  setTimeout(() => document.getElementById('orrery')?.classList.add('is-revealed'), 3000);
}

// ?debug: a small frames-per-second readout (top-left) to check smoothness on a given machine
function initFpsMeter() {
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;left:8px;top:64px;z-index:99;padding:2px 6px;font:12px/1.4 system-ui;background:#0B1A2B;color:#62A897;border:1px solid #62A897;border-radius:3px;pointer-events:none';
  document.body.appendChild(el);
  let n = 0, worst = 0, last = performance.now(), t0 = last;
  const tick = (now) => {
    n++; worst = Math.max(worst, now - last); last = now;
    if (now - t0 >= 1000) {
      el.textContent = `${Math.round((n * 1000) / (now - t0))} fps · worst ${Math.round(worst)} ms`;
      n = 0; worst = 0; t0 = now;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

boot();
if (new URLSearchParams(location.search).has('debug')) initFpsMeter();
