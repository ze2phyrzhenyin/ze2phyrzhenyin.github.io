// Browser check for /guides/ophthalmology-phd/.
// GUIDE_URL=http://127.0.0.1:4391 [GUIDE_PLAYWRIGHT_MODULE=...] [PW_EXE=...] node resources/ophthalmology-phd/check.mjs [zh en fr]
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const pw = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');
const chromium = pw.chromium || pw.default.chromium;
const origin = (process.env.GUIDE_URL || 'http://127.0.0.1:4391').replace(/\/$/, '');
const out = process.env.GUIDE_ARTIFACTS || '/tmp/ophthalmology-phd-check';
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['zh', 'en', 'fr'];
await mkdir(out, { recursive: true });

const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {});
const fails = [];
const ok = (lang, what) => console.log(`ok   ${lang}  ${what}`);
async function step(lang, what, fn) {
  try { await fn(); ok(lang, what); } catch (e) { fails.push(`${lang}  ${what}: ${e.message.split('\n')[0]}`); console.log(`FAIL ${lang}  ${what}: ${e.message.split('\n')[0]}`); }
}
const lum = c => { const m = c.match(/[\d.]+/g).map(Number); return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]; };

for (const lang of langs) {
  const url = `${origin}/guides/ophthalmology-phd/${lang}/`;
  for (const vp of [{ name: 'desk', width: 1440, height: 900 }, { name: 'phone', width: 390, height: 844 }]) {
    const phone = vp.name === 'phone';
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: phone, hasTouch: phone, colorScheme: 'light' });
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('response', r => { if (r.url().startsWith(origin) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    const tag = `${lang} ${vp.name}`;
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(300);

    await step(tag, 'page basics', async () => {
      assert.ok((await page.getAttribute('html', 'lang')).startsWith(lang === 'zh' ? 'zh' : lang));
      assert.equal(await page.locator('.route').count(), 20);
      assert.equal(await page.locator('.tl-row').count(), 9);
      assert.equal(await page.locator('.sources li').count(), 95 + 127);
      assert.equal(await page.locator('.chart li').count(), 10);
      for (const id of ['timeline', 'weekly', 'routes', 'materials', 'csc', 'contact', 'offer', 'plan', 'sources']) assert.ok(await page.locator(`#${id} > h2 .va`).count() === 1, id);
      assert.equal(await page.locator('.guide-navigation a[hreflang]').count(), 3);
      assert.equal(await page.getAttribute('.guide-navigation [data-guide-home]', 'href'), `/guides/${lang}/`);
      const leakText = await page.evaluate(() => [...document.querySelectorAll('main > header, main > section:not(#csc):not(#sources)')].map(e => e.textContent).join(' '));
      for (const w of ['华中', '华科', 'HUST', 'Huazhong', '还没有联系', '都还没填', 'has been contacted', 'n’a encore été contacté', 'not sent', 'non envoyé']) assert.ok(!leakText.includes(w), `personal wording: ${w}`);
      const html = await page.content();
      for (const w of ['武汉', 'Wuhan']) assert.ok(!html.includes(w), `place of the asker in page: ${w}`);
      const dead = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.getElementById(decodeURIComponent(h.slice(1)))));
      assert.deepEqual(dead, []);
    });
    if (lang !== 'zh') await step(tag, 'no Chinese characters', async () => {
      const leak = await page.evaluate(() => {
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const hits = [];
        while (w.nextNode()) { const t = w.currentNode; if (/[㐀-鿿]/.test(t.textContent) && !t.parentElement.closest('[lang^="zh"],[lang="ja"],.bar-langs,script,style')) hits.push(t.textContent.trim().slice(0, 50)); }
        return [...new Set(hits)].slice(0, 6);
      });
      assert.deepEqual(leak, []);
    });
    await step(tag, 'no horizontal overflow', async () => {
      const r = await page.evaluate(() => ({ s: document.documentElement.scrollWidth, w: innerWidth }));
      assert.ok(r.s <= r.w + 1, `scrollWidth ${r.s} > ${r.w}`);
    });
    await step(tag, 'countdowns filled', async () => {
      const empty = await page.evaluate(() => [...document.querySelectorAll('[data-count]')].filter(e => !e.textContent.trim()).length);
      assert.equal(empty, 0);
    });
    await step(tag, 'country filter', async () => {
      await page.evaluate(() => document.querySelector('#routes').scrollIntoView());
      await page.locator('.chip[data-f="country"][data-v="uk"]').click();
      await page.waitForTimeout(500);
      assert.equal(await page.locator('.route:visible').count(), 6);
      assert.ok(page.url().includes('country=uk'));
      await page.locator('.chip[data-f="interest"][data-v="neuro"]').click();
      await page.waitForTimeout(500);
      const n = await page.locator('.route:visible').count();
      assert.ok(n >= 1 && n < 6, `neuro in uk: ${n}`);
      assert.ok((await page.locator('.f-gap').textContent()).length > 10);
      await page.locator('.f-clear').click();
      await page.waitForTimeout(500);
      assert.equal(await page.locator('.route:visible').count(), 20);
    });
    await step(tag, 'timeline row filters routes', async () => {
      await page.evaluate(() => document.querySelector('#timeline').scrollIntoView());
      await page.locator('.tl-row[data-row="edinburgh"]').click();
      await page.waitForTimeout(900);
      assert.equal(await page.locator('.route:visible').count(), 5);
      await page.locator('.f-clear').click();
      await page.waitForTimeout(300);
    });
    await step(tag, 'deep link opens a card', async () => {
      await page.goto(url + '#r-CX03', { waitUntil: 'load' });
      await page.waitForTimeout(900);
      assert.ok(await page.locator('#r-CX03 .r-more').evaluate(d => d.open));
      const top = await page.locator('#r-CX03').evaluate(e => e.getBoundingClientRect().top);
      assert.ok(top > -5 && top < 300, `top ${top}`);
    });
    await step(tag, 'source popover', async () => {
      const chip = page.locator('#r-CX03 a.src').first();
      await chip.scrollIntoViewIfNeeded();
      await chip.click();
      await page.waitForTimeout(300);
      assert.ok(await page.locator('.pop').isVisible());
      assert.ok((await page.locator('.pop').textContent()).length > 40);
      await page.keyboard.press('Escape');
      assert.ok(!(await page.locator('.pop').isVisible()));
    });
    await step(tag, 'contents chart', async () => {
      await page.evaluate(() => scrollTo(0, 0));
      const row = page.locator('.chart a[href="#offer"]');
      if (!phone) {
        await row.hover(); await page.waitForTimeout(450);
        const blur = await page.locator('.chart a[href="#csc"]').evaluate(a => getComputedStyle(a).filter);
        assert.ok(blur.includes('blur'), blur);
      }
      await row.click(); await page.waitForTimeout(1500);
      const top = await page.locator('#offer').evaluate(e => e.getBoundingClientRect().top);
      assert.ok(top < 200 && top > -20, `offer top ${top}`);
    });
    await step(tag, 'process: country tabs and source', async () => {
      const nz = page.locator('#p-offer [role=tab]').nth(1);
      await nz.scrollIntoViewIfNeeded(); await nz.click(); await page.waitForTimeout(300);
      const vis = await page.$$eval('#p-offer [role=tabpanel]', ps => ps.map(p => !p.hidden));
      assert.deepEqual(vis, [false, true, false, false, false]);
      assert.ok(!(await page.locator('#tpl-A').isHidden()) || !(await page.locator('#tpl-C').isHidden()), 'template panels untouched');
      const chip = page.locator('#p-offer [role=tabpanel]:not([hidden]) a.src').first();
      await chip.click(); await page.waitForTimeout(300);
      assert.ok(await page.locator('.pop').isVisible());
      assert.ok((await page.locator('.pop').textContent()).includes('NZ'));
      await page.keyboard.press('Escape');
    });
    await step(tag, 'programmes: filters, tabs, deep link', async () => {
      const total = await page.locator('.x-row').count();
      assert.ok(total >= 70, `programme rows ${total}`);
      const au = page.locator('#tab-xg-au');
      await au.scrollIntoViewIfNeeded(); await au.click(); await page.waitForTimeout(200);
      assert.ok(await page.locator('#xg-au').isVisible());
      assert.ok(await page.locator('#xg-us').isHidden());
      const chip = page.locator('.chip[data-xf=region][data-v=sg]');
      await chip.scrollIntoViewIfNeeded(); await chip.click(); await page.waitForTimeout(200);
      const shown = await page.locator('.x-row:not([hidden])').count();
      assert.ok(shown > 0 && shown < total, `sg rows ${shown}`);
      assert.ok(await page.$$eval('.x-row:not([hidden])', rs => rs.every(r => r.dataset.region === 'sg')));
      await page.locator('.x-clear').click(); await page.waitForTimeout(200);
      assert.equal(await page.locator('.x-row:not([hidden])').count(), total);
      const ref = page.locator('#xg-au a.wref[href^="#x-"]').first();
      const id = (await ref.getAttribute('href')).slice(3);
      await ref.click(); await page.waitForTimeout(700);
      assert.ok(await page.locator(`#x-${id} .wk-d`).evaluate(d => d.open), 'programme opened from link');
      const leak = await page.locator('#programmes').textContent();
      for (const w of ['华中', '华科', 'HUST', 'Huazhong', '武汉', 'Wuhan', '原站', '现站', '本次深化', '不计新增', '申请者目前']) assert.ok(!leak.includes(w), `programmes text has ${w}`);
    });
    await step(tag, 'template tabs and copy', async () => {
      await page.locator('#tab-C').scrollIntoViewIfNeeded();
      await page.locator('#tab-C').click();
      assert.ok(await page.locator('#tpl-C').isVisible());
      assert.ok(!(await page.locator('#tpl-A').isVisible()));
      await page.locator('#tab-C').press('ArrowDown');
      assert.equal(await page.getAttribute('#tab-D', 'aria-selected'), 'true');
      const copy = page.locator('#tpl-D .copy');
      await copy.click();
      await page.waitForTimeout(150);
      assert.ok(await copy.evaluate(b => b.classList.contains('is-done')));
    });
    await step(tag, 'pitch timer', async () => {
      const go = page.locator('.pitch-go');
      await go.scrollIntoViewIfNeeded();
      await go.click();
      await page.waitForTimeout(1300);
      assert.ok(/0:01/.test(await page.locator('.pitch-clock').textContent()));
      await go.click();
    });
    await step(tag, 'weekly records', async () => {
      assert.equal(await page.locator('#weekly .wk-row').count(), 50);
      assert.equal(await page.locator('.wk-log li').count(), 0);
      for (const w of ['周报', '本期', '下一期', 'Weekly report', 'this issue', 'next issue', 'Bulletin hebdomadaire', 'ce numéro', 'prochain numéro']) assert.ok(!(await page.locator('main').textContent()).includes(w), w);
      assert.equal(await page.locator('.wk-arc tbody tr').count(), 88);
      await page.locator('.wk-stat[data-status="open"]').click();
      await page.waitForTimeout(900);
      assert.equal(await page.locator('#weekly .wk-row:visible').count(), 16);
      await page.locator('.chip[data-wf="region"][data-v="ukie"]').click();
      await page.waitForTimeout(300);
      const n = await page.locator('#weekly .wk-row:visible').count();
      assert.ok(n > 1 && n < 16, `open in uk/ie: ${n}`);
      await page.locator('.wk-clear').click();
      await page.locator('#w-q').fill('Kingston');
      await page.waitForTimeout(200);
      assert.equal(await page.locator('#weekly .wk-row:visible').count(), 1);
      await page.locator('.wk-clear').click();
      await page.waitForTimeout(200);
      assert.equal(await page.locator('#weekly .wk-row:visible').count(), 50);
    });
    await step(tag, 'weekly reference opens a record', async () => {
      const ref = page.locator('.wk-item a.wref[href="#w-WEA08"]').first();
      await ref.scrollIntoViewIfNeeded();
      await ref.click();
      await page.waitForTimeout(1800);
      assert.ok(await page.locator('#w-WEA08 .wk-d').evaluate(d => d.open));
      const top = await page.locator('#w-WEA08').evaluate(e => e.getBoundingClientRect().top);
      assert.ok(top > -5 && top < 300, `top ${top}`);
      const card = page.locator('#w-WEA02 a[href="#r-R2G01"]');
      assert.equal(await card.count(), 1);
    });
    await step(tag, 'sources search', async () => {
      await page.locator('#s-q').fill('Edinburgh');
      await page.waitForTimeout(100);
      const n = await page.locator('.sources li:visible').count();
      assert.ok(n > 3 && n < 95, `matches ${n}`);
      await page.locator('#s-q').fill('');
    });
    await step(tag, 'theme toggle', async () => {
      await page.evaluate(() => scrollTo(0, 0));
      const read = () => page.evaluate(() => ({ bg: getComputedStyle(document.body).backgroundColor, ink: getComputedStyle(document.querySelector('h1')).color, label: document.querySelector('.guide-theme-toggle').getAttribute('aria-label') }));
      const a = await read();
      assert.ok(lum(a.bg) > 220 && lum(a.ink) < 100, JSON.stringify(a));
      await page.locator('.guide-theme-toggle').click();
      await page.waitForTimeout(400);
      const b = await read();
      assert.ok(lum(b.bg) < 65 && lum(b.ink) > 200, JSON.stringify(b));
      assert.notEqual(a.label, b.label);
      await page.screenshot({ path: `${out}/${lang}-${vp.name}-dark.png` });
      await page.locator('.guide-theme-toggle').click();
      await page.waitForTimeout(500);
    });
    await step(tag, 'console clean', async () => assert.deepEqual(errors, []));
    await page.screenshot({ path: `${out}/${lang}-${vp.name}.png` });
    await ctx.close();
  }
  // Dates follow the visitor's clock: on a later day, passed deadlines close by themselves.
  await step(lang, 'statuses follow the date', async () => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.clock.setFixedTime(new Date('2027-01-20T10:00:00'));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(300);
    const r = await page.evaluate(() => ({
      r2g01: document.getElementById('r-R2G01').dataset.tier,
      tierD: document.querySelector('.chip-tier[data-v="D"]').hidden,
      open: document.querySelector('.wk-stat[data-status="open"] b').textContent,
      wea01: document.getElementById('w-WEA01').dataset.status,
      au03: [document.getElementById('x-AU03').dataset.state, document.querySelector('#x-AU03 .wk-dl').dataset.deadline],
      firstUrgentPast: document.querySelector('.sec-weekly .wk-urgent>li').classList.contains('is-past'),
      since: document.querySelector('[data-since]').textContent
    }));
    assert.deepEqual(errors, []);
    assert.equal(r.r2g01, 'D');
    assert.equal(r.tierD, false);
    assert.equal(r.open, '5');
    assert.equal(r.wea01, 'closed');
    assert.deepEqual(r.au03, ['closed', '2027-09-10']);
    assert.ok(r.since.includes('37'));
    await ctx.close();
  });
}
await browser.close();
if (fails.length) { console.log(`\n${fails.length} failed`); process.exit(1); }
console.log('\nall passed');
