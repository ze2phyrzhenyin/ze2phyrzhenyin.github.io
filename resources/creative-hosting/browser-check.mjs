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
const { scripts } = await import('./content/scripts.mjs');
const engine = process.env.GUIDE_ENGINE || 'chromium', isCr = engine === 'chromium';
const pwm = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');
const browser = isCr ? await chromium.launch({ channel: 'chrome', headless: true }) : await pwm.webkit.launch({ headless: true });
console.log('engine', engine);
const failures = [], passes = [];
async function check(name, fn) { if (process.env.GUIDE_ONLY && !new RegExp(process.env.GUIDE_ONLY).test(name)) return; try { await fn(); passes.push(name); console.log('PASS', name); } catch (e) { failures.push(name); console.log('FAIL', name, '\n  ', e.message.split('\n').slice(0, 6).join('\n   ')); } }
async function open(width, hash = '', scheme = 'light', opts = {}) {
  const page = await browser.newPage({ viewport: { width, height: opts.height || (width < 600 ? 780 : 900) }, colorScheme: scheme, reducedMotion: opts.motion || 'reduce', hasTouch: width < 600 || !!opts.touch });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.url().startsWith(origin) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  await page.goto(`${base}/zh/${hash}`, { waitUntil: 'networkidle' });
  return { page, errors };
}
const shot = async (page, name, opts = {}) => { if (shots) await page.screenshot({ path: `${shots}/${name}.png`, ...opts }); };
const box = (page, sel) => page.locator(sel).first().evaluate(e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, r: r.right, b: r.bottom }; });
const vis = (page, sel) => page.locator(sel).first().isVisible();
// Escape leaves the rehearsal; in fullscreen WebKit spends the first Escape on leaving fullscreen
async function escapeStage(page) {
  await page.keyboard.press('Escape');
  if (await page.locator('[data-stage]').isVisible()) { await page.waitForTimeout(300); await page.keyboard.press('Escape'); }
  await page.waitForTimeout(100);
}
const onAir = page => page.evaluate(() => +document.documentElement.dataset.onAir);
// a real finger drag (Chromium only): touch events become pointer events of type touch
async function touchDrag(page, x1, y1, x2, y2, steps = 10) {
  const c = await page.context().newCDPSession(page);
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x1, y: y1 }] });
  for (let i = 1; i <= steps; i++) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x1 + (x2 - x1) * i / steps, y: y1 + (y2 - y1) * i / steps }] });
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await c.detach();
}
const fullLines = id => scripts.find(s => s.id === id).text.trim().split('\n').length;

await check('root redirects to the Chinese page', async () => {
  const page = await browser.newPage();
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  assert.equal(new URL(page.url()).pathname, '/guides/creative-hosting/zh/');
  await page.close();
});

