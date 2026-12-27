// Browser checks for /guides/replistage-contacts/. Run against a local server of public/ or production:
//   GUIDE_URL=http://127.0.0.1:4329 GUIDE_PLAYWRIGHT_MODULE=<module exporting chromium> node resources/replistage-contacts/browser-check.mjs
import assert from 'node:assert/strict';
const { chromium } = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.GUIDE_URL || 'https://zhaoyang.fr';
const base = origin + '/guides/replistage-contacts/';
const browser = await chromium.launch();
const LANGS = ['zh', 'en', 'fr'];
const shown = { zh: (n, t) => `显示 ${n} / ${t} 条`, en: (n, t) => `${n} of ${t} records`, fr: (n, t) => `${n} fiches sur ${t}` };
const PAGE = {
  eu: { path: '', total: 37, picks: 12, dots: 12, letters: 5, sections: 10, first: 'christine.lowy@free.fr', A: 19 },
  cn: { path: 'china/', total: 45, picks: 9, dots: 5, letters: 5, sections: 8, first: 'magiewjj@shnu.edu.cn' },
};

let passed = 0; const failed = [];
async function check(name, fn) { try { await fn(); passed++; } catch (e) { failed.push(`${name}: ${e.message.split('\n')[0]}`); } }
async function open(path, { width = 1280, query = '', tz } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, timezoneId: tz });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin }).catch(() => {});
  const page = await ctx.newPage();
  page.errors = []; page.on('pageerror', e => page.errors.push(e.message));
  page.on('response', r => { if (r.url().startsWith(origin) && r.status() >= 400) page.errors.push(`${r.status()} ${r.url()}`); });
  await page.goto(base + path + query, { waitUntil: 'networkidle' });
  return page;
}
const clip = page => page.evaluate(() => navigator.clipboard.readText());

async function one(lang, region) {
  const P = PAGE[region], path = `${lang}/${P.path}`, id = `${lang} ${region}`;
  await Promise.all([320, 390, 768, 1280].map(async width => {
    const page = await open(path, { width });
    await check(`${id} ${width} loads, no sideways scroll`, async () => {
      assert.deepEqual(page.errors, []);
      const [w, s] = await page.evaluate(() => { document.querySelectorAll('details').forEach(d => { d.open = true; }); return [innerWidth, document.documentElement.scrollWidth]; });
      assert.ok(s <= w, `${s} > ${w}`);
    });
    await page.context().close();
  }));
  const page = await open(path);
  await check(`${id} structure`, async () => {
    const n = s => page.locator(s).count();
    assert.deepEqual([await n('.rec'), await n('.pick'), await n('.dot'), await n('.letter'), await n('main > .sec')], [P.total, P.picks, P.dots, P.letters, P.sections]);
    assert.equal(await page.textContent('#shown'), shown[lang](P.total, P.total));
    assert.equal(await page.getAttribute('meta[name=robots]', 'content'), 'noindex,nofollow,noarchive');
    assert.equal(await page.getAttribute('.back', 'href'), `/guides/${lang}/`);
    assert.equal(await n('.region a[aria-current=page]'), 1);
    if (region === 'eu') assert.equal(await n('.old'), 47);
  });
  await check(`${id} every internal link has a target`, async () => {
    const bad = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]:not(.mail-a)')].map(a => a.getAttribute('href').slice(1)).filter(h => !document.getElementById(h)));
    assert.deepEqual(bad, []);
  });
  await check(`${id} addresses decoded, none in the markup`, async () => {
    const html = await (await page.request.get(base + path)).text();
    assert.ok(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[a-z]{2,}/.test(html), 'plain address in the HTML');
    const all = await page.locator('.mail-a').allTextContents();
    assert.ok(all.length > 25 && all.every(x => /^[^\s@]+@[^\s@]+$/.test(x)), 'not decoded');
    assert.equal(all[0], P.first);
  });
  await check(`${id} text`, async () => {
    const text = await page.evaluate(() => { const c = document.body.cloneNode(true); c.querySelectorAll('script,[lang]').forEach(x => x.remove()); return c.textContent; });
    if (lang !== 'zh') assert.ok(!/\p{Script=Han}/u.test(text.replace(/中文|走台/g, '')), 'Chinese left: ' + (text.match(/.{0,20}\p{Script=Han}+/u) || [''])[0]);
    assert.ok(!/undefined|null|NaN|\*\*|\]\(http|⟦|⟧/.test(text), 'raw text left');
    assert.ok(!/USD|美元\/日|乌龙院|wulongyuan/i.test(text), 'private figure or title');
  });
  await check(`${id} filters`, async () => {
    const first = await page.locator('.fl button[data-f=group]').nth(1).getAttribute('data-v');
    await page.click(`.fl button[data-f=group][data-v=${first}]`);
    const n = await page.locator('.rec:not([hidden])').count();
    assert.ok(n > 0 && n < P.total); assert.ok(page.url().includes('group=' + first));
    await page.click('#clear'); assert.equal(await page.locator('.rec:not([hidden])').count(), P.total);
    if (P.A) { await page.click('.fl button[data-f=p][data-v=A]'); assert.equal(await page.locator('.rec:not([hidden])').count(), P.A); await page.click('#clear'); }
    const dot = page.locator('.dot').first(); const label = await dot.getAttribute('aria-label');
    await dot.focus(); await page.keyboard.press('Enter');
    assert.equal(await page.locator('.rec:not([hidden])').count(), +label.split(', ')[1]);
    await page.click('#clear');
    await page.fill('#q', 'zzzz'); assert.ok(await page.isVisible('.empty')); await page.fill('#q', '');
  });
  await check(`${id} search`, async () => {
    for (const [q, rec] of region === 'eu' ? [['garcin', 'OC12'], ['Bruxelles', 'EF01'], ['theatre_osmose', 'EF08']] : [['shnu.edu.cn', 'CN01'], ['南京', 'CN09'], ['allantsui', 'CNP11']]) {
      await page.fill('#q', q); assert.ok(await page.locator(`#${rec}`).isVisible(), q);
    }
    await page.fill('#q', '');
  });
  await check(`${id} pick opens its record`, async () => {
    const a = page.locator('.pick-rec a').first(); const rec = await a.getAttribute('data-open');
    await a.click(); assert.ok(await page.locator('#' + rec).evaluate(e => e.open)); assert.ok(page.url().endsWith('#' + rec));
  });
  await check(`${id} copy`, async () => {
    await page.locator('.pick .cp').first().click(); assert.equal(await clip(page), P.first);
    for (const tab of await page.locator('.tabs button').all()) {
      await tab.click(); const panel = page.locator('.letter:not([hidden])'); assert.equal(await panel.count(), 1);
      await panel.locator('.cp-text').click(); const text = await clip(page);
      assert.ok(text.length > 90 && !/\*\*|\]\(|undefined/.test(text) && /Zhaoyang Sui|隋朝阳|姓名、邮箱/.test(text), text.slice(0, 60));
      assert.ok(region === 'eu' ? /proscenium\.zhaoyang\.fr\/fr\//.test(text) : /zhauyoung\.com\/zoutai\/|\[日期\]/.test(text), 'link in the copied letter');
    }
  });
  await check(`${id} session`, async () => {
    assert.equal(await page.locator('.seg').count(), 5);
    assert.equal(await page.locator('.seg .say').count(), region === 'eu' ? 5 : 0);
    if (region === 'eu') { assert.equal(await page.locator('.lines li').count(), 17); assert.ok((await page.locator('.lines q').allTextContents()).every(x => x.length > 40)); }
  });
  await page.context().close();
}
await Promise.all(LANGS.map(async lang => { for (const region of ['eu', 'cn']) await one(lang, region); }));

