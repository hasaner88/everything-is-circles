// Dev-only check: every dictionary entry has en, pl and tr, and every key used in
// index.html / js exists. Usage:  node tools/check-i18n.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const { dict, glossaryKeys } = await import(pathToFileURL(join(root, 'i18n/dictionary.js')).href);

let problems = 0;
const report = (msg) => { problems++; console.log('  ✗ ' + msg); };

for (const [key, v] of Object.entries(dict)) {
  for (const l of ['en', 'pl', 'tr', 'de', 'es', 'fr', 'uk']) {
    if (typeof v[l] !== 'string' || !v[l].trim()) report(`${key}: missing "${l}"`);
  }
  // the same {placeholders} in every language
  const ph = (s) => [...(s || '').matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
  if (['pl', 'tr', 'de', 'es', 'fr', 'uk'].some((l) => ph(v.en) !== ph(v[l]))) report(`${key}: placeholders differ`);
}
for (const g of glossaryKeys) {
  if (!dict[g + '.term'] || !dict[g + '.def']) report(`${g}: glossary needs .term and .def`);
}

// keys referenced from HTML and JS
const files = [join(root, 'index.html')];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.js')) files.push(p);
});
walk(join(root, 'js'));
const used = new Set();
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  for (const m of src.matchAll(/data-i18n(?:-html)?="([\w.]+)"/g)) used.add(m[1]);
  for (const m of src.matchAll(/data-i18n-attr="([^"]+)"/g)) m[1].split(';').forEach((p) => used.add(p.split(':')[1]));
  for (const m of src.matchAll(/\bt\('([\w.]+)'/g)) used.add(m[1]);
  for (const m of src.matchAll(/data-tip="([a-z][\w.]+)"/g)) { used.add(m[1] + '.term'); used.add(m[1] + '.def'); }
}
for (const m of readFileSync(join(root, 'i18n/dictionary.js'), 'utf8').matchAll(/term\('(\w+)'/g)) {
  used.add(`gloss.${m[1]}.term`);
}
for (const k of used) if (!dict[k]) report(`used but not defined: ${k}`);

console.log(problems ? `\n${problems} problem(s).` : `i18n OK: ${Object.keys(dict).length} keys × 7 languages.`);
process.exit(problems ? 1 : 0);
