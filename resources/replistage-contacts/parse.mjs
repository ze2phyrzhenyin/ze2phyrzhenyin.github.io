// Reads a Chinese report and writes its structure and the strings to translate.
//   node resources/replistage-contacts/parse.mjs            # source.zh.md       -> content/blocks.json, content/strings.zh.json
//   node resources/replistage-contacts/parse.mjs china      # source.china.zh.md -> content/china/blocks.json, content/china/strings.zh.json
// Every text segment that contains Chinese is keyed by a short hash; English and French live in
// translate/{en,fr}.json (Europe) and translate/china.{en,fr}.json (China) under the same keys.
// In the China report the Chinese mail drafts, the product pitch and the recruitment/follow-up texts are
// sent in Chinese whatever the page language: they are marked `zh: true` and not translated.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const china = process.argv[2] === 'china';
const md = readFileSync(join(here, china ? 'source.china.zh.md' : 'source.zh.md'), 'utf8').replace(/\r/g, '');
export const hasHan = s => /\p{Script=Han}/u.test(s);
export const key = s => createHash('sha1').update(s).digest('hex').slice(0, 10);
const strings = {};
const S = s => { s = s.trim(); if (hasHan(s)) strings[key(s)] = s; return s; };
// Field labels of the China report mapped to the Europe report's, so one renderer serves both.
const LABEL = { '机构／城市': '机构/地区', '已核实的专业事实': '已核实身份', '为什么适合（判断）': '匹配判断', '第一步请求': '首次请求', '局限／需确认': '证据与局限', '来源与核验': '来源' };

const lines = md.split('\n');
const doc = { title: S(lines[0].replace(/^# /, '')), sections: [] };
let section = null, sub = null, record = null, i = 1;
const verbatim = () => china && sub && /^模板/.test(sub.title);
const push = b => (record ? record.extra : (sub ? sub.blocks : section ? section.blocks : (doc.lead ||= []))).push(b);
const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => S(c));

while (i < lines.length) {
  const l = lines[i];
  if (!l.trim() || l.trim() === '---') { i++; continue; }
  let m;
  if ((m = l.match(/^## (.+)/))) { record = null; sub = null; section = { title: S(m[1]), blocks: [], subs: [] }; doc.sections.push(section); i++; continue; }
  if ((m = l.match(/^### (.+)/))) { record = null; sub = { title: S(m[1]), blocks: [], records: [] }; section.subs.push(sub); i++; continue; }
  if ((m = l.match(/^#### (\S+?)(?: · |｜)(.+?)(?: · 优先级|｜)([ABC])$/))) {
    record = { id: m[1], name: S(m[2]), priority: m[3], fields: [], sources: [], extra: [] };
    sub.records.push(record); i++; continue;
  }
  if (record && (m = l.match(/^\*\*(.+?)：\*\*(.*)$/))) {
    const label = LABEL[m[1]] || m[1], value = m[2].trim();
    if (label === '来源') {
      for (const s of value.matchAll(/\[(?:(\d+) · ([^\]]+)|来源(\d+))\]\(([^)]+)\)/g)) record.sources.push({ n: +(s[1] || s[3]), host: s[2] || new URL(s[4]).host, url: s[4] });
    } else record.fields.push({ label, value: S(value) });
    i++; continue;
  }
  if (l.startsWith('|')) {
    const rows = [];
    while (i < lines.length && lines[i].startsWith('|')) { if (!/^\|[-| ]+\|$/.test(lines[i].trim())) rows.push(cells(lines[i])); i++; }
    push({ t: 'table', head: rows[0], rows: rows.slice(1) }); continue;
  }
  if (l.startsWith('```')) {
    const code = []; i++;
    while (!lines[i].startsWith('```')) code.push(lines[i++]);
    i++; push({ t: 'code', lines: code }); continue;
  }
  if (l.startsWith('> ')) { const text = l.slice(2).trim(); push(china ? { t: 'quote', text, zh: true } : { t: 'quote', text: S(text) }); i++; continue; }
  if (/^- /.test(l)) {
    const items = [];
    while (i < lines.length && /^- /.test(lines[i])) items.push(S(lines[i++].slice(2)));
    push({ t: 'ul', items }); continue;
  }
  if (/^\d+\. /.test(l)) {
    const items = [];
    while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(S(lines[i++].replace(/^\d+\. /, '')));
    push({ t: 'ol', items }); continue;
  }
  // A mail draft paragraph is sent as written; the usage notes under a draft (« **给…：** », « **使用注意：** ») are translated.
  if (verbatim() && !/^\*\*(给|使用注意)/.test(l)) { const text = l.trim(); push({ t: 'p', text, zh: true }); i++; continue; }
  // Signature lines of a draft follow each other without a blank line.
  push({ t: 'p', text: S(l) }); i++;
}

const out = join(here, 'content', china ? 'china' : '');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'blocks.json'), JSON.stringify(doc, null, 1));
writeFileSync(join(out, 'strings.zh.json'), JSON.stringify(strings, null, 1));
const records = doc.sections.flatMap(s => s.subs.flatMap(u => u.records));
console.log(`${Object.keys(strings).length} strings, ${records.length} records, ${Object.values(strings).join('').length} chars`);
