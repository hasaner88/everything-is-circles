// Seven languages. All strings live in i18n/dictionary.js as { key: { en, pl, tr, de, es, fr, uk } }.
import { dict } from '../../i18n/dictionary.js';
import { load, save, emit } from './settings.js';

export const LANGS = ['en', 'pl', 'tr', 'de', 'es', 'fr', 'uk'];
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

/** Locale-aware number formatting (most of these languages use a decimal comma). */
const LOCALES = { en: 'en-GB', pl: 'pl-PL', tr: 'tr-TR', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', uk: 'uk-UA' };
export function num(value, digits = 0) {
  const loc = LOCALES[lang];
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
  const select = document.getElementById('lang-select');
  if (select) select.value = next;
  if (persist) save('lang', next);
  apply();
  emit('langchange', next);
}

export function initI18n() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  const initial = LANGS.includes(fromUrl) ? fromUrl : load('lang', 'en');
  document.getElementById('lang-select')?.addEventListener('change', (e) => setLang(e.target.value));
  setLang(initial, { persist: LANGS.includes(fromUrl) });
}
