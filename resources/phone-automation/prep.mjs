// Turns the REX Research Kit (zh) into the page's data source: data/zh.json (records, labels, sources).
//   node prep.mjs <kit folder>
// Edits made for a public page (owner rule: nothing about who asked, no sending status) are listed in FIXES.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const kit = process.argv[2];
const A = join(kit, '01_五国测试与合作'), B = join(kit, '02_开源硬件与打印');
const read = f => JSON.parse(readFileSync(f, 'utf8'));
const a = read(join(A, '08_研究数据.json')), h = read(join(B, '11_硬件数据.json'));

const FIXES = [
  ['说明学生与企业双重身份，先做', '个人入会与企业项目分开说明，先做'],
  ['用现有导师关系引荐', '经 SNEE 导师引荐'],
  ['长期路线，本人需排除冲突', '长期路线，创办人与股东受限'],
  ['说明 UT Capitole 与 SNEE 身份，提前声明', '按入会人身份如实说明，提前声明'],
  ['经 SNEE 导师引荐 CampusFab', '经 SNEE 等创业网络引荐 CampusFab'],
];
const fix = s => typeof s === 'string' ? FIXES.reduce((t, [x, y]) => t.split(x).join(y), s) : s;
const clean = rows => rows.map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, fix(v)])));

function csv(file) {
  const text = readFileSync(file, 'utf8').replace(/^﻿/, '');
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(Boolean));
}
function sources(file) {
  const [, ...rows] = csv(file);
  const pages = new Map();
  for (const [page, title, label, url] of rows) {
    const p = pages.get(+page) || { page: +page, title, links: [] };
    p.links.push([label, url]); pages.set(+page, p);
  }
  return [...pages.values()].sort((x, y) => x.page - y.page);
}

const labels = {
  ...a.labels,
  kind: '类型', hardware: '硬件', printing: '打印', capacity: '能力与负载', license: '许可', cost: '收费或成本',
  build: '成型与机身', materials: '材料', price_eu: '欧洲价格', price_cn: '中国价格', seller: '卖家', extras: '另购',
  contents: '内容', price: '价格', missing: '缺少', timing: '时间', region: '地区', url3: '其他出处',
};
const out = {
  date: a.date,
  labels,
  sets: {
    org: clean(a.org), case: clean(a.case), tech: clean(a.tech), aid: clean(a.aid),
    arms: clean(h.arms), hcases: clean(h.cases), machines: clean(h.machines), kits: clean(h.kits), eu: clean(h.eu), cn: clean(h.cn),
  },
  sources: { A: sources(join(A, '10_逐页来源.csv')), B: sources(join(B, '13_逐页来源.csv')) },
};
writeFileSync(join(here, 'data/zh.json'), JSON.stringify(out, null, 1));
const n = Object.values(out.sets).reduce((s, v) => s + v.length, 0);
console.log('records', n, Object.fromEntries(Object.entries(out.sets).map(([k, v]) => [k, v.length])), 'source pages', out.sources.A.length, out.sources.B.length);
