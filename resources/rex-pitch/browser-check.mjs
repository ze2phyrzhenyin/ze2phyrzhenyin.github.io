// Browser checks for /guides/rex-pitch/ (collection and deck pages) in Chinese, English and French, at 360 px and 1440 px, light and dark.
//   GUIDE_PLAYWRIGHT_MODULE=<playwright module> node resources/rex-pitch/browser-check.mjs
// Serves public/ on a free local port unless GUIDE_URL names a running site. GUIDE_ARTIFACTS=<folder> keeps screenshots.
// The repository has no Playwright of its own. On the Mac, point GUIDE_PLAYWRIGHT_MODULE at a small module that re-exports an
// installed Playwright's `chromium` with `executablePath` set to the cached headless Chromium, because the Chromium build a
// project's Playwright asks for is often not the one in ~/Library/Caches/ms-playwright (see /guides/deck-methods/ notes).
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdir, readFile, stat} from 'node:fs/promises';
import {extname, join, normalize} from 'node:path';
import {fileURLToPath} from 'node:url';
import {base, hreflang, links, locales} from './content.mjs';
import {decks, ui} from './collection.mjs';
import {fileHref, newestFile, newestRelease, pageHref, playerSrc, readChineseDraft, readScript} from './build.mjs';
const {chromium} = await import(process.env.GUIDE_PLAYWRIGHT_MODULE || 'playwright');

const publicRoot = fileURLToPath(new URL('../../public', import.meta.url));
const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation'};
// Byte ranges, as nginx serves them, so that <video> can load.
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
    const headers = {'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store', 'accept-ranges': 'bytes'};
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '');
    if (range) {
      const start = range[1] ? Number(range[1]) : body.length - Number(range[2]), end = range[1] && range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
      response.writeHead(206, {...headers, 'content-range': `bytes ${start}-${end}/${body.length}`, 'content-length': end - start + 1});
      response.end(request.method === 'HEAD' ? undefined : body.subarray(start, end + 1));
      return;
    }
    response.writeHead(200, {...headers, 'content-length': body.length});
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch { response.writeHead(404, {'content-type': 'text/plain'}); response.end('not found'); }
});
if (server) await new Promise(done => server.listen(0, '127.0.0.1', done));
const origin = process.env.GUIDE_URL || `http://127.0.0.1:${server.address().port}`;
const out = process.env.GUIDE_ARTIFACTS;
if (out) await mkdir(out, {recursive: true});

const [pitch, aiMethods] = decks;
const script = await readScript(), draft = await readChineseDraft();
const clicks = script.flatMap(slide => slide.lines).filter(line => line.click).length;
const slideCount = newestRelease(pitch).slides;
const allFiles = deck => deck.releases.flatMap(release => Object.values(release.files || {}).flat().map(item => ({href: fileHref(deck, item.file), name: item.name || item.file})));
const sizes = [{width: 360, height: 780}, {width: 1440, height: 900}];
const labels = {zh: {dark: '深色', light: '浅色'}, en: {dark: 'Dark', light: 'Light'}, fr: {dark: 'Sombre', light: 'Clair'}};
const report = [];
const served = new Set();
const browser = await chromium.launch({headless: true});