await check('loads without errors or horizontal scroll from 320 to 1506 px, light and dark', async () => {
  for (const w of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1506]) for (const scheme of ['light', 'dark']) for (const view of ['', '#ch-1', '#ch-2', '#ch-3', '#ch-4', '#ch-5']) {
    if (view && ![320, 360, 430, 1440].includes(w)) continue;
    const { page, errors } = await open(w, view, scheme);
    const o = await page.evaluate(() => ({ w: innerWidth, sw: document.documentElement.scrollWidth, theme: document.documentElement.dataset.theme }));
    assert.deepEqual(errors, [], `${w} ${scheme} ${view}`);
    assert(o.sw <= o.w, `${w} ${scheme} ${view}: scrollWidth ${o.sw}`);
    assert.equal(o.theme, scheme);
    const out = await page.evaluate(() => [...document.querySelectorAll('main *')].filter(e => {
      if (e.closest('.picker,.bar-nav,.tbl,.tv-strip,[hidden],.prompt pre')) return false;
      const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 0.5 || r.left < -0.5);
    }).slice(0, 3).map(e => e.className || e.tagName));
    assert.deepEqual(out, [], `${w} ${scheme} ${view}`);
    if ((w === 360 || w === 1440) && !view) await shot(page, `top-${w}-${scheme}`);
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
  assert.equal((await fetch(`${base}/files/creative-hosting-scripts.docx`)).status, 200);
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

await check('every script runs 2:20 to 2:40 at middle speed and stays under 3:00 at the slow rate', async () => {
  const { page } = await open(1280);
  const d = await page.evaluate(() => JSON.parse(document.getElementById('ch-data').textContent).scripts);
  for (const [id, s] of Object.entries(d)) {
    assert(s.full.mid >= 140 && s.full.mid <= 160, `${id} ${s.full.mid}`);
    assert(s.full.hi < 180, `${id} hi ${s.full.hi}`);
  }
  await page.close();
});

await check('wall: eight scripts on air with times and a technique bar; one tap reads, one tap rehearses', async () => {
  for (const w of [360, 1440]) {
    const { page } = await open(w, '', 'light', { motion: 'no-preference' });
    assert.equal(await onAir(page), 0);
    assert.equal(await page.locator('.rundown .rd').count(), 8);
    assert.equal(await page.locator('.bar-nav a').count(), 6);
    assert.equal(await page.getAttribute('.bar-nav a[data-go="0"]', 'aria-current'), 'page');
    if (w === 1440) { const last = await box(page, '.rundown .rd:last-child'); assert(last.b <= 900, `all eight rows in the first screen at 1440: ${last.b}`); }
    else { const a = await box(page, '.rd[data-row="A"]'); assert(a.b <= 780, 'first script in the first phone screen'); }
    assert(await page.locator('.rd .rd-bar i').count() > 60);
    assert.match(await page.textContent('.rd[data-row="E"] .rd-dur'), /^2′30″$/);
    assert.equal(await page.locator('[data-guess-key],#reveal,[data-unveil],.open-meta,.lower-third').count(), 0);
    await page.click('.rd[data-row="G"] .rd-main');
    await page.waitForFunction(() => document.documentElement.dataset.onAir === '1');
    await page.waitForTimeout(500);
    assert.equal(await page.getAttribute('.picker a[data-pick="G"]', 'aria-selected'), 'true');
    assert(await vis(page, '#script-G .ln'));
    assert.equal(new URL(page.url()).hash, '#script-G');
    await page.goBack();
    await page.waitForFunction(() => document.documentElement.dataset.onAir === '0');
    await page.waitForTimeout(500);
    await page.click('.rd[data-row="C"] [data-prompt]');
    assert(await vis(page, '[data-stage]'));
    assert.match(await page.textContent('.stage-title'), /^C/);
    await escapeStage(page);
    assert(await page.evaluate(() => document.activeElement.matches('[data-prompt="C"]')));
    await shot(page, `wall-${w}`);
    await page.close();
  }
});

await check('channels: preview monitors, nav and number keys switch the channel on air', async () => {
  const { page } = await open(1280, '', 'light', { motion: 'no-preference' });
  await page.click('.pvw[data-go="2"]');
  await page.waitForFunction(() => document.documentElement.dataset.onAir === '2');
  await page.waitForTimeout(500);
  assert(await vis(page, '#define .lengths'));
  assert(!(await vis(page, '.rundown')));
  assert.equal(await page.getAttribute('.bar-nav a[data-go="2"]', 'aria-current'), 'page');
  await page.keyboard.press('4');
  await page.waitForFunction(() => document.documentElement.dataset.onAir === '4');
  assert(await vis(page, '[data-felt]'));
  await page.waitForTimeout(400);
  await page.click('.bar-nav a[data-go="5"]');
  await page.waitForFunction(() => document.documentElement.dataset.onAir === '5');
  assert(await vis(page, '.files'));
  await page.waitForTimeout(400);
  await page.keyboard.press('0');
  await page.waitForFunction(() => document.documentElement.dataset.onAir === '0');
  await page.waitForTimeout(400);
  await page.goBack(); await page.waitForFunction(() => document.documentElement.dataset.onAir === '5');
  await page.evaluate(() => { location.hash = '#shotplan'; });
  await page.waitForFunction(() => document.documentElement.dataset.onAir === '1');
  await page.waitForTimeout(400);
  assert(await vis(page, '#shotplan'));
  await page.evaluate(() => { location.hash = '#reveal'; });
  await page.waitForTimeout(500);
  assert.equal(await page.getAttribute('.picker a[data-pick="C"]', 'aria-selected'), 'true');
  await page.close();
});

await check('phone: every visible control is at least 44 px to a finger', async () => {
  for (const view of ['', '#ch-1', '#structure', '#rehearse', '#ch-2', '#ch-3', '#ch-4', '#ch-5', '#workflow', '#sources']) {
    const { page } = await open(360, view);
    const small = await page.evaluate(() => {
      const bad = [];
      for (const e of document.querySelectorAll('a[href],button,input,select,summary,[role=tab]')) {
        const r = e.getBoundingClientRect();
        if (!r.width || r.bottom < 0 || r.top > innerHeight || e.closest('[hidden],.sr,.skip')) continue;
        const cs = getComputedStyle(e);
        if (cs.display === 'inline' && e.closest('p,li,td,dd,blockquote,figcaption') && !e.matches('.ref,.sref')) continue; // links in running text
        if (e.matches('.seg')) continue; // on a phone the track takes the tap (timeline check)
        if (e.matches('.ref,.sref')) { // chips extend their target with ::after
          if (r.top < 120 || r.bottom > innerHeight - 30) continue;
          const x = r.left + r.width / 2, ok = [-20, 20].every(dy => { const h = document.elementFromPoint(x, r.top + r.height / 2 + dy); return h && (h === e || e.contains(h) || !!h.closest('.ref,.sref')); });
          if (!ok) bad.push('chip ' + e.textContent.trim());
          continue;
        }
        if (r.height < 43.5 || r.width < 43.5) bad.push(`${e.tagName.toLowerCase()}.${e.className} ${Math.round(r.width)}x${Math.round(r.height)} ${e.textContent.trim().slice(0, 10)}`);
      }
      return [...new Set(bad)].slice(0, 8);
    });
    assert.deepEqual(small, [], view || 'wall');
    await page.close();
  }
});
await check('four channels: dial scrolls the strip, a swipe moves the dial', async () => {
  const { page } = await open(360, '#tasks');
  await page.click('#tv-t2');
  await page.waitForTimeout(200);
  const sl = await page.evaluate(() => { const s = document.querySelector('[data-tv-strip]'); return Math.round(s.scrollLeft / s.clientWidth); });
  assert.equal(sl, 2);
  await page.evaluate(() => { const s = document.querySelector('[data-tv-strip]'); s.scrollLeft = s.clientWidth * 3; });
  await page.waitForTimeout(200);
  assert.equal(await page.getAttribute('#tv-t3', 'aria-selected'), 'true');
  await page.keyboard.press('ArrowLeft');
  await page.close();
});

await check('method pickers switch panels by click and arrow keys and keep one height', async () => {
  const { page } = await open(390, '#m-interview');
  const q = '#m-interview [data-qa]';
  const h0 = (await box(page, `${q} .qa-stack`)).h;
  await page.click(`${q} .qa-list button:nth-child(3)`);
  assert(await vis(page, `${q} .qa-p:nth-child(3) dd`));
  assert(!(await page.locator(`${q} .qa-p:nth-child(1) dd`).first().isVisible()));
  assert.equal((await box(page, `${q} .qa-stack`)).h, h0);
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.getAttribute(`${q} .qa-list button:nth-child(4)`, 'aria-selected'), 'true');
  await page.close();
});

