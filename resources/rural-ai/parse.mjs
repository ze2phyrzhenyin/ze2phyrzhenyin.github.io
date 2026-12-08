// Reads the Chinese report, the research prompt and the contact CSV; writes their structure and the
// strings to translate.
//   node resources/rural-ai/parse.mjs
// -> content/report.json, content/prompt.json, content/records.json, content/strings.zh.json
// Every text segment that contains Chinese is keyed by a short hash; English and French live in
// translate/{en,fr}.json under the same keys. Segments without Chinese (French mails, names, URLs) are
// used as they are.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const hasHan = s => /\p{Script=Han}/u.test(s);
export const key = s => createHash('sha1').update(s).digest('hex').slice(0, 10);
const strings = {};
const S = s => { s = s.trim(); if (hasHan(s)) strings[key(s)] = s; return s; };

function parseMd(file, { skipRecords = false } = {}) {
  const lines = readFileSync(join(here, file), 'utf8').replace(/\r/g, '').split('\n');
  const doc = { title: S(lines[0].replace(/^# /, '')), sub: null, lead: [], sections: [] };
  let section = null, sub = null, inRecord = false, i = 1;
  const push = b => (sub ? sub.blocks : section ? section.blocks : doc.lead).push(b);
  const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => S(c));
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim() || l.trim() === '---') { i++; continue; }
    let m;
    if ((m = l.match(/^## (.+)/))) {
      inRecord = false;
      if (!section && !/^\d/.test(m[1]) && !doc.sub && file === 'source.zh.md') { doc.sub = S(m[1]); i++; continue; }
      sub = null; section = { title: S(m[1]), blocks: [], subs: [] }; doc.sections.push(section); i++; continue;
    }
    if ((m = l.match(/^### (.+)/))) { inRecord = false; sub = { title: S(m[1]), blocks: [], records: [] }; section.subs.push(sub); i++; continue; }
    if ((m = l.match(/^#### (\S+)\s+(.+)/))) { inRecord = true; if (sub) sub.records.push(m[1]); i++; continue; }
    if (inRecord && skipRecords) { i++; continue; }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) { if (!/^\|[-| :]+\|$/.test(lines[i].trim())) rows.push(cells(lines[i])); i++; }
      push({ t: 'table', head: rows[0], rows: rows.slice(1) }); continue;
    }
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
    // « 目前适合承诺：…。暂不宜承诺：…。» becomes two lists.
    if ((m = l.match(/^(目前适合承诺)：(.+?)。(暂不宜承诺)：(.+?)。$/))) {
      push({ t: 'cando', can: { label: S(m[1]), items: m[2].split('、').map(S) }, cannot: { label: S(m[3]), items: m[4].split('、').map(S) } });
      i++; continue;
    }
    // « 主办确认单至少包含：a、b、…。rest » becomes a checklist.
    if ((m = l.match(/^(主办确认单至少包含)：(.+?)。(.+)$/))) {
      push({ t: 'checklist', label: S(m[1]), items: m[2].split('、').map(S), after: S(m[3]) });
      i++; continue;
    }
    push({ t: 'p', text: S(l) }); i++;
  }
  return doc;
}

// RFC 4180 CSV (quoted fields may hold newlines and doubled quotes).
function parseCsv(text) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; continue; }
    if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}

const report = parseMd('source.zh.md', { skipRecords: true });
const prompt = parseMd('prompt.zh.md');

const csv = parseCsv(readFileSync(join(here, 'contacts.csv'), 'utf8').replace(/^﻿/, ''));
const head = csv[0];
// Excel guard: a leading apostrophe keeps a phone number as text; a lone one stands for an empty cell.
const clean = v => v.replace(/^'/, '').trim();
const TRANSLATE = ['国家', '地区', '城镇与覆盖范围', '机构类型', '受众', '联系人', '职位或负责岗位', '已核实证据', '证据时间', '合作建议', '适配理由', '建议合作模式', '待确认事项', '关联网络与去重', '当前状态', '下次行动', '机构'];
const records = csv.slice(1).filter(r => r.length > 5).map(r => {
  const o = Object.fromEntries(head.map((h, i) => [h, clean(r[i] || '')]));
  for (const k of TRANSLATE) S(o[k]);
  // « 05 61 … （联盟成员…电话，请求转协调） »: the number stays, the note is translated.
  const ph = o['公开职业电话'].match(/^(.*?)（(.+)）$/);
  o.phone = ph ? { n: ph[1].trim(), note: S(ph[2]) } : { n: o['公开职业电话'], note: '' };
  o['来源网址'] = o['来源网址'].split(/\s+/).filter(Boolean);
  o['公开职业邮箱'] = o['公开职业邮箱'].split(/[；;,\s]+/).filter(x => x.includes('@'));
  return o;
});

// Check: the report's records and the CSV list the same ids.
const reportIds = report.sections.flatMap(s => s.subs.flatMap(u => u.records));
const csvIds = records.map(r => r['编号']);
const diff = [...reportIds.filter(x => !csvIds.includes(x)), ...csvIds.filter(x => !reportIds.includes(x))];
if (diff.length) { console.error('report/CSV id mismatch:', diff.join(' ')); process.exitCode = 1; }

mkdirSync(join(here, 'content'), { recursive: true });
writeFileSync(join(here, 'content/report.json'), JSON.stringify(report, null, 1));
writeFileSync(join(here, 'content/prompt.json'), JSON.stringify(prompt, null, 1));
writeFileSync(join(here, 'content/records.json'), JSON.stringify(records, null, 1));
writeFileSync(join(here, 'content/strings.zh.json'), JSON.stringify(strings, null, 1));
console.log(`${Object.keys(strings).length} strings, ${records.length} records, ${Object.values(strings).join('').length} chars`);