// Checks shared by every page: no sideways scroll, robots, font, language links, alternates, canonical, return link.
async function common(page, where, locale, path, back) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert(overflow <= 0, `${where}: horizontal page scroll ${overflow} px`);
  assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex,follow', `${where}: robots`);
  assert(await page.evaluate(() => document.fonts.check('800 40px Archivo')), `${where}: the self-hosted font is loaded`);
  const switcher = await page.locator('.languages a').evaluateAll(items => items.map(item => ({lang: item.dataset.language, href: item.getAttribute('href'), current: item.getAttribute('aria-current')})));
  assert.deepEqual(switcher, locales.map(other => ({lang: other, href: `${base}${other}/${path}`, current: other === locale ? 'page' : null})), `${where}: language links`);
  for (const other of locales) assert.equal(await page.locator(`link[rel="alternate"][hreflang="${hreflang[other]}"]`).getAttribute('href'), `https://zhaoyang.fr${base}${other}/${path}`, `${where}: ${other} alternate`);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `https://zhaoyang.fr${base}${locale}/${path}`, `${where}: canonical`);
  assert.equal(await page.locator('.topbar > a').first().getAttribute('href'), back, `${where}: return link`);
}
// Every download is a file on disk, served whole, saved under the owner's file name.
async function downloads(page, where, deck) {
  const found = await page.locator('a[download]').evaluateAll(items => items.map(item => ({href: item.getAttribute('href'), name: item.getAttribute('download')})));
  const expected = allFiles(deck);
  for (const item of found) assert(expected.some(file => file.href === item.href && file.name === item.name), `${where}: download ${item.href} as ${item.name}`);
  assert.deepEqual([...new Set(found.filter(item => !item.href.includes('#')).map(item => item.href))].sort(), [...new Set(expected.map(item => item.href))].sort(), `${where}: every file is offered`);
  for (const {href} of expected) {
    if (served.has(href)) continue;
    const response = await page.request.get(origin + href);
    assert.equal(response.status(), 200, href);
    if (!process.env.GUIDE_URL) assert.equal((await response.body()).length, (await stat(join(publicRoot, href))).size, `${href} served whole`);
    served.add(href);
  }
}
// The player in its frame: 16:9 plus its 34 px bar; the deckkit stage fills the frame's width.
async function playerBox(page, where, viewport) {
  const box = await page.locator('#player').boundingBox();
  assert(Math.abs(box.height - (box.width * 9 / 16 + 34)) < 1.5, `${where}: player ${box.width} x ${box.height}`);
  assert(box.x >= 0 && box.x + box.width <= viewport.width + 0.5, `${where}: player outside the page`);
  await page.waitForFunction(() => { try { return !!document.getElementById('player').contentDocument.getElementById('clock'); } catch { return false; } });
  const stage = await page.evaluate(() => { const item = document.getElementById('player').contentDocument.getElementById('stage').getBoundingClientRect(); return [item.width, item.height]; });
  assert(Math.abs(stage[0] - box.width) < 1.5 && Math.abs(stage[1] + 34 - box.height) < 1.5, `${where}: player stage ${stage} in frame ${box.width} x ${box.height}`);
  // The cover sits exactly on the stage, above the player's bar.
  const poster = await page.locator('.poster').boundingBox();
  assert(poster && Math.abs(poster.width - box.width) < 1.5 && Math.abs(poster.height - (box.height - 34)) < 1.5 && Math.abs(poster.y - box.y) < 1.5, `${where}: cover on the player`);
}
const clock = page => page.evaluate(() => document.getElementById('player').contentDocument.getElementById('clock').textContent);

