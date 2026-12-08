// Browser checks for /guides/replistage-contacts/. Run against a local server of public/ or production:
//   GUIDE_URL=http://127.0.0.1:4329 GUIDE_PLAYWRIGHT_MODULE=<module exporting chromium> node resources/replistage-contacts/browser-check.mjs
import assert from 'node:assert/strict';
const { chromium } = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.GUIDE_URL || 'https://zhaoyang.fr';
const base = origin + '/guides/replistage-contacts/';
const browser = await chromium.launch();
const CN_A = 15; // priority A records in the China report

let passed = 0; const failed = [];
async function check(name, fn) { try { await fn(); passed++; } catch (e) { failed.push(`${name}: ${e.message.split('\n')[0]}`); } }
async function open(lang, width = 1280, query = '') {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin }).catch(() => {});
  const page = await ctx.newPage();
  page.errors = []; page.on('pageerror', e => page.errors.push(e.message));
  page.on('response', r => { if (r.url().startsWith(origin) && r.status() >= 400) page.errors.push(`${r.status()} ${r.url()}`); });
  await page.goto(base + lang + '/' + query, { waitUntil: 'networkidle' });
  return page;
}
for (const lang of ['zh', 'en', 'fr']) {
  for (const width of [320, 390, 1280]) {
    const page = await open(lang, width);
    await check(`${lang} ${width} no errors`, async () => assert.deepEqual(page.errors, []));
    await check(`${lang} ${width} no horizontal scroll`, async () => {
      const [w, s] = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth]);
      assert.ok(s <= w, `${s} > ${w}`);
    });
    await page.context().close();
  }
  const page = await open(lang);
  await check(`${lang} structure`, async () => {
    assert.equal(await page.locator('.pick').count(), 10);
    assert.equal(await page.locator('.rec').count(), 47);
    assert.equal(await page.locator('.dot').count(), 15);
    assert.equal(await page.locator('.letter').count(), 4);
    assert.equal(await page.locator('#shown').textContent(), { zh: '显示 47 / 47 条', en: '47 of 47 records', fr: '47 fiches sur 47' }[lang]);
    assert.equal(await page.getAttribute('meta[name=robots]', 'content'), 'noindex,nofollow,noarchive');
    assert.equal(await page.getAttribute('.back', 'href'), `/guides/${lang}/`);
  });
  await check(`${lang} addresses decoded, none in the markup`, async () => {
    const html = await (await page.request.get(base + lang + '/')).text();
    assert.ok(!/[A-Za-z0-9._-]+@[A-Za-z0-9-]+\.[a-z]{2,}/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'plain address in HTML');
    const shown = await page.locator('.mail-a').allTextContents();
    assert.ok(shown.length > 60 && shown.every(t => /^[^\s@]+@[^\s@]+$/.test(t)), 'decoded');
    assert.equal(await page.getAttribute('.mail-a >> nth=0', 'href'), 'mailto:' + shown[0]);
  });
  await check(`${lang} no Chinese outside zh`, async () => {
    if (lang === 'zh') return;
    const text = await page.evaluate(() => { const b = document.body.cloneNode(true); b.querySelectorAll('script,.langs').forEach(e => e.remove()); return b.textContent; });
    const leaks = text.match(/.{0,30}\p{Script=Han}.{0,30}/gu) || [];
    assert.deepEqual(leaks, []);
  });
  await check(`${lang} filters`, async () => {
    await page.click('.fl button[data-f="p"][data-v="A"]');
    const a = await page.locator('.rec:not([hidden])').count();
    assert.equal(a, 22);
    await page.click('.dot[data-city="lyon"] circle');
    assert.equal(await page.locator('.rec:not([hidden])').count(), 4);
    assert.match(page.url(), /p=A/); assert.match(page.url(), /city=lyon/);
    await page.click('#clear');
    await page.fill('#q', 'ensatt');
    assert.ok(await page.locator('.rec:not([hidden])').count() >= 4);
    await page.fill('#q', 'zzzz');
    assert.equal(await page.locator('.empty').isVisible(), true);
    await page.click('#clear');
    assert.equal(await page.locator('.rec:not([hidden])').count(), 47);
  });
  await check(`${lang} record link opens the record`, async () => {
    await page.click('.pick >> nth=4 >> a[data-open="FR14"]');
    assert.equal(await page.locator('#FR14').getAttribute('open'), '');
    assert.ok(await page.locator('#FR14 .rbody').isVisible());
  });
  await check(`${lang} mail tabs and copy`, async () => {
    await page.click('#tpl-c-t');
    assert.ok(await page.locator('#tpl-c').isVisible());
    assert.ok(!(await page.locator('#tpl-a').isVisible()));
    await page.click('#tpl-c .cp-text');
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    assert.match(clip, /^RepliStage — a short review/);
    assert.match(clip, /Zhaoyang Sui$/);
  });
  await check(`${lang} language link keeps filters`, async () => {
    await page.evaluate(() => history.replaceState(null, '', location.pathname + location.search));
    await page.click('.fl button[data-f="group"][data-v="europe"]');
    const other = lang === 'en' ? 'fr' : 'en';
    await page.click(`.langs a[data-lang="${other}"]`);
    await page.waitForURL(new RegExp(`/${other}/\\?group=europe`));
    assert.equal(await page.locator('.rec:not([hidden])').count(), 13);
  });
  await check(`${lang} dark theme`, async () => {
    await page.click('#theme');
    assert.equal(await page.getAttribute('html', 'data-theme'), 'dark');
    await page.click('#theme');
  });
  await page.context().close();
}
// China page
for (const lang of ['zh', 'en', 'fr']) {
  for (const width of [320, 390, 1280]) {
    const page = await open(lang + '/china', width);
    await check(`${lang} china ${width} no errors`, async () => assert.deepEqual(page.errors, []));
    await check(`${lang} china ${width} no horizontal scroll`, async () => {
      const [w, s] = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth]);
      assert.ok(s <= w, `${s} > ${w}`);
    });
    await page.context().close();
  }
  const page = await open(lang + '/china');
  await check(`${lang} china structure`, async () => {
    assert.equal(await page.locator('.pick').count(), 12);
    assert.equal(await page.locator('.rec').count(), 39);
    assert.equal(await page.locator('.dot').count(), 5);
    assert.equal(await page.locator('.letter').count(), 5);
    assert.equal(await page.locator('.chain').count(), 10);
    assert.equal(await page.locator('#shown').textContent(), { zh: '显示 39 / 39 条', en: '39 of 39 records', fr: '39 fiches sur 39' }[lang]);
    assert.equal(await page.getAttribute('meta[name=robots]', 'content'), 'noindex,nofollow,noarchive');
    assert.equal(await page.getAttribute('.region a[aria-current]', 'href'), `../../${lang}/china/`);
  });
  await check(`${lang} china addresses decoded, none in the markup`, async () => {
    const html = await (await page.request.get(base + lang + '/china/')).text();
    assert.ok(!/[A-Za-z0-9._-]+@[A-Za-z0-9-]+\.[a-z]{2,}/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'plain address in HTML');
    const shown = await page.locator('.mail-a').allTextContents();
    assert.ok(shown.length > 20 && shown.every(t => /^[^\s@]+@[^\s@]+$/.test(t)), 'decoded');
  });
  await check(`${lang} china: Chinese only where marked`, async () => {
    if (lang === 'zh') return;
    const text = await page.evaluate(() => { const b = document.body.cloneNode(true); b.querySelectorAll('script,.langs,[lang^="zh"]').forEach(e => e.remove()); return b.textContent; });
    const leaks = text.match(/.{0,30}\p{Script=Han}.{0,30}/gu) || [];
    assert.deepEqual(leaks, []);
  });
  await check(`${lang} china filters`, async () => {
    await page.click('.fl button[data-f="kind"][data-v="phone"]');
    assert.equal(await page.locator('.rec:not([hidden])').count(), 6);
    await page.click('#clear');
    await page.click('.fl button[data-f="p"][data-v="A"]');
    assert.equal(await page.locator('.rec:not([hidden])').count(), CN_A);
    await page.click('#clear');
    await page.click('.dot[data-city="shanghai"] circle');
    assert.equal(await page.locator('.rec:not([hidden])').count(), 16);
    await page.click('#clear');
    await page.fill('#q', 'hkapa');
    assert.ok(await page.locator('.rec:not([hidden])').count() >= 1);
    await page.click('#clear');
    assert.equal(await page.locator('.rec:not([hidden])').count(), 39);
  });
  await check(`${lang} china record link and merge chain`, async () => {
    await page.click('.pick >> nth=3 >> a[data-open="CNE04"]');
    assert.equal(await page.locator('#CNE04').getAttribute('open'), '');
    assert.ok(await page.locator('#CNE04 .rmerge a[data-open="CNE09"]').isVisible());
  });
  await check(`${lang} china mail draft copy`, async () => {
    await page.evaluate(() => history.replaceState(null, '', location.pathname));
    await page.click('#tpl-a-t');
    await page.click('#tpl-a .cp-text');
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    assert.match(clip, /^上师大校友请教/);
    assert.ok(!/\*\*/.test(clip));
  });
  await check(`${lang} china region and language links`, async () => {
    await page.click('.fl button[data-f="group"][data-v="hk"]');
    const other = lang === 'en' ? 'fr' : 'en';
    await page.click(`.langs a[data-lang="${other}"]`);
    await page.waitForURL(new RegExp(`/${other}/china/\\?group=hk`));
    assert.equal(await page.locator('.rec:not([hidden])').count(), 4);
    await page.click('.region a:not([aria-current])');
    await page.waitForURL(new RegExp(`/${other}/$`));
    assert.equal(await page.locator('.rec').count(), 47);
  });
  await page.context().close();
}
await check('root redirects', async () => {
  const page = await (await browser.newContext()).newPage();
  await page.goto(base + '?lang=fr', { waitUntil: 'networkidle' });
  assert.match(page.url(), /\/fr\/$/);
});
await browser.close();
console.log(`${passed} passed, ${failed.length} failed`);
for (const f of failed) console.log('FAIL ' + f);
process.exitCode = failed.length ? 1 : 0;
