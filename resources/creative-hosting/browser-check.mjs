// Browser check for /guides/creative-hosting/.
//   python3 -m http.server 4393 --directory public
//   GUIDE_URL=http://127.0.0.1:4393 GUIDE_PLAYWRIGHT_MODULE=<playwright index.mjs> node resources/creative-hosting/browser-check.mjs
// GUIDE_SHOTS=<dir> also saves screenshots of the states it checks.
import assert from 'node:assert/strict';
import { readFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const { chromium } = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.GUIDE_URL || 'http://127.0.0.1:4393';
const base = `${origin}/guides/creative-hosting`;
const shots = process.env.GUIDE_SHOTS;
if (shots) await mkdir(shots, { recursive: true });
const here = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const failures = [], passes = [];
async function check(name, fn) { try { await fn(); passes.push(name); console.log('PASS', name); } catch (e) { failures.push(name); console.log('FAIL', name, '\n  ', e.message.split('\n')[0]); } }
async function open(width, hash = '', scheme = 'light', height) {
  const page = await browser.newPage({ viewport: { width, height: height || (width < 600 ? 844 : 900) }, colorScheme: scheme, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.url().startsWith(origin) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  await page.goto(`${base}/zh/${hash}`, { waitUntil: 'networkidle' });
  return { page, errors };
}
const shot = async (page, name, opts = {}) => { if (shots) await page.screenshot({ path: `${shots}/${name}.png`, ...opts }); };
const box = (page, sel) => page.locator(sel).first().evaluate(e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, r: r.right, b: r.bottom }; });

await check('root redirects to the Chinese page', async () => {
  const page = await browser.newPage();
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  assert.equal(new URL(page.url()).pathname, '/guides/creative-hosting/zh/');
  await page.close();
});

await check('loads without errors or horizontal scroll from 320 to 1440 px, light and dark', async () => {
  for (const w of [320, 360, 390, 430, 768, 1024, 1280, 1440]) for (const scheme of ['light', 'dark']) {
    const { page, errors } = await open(w, '', scheme);
    const o = await page.evaluate(() => ({ w: innerWidth, sw: document.documentElement.scrollWidth, theme: document.documentElement.dataset.theme }));
    assert.deepEqual(errors, [], `${w} ${scheme}`);
    assert(o.sw <= o.w, `${w} ${scheme}: scrollWidth ${o.sw}`);
    assert.equal(o.theme, scheme);
    // nothing sticks out of the viewport, except inside horizontal scrollers
    const out = await page.evaluate(() => [...document.querySelectorAll('main *')].filter(e => {
      if (e.closest('.picker,.bar-nav,.tbl,[hidden],.prompt pre')) return false;
      const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 0.5 || r.left < -0.5);
    }).slice(0, 3).map(e => e.className || e.tagName));
    assert.deepEqual(out, [], `${w} ${scheme}`);
    if (w === 390 || w === 1440) await shot(page, `top-${w}-${scheme}`);
    await page.close();
  }
});

await check('the theme button switches and remembers the theme', async () => {
  const { page } = await open(1280);
  await page.evaluate(() => localStorage.removeItem('guide-color-theme'));
  await page.reload({ waitUntil: 'networkidle' });
  await page.click('[data-theme-toggle]');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
  assert.equal(await page.getAttribute('[data-theme-toggle]', 'aria-label'), '切换到亮色模式');
  await page.click('[data-theme-toggle]');
  await page.close();
});

await check('no trace of the person the page was made for, here or in the downloads', async () => {
  const banned = /紫细|艺考生|你的原稿|你的作品|utm_source|oaicite|contentReference|chatgpt/i;
  const html = await (await fetch(`${base}/zh/`)).text();
  assert(!banned.test(html), html.match(banned)?.[0]);
  for (const f of ['creative-hosting-prompt.md', 'creative-hosting-cards.json']) {
    const t = await (await fetch(`${base}/files/${f}`)).text();
    assert(!banned.test(t), f);
  }
  const docx = await fetch(`${base}/files/creative-hosting-scripts.docx`);
  assert.equal(docx.status, 200);
  // The source content files are checked too (docx is built from them).
  for (const f of ['scripts.mjs', 'cards.mjs', 'sources.mjs', 'text.mjs']) assert(!banned.test(await readFile(path.join(here, 'content', f), 'utf8')), f);
});