await check('fact desk shows each overreach struck through next to what can be said, with no click', async () => {
  const { page } = await open(390, '#research');
  const n = await page.locator('.fc').count();
  assert(n >= 6);
  assert.equal(await page.locator('.fc .fc-good:visible').count(), n);
  assert.equal(await page.locator('[data-check],[data-check-all]').count(), 0);
  assert(await page.evaluate(() => getComputedStyle(document.querySelector('.fc-bad .fc-txt')).textDecorationLine.includes('line-through')));
  await page.close();
});
await check('fact trail marks the clue at the reading line', async () => {
  const { page } = await open(1280, '#research');
  await page.evaluate(() => { const li = document.querySelectorAll('[data-chain] li')[4]; scrollTo(0, li.getBoundingClientRect().top + scrollY - innerHeight * 0.4); });
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => [...document.querySelectorAll('[data-chain] li')].findIndex(li => li.classList.contains('on'))), 4);
  await page.close();
});

await check('timeline: scrub shows what each script does at that second; its entries open the paragraph', async () => {
  for (const w of [360, 1440]) {
    const { page } = await open(w, '#structure');
    await page.locator('[data-scrub]').fill('100');
    await page.locator('[data-scrub]').dispatchEvent('input');
    assert.equal(await page.locator('.tl-now span, .tl-now a').count(), 8);
    assert.match(await page.textContent('.tl-now'), /^1:40/);
    const at = await page.locator('.seg.at').count();
    assert(at >= 7, `segments at 1:40: ${at}`);
    const head = await box(page, '[data-head]'), seg = await box(page, '.tl-row[data-row="A"] .seg.at');
    assert(head.x >= seg.x - 1 && head.x <= seg.r + 1, `${w} playhead ${head.x} not inside ${seg.x}-${seg.r}`);
    await shot(page, `timeline-${w}`);
    const i = await page.getAttribute('.tl-now a[data-script="C"]', 'data-line');
    await page.click('.tl-now a[data-script="C"]');
    await page.waitForTimeout(400);
    assert.equal(await page.getAttribute('.picker a[data-pick="C"]', 'aria-selected'), 'true');
    const line = await box(page, `#script-C .lines[data-ver="full"] .ln[data-line="${i}"]`);
    assert(line.y > 40 && line.b < (w < 600 ? 780 : 900), `${w} paragraph ${i} not in view: ${line.y}`);
    await page.close();
  }
  {
    const { page } = await open(1440, '#structure');
    await page.click('.seg[data-script="C"][data-line="9"]');
    await page.waitForTimeout(300);
    const line = await box(page, '#script-C .lines[data-ver="full"] .ln[data-line="9"]');
    assert(line.y > 60 && line.b < 900, `paragraph 9 not in view: ${line.y}`);
    await page.close();
  }
  {
    const { page } = await open(360, '#structure');
    await page.locator('.tl-row[data-row="A"]').scrollIntoViewIfNeeded();
    const t = await box(page, '.tl-row[data-row="A"] .tl-track');
    await page.touchscreen.tap(t.x + t.w * 0.5, t.y + t.h / 2);
    await page.waitForTimeout(200);
    assert.equal(new URL(page.url()).hash, '#structure', 'a tap on the track should not follow a segment link');
    assert.match(await page.textContent('.tl-now'), /^1:30/);
    if (isCr) {
      await touchDrag(page, t.x + t.w * 0.1, t.y + t.h / 2, t.x + t.w * 0.8, t.y + t.h / 2 + 3);
      await page.waitForTimeout(100);
      assert.match(await page.textContent('.tl-now'), /^2:2\d/);
    }
    await page.close();
  }
});
await check('version buttons change the text, count and estimate; cue toggle hides directions', async () => {
  const { page } = await open(1280, '#script-B');
  const full = await page.textContent('#script-B [data-chars]');
  await page.click('#script-B [data-ver="short"]');
  assert.notEqual(full, await page.textContent('#script-B [data-chars]'));
  assert(await page.evaluate(() => getComputedStyle(document.querySelector('#script-B del')).textDecorationLine.includes('line-through')));
  await page.click('#script-B [data-cues]');
  assert(!(await vis(page, '#script-B .cue')));
  await page.click('#script-B [data-cues]');
  await page.click('.picker a[data-pick="A"]');
  await page.click('#script-A [data-ver="extra"]');
  assert(await vis(page, '#script-A .lines[data-ver="extra"]'));
  assert(!(await vis(page, '#script-A .lines[data-ver="full"]')));
  assert.match(await page.textContent('#script-A [data-est]'), /中速 0′/);
  await page.close();
});

