// The guides hub shows a count per section and the last update date (the « N pages · M categories »
// line was removed by the owner on 2026-12-08; it is still filled in if it comes back).
// All of it comes from the cards and the git history, never typed by hand
// (owner 2026-12-07: 「这个要跟着实际情况 不要写死」). hub/hub.js recounts in the browser too.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const sectionsOf = html => html.split(/<section class="section"[^>]*>/).slice(1).map(s => s.split('</section>')[0]);
const hrefsOf = s => [...s.matchAll(/<a class="card[^"]*" href="([^"]+)"/g)].map(m => m[1]);

export function hubStats(html) {
  const sections = sectionsOf(html);
  return { pages: new Set(sections.flatMap(hrefsOf)).size, categories: sections.filter(s => hrefsOf(s).length).length };
}

const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
};
export function formatDate(iso, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  if (lang === 'zh') return `${y} 年 ${m} 月 ${d} 日`;
  return `${d} ${MONTHS[lang][m - 1]} ${y}`;
}

export function writeStats(html, lang = 'en', updated = '') {
  const { pages, categories } = hubStats(html);
  let n = 0;
  let out = html.replace(/(<div class="stat"><strong>)\d+(<\/strong>)/g, (m, a, b) => a + [pages, categories][n++] + b);
  if (n !== 0 && n !== 2) throw new Error(`expected 0 or 2 stats, found ${n}`);
  out = out.replace(/(<section class="section"[^>]*>)([\s\S]*?)(<\/section>)/g, (m, open, body, close) =>
    open + body.replace(/(<span class="scount">)\d*(<\/span>)/, (x, a, b) => a + hrefsOf(body).length + b) + close);
  if (updated) out = out.replace(/<time class="hub-updated" datetime="[^"]*">[^<]*<\/time>/, `<time class="hub-updated" datetime="${updated}">${formatDate(updated, lang)}</time>`);
  return { out, pages, categories };
}

function lastGuidesCommit() {
  try { return execFileSync('git', ['log', '-1', '--format=%cs', '--', 'public/guides'], { encoding: 'utf8' }).trim(); } catch { return ''; }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const updated = lastGuidesCommit();
  for (const lang of ['en', 'zh', 'fr']) {
    const file = `public/guides/${lang}/index.html`;
    const { out, pages, categories } = writeStats(readFileSync(file, 'utf8'), lang, updated);
    writeFileSync(file, out);
    console.log(`${file}: ${pages} pages, ${categories} categories, updated ${updated || '(no git)'}`);
  }
}
