// Browser checks for /guides/gestion-projet/ in Chinese, English and French.
//   GUIDE_PLAYWRIGHT_MODULE=<playwright module> node resources/gestion-projet/browser-check.mjs
// Serves public/ on a free local port unless GUIDE_URL names a running site. GUIDE_ARTIFACTS=<folder> keeps screenshots.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdir, readFile, stat} from 'node:fs/promises';
import {extname, join, normalize} from 'node:path';
import {fileURLToPath} from 'node:url';
import {base, locales, ui} from './ui.mjs';
const {chromium} = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');

const publicRoot = fileURLToPath(new URL('../../public', import.meta.url));
const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'};
const server = process.env.GUIDE_URL ? null : createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://local');
    let file = join(publicRoot, normalize(decodeURIComponent(url.pathname)));
    if (!file.startsWith(publicRoot)) throw new Error('outside');
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith('/')) { response.writeHead(301, {location: url.pathname + '/' + url.search}); response.end(); return; }
      file = join(file, 'index.html');
    }
    const body = await readFile(file);
    response.writeHead(200, {'content-type': types[extname(file)] || 'application/octet-stream', 'content-length': body.length, 'cache-control': 'no-store'});
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch { response.writeHead(404, {'content-type': 'text/plain'}); response.end('not found'); }
});
if (server) await new Promise(done => server.listen(0, '127.0.0.1', done));
const origin = process.env.GUIDE_URL || `http://127.0.0.1:${server.address().port}`;
const out = process.env.GUIDE_ARTIFACTS;
if (out) await mkdir(out, {recursive: true});

const report = [];
const passed = name => report.push(name);
const browser = await chromium.launch({headless: true});

async function session(locale, viewport, scheme = 'light') {
  const context = await browser.newContext({viewport, colorScheme: scheme, reducedMotion: 'reduce', deviceScaleFactor: 1, hasTouch: viewport.width < 600});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  page.on('request', request => { if (!request.url().startsWith(origin) && !request.url().startsWith('data:')) errors.push(`third-party request ${request.url()}`); });
  const open = async (suffix = '') => { await page.goto(`${origin}${base}${locale}/${suffix}`, {waitUntil: 'load'}); await page.waitForTimeout(150); };
  // Distance from the bottom of the bar to the top of an element.
  const under = id => page.evaluate(id => document.getElementById(id).getBoundingClientRect().top - document.getElementById('bar').getBoundingClientRect().bottom, id);
  const jump = async id => { await page.evaluate(id => { const top = document.getElementById(id).getBoundingClientRect().top + scrollY - document.getElementById('bar').offsetHeight - 10; scrollTo(0, top); }, id); await page.waitForTimeout(250); };
  return {context, page, errors, open, under, jump};
}

