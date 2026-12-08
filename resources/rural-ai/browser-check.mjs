// Browser checks for /guides/rural-ai/ (three languages).
//   GUIDE_URL=http://127.0.0.1:4331 GUIDE_PLAYWRIGHT_MODULE=<module exporting chromium> node resources/rural-ai/browser-check.mjs
// GUIDE_URL defaults to production.
const { chromium } = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');
const base = (process.env.GUIDE_URL || 'https://zhaoyang.fr').replace(/\/$/, '') + '/guides/rural-ai/';
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log('FAIL', msg); } };

const browser = await chromium.launch();
for (const lang of ['zh', 'en', 'fr']) {
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const res = await page.goto(base + lang + '/', { waitUntil: 'networkidle' });
  ok(res.status() === 200, `${lang} status ${res.status()}`);
  const html = await res.text();
  ok(/noindex,nofollow,noarchive/.test(html), `${lang} robots`);
  ok(['zh-Hans', 'en', 'fr', 'x-default'].every(h => html.includes(`hreflang="${h}"`)), `${lang} hreflang`);
  const plainMails = (html.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z.]{2,}/g) || []).filter(m => !/^rur@ctive/i.test(m));
  ok(plainMails.length === 0, `${lang} addresses in clear: ${plainMails.slice(0, 3)}`);
  const c = await page.evaluate(() => ({
    recs: document.querySelectorAll('.rec').length, picks: document.querySelectorAll('.pick').length,
    mail: document.querySelector('.mail-a').textContent, sections: document.querySelectorAll('main > .sec').length,
    toc: document.querySelectorAll('.toc a').length, letters: document.querySelectorAll('.panel').length,
  }));
  ok(c.recs === 56, `${lang} records ${c.recs}`);
  ok(c.picks === 12, `${lang} picks ${c.picks}`);
  ok(c.mail.includes('@'), `${lang} address decoded`);
  ok(c.sections === 14 && c.toc === 14, `${lang} sections ${c.sections}/${c.toc}`);
  ok(c.letters === 8, `${lang} panels ${c.letters}`);
  if (lang !== 'zh') {
    const han = await page.evaluate(() => { const m = document.querySelector('main').cloneNode(true); m.querySelectorAll('[lang="zh"]').forEach(e => e.remove()); return (m.textContent.match(/\p{Script=Han}+/gu) || []).slice(0, 5); });
    ok(han.length === 0, `${lang} Chinese left: ${han}`);
  }
  const shown = () => page.evaluate(() => document.querySelectorAll('.rec:not([hidden])').length);
  await page.click('.fl button[data-f="tier"][data-v="occ"]');
  ok(await shown() === 22, `${lang} tier occ ${await shown()}`);
  await page.click('.fl button[data-f="p"][data-v="A"]');
  const occA = await shown();
  ok(occA > 0 && occA < 22, `${lang} occ+A ${occA}`);
  ok(page.url().includes('tier=occ') && page.url().includes('p=A'), `${lang} filters in URL`);
  await page.click('#clear');
  ok(await shown() === 56, `${lang} clear`);
  await page.click('.map[data-map="occ"] .dot[data-place="toulouse"] circle');
  ok(await shown() === 3, `${lang} map Toulouse ${await shown()}`);
  await page.click('.map[data-map="occ"] .dot[data-place="toulouse"] circle');
  ok(await shown() === 56, `${lang} map toggle off`);
  await page.click('.map-tabs [data-map="fr"]');
  ok(await page.isVisible('.map[data-map="fr"]') && !(await page.isVisible('.map[data-map="occ"]')), `${lang} France map tab`);
  await page.click('.map[data-map="fr"] .dot[data-place="wallonie"] circle');
  ok(await shown() === 6, `${lang} Wallonie cluster ${await shown()}`);
  await page.click('.map[data-map="fr"] .dot[data-to="occ"] circle');
  ok(await page.isVisible('.map[data-map="occ"]'), `${lang} Occitanie cluster opens its map`);
  await page.click('.nocity');
  ok(await shown() === 8, `${lang} networks ${await shown()}`);
  await page.click('#clear');
  await page.fill('#q', 'Figeac');
  ok(await shown() === 1, `${lang} search Figeac ${await shown()}`);
  await page.fill('#q', '');
  await page.click('.pick a[data-open="O18"]');
  ok(await page.evaluate(() => document.getElementById('O18').open), `${lang} pick opens record`);
  await page.click('#m-c-t');
  ok(await page.isVisible('#m-c') && !(await page.isVisible('#m-a')), `${lang} mail tab`);
  await page.click('#h-q6-t');
  ok(await page.isVisible('#h-q6'), `${lang} host tab`);
  await page.click('#m-c .cp-text');
  await page.waitForTimeout(150);
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  ok(await page.evaluate(() => document.querySelector('.toast').classList.contains('on')) && /^Proposition d’intervention/.test(clip), `${lang} copy mail (${clip.slice(0, 30)})`);
  ok(await page.evaluate(() => document.querySelectorAll('.gstrip li').length === 5), `${lang} Gers strip`);
  ok(errors.length === 0, `${lang} console errors: ${errors.join(' | ')}`);
  await ctx.close();

  const direct = await browser.newPage({ viewport: { width: 1360, height: 900 } });
  await direct.goto(base + lang + '/?place=perigueux#FR08', { waitUntil: 'networkidle' });
  ok(await direct.evaluate(() => document.getElementById('FR08').open && !document.querySelector('.map[data-map="fr"]').hidden), `${lang} URL state restores place + record`);
  await direct.close();

  const phone = await browser.newPage({ viewport: { width: 360, height: 740 }, isMobile: true });
  await phone.goto(base + lang + '/', { waitUntil: 'networkidle' });
  const over = await phone.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  ok(over <= 0, `${lang} phone overflow ${over}px`);
  await phone.close();
}
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