await check('knock buttons sit on the C paragraphs with the two taps; the note explains them', async () => {
  const { page } = await open(1280, '#script-C');
  assert.equal(await page.locator('#script-C .lines[data-ver="full"] [data-knock]').count(), 2);
  await page.click('#script-C .lines[data-ver="full"] [data-knock] >> nth=0');
  assert.match(await page.textContent('#script-C .notes-dl'), /手指叩在茶桌上/);
  await page.close();
});

await check('prompter: scrolls at speaking speed, scrub and rate work, Escape leaves', async () => {
  for (const w of [360, 1440]) {
    const { page } = await open(w, '#script-C', 'light', { motion: 'no-preference' });
    await page.click('#script-C [data-rehearse="prompter"]');
    assert(await vis(page, '[data-stage]'));
    assert.equal(await page.locator('.stage-lines li').count(), fullLines('C'));
    const total = await page.textContent('.stage-clock small');
    await page.click('[data-play]');
    await page.waitForTimeout(1600);
    assert.match(await page.textContent('.stage-clock'), /^0:0[1-2]/);
    const y1 = await page.evaluate(() => document.querySelector('.stage-body').scrollTop);
    await page.waitForTimeout(800);
    assert(await page.evaluate(() => document.querySelector('.stage-body').scrollTop) > y1, 'text should move');
    await page.click('[data-play]');
    const sc = page.locator('.stage-scrub');
    const max = +(await sc.getAttribute('max'));
    await sc.fill(String(Math.round(max * 0.6))); await sc.dispatchEvent('input');
    const now = +(await page.getAttribute('.stage-lines li.now', 'data-i'));
    assert(now >= 6, `current paragraph at 60%: ${now}`);
    const mark = await box(page, '.stage-mark'), cur = await box(page, '.stage-lines li.now');
    assert(cur.y <= mark.y + 2 && cur.b >= mark.y - 2, `${w} current line ${cur.y}-${cur.b} not on the reading line ${mark.y}`);
    await page.click('[data-rate="190"]');
    assert.notEqual(await page.textContent('.stage-clock small'), total);
    if (isCr) assert(await page.evaluate(() => 'wakeLock' in navigator));
    const btns = await page.locator('.stage-bottom button').evaluateAll(bs => bs.map(b => b.getBoundingClientRect().bottom));
    assert(btns.every(b => b <= (w < 600 ? 780 : 900)), 'controls in view');
    await shot(page, `prompter-${w}`);
    await escapeStage(page);
    assert(!(await vis(page, '[data-stage]')));
    assert(await page.evaluate(() => document.activeElement.matches('#script-C [data-rehearse="prompter"]')));
    await page.close();
  }
});

