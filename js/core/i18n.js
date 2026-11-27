// EN / PL / TR. All strings live in i18n/dictionary.js as { key: { en, pl, tr } }.
import { dict } from '../../i18n/dictionary.js';
import { load, save, emit } from './settings.js';

export const LANGS = ['en', 'pl', 'tr'];
let lang = 'en';

export function getLang() { return lang; }

/** Translate a key; {name} placeholders are filled from vars. */
export function t(key, vars) {
  const entry = dict[key];
  let s = entry ? (entry[lang] ?? entry.en) : undefined;
  if (s === undefined) {
    console.warn('[i18n] missing key', key);
    return key;
  }
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return s;
}

/** Locale-aware number formatting (PL and TR use a decimal comma). */
export function num(value, digits = 0) {
  const loc = { en: 'en-GB', pl: 'pl-PL', tr: 'tr-TR' }[lang];
  return new Intl.NumberFormat(loc, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

/** Apply translations to every marked element under root. */
export function apply(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    for (const pair of el.dataset.i18nAttr.split(';')) {
      const [attr, key] = pair.split(':').map((x) => x.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    }
  });
}

export function setLang(next, { persist = true } = {}) {
  if (!LANGS.includes(next)) next = 'en';
  lang = next;
  document.documentElement.lang = next;
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
  if (persist) save('lang', next);
  apply();
  emit('langchange', next);
}

export function initI18n() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  const initial = LANGS.includes(fromUrl) ? fromUrl : load('lang', 'en');
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => setLang(b.dataset.lang));
  });
  setLang(initial, { persist: LANGS.includes(fromUrl) });
}