await check('visible copy has no exclamation marks, em dashes or arrows outside quoted source titles', async () => {
  const { page } = await open(1280);
  const bad = await page.evaluate(() => {
    const c = document.body.cloneNode(true);
    c.querySelectorAll('script,style,.src a,.srcs a').forEach(e => e.remove());
    return (c.textContent.match(/[^\n]{0,20}[！!—→↗][^\n]{0,20}/g) || []);
  });
  assert.deepEqual(bad, []);
  await page.close();
});

await check('the four tasks switch with clicks and arrow keys, and keep one height', async () => {
  const { page } = await open(390);
  const h0 = (await box(page, '.task-stack')).h;
  for (const i of [1, 2, 3]) {
    await page.click(`#task-tab-${i}`);
    assert(await page.isVisible(`#task-${i} blockquote`));
    assert.equal((await box(page, '.task-stack')).h, h0);
  }
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.getAttribute('#task-tab-0', 'aria-selected'), 'true');
  await page.close();
});

await check('the section bar marks the section in view', async () => {
  const { page } = await open(1280);
  await page.locator('#library').scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollBy(0, 300));
  await page.waitForTimeout(200);
  assert.equal(await page.getAttribute('.bar-nav a[aria-current]', 'data-nav'), 'library');
  await page.close();
});

await check('a chart segment opens that script at that paragraph', async () => {
  const { page } = await open(1440);
  await page.locator('.seg[data-script="C"][data-line="7"]').hover();
  assert.match(await page.textContent('.chart-tip'), /^C 稿 .*转折.*嗒、嗒/);
  await page.click('.seg[data-script="C"][data-line="7"]');
  await page.waitForTimeout(300);
  assert.equal(await page.getAttribute('.picker a[data-pick="C"]', 'aria-selected'), 'true');
  assert(await page.isVisible('#script-C'));
  assert(!(await page.isVisible('#script-A')));
  const line = await box(page, '#script-C .lines[data-ver="full"] .ln[data-line="7"]');
  assert(line.y > 60 && line.b < 900, `paragraph not in view: ${line.y}`);
  assert(await page.evaluate(() => document.querySelector('#script-C .ln[data-line="7"]').classList.contains('flash')));
  assert.equal(new URL(page.url()).hash, '#script-C');
  await shot(page, 'reader-1440');
  await page.close();
});

await check('version buttons change the text, count and estimate; cue toggle hides directions', async () => {
  const { page } = await open(1280, '#script-B');
  const full = await page.textContent('#script-B [data-chars]');
  await page.click('#script-B [data-ver="short"]');
  const short = await page.textContent('#script-B [data-chars]');
  assert.notEqual(full, short);
  assert(await page.evaluate(() => getComputedStyle(document.querySelector('#script-B del')).textDecorationLine.includes('line-through')));
  await page.click('#script-B [data-cues]');
  assert(!(await page.isVisible('#script-B .cue')));
  assert.equal(await page.getAttribute('#script-B [data-cues]', 'aria-pressed'), 'false');
  await page.click('#script-B [data-cues]');
  await page.click('.picker a[data-pick="A"]');
  await page.click('#script-A [data-ver="extra"]');
  assert(await page.isVisible('#script-A .lines[data-ver="extra"]'));
  assert(!(await page.isVisible('#script-A .lines[data-ver="full"]')));
  assert.match(await page.textContent('#script-A [data-est]'), /^0′/);
  await page.close();
});

await check('rehearsal: start, step through by keyboard, result table, exit restores focus', async () => {
  for (const w of [390, 1440]) {
    const { page } = await open(w, '#script-C');
    await page.click('#script-C [data-rehearse]');
    assert(await page.isVisible('[data-stage]'));
    assert.match(await page.textContent('.stage-hint'), /0:00–0:12/);
    const n = await page.locator('.stage-lines li').count();
    assert.equal(n, 11);
    await page.click('[data-stage] [data-next]');
    await page.waitForTimeout(1100);
    assert.equal(await page.textContent('.stage-clock'), '0:01');
    for (let i = 1; i < n; i++) await page.keyboard.press('Space');
    assert.equal(await page.locator('.stage-lines li.now').getAttribute('data-i'), String(n - 1));
    const cur = await box(page, '.stage-lines li.now');
    assert(cur.y >= 0 && cur.b <= (w < 600 ? 844 : 900), 'current line in view');
    const btns = await page.locator('.stage-bottom button').evaluateAll(bs => bs.map(b => { const r = b.getBoundingClientRect(); return r.bottom; }));
    assert(btns.every(bt => bt <= (w < 600 ? 844 : 900)), 'buttons in view');
    if (w === 390) await shot(page, 'stage-390');
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('.stage-result tbody tr').count(), n);
    if (w === 1440) await shot(page, 'stage-result-1440');
    await page.click('[data-done]');
    assert(!(await page.isVisible('[data-stage]')));
    assert.equal(await page.evaluate(() => document.activeElement.matches('#script-C [data-rehearse]')), true);
    assert.equal(await page.evaluate(() => document.body.classList.contains('staged')), false);
    await page.close();
  }
});

