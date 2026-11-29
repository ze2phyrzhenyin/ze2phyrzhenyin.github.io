// Checks a translation against the Chinese source.
//   node resources/gestion-projet/check.mjs en        (or fr)
// Errors: a string is missing, is empty where it may not be, lost or changed a {French} segment or a link,
// still holds Chinese, or uses a dash as punctuation. Warnings: figures that differ, to be read one by one.
import {readFile} from 'node:fs/promises';
import {key, loadParts, walk} from './schema.mjs';

const locale = process.argv[2];
if (!['en', 'fr'].includes(locale)) throw new Error('usage: check.mjs en|fr');
const strict = process.argv.includes('--strict');

const segments = text => (text.match(/\{[^}]*\}/g) || []).sort().join('\u0001');
const links = text => (text.match(/\]\(#[\w-]+\)/g) || []).sort().join(' ');
const figures = text => (text.replace(/\{[^}]*\}/g, ' ').match(/\d+(?:[.,]\d+)?/g) || []).sort().join(' ');
const cjk = /[　-〿㐀-鿿＀-￯]/;
// In French a string may be left empty when French already stands beside it.
const mayBeEmpty = info => locale === 'fr' && (info.fr || info.kind === 'cell' || info.kind === 'head');

const errors = [], warnings = [];
let count = 0, empty = 0;
for (const {name, part} of await loadParts()) {
  let table;
  try { table = JSON.parse(await readFile(new URL(`./translate/${locale}/${name}.json`, import.meta.url), 'utf8')); }
  catch (error) { errors.push(`${name}: translate/${locale}/${name}.json ${error.code === 'ENOENT' ? 'is missing' : 'is not valid JSON: ' + error.message}`); continue; }
  const used = new Set();
  walk(part, (holder, property, info) => {
    const zh = holder[property], id = key(zh), text = table[id];
    const where = `${name} ${id} (${info.kind})`;
    used.add(id);
    count += 1;
    if (typeof text !== 'string') { errors.push(`${where}: no translation for « ${zh.slice(0, 50)} »`); return; }
    if (text.trim() !== text) errors.push(`${where}: starts or ends with a space`);
    if (!text) {
      empty += 1;
      if (!mayBeEmpty(info)) errors.push(`${where}: empty, but nothing else shows this text: « ${zh.slice(0, 50)} »`);
      return;
    }
    if (cjk.test(text)) errors.push(`${where}: Chinese characters or full-width punctuation left: « ${text.slice(0, 60)} »`);
    // A column head of the French edition may reword a French head such as « Formulation française ».
    if (segments(text) !== segments(zh) && !(locale === 'fr' && info.kind === 'head')) errors.push(`${where}: {French} segments differ\n    zh: ${(zh.match(/\{[^}]*\}/g) || []).join(' ')}\n    ${locale}: ${(text.match(/\{[^}]*\}/g) || []).join(' ')}`);
    if (links(text) !== links(zh)) errors.push(`${where}: links differ: ${links(zh)} / ${links(text)}`);
    if ((text.match(/\*\*/g) || []).length % 2) errors.push(`${where}: unbalanced ** marks`);
    if (/[—―]|\s–\s/.test(text.replace(/\{[^}]*\}/g, ''))) errors.push(`${where}: dash used as punctuation: « ${text.slice(0, 60)} »`);
    if (figures(text) !== figures(zh)) warnings.push(`${where}: figures differ\n    zh: ${zh}\n    ${locale}: ${text}`);
  });
  for (const id of Object.keys(table)) if (!used.has(id)) warnings.push(`${name} ${id}: not in the source any more`);
}
if (process.argv.includes('--warnings')) for (const line of warnings) console.log('warning  ' + line);
for (const line of errors) console.log('error    ' + line);
console.log(`${locale}: ${count} strings, ${empty} left empty, ${errors.length} errors, ${warnings.length} warnings${warnings.length && !process.argv.includes('--warnings') ? ' (add --warnings to list them)' : ''}`);
if (errors.length || (strict && warnings.length)) process.exit(1);
