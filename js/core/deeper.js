// "Go deeper" panels: a <details> under each chapter with a longer explanation of the
// maths (from the dictionary, so it follows the language) and links for further reading.
// Math inside the text is written as \( … \) (inline) or \[ … \] (display) and typeset with KaTeX.
import { t, getLang } from './i18n.js';
import { on } from './settings.js';
import { deeperLinks } from '../../i18n/dictionary.js';

function typeset(html) {
  if (!window.katex) return html;
  const render = (src, display) => window.katex.renderToString(src, { displayMode: display, throwOnError: false, strict: 'ignore' });
  return html
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => render(m, true))
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => render(m, false));
}

function fill(details) {
  const id = details.dataset.deeper;
  const body = details.querySelector('.deeper__body');
  const links = (deeperLinks[id] || [])
    .map((l) => `<li><a href="${l.url}" rel="noopener" target="_blank">${l.title}</a>${l.by ? `, ${l.by}` : ''}</li>`)
    .join('');
  body.innerHTML = typeset(t(`deep.${id}`)) +
    (links ? `<h3 class="deeper__read">${t('deeper.read')}</h3><ul class="deeper__links">${links}</ul>` : '');
  details.dataset.filled = getLang();
}

export function initDeeper() {
  const all = [...document.querySelectorAll('details[data-deeper]')];
  // fill lazily on first open, refill on language change if already filled
  all.forEach((d) => d.addEventListener('toggle', () => { if (d.open && d.dataset.filled !== getLang()) fill(d); }));
  on('langchange', () => all.forEach((d) => { if (d.dataset.filled) fill(d); }));
}
