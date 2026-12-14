// node check-i18n.mjs <lang>  : compares i18n/data.<lang>.json and i18n/sources.<lang>.json with the Chinese source.
// Rules: same shape; a source string with no CJK must be identical; a translated string must contain no CJK (en/fr).
import { readFileSync } from 'node:fs';
const lang = process.argv[2];
const CJK = /[㐀-鿿　-〿＀-￯]/;
const zh = JSON.parse(readFileSync(new URL('./data.zh.json', import.meta.url)));
const errors = [];
function cmp(a, b, path, translated) {
  if (typeof a === 'string') {
    if (typeof b !== 'string') return errors.push(`${path}: expected string`);
    if (!CJK.test(a)) { if (a !== b) errors.push(`${path}: must stay identical\n   zh: ${a.slice(0, 90)}\n   ${lang}: ${b.slice(0, 90)}`); return; }
    if (lang !== 'zh' && CJK.test(b)) errors.push(`${path}: still has Chinese: ${b.match(/.{0,30}[㐀-鿿　-〿＀-￯].{0,30}/)?.[0]}`);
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
  const ka = Object.keys(a), kb = Object.keys(b);
  for (const k of ka) if (!(k in b)) errors.push(`${path}.${k}: missing`);
  for (const k of kb) if (!(k in a)) errors.push(`${path}.${k}: extra key`);
  for (const k of ka) if (k in b) {
    if (k === 'lang') continue;
    cmp(a[k], b[k], `${path}.${k}`);
  }
}
if (lang !== 'zh') {
  const data = JSON.parse(readFileSync(new URL(`./i18n/data.${lang}.json`, import.meta.url)));
  if (data.lang !== lang) errors.push('lang field must be ' + lang);
  cmp(zh, data, 'data');
}
const base = JSON.parse(readFileSync(new URL('./sources.base.json', import.meta.url)));
const src = JSON.parse(readFileSync(new URL(`./i18n/sources.${lang}.json`, import.meta.url)));
if (src.length !== base.length) errors.push(`sources: ${src.length} rows vs ${base.length}`);
base.forEach((row, i) => {
  const t = src[i] || {};
  for (const k of ['id', 'title', 'org', 'url', 'verified']) if (t[k] !== row[k]) errors.push(`sources[${i}].${k} must stay identical`);
  for (const k of ['facts', 'limit']) if (!Array.isArray(t[k]) || t[k].length < 1 && row[k].length) errors.push(`sources[${i}].${k} missing`);
  for (const k of ['date', 'facts', 'limit']) {
    const v = JSON.stringify(t[k] ?? '');
    if (lang === 'zh' ? /[A-Za-z]{4,} [a-z]{3,} [a-z]{3,} [a-z]{3,}/.test(v.replace(/\b(?:[A-Z][\w-]*|PhD|OCT|EFTS|TOEFL|IELTS|MyBest|One|Skill|Retake|home|fee|overseas)\b/g, '')) : CJK.test(v)) errors.push(`sources[${i}].${k}: not in ${lang}: ${v.slice(0, 120)}`);
  }
});
console.log(errors.length ? errors.slice(0, 60).join('\n') + `\n${errors.length} problem(s)` : `OK ${lang}`);
process.exitCode = errors.length ? 1 : 0;