try {
  for (const locale of locales) {
    const c = ui[locale];

    // 1. Loads clean, fits every width, all in-page links resolve, ids are unique.
    for (const width of [320, 390, 768, 1280, 1440]) {
      const {context, page, errors, open} = await session(locale, {width, height: 900});
      await open();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(overflow <= 0, `${locale} ${width}: horizontal page scroll ${overflow} px`);
      // Nothing inside the page is wider than the page unless it scrolls on its own.
      const clipped = await page.evaluate(() => [...document.querySelectorAll('#content *')].filter(node => {
        const box = node.getBoundingClientRect();
        if (box.width === 0 || box.right <= innerWidth + 1) return false;
        for (let parent = node.parentElement; parent; parent = parent.parentElement) if (/(auto|scroll)/.test(getComputedStyle(parent).overflowX)) return false;
        return true;
      }).slice(0, 3).map(node => `${node.tagName}.${node.className} ${Math.round(node.getBoundingClientRect().right)}`));
      assert.deepEqual(clipped, [], `${locale} ${width}: content wider than the page`);
      if (out && [390, 1440].includes(width)) await page.screenshot({path: join(out, `${locale}-${width}.png`)});
      assert.deepEqual(errors, [], `${locale} ${width}: browser errors`);
      await context.close();
    }
    passed(`${locale}: no overflow at 320, 390, 768, 1280 and 1440 px, no browser error`);

    const desk = await session(locale, {width: 1440, height: 900});
    await desk.open();
    const facts = await desk.page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map(node => node.id);
      const broken = [...document.querySelectorAll('a[href^="#"]')].map(link => link.getAttribute('href').slice(1)).filter(id => !document.getElementById(id));
      const text = document.body.cloneNode(true);
      for (const node of text.querySelectorAll('.languages, script, style')) node.remove();
      return {duplicates: ids.filter((id, index) => ids.indexOf(id) !== index), broken, text: text.textContent,
        toc: document.querySelectorAll('#toc a').length, anchors: document.querySelectorAll('[data-anchor]').length, title: document.title, lang: document.documentElement.lang};
    });
    assert.deepEqual(facts.duplicates, [], `${locale}: duplicate ids`);
    assert.deepEqual(facts.broken, [], `${locale}: links to missing anchors`);
    assert(facts.toc >= 55, `${locale}: contents list has ${facts.toc} entries`);
    passed(`${locale}: ${facts.toc} contents entries, every in-page link resolves`);

    // 2. One language per edition: no Chinese in the English and French pages.
    const chinese = facts.text.match(/[㐀-鿿　-〿＀-￯]+/g) || [];
    if (locale === 'zh') assert(chinese.length > 500, 'zh: Chinese text expected');
    else assert.deepEqual(chinese.slice(0, 5), [], `${locale}: Chinese left in the page`);
    passed(`${locale}: page language is consistent`);

    // 3. Contents list follows the reading place, keeps the entry in view, and the address follows.
    await desk.jump('n-retro');
    const follow = await desk.page.evaluate(() => {
      const toc = document.getElementById('toc'), current = [...toc.querySelectorAll('[aria-current]')].map(link => link.hash);
      const link = toc.querySelector('a[href="#n-retro"]').getBoundingClientRect(), box = toc.getBoundingClientRect();
      return {current, visible: link.top >= box.top && link.bottom <= box.bottom && link.bottom <= innerHeight, hash: location.hash, scrolled: toc.scrollTop};
    });
    assert.deepEqual(follow.current, ['#notes', '#n-retro'], `${locale}: contents list marks the part and the section`);
    assert(follow.visible, `${locale}: current entry is visible in the contents list`);
    assert.equal(follow.hash, '#n-retro', `${locale}: address follows the section`);
    await desk.page.reload({waitUntil: 'load'});
    await desk.page.waitForTimeout(250);
    const back = await desk.under('n-retro');
    assert(back > -40 && back < 120, `${locale}: reload returns to the section (${Math.round(back)} px under the bar)`);
    const again = await desk.page.evaluate(() => { const toc = document.getElementById('toc'), link = toc.querySelector('[aria-current][href="#n-retro"]'); if (!link) return false; const a = link.getBoundingClientRect(), b = toc.getBoundingClientRect(); return a.top >= b.top && a.bottom <= b.bottom; });
    assert(again, `${locale}: after a reload the current entry is marked and visible`);
    passed(`${locale}: contents list follows, stays in place across a reload, address carries the section`);

    // 4. A deep link lands under the bar, also for a question card.
    for (const id of ['cm02-pert', 'an-a4', 'an-b2']) {
      await desk.open(`#${id}`);
      const gap = await desk.under(id);
      assert(gap >= -2 && gap < 90, `${locale}: #${id} lands ${Math.round(gap)} px under the bar`);
    }
    passed(`${locale}: deep links land under the bar`);

    // 5. Masked answers: state in the address, one click shows one answer, nothing below moves.
    await desk.open('#an-a');
    const visible = selector => desk.page.evaluate(selector => getComputedStyle(document.querySelector(selector)).visibility, selector);
    assert.equal(await visible('#an-a1 .secret'), 'visible', `${locale}: answers are shown by default`);
    await desk.page.click('#cover-toggle');
    assert.equal(new URL(desk.page.url()).searchParams.get('cover'), '1', `${locale}: masked state is in the address`);
    assert.equal(await desk.page.textContent('#cover-toggle'), c.cover.show, `${locale}: button names the next action`);
    assert.equal(await visible('#an-a1 .secret'), 'hidden', `${locale}: answers are masked`);
    assert.equal(await visible('#an-b1 tbody tr .secret'), 'hidden', `${locale}: ratings are masked`);
    assert.equal(await visible('#an-b2 .grid4 .secret'), 'hidden', `${locale}: matrix is masked`);
    const before = await desk.page.evaluate(() => document.getElementById('an-a2').getBoundingClientRect().top);
    await desk.page.click('#an-a1 .reveal');
    assert.equal(await visible('#an-a1 .secret'), 'visible', `${locale}: a click shows the answer`);
    assert.equal(await visible('#an-a2 .secret'), 'hidden', `${locale}: the other answers stay masked`);
    const after = await desk.page.evaluate(() => document.getElementById('an-a2').getBoundingClientRect().top);
    assert(Math.abs(after - before) < 1, `${locale}: showing an answer moved the page by ${after - before} px`);
    await desk.jump('an-b1');
    await desk.page.click('#an-b1 tbody tr:nth-child(7) .reveal');
    assert.equal(await desk.page.evaluate(() => [...document.querySelectorAll('#an-b1 tbody tr:nth-child(7) td.num')].map(cell => cell.textContent.trim()).join(' ')), '3 4 12', `${locale}: R7 shows P 3, G 4, C 12`);
    if (out) await desk.page.screenshot({path: join(out, `${locale}-masked.png`)});
    await desk.page.reload({waitUntil: 'load'});
    assert.equal(await visible('#an-a3 .secret'), 'hidden', `${locale}: masked state survives a reload`);
    passed(`${locale}: answers mask and show one by one without moving the page`);

    // 6. The matrix agrees with the ratings.
    const matrix = await desk.page.evaluate(() => {
      const rated = Object.fromEntries([...document.querySelectorAll('#an-b1 tbody tr')].map(row => [row.querySelector('.rn').textContent, [...row.querySelectorAll('td.num')].slice(0, 2).map(cell => Number(cell.textContent))]));
      const placed = {};
      [...document.querySelectorAll('.grid4 tbody tr')].forEach(row => { const P = Number(row.querySelector('th').textContent.slice(1)); [...row.querySelectorAll('td')].forEach((cell, index) => { for (const chip of cell.querySelectorAll('.chip')) placed[chip.textContent] = [P, index + 1]; }); });
      return {rated, placed};
    });
    assert.deepEqual(matrix.placed, matrix.rated, `${locale}: matrix cells match the ratings`);
    assert.equal(Object.keys(matrix.placed).length, 9, `${locale}: nine risks in the matrix`);
    passed(`${locale}: the nine risks sit in the cells their ratings give`);

    // 7. Language links keep the section and the masked state.
    await desk.open('?cover=1');
    await desk.jump('cm03-risques');
    const other = locales.find(item => item !== locale);
    await desk.page.click(`.languages a[lang="${other}"]`);
    await desk.page.waitForLoadState('load');
    await desk.page.waitForTimeout(250);
    const landed = new URL(desk.page.url());
    assert.equal(landed.pathname, `${base}${other}/`, `${locale}: language link opens ${other}`);
    assert.equal(landed.searchParams.get('cover'), '1', `${locale}: language link keeps the masked state`);
    assert.equal(landed.hash, '#cm03-risques', `${locale}: language link keeps the section`);
    const kept = await desk.under('cm03-risques');
    assert(kept > -40 && kept < 120, `${locale}: section in view after the language change (${Math.round(kept)} px)`);
    passed(`${locale}: language change keeps the section and the masked state`);

    // 8. Theme button.
    await desk.open();
    const first = await desk.page.evaluate(() => [document.documentElement.dataset.theme, getComputedStyle(document.body).backgroundColor]);
    await desk.page.click('#theme-toggle');
    const second = await desk.page.evaluate(() => [document.documentElement.dataset.theme, getComputedStyle(document.body).backgroundColor]);
    assert.notEqual(first[0], second[0], `${locale}: theme changes`);
    assert.notEqual(first[1], second[1], `${locale}: page colour changes with the theme`);
    assert.equal(await desk.page.textContent('#theme-toggle'), second[0] === 'dark' ? c.theme.light : c.theme.dark, `${locale}: theme button names the other theme`);
    if (out) { await desk.jump('n-criticite'); await desk.page.screenshot({path: join(out, `${locale}-dark.png`)}); }
    assert.deepEqual(desk.errors, [], `${locale}: browser errors on the desktop run`);
    await desk.context.close();
    passed(`${locale}: theme button switches the page`);

    // 9. Phone: the contents panel opens on the current entry, a choice closes it and moves the page.
    const phone = await session(locale, {width: 390, height: 844});
    await phone.open();
    await phone.jump('cm04-familles');
    await phone.page.click('#toc-toggle');
    const panel = await phone.page.evaluate(() => {
      const toc = document.getElementById('toc'), link = toc.querySelector('a[href="#cm04-familles"]').getBoundingClientRect();
      return {open: document.documentElement.classList.contains('toc-open'), expanded: document.getElementById('toc-toggle').getAttribute('aria-expanded'), current: toc.querySelector('a[href="#cm04-familles"]').hasAttribute('aria-current'), visible: link.top >= document.getElementById('bar').getBoundingClientRect().bottom && link.bottom <= innerHeight};
    });
    assert.deepEqual(panel, {open: true, expanded: 'true', current: true, visible: true}, `${locale}: phone contents panel`);
    if (out) await phone.page.screenshot({path: join(out, `${locale}-phone-contents.png`)});
    await phone.page.click('#toc a[href="#test"]');
    await phone.page.waitForTimeout(300);
    assert.equal(await phone.page.evaluate(() => document.documentElement.classList.contains('toc-open')), false, `${locale}: a choice closes the panel`);
    const moved = await phone.under('test');
    assert(moved > -10 && moved < 120, `${locale}: the choice moves the page (${Math.round(moved)} px under the bar)`);
    await phone.page.click('#toc-toggle');
    await phone.page.keyboard.press('Escape');
    assert.equal(await phone.page.evaluate(() => document.documentElement.classList.contains('toc-open')), false, `${locale}: Escape closes the panel`);
    // Side-by-side text becomes one column; tables become stacked rows with their labels.
    const stacked = await phone.page.evaluate(() => ({pair: getComputedStyle(document.querySelector('.pair')).display, row: getComputedStyle(document.querySelector('#plan-routes .t tr')).display}));
    assert.deepEqual(stacked, {pair: 'block', row: 'block'}, `${locale}: phone layout is one column`);
    assert.deepEqual(phone.errors, [], `${locale}: browser errors on the phone run`);
    await phone.context.close();
    passed(`${locale}: phone contents panel and one-column layout`);
  }

  // 10. The address without a language goes to ?lang=, or to English.
  const {context, page} = await session('zh', {width: 1280, height: 800});
  await page.goto(`${origin}${base}?lang=fr#cm02-pert`, {waitUntil: 'load'});
  await page.waitForURL(url => url.pathname === `${base}fr/`);
  assert.equal(new URL(page.url()).hash, '#cm02-pert', 'entry: keeps the section');
  await page.goto(`${origin}${base}`, {waitUntil: 'load'});
  await page.waitForURL(url => url.pathname === `${base}en/`);
  await context.close();
  passed('entry: address without a language opens ?lang=, or English');
} finally {
  await browser.close();
  if (server) server.close();
}
for (const line of report) console.log('ok  ' + line);
console.log(`${report.length} checks passed against ${origin}`);