await check('the short version rehearses without the cut lines; Escape leaves', async () => {
  const { page } = await open(1280, '#script-B');
  await page.click('#script-B [data-ver="short"]');
  await page.click('#script-B [data-rehearse]');
  const count = await page.locator('.stage-lines li').count();
  assert.equal(count, 9);
  assert(!(await page.locator('.stage-lines').innerText()).includes('拖着箱子'));
  await page.keyboard.press('Escape');
  assert(!(await page.isVisible('[data-stage]')));
  await page.close();
});

await check('reference chips open the drawer; script links inside it go to the reader', async () => {
  for (const w of [390, 1440]) {
    const { page } = await open(w, '#script-C');
    await page.click('#script-C .notes-dl a[data-ref="E05"]');
    assert(await page.isVisible('[data-drawer]'));
    assert.match(await page.textContent('#drawer-title'), /Song Exploder/);
    const d = await box(page, '.drawer');
    assert(d.r <= w + 0.5 && d.b <= (w < 600 ? 844 : 900) + 0.5, 'drawer inside the viewport');
    if (w === 390) await shot(page, 'drawer-390'); else await shot(page, 'drawer-1440');
    await page.click('[data-drawer] a[data-script="C"]');
    assert(!(await page.isVisible('[data-drawer]')));
    await page.click('#script-C .notes-dl a[data-ref="S08"]');
    assert.match(await page.textContent('#drawer-title'), /香港01/);
    await page.keyboard.press('Escape');
    assert(!(await page.isVisible('[data-drawer]')));
    await page.close();
  }
});

await check('deep links: #script-H selects H, #card-W08 opens its card', async () => {
  let { page } = await open(1280, '#script-H');
  assert.equal(await page.getAttribute('.picker a[data-pick="H"]', 'aria-selected'), 'true');
  await page.close();
  ({ page } = await open(1280, '#card-W08'));
  assert(await page.isVisible('[data-drawer]'));
  assert.match(await page.textContent('#drawer-title'), /彻子/);
  await page.close();
});

await check('library: search, group, method, tag, clear and empty state', async () => {
  const { page } = await open(1280);
  const visible = () => page.locator('.card:not([hidden])').count();
  assert.equal(await visible(), 48);
  await page.click('[data-group="M"]');
  assert.equal(await visible(), 12);
  await page.click('[data-group=""]');
  await page.selectOption('#fm', '声音与留白');
  assert.equal(await visible(), 6);
  await page.selectOption('#fm', '');
  await page.fill('#q', '彻子');
  assert.equal(await visible(), 2);
  await page.fill('#q', 'zzzz');
  assert(await page.isVisible('[data-empty]'));
  await page.click('[data-clear]');
  assert.equal(await visible(), 48);
  await page.click('.card[data-id="M06"]');
  assert.match(await page.textContent('#drawer-title'), /地铁没早开/);
  await page.close();
});

await check('random pair draws a method and a topic; the countdown runs, pauses and resets', async () => {
  const { page } = await open(390);
  await page.click('[data-roll]');
  const ids = await page.locator('[data-pair] a[data-ref]').evaluateAll(as => as.map(a => a.dataset.ref));
  assert.equal(ids.length, 2); assert(!ids[0].startsWith('M')); assert(ids[1].startsWith('M'));
  await page.click('[data-len="90"]');
  assert.equal(await page.textContent('[data-clock]'), '1:30');
  await page.click('[data-start]');
  await page.waitForTimeout(1300);
  assert.equal(await page.textContent('[data-clock]'), '1:29');
  await page.click('[data-start]');
  assert.equal(await page.textContent('[data-start]'), '继续');
  await page.click('[data-reset]');
  assert.equal(await page.textContent('[data-clock]'), '1:30');
  await shot(page, 'draw-390', { fullPage: false });
  await page.close();
});