await check('old European number opens the old list', async () => {
  const page = await open('en/', { query: '#T05' }); await page.waitForTimeout(300);
  assert.ok(await page.locator('#T05').isVisible());
  await page.locator('#T05 .old-to a').click(); assert.ok(await page.locator('#OC14').evaluate(e => e.open));
  await page.locator('#OC14 .rold a').first().click(); assert.ok(await page.locator('#T05').isVisible());
  await page.context().close();
});
await check('replaced Chinese numbers open the new record', async () => {
  for (const [a, b] of [['CNE01', 'CN01'], ['CNE12', 'CN01'], ['CNP05', 'CN05']]) {
    const page = await open('zh/china/', { query: '#' + a }); assert.ok(await page.locator('#' + b).evaluate(e => e.open), a); await page.context().close();
  }
});
await check('language link keeps filters', async () => {
  const page = await open('zh/', { query: '?group=belch' });
  assert.equal(await page.textContent('#shown'), shown.zh(11, 37));
  await page.click('.langs a[data-lang=fr]'); await page.waitForLoadState('networkidle');
  assert.equal(await page.textContent('#shown'), shown.fr(11, 37)); await page.context().close();
});
await check('today is marked during the plan only', async () => {
  const page = await open('fr/');
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  assert.equal(await page.locator('.days .today').count(), today >= '2027-01-04' && today <= '2027-01-31' ? 1 : 0);
  assert.equal(await page.locator('.days span').count(), 28); await page.context().close();
});
await check('dark theme', async () => {
  const page = await open('en/'); await page.click('#theme');
  assert.ok(['dark', 'light'].includes(await page.evaluate(() => document.documentElement.dataset.theme)));
  assert.deepEqual(page.errors, []); await page.context().close();
});
await check('root sends to a language', async () => { const page = await open(''); await page.waitForURL(/\/(zh|en|fr)\//); await page.context().close(); });
await browser.close();
for (const f of failed) console.error('FAIL ' + f);
console.log(`${passed} passed, ${failed.length} failed`);
process.exitCode = failed.length ? 1 : 0;
