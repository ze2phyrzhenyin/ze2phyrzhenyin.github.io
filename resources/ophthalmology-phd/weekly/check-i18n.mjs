// node weekly/check-i18n.mjs <lang> [date]  : compares weekly/<date>.<lang>.json and weekly/<date>.log.<lang>.json with the Chinese files.
// Same rules as ../check-i18n.mjs: same shape; a string with no CJK stays identical; a translated string has no CJK.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const lang = process.argv[2];
const dir = new URL('./', import.meta.url);
const dates = process.argv[3] ? [process.argv[3]] : readdirSync(dir).map(f => f.match(/^(\d{4}-\d{2}-\d{2})\.zh\.json$/)?.[1]).filter(Boolean);
const CJK = /[㐀-鿿　-〿＀-￯]/;
const KEEP = ['博士後期課程'];
const errors = [];
function cmp(a, b, path) {
  if (typeof a === 'string') {
    if (typeof b !== 'string') return errors.push(`${path}: expected string`);
    if (!CJK.test(a)) { if (a !== b) errors.push(`${path}: must stay identical\n   zh: ${a.slice(0, 90)}\n   ${lang}: ${b.slice(0, 90)}`); return; }
    let t = b; for (const k of KEEP) t = t.split(k).join('');
    if (CJK.test(t)) errors.push(`${path}: still has Chinese: ${t.match(/.{0,30}[㐀-鿿　-〿＀-￯].{0,30}/)?.[0]}`);
    if (!b.trim()) errors.push(`${path}: empty`);
    return;
  }
  if (a === null || typeof a !== 'object') { if (a !== b) errors.push(`${path}: value changed ${a} -> ${b}`); return; }
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return errors.push(`${path}: array length ${a.length} vs ${b?.length}`);
    a.forEach((x, i) => cmp(x, b[i], `${path}[${i}]`));
    return;
  }
  if (!b || typeof b !== 'object') return errors.push(`${path}: expected object`);
  for (const k of Object.keys(a)) if (!(k in b)) errors.push(`${path}.${k}: missing`);
  for (const k of Object.keys(b)) if (!(k in a)) errors.push(`${path}.${k}: extra key`);
  for (const k of Object.keys(a)) if (k in b && k !== 'lang') cmp(a[k], b[k], `${path}.${k}`);
}
for (const date of dates) for (const part of ['', '.log']) {
  const zh = JSON.parse(readFileSync(new URL(`${date}${part}.zh.json`, dir)));
  const f = new URL(`${date}${part}.${lang}.json`, dir);
  if (!existsSync(f)) { errors.push(`${date}${part}.${lang}.json: missing file`); continue; }
  const t = JSON.parse(readFileSync(f));
  if (t.lang !== lang) errors.push(`${date}${part}: lang field must be ${lang}`);
  cmp(zh, t, `${date}${part}`);
}
console.log(errors.length ? errors.slice(0, 80).join('\n') + `\n${errors.length} problem(s)` : `OK weekly ${lang}`);
process.exitCode = errors.length ? 1 : 0;