await check('prompter in phone landscape: text, clock and controls all on screen', async () => {
  const { page } = await open(780, '#script-A', 'light', { height: 360, touch: true });
  await page.click('#script-A [data-rehearse="prompter"]');
  const r = await page.evaluate(() => {
    const b = e => document.querySelector(e).getBoundingClientRect();
    return { clock: b('.stage-clock').bottom, play: b('[data-play]').bottom, body: b('.stage-body').height };
  });
  assert(r.play <= 360 && r.clock <= 110, JSON.stringify(r));
  assert(r.body >= 150, `reading area ${r.body}`);
  await shot(page, 'prompter-landscape');
  await page.close();
});

await check('split timer: start, step by keyboard, result table, exit restores focus', async () => {
  for (const w of [390, 1440]) {
    const { page } = await open(w, '#script-C');
    await page.click('#script-C [data-rehearse="split"]');
    assert.match(await page.textContent('.stage-hint'), /0:00–0:2\d/);
    const n = await page.locator('.stage-lines li').count();
    assert.equal(n, fullLines('C'));
    await page.click('[data-stage] [data-next]');
    await page.waitForTimeout(1100);
    assert.equal(await page.textContent('.stage-clock'), '0:01');
    for (let i = 1; i < n; i++) await page.keyboard.press('Space');
    assert.equal(await page.locator('.stage-lines li.now').getAttribute('data-i'), String(n - 1));
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('.stage-result tbody tr').count(), n);
    await page.click('[data-done]');
    assert(!(await vis(page, '[data-stage]')));
    assert(await page.evaluate(() => document.activeElement.matches('#script-C [data-rehearse="split"]')));
    await page.close();
  }
});

await check('the short version rehearses without the cut lines', async () => {
  const { page } = await open(1280, '#script-B');
  await page.click('#script-B [data-ver="short"]');
  await page.click('#script-B [data-rehearse="split"]');
  assert.equal(await page.locator('.stage-lines li').count(), fullLines('B') - 1);
  assert(!(await page.locator('.stage-lines').innerText()).includes('拖着箱子'));
  await page.keyboard.press('Escape');
  await page.close();
});

await check('reference chips open the drawer; script links inside it go to the reader', async () => {
  for (const w of [390, 1440]) {
    const { page } = await open(w, '#script-C');
    await page.click('#script-C .notes-dl a[data-ref="E05"]');
    assert(await vis(page, '[data-drawer]'));
    assert.match(await page.textContent('#drawer-title'), /Song Exploder/);
    const d = await box(page, '.drawer');
    assert(d.r <= w + 0.5, 'drawer inside the viewport');
    await page.click('[data-drawer] a[data-script="C"]');
    assert(!(await vis(page, '[data-drawer]')));
    await page.click('#script-C .notes-dl a[data-ref="S08"]');
    assert.match(await page.textContent('#drawer-title'), /香港01/);
    await page.keyboard.press('Escape');
    assert(!(await vis(page, '[data-drawer]')));
    await page.close();
  }
});

