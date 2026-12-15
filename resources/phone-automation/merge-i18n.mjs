// Merge translated record chunks into data/<lang>.json and normalise leftover CJK punctuation.
import { readFileSync, writeFileSync } from 'node:fs';
const [dir] = process.argv.slice(2);
const zh = JSON.parse(readFileSync('data/zh.json', 'utf8'));
const P = { '，': ', ', '、': ', ', '。': '. ', '；': '; ', '：': ': ', '（': ' (', '）': ') ', '／': '/', '～': '–', '“': '"', '”': '"', '∶': ':' };
const fix = s => typeof s !== 'string' ? s : s.replace(/[，、。；：（）／～“”∶]/g, c => P[c]).replace(/ +/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/ ([,.;:)])/g, '$1').trim();
const deep = v => Array.isArray(v) ? v.map(deep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : fix(v);
for (const lang of ['en', 'fr']) {
  const c = n => JSON.parse(readFileSync(`${dir}/chunk${n}.${lang}.json`, 'utf8'));
  const a = c(1), b = c(2), h = c(3);
  const out = deep({ date: zh.date, labels: a.labels, sets: { org: a.org, case: b.case, tech: b.tech, aid: b.aid, ...h }, sources: b.sources });
  const s = JSON.stringify(out); const cjk = s.match(/[　-〿㐀-鿿＀-￯]/g);
  writeFileSync(`data/${lang}.json`, JSON.stringify(out, null, 1));
  console.log(lang, Object.entries(out.sets).map(([k, v]) => k + ':' + v.length).join(' '), 'cjk left:', cjk ? [...new Set(cjk)].join('') : 0);
}
