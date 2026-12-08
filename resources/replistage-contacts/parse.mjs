// Reads source.zh.md (the Chinese report) and writes content/blocks.json (structure) and
// content/strings.zh.json (every text segment that contains Chinese, keyed by a short hash).
// English and French live in translate/{en,fr}.json under the same keys.
//   node resources/replistage-contacts/parse.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const md = readFileSync(join(here, 'source.zh.md'), 'utf8').replace(/\r/g, '');
export const hasHan = s => /\p{Script=Han}/u.test(s);
export const key = s => createHash('sha1').update(s).digest('hex').slice(0, 10);
const strings = {};
const S = s => { s = s.trim(); if (hasHan(s)) strings[key(s)] = s; return s; };

const lines = md.split('\n');
const doc = { title: S(lines[0].replace(/^# /, '')), sections: [] };
let section = null, sub = null, record = null, i = 1;
const push = b => (record ? record.extra : (sub ? sub.blocks : section ? section.blocks : (doc.lead ||= []))).push(b);
const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => S(c));

while (i < lines.length) {
  const l = lines[i];
  if (!l.trim()) { i++; continue; }
  let m;
  if ((m = l.match(/^## (.+)/))) { record = null; sub = null; section = { title: S(m[1]), blocks: [], subs: [] }; doc.sections.push(section); i++; continue; }
  if ((m = l.match(/^### (.+)/))) { record = null; sub = { title: S(m[1]), blocks: [], records: [] }; section.subs.push(sub); i++; continue; }
  if ((m = l.match(/^#### (\S+) · (.+) · 优先级([ABC])$/))) {
    record = { id: m[1], name: S(m[2]), priority: m[3], fields: [], sources: [], extra: [] };
    sub.records.push(record); i++; continue;
  }
  if (record && (m = l.match(/^\*\*(.+?)：\*\*(.*)$/))) {
    const label = m[1], value = m[2].trim();
    if (label === '来源') {
      for (const s of value.matchAll(/\[(\d+) · ([^\]]+)\]\(([^)]+)\)/g)) record.sources.push({ n: +s[1], host: s[2], url: s[3] });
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
  if (l.startsWith('> ')) { push({ t: 'quote', text: S(l.slice(2)) }); i++; continue; }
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
  push({ t: 'p', text: S(l) }); i++;
}

const out = join(here, 'content');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'blocks.json'), JSON.stringify(doc, null, 1));
writeFileSync(join(out, 'strings.zh.json'), JSON.stringify(strings, null, 1));
const records = doc.sections.flatMap(s => s.subs.flatMap(u => u.records));
console.log(`${Object.keys(strings).length} strings, ${records.length} records, ${Object.values(strings).join('').length} chars`);
