// The guides hub shows « N pages · M categories ». Both numbers come from the cards on the page,
// never typed by hand (owner 2026-12-07: 「这个要跟着实际情况 不要写死」). navigation.js recounts in the browser too.
import { readFileSync, writeFileSync } from 'node:fs';

export function hubStats(html) {
  const sections = html.split('<section class="section">').slice(1).map(s => s.split('</section>')[0]);
  const hrefs = sections.flatMap(s => [...s.matchAll(/<a class="card[^"]*" href="([^"]+)"/g)].map(m => m[1]));
  return { pages: new Set(hrefs).size, categories: sections.filter(s => /<a class="card[^"]*" href=/.test(s)).length };
}

export function writeStats(html) {
  const { pages, categories } = hubStats(html);
  let n = 0;
  const out = html.replace(/(<div class="stat"><strong>)\d+(<\/strong>)/g, (m, a, b) => a + [pages, categories][n++] + b);
  if (n !== 2) throw new Error(`expected 2 stats, found ${n}`);
  return { out, pages, categories };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const lang of ['en', 'zh', 'fr']) {
    const file = `public/guides/${lang}/index.html`;
    const { out, pages, categories } = writeStats(readFileSync(file, 'utf8'));
    writeFileSync(file, out);
    console.log(`${file}: ${pages} pages, ${categories} categories`);
  }
}