await check('alignment: one left edge per column, controls on one line, chart rows share a scale', async () => {
  for (const w of [390, 1280, 1506]) {
    const { page } = await open(w, '#script-A');
    const m = await page.evaluate(() => {
      const r = s => document.querySelector(s).getBoundingClientRect();
      const all = s => [...document.querySelectorAll(s)].filter(e => e.offsetParent).map(e => e.getBoundingClientRect());
      const tools = all('#script-A .script-tools > *');
      const chartTracks = all('.chart-track');
      const chartTimes = all('.chart-time');
      const secBodies = all('.sec-body').map(b => Math.round(b.left));
      const lines = all('#script-A .lines[data-ver="full"] .ln p').map(b => Math.round(b.left));
      const tcs = all('#script-A .lines[data-ver="full"] .tc').map(b => Math.round(b.right));
      const cards = all('.card');
      const cols = [...new Set(cards.map(c => Math.round(c.left)))];
      const filters = all('.filters input, .filters select').map(b => Math.round(b.bottom));
      return {
        toolsTop: [...new Set(tools.filter(t => t.top < tools[0].top + 20).map(t => Math.round(t.top)))],
        toolsH: [...new Set(tools.filter(t => t.top < tools[0].top + 20).map(t => Math.round(t.height)))],
        trackL: [...new Set(chartTracks.map(t => Math.round(t.left)))], trackW: [...new Set(chartTracks.map(t => Math.round(t.width)))],
        timeR: [...new Set(chartTimes.map(t => Math.round(t.right)))],
        secBodies: [...new Set(secBodies)], lines: [...new Set(lines)], tcs: [...new Set(tcs)], cols: cols.length,
        filters: [...new Set(filters)], mainL: Math.round(r('main').left + parseFloat(getComputedStyle(document.querySelector('main')).paddingLeft)),
        heroL: Math.round(r('.hero h1').left), readerL: Math.round(r('.picker').left),
      };
    });
    assert.equal(m.toolsTop.length, 1, `${w} tools top ${m.toolsTop}`);
    assert.equal(m.toolsH.length, 1, `${w} tools height ${m.toolsH}`);
    assert.equal(m.trackL.length, 1, `${w} chart track left ${m.trackL}`);
    assert.equal(m.trackW.length, 1, `${w} chart track width ${m.trackW}`);
    assert.equal(m.timeR.length, 1, `${w} chart time right ${m.timeR}`);
    assert.equal(m.secBodies.length, 1, `${w} section bodies ${m.secBodies}`);
    assert.equal(m.lines.length, 1, `${w} script lines ${m.lines}`);
    assert.equal(m.tcs.length, 1, `${w} time codes ${m.tcs}`);
    assert.equal(m.heroL, m.mainL, `${w} hero ${m.heroL} vs ${m.mainL}`);
    assert.equal(m.cols, w < 641 ? 1 : w < 861 ? 2 : 3, `${w} card columns`);
    if (w >= 1280) assert.equal(m.filters.length, 1, `${w} filter bottoms ${m.filters}`);
    await page.close();
  }
});

await check('downloads respond and the font is self-hosted', async () => {
  const { page } = await open(1280);
  const hrefs = await page.locator('.files a').evaluateAll(as => as.map(a => a.href));
  assert.equal(hrefs.length, 3);
  for (const h of hrefs) assert.equal((await fetch(h)).status, 200, h);
  const ext = await page.evaluate(() => performance.getEntriesByType('resource').map(r => r.name).filter(n => !n.startsWith(location.origin)));
  assert.deepEqual(ext, []);
  await page.close();
});

await check('without JavaScript every script, card and source is readable', async () => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/zh/`, { waitUntil: 'load' });
  for (const id of 'ABCDEFGH') assert(await page.isVisible(`#script-${id} .ln`), id);
  assert(await page.isVisible('#card-M12 .card-more'));
  assert(await page.isVisible('#task-3 blockquote'));
  await ctx.close();
});

console.log(`\n${passes.length} passed, ${failures.length} failed`);
await browser.close();
process.exit(failures.length ? 1 : 0);