await check('deep links: #script-H selects H, #card-W08 opens its card', async () => {
  let { page } = await open(1280, '#script-H');
  assert.equal(await page.getAttribute('.picker a[data-pick="H"]', 'aria-selected'), 'true');
  await page.close();
  ({ page } = await open(1280, '#card-W08'));
  assert(await vis(page, '[data-drawer]'));
  assert.equal(await onAir(page), 4);
  assert.match(await page.textContent('#drawer-title'), /彻子/);
  await page.close();
});

await check('library: search, group, method, tag, clear and empty state', async () => {
  const { page } = await open(1280, '#library');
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
  assert(await vis(page, '[data-empty]'));
  await page.click('[data-clear]');
  assert.equal(await visible(), 48);
  await page.click('.card[data-id="M06"] .card-title a');
  assert.match(await page.textContent('#drawer-title'), /地铁没早开/);
  await page.close();
});

await check('card table: draw a pair, redraw one, the countdown runs, pauses and resets', async () => {
  for (const w of [360, 1440]) {
    const { page } = await open(w, '#library', 'light', { motion: 'no-preference' });
    await page.locator('[data-draw]').scrollIntoViewIfNeeded();
    await page.click('[data-roll]');
    await page.waitForTimeout(700);
    const m = await page.textContent('[data-slot="m"] .d-kind span'), t = await page.textContent('[data-slot="t"] .d-kind span');
    assert.match(m, /^做法 · [CEWXI]\d\d$/); assert.match(t, /^素材 · M\d\d$/);
    await page.click('[data-slot="t"] [data-again]');
    await page.waitForTimeout(600);
    assert.notEqual(await page.textContent('[data-slot="t"] .d-kind span'), t);
    await page.click('[data-deck="m"]');
    if (w < 600 && isCr) { // swipe the drawn topic card away for another
      await page.locator('[data-slot="t"]').scrollIntoViewIfNeeded();
      const before = await page.textContent('[data-slot="t"] .d-kind span'), c = await box(page, '[data-slot="t"] .drawn p:last-child');
      await touchDrag(page, c.x + c.w / 2, c.y + 4, c.x + c.w / 2 + 150, c.y + 10);
      await page.waitForTimeout(700);
      assert.notEqual(await page.textContent('[data-slot="t"] .d-kind span'), before, 'swipe should draw another card');
    }
    for (const s of ['m', 't']) { const b = await box(page, `[data-slot="${s}"] .drawn`); assert(b.x >= 0 && b.r <= w, `${w} drawn card ${s} inside`); }
    await page.click('[data-len="90"]');
    assert.equal(await page.textContent('[data-clock]'), '1:30');
    await page.click('[data-start]');
    await page.waitForTimeout(1300);
    assert.equal(await page.textContent('[data-clock]'), '1:29');
    await page.click('[data-start]');
    assert.equal(await page.textContent('[data-start]'), '继续');
    await page.click('[data-reset]');
    assert.equal(await page.textContent('[data-clock]'), '1:30');
    await shot(page, `draw-${w}`);
    await page.close();
  }
});

