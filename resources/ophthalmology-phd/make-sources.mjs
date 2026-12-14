// Builds sources.base.json from source/sources.csv (the round-2 evidence CSV, 95 rows).
// Translatable fields: date, facts[], limit[]. title, org, url, verified stay as published.
import { readFileSync, writeFileSync } from 'node:fs';
const text = readFileSync(new URL('./source/sources.csv', import.meta.url), 'utf8').replace(/^﻿/, '');
function parse(t) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.length > 1);
}
const [head, ...rows] = parse(text);
const col = name => head.indexOf(name);
const split = v => v.split('；').map(x => x.trim()).filter(Boolean);
const out = rows.map(r => ({
  id: r[col('来源ID')], title: r[col('标题')], org: r[col('机构')], url: r[col('网址')],
  date: r[col('发布时间')], verified: r[col('核验日期')], facts: split(r[col('支持的事实')]), limit: split(r[col('限制')])
}));
writeFileSync(new URL('./sources.base.json', import.meta.url), JSON.stringify(out, null, 1));
console.log(out.length, 'sources');
