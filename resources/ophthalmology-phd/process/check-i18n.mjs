// node process/check-i18n.mjs <lang> [date] : compares process/<date>.<lang>.json with process/<date>.zh.json.
// Same rules as ../check-i18n.mjs: same shape; a string with no CJK stays identical; a translated string has no CJK.
// A draft written in Chinese ({t:'draft', lang:'zh'}) is sent to a Chinese office as it is: its text stays identical.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const lang = process.argv[2];
const dir = new URL('./', import.meta.url);
const dates = process.argv[3] ? [process.argv[3]] : readdirSync(dir).map(f => f.match(/^(\d{4}-\d{2}-\d{2})\.zh\.json$/)?.[1]).filter(Boolean);
const CJK = /[㐀-鿿　-〿＀-￯]/;
const errors = [];
function cmp(a, b, path, keep = false) {
  if (typeof a === 'string') {
    if (typeof b !== 'string') return errors.push(`${path}: expected string`);
    if (keep || !CJK.test(a)) { if (a !== b) errors.push(`${path}: must stay identical\n   zh: ${a.slice(0, 90)}\n   ${lang}: ${b.slice(0, 90)}`); return; }
    if (CJK.test(b)) errors.push(`${path}: still has Chinese: ${b.match(/.{0,30}[㐀-鿿　-〿＀-￯].{0,30}/)?.[0]}`);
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
  const zhDraft = a.t === 'draft' && a.lang === 'zh';
  for (const k of Object.keys(a)) if (k in b && (k !== 'lang' || path.includes('.'))) cmp(a[k], b[k], `${path}.${k}`, zhDraft && k === 'text');
}
for (const date of dates) {
  const zh = JSON.parse(readFileSync(new URL(`${date}.zh.json`, dir)));
  const f = new URL(`${date}.${lang}.json`, dir);
  if (!existsSync(f)) { errors.push(`${date}.${lang}.json: missing file`); continue; }
  const t = JSON.parse(readFileSync(f));
  if (t.lang !== lang) errors.push(`${date}: lang field must be ${lang}`);
  cmp(zh, t, date);
}
console.log(errors.length ? errors.slice(0, 80).join('\n') + `\n${errors.length} problem(s)` : `OK process ${lang}`);
process.exitCode = errors.length ? 1 : 0;