await check('alignment: shared edges in sections, timeline, reader, cards and controls', async () => {
  for (const w of [360, 1280, 1506]) {
    const { page } = await open(w, '#script-A');
    const get = () => page.evaluate(() => {
      const all = s => [...document.querySelectorAll(s)].filter(e => e.offsetParent).map(e => e.getBoundingClientRect());
      const u = a => [...new Set(a.map(Math.round))];
      const main = document.querySelector('main').getBoundingClientRect(), pad = parseFloat(getComputedStyle(document.querySelector('main')).paddingLeft);
      const tools = all('#script-A .script-tools > :not(.tools-gap)').filter((t, i, a) => Math.abs(t.top - a[0].top) < 20);
      return {
        toolsTop: u(tools.map(t => t.top)), toolsH: u(tools.map(t => t.height)),
        trackL: u(all('.tl-track').map(t => t.left)), trackW: u(all('.tl-track').map(t => t.width)),
        scrubL: Math.round((all('[data-scrub]')[0] || {}).left), scrubW: Math.round((all('[data-scrub]')[0] || {}).width),
        timeR: u(all('.tl-time').map(t => t.right)),
        lenTrack: u(all('.len-track').map(t => t.left)), lenW: u(all('.len-track').map(t => t.width)),
        secBodies: u(all('.sec-body').map(b => b.left)), lines: u(all('#script-A .lines[data-ver="full"] .ln p').map(b => b.left)),
        tcs: u(all('#script-A .lines[data-ver="full"] .tc').map(b => b.right)), cols: u(all('.card').map(c => c.left)).length,
        filters: u(all('.filters input, .filters select').filter(b => b.top > 0 || true).map(b => b.bottom)),
        mainL: Math.round(main.left + pad),
        tvW: u(all('.tv-ch').map(c => c.width)), stripW: Math.round((all('[data-tv-strip]')[0] || {}).width),
      };
    });
    const m1 = await get();
    await page.evaluate(() => { location.hash = '#ch-2'; }); await page.waitForTimeout(150);
    const m2 = await get();
    await page.evaluate(() => { location.hash = '#library'; }); await page.waitForTimeout(150);
    const m4 = await get();
    const m = { ...m1, lenTrack: m2.lenTrack, lenW: m2.lenW, tvW: m2.tvW, stripW: m2.stripW, cols: m4.cols, filters: m4.filters };
    assert.equal(m.toolsTop.length, 1, `${w} tools top ${m.toolsTop}`);
    assert.equal(m.toolsH.length, 1, `${w} tools height ${m.toolsH}`);
    assert.equal(m.trackL.length, 1, `${w} timeline track left ${m.trackL}`);
    assert.equal(m.trackW.length, 1, `${w} timeline track width ${m.trackW}`);
    assert(Math.abs(m.scrubL - m.trackL[0]) <= 1 && Math.abs(m.scrubW - m.trackW[0]) <= 1, `${w} scrub ${m.scrubL}/${m.scrubW} vs track ${m.trackL}/${m.trackW}`);
    assert.equal(m.timeR.length, 1, `${w} timeline time right ${m.timeR}`);
    assert.equal(m.lenTrack.length, 1, `${w} length bars left ${m.lenTrack}`);
    assert.equal(m.lenW.length, 1, `${w} length bars width ${m.lenW}`);
    assert.equal(m.secBodies.length, 1, `${w} section bodies ${m.secBodies}`);
    assert.equal(m.lines.length, 1, `${w} script lines ${m.lines}`);
    assert.equal(m.tcs.length, 1, `${w} time codes ${m.tcs}`);
    assert.equal(m.tvW.length, 1); assert(Math.abs(m.tvW[0] - m.stripW) <= 1, `${w} channel width ${m.tvW} vs strip ${m.stripW}`);
    assert.equal(m.cols, w < 641 ? 1 : w < 1101 ? 2 : 3, `${w} card columns`);
    if (w >= 1280) assert.equal(m.filters.length, 1, `${w} filter bottoms ${m.filters}`);
    await page.close();
  }
});

await check('downloads respond and nothing loads from another origin', async () => {
  const { page } = await open(1280);
  const hrefs = await page.locator('.files a').evaluateAll(as => as.map(a => a.href));
  assert.equal(hrefs.length, 3);
  for (const h of hrefs) assert.equal((await fetch(h)).status, 200, h);
  const ext = await page.evaluate(() => performance.getEntriesByType('resource').map(r => r.name).filter(n => !n.startsWith(location.origin)));
  assert.deepEqual(ext, []);
  await page.close();
});

await check('without JavaScript the wall and every channel are readable in order', async () => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/zh/`, { waitUntil: 'load' });
  assert(await vis(page, '.rundown'));
  for (const id of 'ABCDEFGH') assert(await vis(page, `#script-${id} .ln`), id);
  assert(await vis(page, '#card-M12 .card-more'));
  assert(await vis(page, '#tv-3 blockquote'));
  assert(await vis(page, '#m-choice .qa-p:nth-child(3) dd'));
  assert(await vis(page, '.fc:nth-child(3) .fc-good'));
  assert(await vis(page, '#sources'));
  await ctx.close();
});

await check('copy button puts the current version on the clipboard with the column slot', async () => {
  if (!isCr) return;
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
  const page = await ctx.newPage();
  await page.goto(`${base}/zh/#script-B`, { waitUntil: 'networkidle' });
  await page.click('#script-B [data-ver="short"]');
  await page.click('#script-B [data-copy-script]');
  const t = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(t, /^B　人字拖与皮鞋/);
  assert(t.includes('《栏目名》') && !t.includes('[') && !t.includes('拖着箱子'), t.slice(0, 80));
  await ctx.close();
});
console.log(`\n${passes.length} passed, ${failures.length} failed`);
await browser.close();
process.exit(failures.length ? 1 : 0);
