// node scripts/tests/achats-publics.mjs   checks the published pages of /guides/achats-publics/
import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
const root = new URL('../../public/guides/achats-publics/', import.meta.url).pathname, facts = JSON.parse(fs.readFileSync(new URL('../../resources/achats-publics/content/facts.json', import.meta.url)));
const used = new Set(), strip = h => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');
for (const lang of ['zh', 'en', 'fr']) {
  const html = fs.readFileSync(`${root}${lang}/index.html`, 'utf8'), data = JSON.parse(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/.exec(html)[1]), body = html.slice(html.indexOf('<main'));
  assert.ok(html.includes(`<html lang="${lang === 'zh' ? 'zh-CN' : lang}" data-locale="${lang}" data-guide="achats-publics"`), lang); assert.ok(html.includes(`<link rel="canonical" href="https://zhaoyang.fr/guides/achats-publics/${lang}/">`)); assert.ok(html.includes('noindex')); assert.equal((html.match(/rel="alternate"/g) || []).length, 4);
  assert.deepEqual(data.t.map(t => t.id).sort((a, b) => a - b), facts.map(f => f.id).sort((a, b) => a - b)); assert.deepEqual([...data.posts.flatMap(p => p[3])].sort((a, b) => a - b), facts.map(f => f.id).sort((a, b) => a - b));
  for (const t of data.t) { for (const k of ['t', 'b', 'c', 'a', 'w', 's', 'r', 'f']) assert.ok(t[k], `${lang} ${t.id} ${k}`); assert.ok(t.l.length && t.l.every(u => /^https?:\/\//.test(u))); if (t.q) assert.ok(lang === 'fr' || t.qt, `${lang} ${t.id} question`); assert.match(t.due, /^202\d-\d\d-\d\dT\d\d:\d\d$/); const { k, ...own } = t; if (lang !== 'zh') assert.ok(!/[\u4e00-\u9fff]/.test(JSON.stringify(own)), `${lang} ${t.id}: Chinese text`); used.add(`m/${t.id}.${data.h[t.id]}.webp`); }
  if (lang !== 'zh') assert.ok(!/[\u4e00-\u9fff]/.test(strip(body))); if (lang === 'fr') assert.ok(!/[^\s\u00a0] [?!;:](?=\s|$)/m.test(data.t.map(t => [t.t, t.c, t.a, t.q].join('\n')).join('\n')), 'French spacing');
  assert.ok(!/\bREX\b/.test(html)); assert.equal(new Set([...body.matchAll(/ id="([^"]+)"/g)].map(m => m[1])).size, [...body.matchAll(/ id="([^"]+)"/g)].length, 'double id');
  for (const m of html.matchAll(/\.\.\/assets\/([^"')]+)/g)) used.add(m[1]); assert.ok(!/<a (?![^>]*rel="noopener noreferrer")[^>]*target="_blank"/.test(html)); }
const ex = JSON.parse(fs.readFileSync(new URL('../../resources/achats-publics/data/exhibits.json', import.meta.url))); for (const [g, e] of Object.entries(ex)) { used.add(`s/${g}.${e.h}.bin`); for (const p of e.parts) used.add(`s/${g}.${p.n}.${p.h}.webp`); }
used.delete('POSTER'); for (const f of used) if (f && !f.endsWith('/')) assert.ok(fs.existsSync(root + 'assets/' + f), 'missing ' + f);
const files = fs.readdirSync(root + 'assets', { recursive: true }).filter(f => fs.statSync(path.join(root, 'assets', f)).isFile()), free = files.filter(f => !used.has(f) && !/^(js|fonts|og\.jpg)/.test(f)); assert.deepEqual(free, [], 'files nobody uses');
for (const f of files.filter(f => f.endsWith('.css'))) for (const m of fs.readFileSync(root + 'assets/' + f, 'utf8').matchAll(/url\("?\.\.\/([^)"]+)/g)) assert.ok(fs.existsSync(root + 'assets/' + m[1]));
console.log(`PASS achats-publics: ${facts.length} tenders in three languages, ${files.length} files`);
