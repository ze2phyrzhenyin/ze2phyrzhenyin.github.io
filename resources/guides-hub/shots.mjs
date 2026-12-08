// Screenshots of every page linked from the guides hub (public/guides/{zh,en,fr}/index.html).
// Each card shows <slug>.webp (top of the page, 720×450); desktop hover scrolls <slug>-tall.webp (560 wide).
// Run from the repo root after a page changes:
//   GUIDE_PLAYWRIGHT_MODULE=<playwright index> node resources/guides-hub/shots.mjs [--only <slug-part>] [--missing]
// GUIDE_URL defaults to production. Pages are captured in the light theme.
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const origin = process.env.GUIDE_URL || 'https://zhaoyang.fr';
const out = 'public/guides/hub/shots';
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : '';
const missing = process.argv.includes('--missing');
export const shotSlug = href => href.replace(/[?=]/g, '-').replace(/[^a-z0-9-]+/gi, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');

const hrefs = new Set();
for (const lang of ['zh', 'en', 'fr']) {
  const html = readFileSync(`public/guides/${lang}/index.html`, 'utf8');
  for (const m of html.matchAll(/<a class="card[^"]*" href="([^"]+)"/g)) hrefs.add(m[1]);
}
mkdirSync(out, { recursive: true });
const { chromium } = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', locale: 'en-GB' });
await context.addInitScript(() => { try { localStorage.setItem('guide-color-theme', 'light'); } catch {} });
const page = await context.newPage();
for (const href of hrefs) {
  const slug = shotSlug(href);
  if (only && !slug.includes(only)) continue;
  if (missing && existsSync(`${out}/${slug}.webp`)) continue;
  try {
    await page.goto(origin + href, { waitUntil: 'networkidle', timeout: 45000 });
  } catch { await page.waitForTimeout(3000); }
  await page.waitForTimeout(1800);
  await page.evaluate(() => document.fonts && document.fonts.ready);
  const top = await page.screenshot({ type: 'png' });
  const height = await page.evaluate(() => Math.min(3200, document.documentElement.scrollHeight));
  const tall = await page.screenshot({ type: 'png', fullPage: true, clip: { x: 0, y: 0, width: 1280, height: Math.max(800, height) } });
  await sharp(top).resize(720).webp({ quality: 70, effort: 6 }).toFile(`${out}/${slug}.webp`);
  await sharp(tall).resize(560).webp({ quality: 58, effort: 6 }).toFile(`${out}/${slug}-tall.webp`);
  console.log(slug, height);
}
await browser.close();
