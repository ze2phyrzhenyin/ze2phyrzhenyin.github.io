// Browser checks for the guide to 3D and AI video in Chinese, English and French.
//   GUIDE_PLAYWRIGHT_MODULE=<playwright module> node scripts/tests/claude-3d-browser.mjs
// Serves public/ on a free local port unless GUIDE_URL names a running site. GUIDE_ARTIFACTS=<folder> keeps screenshots.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdir, readFile, stat} from 'node:fs/promises';
import {extname, join, normalize} from 'node:path';
import {fileURLToPath} from 'node:url';
import {tools, cases, wall, styleGroups} from '../../resources/claude-3d/catalog.mjs';
const styles = JSON.parse(await readFile(new URL('../../resources/claude-3d/styles.json', import.meta.url), 'utf8'));
const {chromium} = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');

const publicRoot = fileURLToPath(new URL('../../public', import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.txt':'text/plain; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.mp4':'video/mp4'};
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
    const head = {'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store', 'accept-ranges': 'bytes'};
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range || '');          // a video can only be moved to another second with ranges
    const from = range ? Number(range[1]) : 0, to = range && range[2] ? Number(range[2]) : body.length - 1;
    response.writeHead(range ? 206 : 200, {...head, 'content-length': to - from + 1, ...range && {'content-range': `bytes ${from}-${to}/${body.length}`}});
    response.end(body.subarray(from, to + 1));
  } catch { response.writeHead(404, {'content-type': 'text/plain'}); response.end('not found'); }
});
if (server) await new Promise(done => server.listen(0, '127.0.0.1', done));
const origin = process.env.GUIDE_URL || `http://127.0.0.1:${server.address().port}`;
const base = '/guides/claude-3d/';
const out = process.env.GUIDE_ARTIFACTS;
if (out) await mkdir(out, {recursive: true});

