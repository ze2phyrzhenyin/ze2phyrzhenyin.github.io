// Reads the contact list and the old-list table of 27 December 2026 and writes content/2026-12-27/:
//   records.json (46 contacts), old47.json (what became of the 47 European records of 8 December)
//   and strings.zh.json, the Chinese strings to translate, keyed by a short hash.
//   node resources/replistage-contacts/import.mjs
// English and French live in translate/records.{en,fr}.json under the same keys.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'source-20261227');
const out = join(here, 'content/2026-12-27');
const strings = {};
const key = s => createHash('sha1').update(s).digest('hex').slice(0, 10);
const S = s => { s = s.trim().replace(/^'\+/, '+'); if (/\p{Script=Han}/u.test(s)) strings[key(s)] = s; return s; };

function csv(file) {
  const t = readFileSync(join(src, file), 'utf8').replace(/^\uFEFF/, '');
  const rows = [[]]; let cell = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell.replace(/\r$/, '')); cell = ''; rows.push([]); }
    else cell += c;
  }
  if (cell || rows.at(-1).length) rows.at(-1).push(cell); else rows.pop();
  const [head, ...body] = rows;
  return body.filter(r => r.length === head.length).map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
const split = s => s.split(/\s*\|\s*/).map(x => x.trim()).filter(Boolean);

// Pages that moved when the company rebuilt its site (read again on 27 December).
const MOVED = {
  'https://theatre-aymare.com/annuaire/': 'https://www.theatre-aymare.com/l-%C3%A9quipe',
  'https://theatre-aymare.com/ateliers-mjc-gourdon-saison-25-26/': 'https://www.theatre-aymare.com/ateliers-mjc-gourdon',
};
const records = csv('Proscenium_contacts_2026-12-27.csv').map(r => {
  const dates = split(r['来源日期与适用范围']);
  return {
    id: r['编号'], priority: r['匹配优先级'], first: r['建议首批池顺序（非群发次序）'], old: split(r['对应旧编号']),
    name: S(r['姓名或对接职能']), org: S(r['机构或剧团']), city: S(r['城市']), type: S(r['对象类型']),
    role: S(r['使用组织转介与决策角色']), verified: S(r['已核实角色与实践']), why: S(r['推荐原因']),
    ask: S(r['第一封具体请求'].replace('用户提供的灯控', '开发者提供的灯控')), contact: S(r['公开职业联系入口']), kind: S(r['入口性质']),
    wave: S(r['建议波次']), evidence: S(r['证据说明'].replace(/^(强|A|B)：/, '')), limits: S(r['限制与待确认项']),
    sources: split(r['原始来源URL']).map((url, i) => ({ url: MOVED[url] || url.replace('https://www.abcd-theatre.be/', 'http://www.abcd-theatre.be/'), note: S(dates[i] || '') })),
  };
});
const old47 = csv('Proscenium_old47_migration_2026-12-27.csv').map(r => ({
  id: r['旧编号'], name: S(r['旧编号'] === 'EU05' ? 'MArS-25 学生（姓名略）' : r['旧联系人']), // a student: no name on a public page
  org: S(r['旧机构']), to: r['新版编号'], how: r['处理方式'], checked: r['旧联系路径本轮已复核'] === '是',
  reason: S(r['处理理由']
    .replace('contact_reverified=false指旧个人邮箱未重获确认', '旧个人邮箱未重获确认')
    .replace('contact_reverified=true仅指机构联系已复核，不是学生私下联系方式/学籍已核。', '本轮只复核了机构联系方式，未核学生本人的联系方式和学籍。')
    .replace('联系方式沿用旧2026-12-08记录，本轮未重验。', '').replace('联系方式沿用旧2026-12-08记录，本轮未重验；恢复联系前', '恢复联系前')),
  sources: split(r['来源URL']),
}));
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'records.json'), JSON.stringify(records, null, 1));
writeFileSync(join(out, 'old47.json'), JSON.stringify(old47, null, 1));
writeFileSync(join(out, 'strings.zh.json'), JSON.stringify(strings, null, 1));
console.log(`${records.length} records, ${old47.length} old records, ${Object.keys(strings).length} strings, ${Object.values(strings).join('').length} characters`);