try {
  for (const locale of locales) for (const viewport of sizes) for (const scheme of ['light', 'dark']) {
    const where = `${locale} ${viewport.width} ${scheme}`;
    const context = await browser.newContext({viewport, colorScheme: scheme, deviceScaleFactor: 1});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    page.on('request', request => { if (!request.url().startsWith(origin) && !request.url().startsWith('data:')) errors.push(`third-party request ${request.url()}`); });
    const shot = async name => { if (out) { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({path: `${out}/${name}-${locale}-${viewport.width}-${scheme}.png`, fullPage: true}); } };

    // ---------- collection ----------
    await page.goto(`${origin}${pageHref(locale)}`, {waitUntil: 'load'});
    assert.equal(await page.locator('html').getAttribute('data-theme'), scheme, `${where}: theme follows the device`);
    await common(page, `${where} collection`, locale, '', `/guides/${locale}/`);
    assert.equal(await page.locator('h1').textContent(), ui[locale].title, `${where}: collection title`);
    assert.deepEqual(await page.locator('.talk').evaluateAll(items => items.map(item => item.getAttribute('href'))), decks.map(deck => pageHref(locale, deck)), `${where}: one cover per deck`);
    assert.deepEqual(await page.locator('.talk h2').allTextContents(), decks.map(deck => deck.title[locale].replaceAll("'", '’')), `${where}: deck titles`);
    await page.waitForFunction(() => [...document.querySelectorAll('.talk img')].every(item => item.complete && item.naturalWidth > 0), null, {timeout: 4000})
      .catch(() => { throw new Error(`${where}: a cover does not load`); });
    if (viewport.width >= 900) {
      const [first, second] = await page.locator('.cover').evaluateAll(items => items.map(item => item.getBoundingClientRect().toJSON()));
      assert(Math.abs(first.top - second.top) < 1 && first.right < second.left, `${where}: covers side by side`);
      // A pointer resting on a cover plays the deck's first slide once.
      if (scheme === 'light') {
        await page.locator('.talk').nth(1).hover();
        await page.waitForFunction(() => { const item = document.querySelectorAll('.talk')[1]; return item.classList.contains('playing') && item.querySelector('video').getAttribute('src'); }, null, {timeout: 3000})
          .catch(() => { throw new Error(`${where}: no preview on hover`); });
        await page.mouse.move(2, 2);
        await page.waitForFunction(() => !document.querySelectorAll('.talk')[1].classList.contains('playing'), null, {timeout: 2000});
      }
    }
    await shot('collection');

    // ---------- REX pitch ----------
    const pitchUrl = `${origin}${pageHref(locale, pitch)}`;
    await page.goto(pitchUrl, {waitUntil: 'load'});
    await common(page, `${where} pitch`, locale, 'pitch/', pageHref(locale));
    const expected = ['deck', 'stage', 'downloads', 'script', 'full', ...(locale === 'en' ? [] : ['aid']), 'sources'];
    assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('main > section')].map(item => item.id)), expected, `${where}: pitch sections`);
    const player = playerSrc(pitch, 'en');
    assert.equal(await page.locator('#player').getAttribute('src'), player, `${where}: player address`);
    assert.equal(await page.locator('.newtab').getAttribute('href'), player);
    assert.equal(await page.locator('.deck-languages').count(), 0, `${where}: one slide language, no switch`);
    await playerBox(page, `${where} pitch`, viewport);
    assert(await page.locator('#fullscreen').isVisible(), `${where}: full screen button`);
    await downloads(page, `${where} pitch`, pitch);
    assert.equal(await page.locator('.release').count(), pitch.releases.length, `${where}: one block per version`);
    // Script: the English lines exactly as in SCRIPT-FINAL.md, one marker per click, every picture loaded.
    assert.equal(await page.locator('.slide').count(), slideCount, `${where}: slides`);
    const lines = await page.locator('.slide').evaluateAll(items => items.map(item => [...item.querySelectorAll('.line')].map(line => ({click: !!line.querySelector('.click'), text: [...line.childNodes].filter(node => node.nodeType === 3).map(node => node.textContent).join('')}))));
    assert.deepEqual(lines, script.map(slide => slide.lines), `${where}: script lines differ from SCRIPT-FINAL.md`);
    assert.equal(await page.locator('.slide .click').count(), clicks, `${where}: click markers`);
    for (let index = 0; index < slideCount; index++) {
      await page.locator('.slide img').nth(index).scrollIntoViewIfNeeded();
      await page.waitForFunction(i => { const item = document.querySelectorAll('.slide img')[i]; return item.complete && item.naturalWidth > 0; }, index, {timeout: 4000})
        .catch(() => { throw new Error(`${where}: slide picture ${index + 1} does not load`); });
    }
    const layout = await page.locator('.slide').first().evaluate(item => { const pic = item.querySelector('img').getBoundingClientRect(), text = item.querySelector('.lines').getBoundingClientRect(); return {picRight: pic.right, picBottom: pic.bottom, textLeft: text.left, textTop: text.top}; });
    if (viewport.width < 900) assert(layout.picBottom <= layout.textTop + 0.5, `${where}: the picture must sit above the lines`);
    else assert(layout.picRight <= layout.textLeft + 0.5, `${where}: the picture must sit beside the lines`);
    if (locale === 'zh') assert.deepEqual(await page.locator('#aid .draft p').evaluateAll(items => items.map(item => item.textContent)), draft.map(line => line.replace(/\*\*/g, '')), `${where}: Chinese draft`);
    if (locale === 'fr') assert.equal(await page.locator('#aid .translation li').count(), slideCount, `${where}: translation`);
    const outside = await page.locator('a[href^="http"]').evaluateAll(items => items.map(item => ({href: item.getAttribute('href'), rel: item.rel, target: item.target})));
    assert.deepEqual([...new Set(outside.map(item => item.href))], Object.values(links), `${where}: external links`);
    for (const item of outside) assert(item.rel.split(' ').includes('noopener') && item.target === '_blank', `${where}: ${item.href} needs rel="noopener"`);
    assert(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${where}: horizontal page scroll after loading the pictures`);

    if (scheme === 'light') {
      // A click on the cover starts the deck and removes the cover.
      await page.goto(pitchUrl, {waitUntil: 'load'});
      await page.waitForFunction(() => { try { return !!document.getElementById('player').contentWindow.__deck; } catch { return false; } });
      const before = await clock(page);
      await page.locator('.poster').click();
      assert(await page.locator('.poster').isHidden(), `${where}: the cover stays on the player after a click`);
      await page.waitForFunction(text => document.getElementById('player').contentDocument.getElementById('clock').textContent !== text, before, {timeout: 4000})
        .catch(() => { throw new Error(`${where}: a click on the cover does not start the deck`); });

      // Full screen: the frame fills the screen and takes the keyboard; keys pressed on the page are passed on; leaving gives focus back.
      await page.goto(pitchUrl, {waitUntil: 'load'});
      await page.waitForFunction(() => { try { return !!document.getElementById('player').contentDocument.getElementById('clock'); } catch { return false; } });
      await page.locator('#fullscreen').click();
      await page.waitForFunction(() => document.fullscreenElement === document.getElementById('player'), null, {timeout: 3000}).catch(() => { throw new Error(`${where}: the player does not go full screen`); });
      await page.waitForFunction(() => document.activeElement === document.getElementById('player'), null, {timeout: 2000}).catch(() => { throw new Error(`${where}: the player does not take the keyboard in full screen`); });
      assert(await page.locator('.poster').isHidden(), `${where}: the cover stays after full screen`);
      const filled = await page.evaluate(() => { const item = document.getElementById('player').getBoundingClientRect(); return [item.width, item.height, innerWidth, innerHeight]; });
      assert(filled[0] === filled[2] && filled[1] === filled[3], `${where}: full-screen frame ${filled}`);
      const still = await clock(page);
      await page.evaluate(() => document.activeElement.blur());
      await page.keyboard.press('Space');
      await page.waitForFunction(text => document.getElementById('player').contentDocument.getElementById('clock').textContent !== text, still, {timeout: 4000})
        .catch(() => { throw new Error(`${where}: Space pressed on the page in full screen does not reach the player`); });
      await page.evaluate(() => document.exitFullscreen());
      await page.waitForFunction(() => !document.fullscreenElement && document.activeElement === document.getElementById('fullscreen'), null, {timeout: 3000}).catch(() => { throw new Error(`${where}: leaving full screen does not return focus to the button`); });

      // Language change keeps the slide being read.
      const other = locales[(locales.indexOf(locale) + 1) % locales.length];
      await page.goto(pitchUrl, {waitUntil: 'load'});
      await page.evaluate(() => document.getElementById('s-7').scrollIntoView({block: 'start', behavior: 'instant'}));
      await page.waitForTimeout(80);
      await page.locator(`.languages a[data-language="${other}"]`).click();
      await page.waitForURL(url => url.pathname === `${base}${other}/pitch/`);
      assert.equal(new URL(page.url()).hash, '#s-7', `${where}: language change from slide 7 lands on ${new URL(page.url()).hash}`);
    }
    await page.goto(pitchUrl, {waitUntil: 'load'});
    await shot('pitch');

    // ---------- AI methods ----------
    const aiUrl = `${origin}${pageHref(locale, aiMethods)}`;
    await page.goto(aiUrl, {waitUntil: 'load'});
    await common(page, `${where} ai-methods`, locale, 'ai-methods/', pageHref(locale));
    assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('main > section')].map(item => item.id)), ['deck', 'stage', 'downloads'], `${where}: ai-methods sections (no script)`);
    const initial = aiMethods.defaultLanguage[locale];
    assert.equal(await page.locator('#player').getAttribute('src'), playerSrc(aiMethods, initial), `${where}: ai-methods player in ${initial}`);
    assert.deepEqual(await page.locator('.deck-languages button').evaluateAll(items => items.map(item => [item.dataset.deckLanguage, item.getAttribute('aria-pressed')])),
      aiMethods.languages.map(lang => [lang, String(lang === initial)]), `${where}: slide language buttons`);
    await playerBox(page, `${where} ai-methods`, viewport);
    await downloads(page, `${where} ai-methods`, aiMethods);
    assert.deepEqual(await page.locator('.row[aria-current="true"]').evaluateAll(items => [...new Set(items.map(item => item.dataset.deckLanguage))]), [initial], `${where}: rows of ${initial} marked`);
    // Spanish: the player, the cover, the files named in the text, the video button, the rows and the address follow.
    await page.locator('.deck-languages button[data-deck-language="es"]').click();
    assert.equal(await page.locator('#player').getAttribute('src'), playerSrc(aiMethods, 'es'), `${where}: player in Spanish`);
    assert.equal(await page.locator('.newtab').getAttribute('href'), playerSrc(aiMethods, 'es'));
    assert(new URL(page.url()).searchParams.get('deck') === 'es', `${where}: ?deck=es in the address`);
    assert(await page.locator('.poster').isVisible() && (await page.locator('.poster img').getAttribute('src')).endsWith(aiMethods.cover.es), `${where}: Spanish cover on the player`);
    for (const kind of ['animated', 'compat', 'video']) {
      const file = newestFile(aiMethods, 'es', kind);
      assert.deepEqual(await page.locator(`a[data-kind="${kind}"]`).evaluateAll(items => items.map(item => [item.getAttribute('href'), item.getAttribute('download'), item.textContent])),
        [[file.href, file.name, file.name]], `${where}: ${kind} link in Spanish`);
    }
    assert.equal(await page.locator('[data-current-video]').getAttribute('href'), newestFile(aiMethods, 'es', 'video').href, `${where}: video button in Spanish`);
    assert(await page.locator('.row[aria-current="true"]').evaluateAll(items => items.length === 2 && items.every(item => item.dataset.deckLanguage === 'es')), `${where}: Spanish rows marked`);
    await page.waitForFunction(() => { try { return !!document.getElementById('player').contentDocument.getElementById('clock') && document.getElementById('player').contentDocument.documentElement.lang.startsWith('es'); } catch { return false; } }, null, {timeout: 6000})
      .catch(() => { throw new Error(`${where}: the Spanish player does not load`); });
    // The video window: opens on the current language's MP4, closes, gives the focus back.
    await page.locator('[data-current-video]').click();
    assert(await page.locator('#video-dialog').evaluate(item => item.open), `${where}: video window`);
    assert.equal(await page.locator('#video-dialog video').getAttribute('src'), newestFile(aiMethods, 'es', 'video').href, `${where}: Spanish video in the window`);
    if (await page.evaluate(() => document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028"'))) {
      await page.waitForFunction(() => document.querySelector('#video-dialog video').readyState >= 1, null, {timeout: 5000}).catch(() => { throw new Error(`${where}: the video does not load`); });
    }
    await page.locator('.dialog-close').click();
    assert(!(await page.locator('#video-dialog').evaluate(item => item.open)), `${where}: video window closes`);
    // The dialog's close event comes a moment later: it stops the video and gives the focus back.
    await page.waitForFunction(() => !document.querySelector('#video-dialog video').getAttribute('src') && document.activeElement && document.activeElement.matches('[data-current-video]'), null, {timeout: 2000})
      .catch(() => { throw new Error(`${where}: closing the video window must stop the video and focus the video button`); });
    // The page language links carry the slide language.
    if (scheme === 'light') {
      const other = locales[(locales.indexOf(locale) + 1) % locales.length];
      await page.evaluate(() => scrollTo(0, 0));
      await page.locator(`.languages a[data-language="${other}"]`).click();
      await page.waitForURL(url => url.pathname === `${base}${other}/ai-methods/`);
      assert.equal(new URL(page.url()).searchParams.get('deck'), 'es', `${where}: slide language kept across page languages`);
      assert.equal(await page.locator('#player').getAttribute('src'), playerSrc(aiMethods, 'es'), `${where}: Spanish player after a language change`);
    }
    // An address with ?deck= opens that language.
    await page.goto(`${aiUrl}?deck=zh`, {waitUntil: 'load'});
    assert.equal(await page.locator('#player').getAttribute('src'), playerSrc(aiMethods, 'zh'), `${where}: ?deck=zh`);
    assert(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${where}: horizontal page scroll on ai-methods`);
    await page.goto(aiUrl, {waitUntil: 'load'});
    await shot('ai-methods');

    // Theme button: label, switch, kept after a reload.
    const opposite = scheme === 'dark' ? 'light' : 'dark';
    assert.equal(await page.locator('#theme-toggle').textContent(), labels[locale][opposite], `${where}: theme label`);
    await page.locator('#theme-toggle').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), opposite);
    await page.goto(`${origin}${pageHref(locale)}`, {waitUntil: 'load'});
    assert.equal(await page.locator('html').getAttribute('data-theme'), opposite, `${where}: theme kept on the collection`);
    await page.locator('#theme-toggle').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), scheme);

    assert.deepEqual(errors, [], `${where}: ${errors.join('; ')}`);
    await context.close();
    report.push(where);
  }

  // Without scripts: pages read in full; the player is in the frame without its cover; no full screen button, no slide language switch.
  {
    const context = await browser.newContext({viewport: sizes[0], javaScriptEnabled: false});
    const page = await context.newPage();
    await page.goto(`${origin}${pageHref('fr')}`, {waitUntil: 'load'});
    assert.equal(await page.locator('.talk').count(), decks.length, 'no scripts: covers');
    await page.goto(`${origin}${pageHref('fr', pitch)}`, {waitUntil: 'load'});
    assert.equal(await page.locator('#fullscreen:visible').count(), 0);
    assert.equal(await page.locator('.poster:visible').count(), 0, 'no scripts: no cover over the player');
    assert.equal(await page.locator('.newtab').isVisible(), true);
    assert.equal(await page.locator('.slide').count(), slideCount);
    await page.goto(`${origin}${pageHref('zh', aiMethods)}`, {waitUntil: 'load'});
    assert.equal(await page.locator('.deck-languages:visible').count(), 0, 'no scripts: no slide language switch');
    assert.equal(await page.locator('.row').count(), Object.values(aiMethods.releases).reduce((sum, release) => sum + Object.keys(release.files || {}).length, 0), 'no scripts: every row of files');
    await context.close();
  }
  {
    const context = await browser.newContext({viewport: sizes[1]});
    const page = await context.newPage();
    // The player pages stay out of search results.
    for (const deck of decks) for (const lang of deck.languages) {
      await page.goto(`${origin}${playerSrc(deck, lang)}`, {waitUntil: 'load'});
      assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex', `player ${deck.slug} ${lang}: noindex`);
    }
    // The address without a language goes to English or to ?lang=; the pitch's old anchors go on to the pitch page.
    for (const [suffix, target] of [['', 'en/'], ['?lang=zh', 'zh/'], ['?lang=fr#script', 'fr/pitch/#script'], ['en/#s-4', 'en/pitch/#s-4']]) {
      await page.goto(`${origin}${base}${suffix}`, {waitUntil: 'load'});
      await page.waitForURL(`${origin}${base}${target}`);
    }
    // The guides index links to the collection in each language.
    for (const locale of locales) {
      await page.goto(`${origin}/guides/${locale}/`, {waitUntil: 'load'});
      assert.equal(await page.locator(`a.card[href="${base}${locale}/"]`).count(), 1, `guides index ${locale}: card`);
      assert.equal(await page.locator('a.card').count(), Number(await page.locator('.stat strong').first().textContent()), `guides index ${locale}: page count`);
    }
    await context.close();
  }
} finally {
  await browser.close();
  if (server) await new Promise(done => server.close(done));
}
console.log(`PASS ${report.length} runs (${locales.join(', ')} × 360 and 1440 px × light and dark): collection with ${decks.length} covers and hover preview; pitch page (player and cover, full screen, ${slideCount} slides with the script as written and ${clicks} click markers, reading aids, sources); ai-methods page (slide language switch for player, cover, files, video and address; video window); ${served.size} downloads served whole under the owner's names; language links, alternates, theme; no console errors or third-party requests; no scripts; players noindex; entry and old-anchor redirects; guides index cards.`);