const locales = ['zh', 'en', 'fr'];
const slugs = ['', 'styles/', 'workflow/', '3d/', 'ai/', 'agents/', 'estimate/', 'delivery/', 'tools/', 'cases/', 'handbook/'];
const pageName = slug => slug.replace('/', '') || 'home';
const site = {}, pages = {};
const typographic = (locale, text) => locale === 'zh' ? text : text.replace(/(?<=\p{L})'/gu, '’');
for (const locale of locales) {
  site[locale] = (await import(`../../resources/claude-3d/pages/${locale}/site.mjs`)).default;
  pages[locale] = Object.fromEntries(await Promise.all(slugs.map(async slug => [pageName(slug), (await import(`../../resources/claude-3d/pages/${locale}/${pageName(slug)}.mjs`)).default])));
}
const plain = text => text.replace(/[  ]/g, ' ').replace(/[’']/g, "'").trim();
// Results of the calculators as a reader sees them, with French spaces written as plain spaces.
const expected = {
  zh: {render: '480 帧，约 80 分钟', decimal: '375 帧，约 46.25 分钟', generate: '生成 150 秒，约 45 美元', quota: '约占该额度窗口的 20%', cost: '2.25 美元', prompt: 'developer-kit-prompt.txt'},
  en: {render: '480 frames, about 80 minutes', decimal: '375 frames, about 46.25 minutes', generate: /150.*45/, quota: 'About 20% of that limit window', cost: '$2.25', prompt: 'developer-kit-prompt.en.txt'},
  fr: {render: '480 images, environ 80 minutes', decimal: '375 images, environ 46,25 minutes', generate: /150.*45/, quota: 'Environ 20 % de cette fenêtre de quota', cost: '2,25 $', prompt: 'developer-kit-prompt.fr.txt'}
};
const same = (text, wanted, where) => wanted instanceof RegExp ? assert.match(plain(text), wanted, where) : assert.equal(plain(text), wanted, where);

const browser = await chromium.launch({channel: 'chrome', headless: true});
try {
  const context = await browser.newContext({viewport: {width: 1280, height: 900}, permissions: ['clipboard-read', 'clipboard-write']});
  const p = await context.newPage(), errors = [];
  // The guide index animates its page changes; Chrome reports it when the next page does not. Not an error of either page.
  p.on('pageerror', error => { if (!/ViewTransition opt-in disabled|Transition was skipped/.test(error.message)) errors.push(error.message); });
  p.on('response', response => { if (response.url().startsWith(origin) && response.status() >= 400) errors.push(response.url() + ' ' + response.status()); });
  const byId = id => p.locator('#' + id);
  const ready = () => p.locator('html.ready').waitFor({state: 'attached'});
  const open = async address => { const response = await p.goto(origin + address, {waitUntil: 'domcontentloaded'}); await ready(); return response; };
  const address = () => { const url = new URL(p.url()); return url.pathname + url.search + url.hash; };
  const shot = async name => { if (out) await p.screenshot({path: `${out}/${name}.png`, animations: 'disabled'}); };
  const overflow = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const visible = selector => p.locator(selector).evaluateAll(items => items.filter(item => item.offsetParent !== null).length);

  // Every page of every language on a desktop screen and on a phone.
  for (const [width, height] of [[1280, 900], [390, 844]]) {
    await p.setViewportSize({width, height});
    for (const locale of locales) for (const slug of slugs) {
      const where = `${locale}/${slug} at ${width}`, response = await open(`${base}${locale}/${slug}`);
      assert.equal(response.status(), 200);
      assert(await overflow() < 2, `${where} overflows`);
      assert.deepEqual((await p.locator('.main-nav a').allTextContents()).map(plain), slugs.slice(1).map(item => plain(pages[locale][pageName(item)].nav)), where);
      assert.equal(await byId('all-guides').getAttribute('href'), `/guides/${locale}/`);
      assert((await byId('mast').boundingBox()).height <= 64, `${where}: the bar is one row`);
      // Nothing in the bar lies on something else, and the title is inside the screen.
      assert.deepEqual(await p.evaluate(() => {
        const boxes = [...document.querySelectorAll('#mast > *')].filter(item => item.offsetParent && getComputedStyle(item).visibility !== 'hidden').map(item => [item.id || item.className, item.getBoundingClientRect()]);
        return boxes.flatMap(([name, box], i) => [...box.right > innerWidth + 1 ? [name + ' outside'] : [], ...boxes.slice(i + 1).filter(([, next]) => next.left < box.right - 1 && box.left < next.right - 1).map(([next]) => name + ' / ' + next)]);
      }), [], `${where}: bar`);
      const title = await p.locator('h1').boundingBox();
      assert(title.x >= 0 && title.x + title.width <= width, `${where}: title ${Math.round(title.width)} px wide`);
      if (width === 1280) assert.deepEqual(await p.evaluate(async () => {
        const broken = [];
        for (const image of document.images) if (image.getAttribute("src")) { image.loading = 'eager'; await image.decode().catch(() => broken.push(image.src)); }
        for (const link of document.querySelectorAll('main a[href^="#"]')) if (!document.getElementById(link.hash.slice(1))) broken.push(link.hash);
        return broken;
      }), [], `${where}: pictures and links inside the page`);
      await shot(`${locale}-${pageName(slug)}-${width}`);
    }
  }
  // Links to sections of other pages of the guide.
  const anchors = new Set(), ids = {};
  for (const slug of slugs) {
    const html = await (await p.request.get(`${origin}${base}zh/${slug}`)).text();
    ids[`${base}zh/${slug}`] = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
    for (const [, link] of html.matchAll(/href="(\/guides\/claude-3d\/zh\/[^"]*#[^"]+)"/g)) anchors.add(link);
  }
  for (const link of anchors) { const [page, id] = link.split('#'); assert(ids[page.split('?')[0]]?.has(id), `no section for ${link}`); }

  await p.setViewportSize({width: 1280, height: 900});
  // The guide index opens the guide in its own language, and the guide returns to that index.
  for (const locale of locales) {
    await p.goto(`${origin}/guides/${locale}/`, {waitUntil: 'domcontentloaded'});
    await p.locator('a.card[href*="/guides/claude-3d/"]').click();
    await p.waitForURL(url => url.pathname === `${base}${locale}/`);
    await ready();
    await byId('all-guides').click();
    await p.waitForURL(`${origin}/guides/${locale}/`);
  }
  // Old addresses: without a language, and pages that moved.
  for (const [from, to] of [
    [base, `${base}en/`], [`${base}?from=zh`, `${base}zh/`], [`${base}tools/?from=fr&q=remotion`, `${base}fr/tools/?q=remotion`], [`${base}cases/?from=zh#studio`, `${base}zh/cases/#studio`],
    [`${base}picture/?lang=zh#light`, `${base}zh/3d/#light`], [`${base}fr/picture/#focus`, `${base}fr/3d/#focus`], [`${base}zh/hybrid/`, `${base}zh/ai/#control`], [`${base}en/estimate/#noise`, `${base}en/3d/#noise`]
  ]) {
    await p.goto(origin + from, {waitUntil: 'domcontentloaded'});
    await p.waitForURL(url => url.pathname + url.search + url.hash === to, {timeout: 5000}).catch(() => assert.equal(address(), to, from));
    await ready();
  }

  for (const locale of locales) {
    const t = expected[locale], home = `${base}${locale}/`, runtime = site[locale].runtime;
    const count = (forms, n) => plain(Object.values({one: '', ...forms}).length > 1 ? (new Intl.PluralRules(locale).select(n) in forms ? forms[new Intl.PluralRules(locale).select(n)] : forms.other) : forms.other).replace('{n}', n);

    // First page: the film opens, changes to the grey version at the same second and closes.
    await open(home);
    await byId('play').click();
    assert(await byId('film').isVisible());
    await p.waitForFunction(() => document.getElementById('study').currentTime > .4);
    await byId('study').evaluate(film => film.pause());
    const second = await byId('study').evaluate(film => film.currentTime);
    await p.locator('[data-view="grey"]').click();
    await p.waitForFunction(at => Math.abs(document.getElementById('study').currentTime - at) < .3, second);
    assert((await byId('study').evaluate(film => film.currentSrc)).endsWith('/media/film-grey.mp4'));
    assert.equal(Math.round(await byId('study').evaluate(film => film.duration)), 8);
    await p.keyboard.press('Escape');
    assert(!await byId('film').isVisible() && await byId('study').evaluate(film => film.paused));
    // The passes follow the scrolling.
    const stage = await p.evaluate(() => { const stage = document.getElementById('stage'); return [stage.getBoundingClientRect().top + scrollY, stage.offsetHeight - innerHeight]; });
    for (const [part, word] of [[0, 0], [.35, 1], [.62, 2], [1, 3]]) {
      await p.evaluate(y => scrollTo({top: y, behavior: 'instant'}), stage[0] + stage[1] * part);
      await p.waitForFunction(i => [...document.querySelectorAll('.stage-words li')].findIndex(item => item.classList.contains('now')) === i, word, {timeout: 3000});
    }
    assert.equal(await p.locator('.wall-grid a').count(), wall.length);

    // Styles: groups, ways, search, the window with its address, arrows and the back button.
    await open(`${home}styles/`);
    assert.equal(plain(await byId('found').innerText()), count(runtime.styles.found, styles.length));
    await p.locator('.filters [data-group="china"]').click();
    assert.equal(await visible('#gallery article'), styleGroups.china.length);
    assert.equal(new URL(p.url()).search, '?group=china');
    const codeInChina = styleGroups.china.filter(id => styles.find(style => style.id === id).route === 'code').length;
    await p.locator('.filters [data-route="code"]').click();
    assert.equal(await visible('#gallery article'), codeInChina);
    await byId('search').fill('zzz-nothing');
    assert(await byId('none').isVisible());
    await byId('reset').click();
    assert.equal(await visible('#gallery article'), styles.length);
    assert.equal(new URL(p.url()).search, '');
    await byId('search').fill('kling');
    const kling = await visible('#gallery article');
    assert(kling > 20 && kling < styles.length);
    await byId('search').fill('');
    await p.locator('#noir .open').click();
    assert(await byId('style').isVisible());
    assert.equal(new URL(p.url()).hash, '#noir');
    assert.equal(plain(await p.locator('#style h2').innerText()), plain(styles.find(style => style.id === 'noir').name[locale]));
    await p.keyboard.press('ArrowRight');
    assert.equal(new URL(p.url()).hash, '#' + styleGroups.cinema[2]);
    await p.locator('#style [data-step="-1"]').click();
    assert.equal(new URL(p.url()).hash, '#noir');
    await p.locator('#style [data-copy]').click();
    assert.equal(await p.evaluate(() => navigator.clipboard.readText()), styles.find(style => style.id === 'noir').picture);
    await p.goBack();
    await byId('style').waitFor({state: 'hidden'});
    await p.waitForFunction(() => !location.hash);
    // An address of a style opens it; the other languages open the same one.
    await open(`${home}styles/?group=china#papercut`);
    assert(await byId('style').isVisible());
    await p.locator('#style .close').click();
    await p.waitForFunction(() => !location.hash);
    assert.equal(address(), `${home}styles/?group=china`);
    const other = locales[(locales.indexOf(locale) + 1) % 3];
    await p.locator(`.languages a[data-language="${other}"]`).click();
    await p.waitForURL(url => url.pathname === `${base}${other}/styles/` && url.search === '?group=china');

    // Two pictures in one frame: the border follows the mouse and the arrow keys, buttons change the left picture.
    await open(`${home}3d/`);
    const wipe = p.locator('#focus [data-wipe]'), frame = wipe.locator('.frame');
    await frame.scrollIntoViewIfNeeded();
    const box = await frame.boundingBox(), at = () => wipe.evaluate(item => parseFloat(item.style.getPropertyValue('--x')));
    await p.mouse.move(box.x + box.width * .5, box.y + 60); await p.mouse.down();
    await p.mouse.move(box.x + box.width * .2, box.y + 60, {steps: 4}); await p.mouse.up();
    assert(Math.abs(await at() - 20) < 1.5, `border at ${await at()}`);
    await wipe.locator('input').focus(); await p.keyboard.press('ArrowRight');
    assert(Math.abs(await at() - 21) < 1.6);
    await wipe.locator('[data-left="1"]').click();
    assert.deepEqual(await wipe.locator('.over img').evaluateAll(items => items.map(item => item.hidden)), [true, false]);
    // The marker in the index follows the reading.
    await p.evaluate(() => document.getElementById('motion').scrollIntoView({behavior: 'instant'}));
    await p.waitForFunction(() => document.querySelector('.section-index [aria-current]').hash === '#motion');

    // A prompt and a command are copied exactly as shown.
    await open(`${home}agents/`);
    for (const kind of ['.prompt', '.code']) {
      const item = p.locator(kind).first();
      await item.locator('[data-copy]').click();
      await p.waitForFunction(([name, word]) => document.querySelector(name + ' [data-copy]').textContent === word, [kind, typographic(locale, runtime.common.copied)]);
      assert.equal(await p.evaluate(() => navigator.clipboard.readText()), await item.locator('pre').evaluate(pre => pre.textContent));
    }

    // Tools and cases.
    await open(`${home}tools/`);
    assert.equal(await visible('[data-row]'), tools.length);
    await byId('search').fill('remotion');
    const found = await visible('[data-row]');
    assert(found >= 1 && found < 12);
    assert.equal(new URL(p.url()).search, '?q=remotion');
    await p.reload(); await ready();
    assert.equal(await visible('[data-row]'), found);
    await byId('search').fill('zzz'); await byId('reset').click();
    assert.equal(await visible('[data-row]'), tools.length);
    await open(`${home}cases/`);
    const works = cases.filter(([group]) => group === 'work');
    for (const route of ['3d', 'ai', 'code', 'mix']) {
      await p.locator(`[data-routes] [data-route="${route}"]`).click();
      assert.equal(await visible('#works [data-row]'), works.filter(([, item]) => item === route).length, `cases ${route}`);
    }

    // Calculators: results, invalid numbers, values kept in the address and in the other languages.
    await open(`${home}estimate/`);
    same(await byId('render-result').innerText(), t.render);
    same(await byId('generate-result').innerText(), t.generate);
    same(await byId('quota-result').innerText(), t.quota);
    await byId('seconds').fill('12.5'); await byId('fps').fill('30'); await byId('per').fill('7.4');
    same(await byId('render-result').innerText(), t.decimal);
    await byId('inprice').fill('3'); await byId('outprice').fill('15');
    same(await byId('api-result').innerText(), t.cost);
    await byId('rate').fill('0');
    assert.equal(await byId('generate-result').getAttribute('data-invalid'), 'true');
    await byId('rate').fill('0.1'); await byId('takes').fill('10');
    assert.match(plain(await byId('generate-result').innerText()), /300.*30/);
    await p.locator(`.languages a[data-language="${other}"]`).click();
    await p.waitForURL(url => url.pathname === `${base}${other}/estimate/`); await ready();
    same(await byId('render-result').innerText(), expected[other].decimal);

    // The long prompt with four answers in front, copied and saved.
    await open(`${home}handbook/`);
    await p.locator('[data-brief]').first().fill('Test 42');
    await byId('copy').click();
    const copied = await p.evaluate(() => navigator.clipboard.readText()), original = await (await p.request.get(`${origin}${base}${t.prompt}`)).text();
    assert(copied.includes('Test 42') && copied.endsWith(original.trimEnd()) || copied.trimEnd().endsWith(original.trimEnd()), `${locale}: copied prompt`);
    const [download] = await Promise.all([p.waitForEvent('download'), byId('download').click()]);
    assert.equal(download.suggestedFilename(), site[locale].runtime.handbook.fileName);
  }

  // Light mode stays over pages and does not touch the other guides.
  await open(`${base}zh/`);
  assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
  await byId('theme').click();
  await open(`${base}zh/ai/`);
  assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'light');
  await shot('zh-ai-light');
  await byId('theme').click();

  // Phone: the menu opens over the page and leads to a page; tables keep their labels.
  await p.setViewportSize({width: 390, height: 844});
  await open(`${base}fr/ai/`);
  assert.equal(await byId('menu').getAttribute('aria-expanded'), 'false');
  await byId('menu').click();
  assert(await byId('pages').isVisible());
  await shot('fr-menu-390');
  await p.keyboard.press('Escape');
  assert(!await byId('pages').isVisible());
  await byId('menu').click();
  await p.locator('.main-nav a[href$="/estimate/"]').click();
  await p.waitForURL(url => url.pathname === `${base}fr/estimate/`);
  for (const [width, height] of [[320, 640], [768, 1024], [1506, 945], [1920, 1080]]) {
    await p.setViewportSize({width, height});
    for (const slug of slugs) { await open(`${base}fr/${slug}`); assert(await overflow() < 2, `fr/${slug} overflows at ${width}`); }
  }

  // Without scripts everything that can be read is there.
  const quiet = await browser.newContext({javaScriptEnabled: false, viewport: {width: 1280, height: 900}}), q = await quiet.newPage();
  await q.goto(`${origin}${base}en/styles/`);
  assert(await q.locator('#noir .detail').isVisible() && !await q.locator('.filters').isVisible());
  await q.goto(`${origin}${base}en/`);
  assert(await q.locator('.stage-words li').last().isVisible() && await q.locator('.main-nav a').first().isVisible());
  if (out) await q.screenshot({path: `${out}/no-script.png`, fullPage: true});

  assert.deepEqual(errors, []);
  console.log(`PASS ${slugs.length * locales.length} pages in three languages at 1280 and 390, French at 320, 768, 1506 and 1920; film window, passes, ${styles.length} styles with filters and window, wipes, copying, tools, cases, calculators, prompt, themes, menu, old addresses, no scripts.`);
} finally {
  await browser.close();
  server?.close();
}
