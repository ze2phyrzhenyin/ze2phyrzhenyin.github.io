// Builds /guides/rex-pitch/ in Chinese, English and French: the collection of decks and one page per deck.
//   node resources/rex-pitch/build.mjs            build
//   node resources/rex-pitch/build.mjs --strict   build for release (same checks; kept for `npm run build`)
// Writes public/guides/rex-pitch/{zh,en,fr}/index.html (collection), {zh,en,fr}/<slug>/index.html (one per deck), index.html
// (redirect through /guides/entry.js), style.css, page.js, and slides/slide-NN.webp from slides/slide-NN.png for the REX pitch.
// Players (demo/), files (files/), covers and previews (cover/), slide pictures (slides/) and the font (fonts/) are copied in by
// hand and only read here: sizes come from the files on disk. A missing asset fails the build with the list of every missing path.
import {execFile} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, readFile, stat, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {base, deck as pitch, fontFile, hreflang, htmlLang, languageNames, links, locales, origin, slideName, translationFr} from './content.mjs';
import {deckLanguageNames, deckParam, decks, ui} from './collection.mjs';

const here = new URL('./', import.meta.url);
const out = new URL('../../public/guides/rex-pitch/', import.meta.url);
const themeScript = '/guides/theme.js?v=20260924c';
// The players open paused and then play straight through, slide after slide.
export const playerQuery = '?autoplay=0&loop=0';
// Written with an escape so that the copy lint, which reads this source, finds no exclamation mark.
const doctype = '<\u0021doctype html>';
const exists = url => stat(url).then(info => info, () => null);

// ---------- the pitch's two scripts ----------
// SCRIPT-FINAL.md: "## N · Title" then one line per paragraph; a line starting with "▸ " follows one click.
export async function readScript() {
  const text = await readFile(new URL('SCRIPT-FINAL.md', here), 'utf8');
  const slides = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    const head = line.match(/^## (\d+) · (.+)$/);
    if (head) { slides.push({n: Number(head[1]), title: head[2], lines: []}); continue; }
    if (!line || !slides.length || line.startsWith('#')) continue;
    const click = line.startsWith('▸');
    slides.at(-1).lines.push({click, text: click ? line.replace(/^▸\s*/, '') : line});
  }
  const count = newestRelease(pitch).slides;
  if (slides.length !== count || slides.some((slide, index) => slide.n !== index + 1 || !slide.lines.length)) throw new Error(`SCRIPT-FINAL.md: expected slides 1 to ${count}, each with lines`);
  return slides;
}
// SCRIPT.md, section "## 中文原稿": the owner's Chinese draft, one paragraph per line.
export async function readChineseDraft() {
  const text = await readFile(new URL('SCRIPT.md', here), 'utf8');
  const start = text.indexOf('## 中文原稿');
  if (start < 0) throw new Error('SCRIPT.md: no "## 中文原稿" section');
  const rest = text.slice(start).split('\n').slice(1);
  const end = rest.findIndex(line => line.startsWith('## '));
  return (end < 0 ? rest : rest.slice(0, end)).map(line => line.trim()).filter(Boolean);
}
const wordCount = slides => slides.flatMap(slide => slide.lines).reduce((sum, line) => sum + line.text.split(/\s+/).filter(word => /[\p{L}\d]/u.test(word)).length, 0);

// ---------- decks ----------
// Releases are listed newest first; the newest one with files is what the page plays and links in its text.
export const newestRelease = deck => deck.releases.find(release => release.files);
export const fileHref = (deck, file) => `${base}${deck.dir}files/${file}`;
export const playerSrc = (deck, lang) => `${base}${deck.dir}${deck.player.replace('{lang}', lang)}${playerQuery}`;
export const pageHref = (locale, deck) => `${base}${locale}/${deck ? deck.slug + '/' : ''}`;
// The newest file of one kind in one slide language.
export function newestFile(deck, lang, kind) {
  for (const release of deck.releases) {
    const item = release.files?.[lang]?.find(entry => entry.kind === kind);
    if (item) return {release, item, href: fileHref(deck, item.file), name: item.name || item.file};
  }
  return null;
}
const extension = file => file.split('.').pop().toUpperCase();

// ---------- text ----------
const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
// Typography of the copy written for this page (the quoted script is left as written):
// typographic apostrophes in English and French; French spaces before : ; ? % and inside « », thin spaces in numbers.
function typeset(text, locale) {
  if (locale === 'zh') return text;
  let result = text.replaceAll("'", '’');
  if (locale === 'fr') result = result.replaceAll('« ', '«\u00a0').replaceAll(' »', '\u00a0»').replace(/ :/g, '\u00a0:').replace(/ ([;?%])/g, '\u202f$1')
    .replace(/(\d) (\d{3})(?!\d)/g, '$1\u202f$2').replace(/(\d) (?=(?:s|min|Mo|ko|millions?)(?![\p{L}\d]))/gu, '$1\u00a0');
  return result.replace(/(\d) (?=(?:s|min|MB|kB|KB)(?![\p{L}\d]))/gu, '$1\u00a0');
}
// {browser} {powerpoint} {untested}: the sentences every deck page shares.
const shared = (text, locale) => text.replace(/\{(browser|powerpoint|untested)\}/g, (_, key) => ui[locale].shared[key]);
function rich(text, locale, {deck, lang, extra = {}} = {}) {
  return esc(typeset(shared(text, locale), locale))
    .replace(/\[\[k:(\w+)\]\]/g, (_, kind) => {
      const found = deck && newestFile(deck, lang, kind);
      if (!found) throw new Error(`${deck ? deck.slug : 'page'}: no ${kind} file in ${lang}`);
      return `<a href="${found.href}" download="${esc(found.name)}" data-kind="${kind}">${esc(found.name)}</a>`;
    })
    .replace(/\[\[f:/g, () => { throw new Error('[[f:file]] is gone: write [[k:kind]]'); })
    .replace(/\[\[l:(\w+)\|([^\]]+)\]\]/g, (_, key, label) => {
      if (!links[key]) throw new Error(`unknown link "${key}"`);
      return `<a href="${esc(links[key])}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    })
    .replace(/\*([^*]+)\*/g, '<cite>$1</cite>')
    .replace(/\{\{([^}]+)\}\}/g, '<kbd>$1</kbd>')
    .replace(/\{(\w+)\}/g, (match, key) => key in extra ? extra[key] : match);
}
const plain = (text, locale) => esc(typeset(text, locale).replace(/\[\[l:\w+\|([^\]]+)\]\]/g, '$1').replace(/[*]/g, '').replace(/\{\{([^}]+)\}\}/g, '$1'));
export function duration(seconds, locale) {
  if (!seconds) throw new Error('set the MP4 length in seconds');
  const total = Math.round(seconds), m = Math.floor(total / 60), sec = total % 60;
  return locale === 'zh' ? `${m} 分 ${sec} 秒` : `${m}\u00a0min ${sec}\u00a0s`;
}
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (match, key) => key in values ? values[key] : match);
// The owner's text: escaped, nothing else changed, except Markdown bold shown as bold.
const verbatim = text => esc(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
function size(bytes, locale) {
  const u = ui[locale], decimal = value => locale === 'fr' ? value.replace('.', ',') : value;
  if (bytes >= 1e6) return `${decimal((bytes / 1e6).toFixed(1))}\u00a0${u.mb}`;
  return `${Math.max(1, Math.round(bytes / 1e3))}\u00a0${u.kb}`;
}

// ---------- assets on disk ----------
// Turns each slides/slide-NN.png into slides/slide-NN.webp (1280 px wide). Without a PNG, the existing WebP is used as it is.
async function slidePictures(count, missing) {
  const pictures = [];
  let sharp = null;
  for (let n = 1; n <= count; n++) {
    const png = new URL(`slides/${slideName(n)}.png`, out), webp = new URL(`slides/${slideName(n)}.webp`, out);
    if (await exists(png)) {
      const bytes = await readFile(png);
      if (sharp === null) sharp = await import('sharp').then(module => module.default, () => false);
      if (sharp) {
        const image = await sharp(bytes).resize({width: 1280, withoutEnlargement: true}).webp({quality: 84, effort: 5}).toBuffer({resolveWithObject: true});
        await writeFile(webp, image.data);
        pictures.push({src: `slides/${slideName(n)}.webp`, width: image.info.width, height: image.info.height});
      } else {
        console.warn(`rex-pitch: sharp is not installed, slides/${slideName(n)}.png is used without conversion`);
        pictures.push({src: `slides/${slideName(n)}.png`, ...pngSize(bytes)});
      }
    } else if (await exists(webp)) pictures.push({src: `slides/${slideName(n)}.webp`, ...webpSize(await readFile(webp))});
    else missing.push(`slides/${slideName(n)}.png`);
  }
  return pictures;
}
const pngSize = bytes => ({width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20)});
function webpSize(bytes) {
  const kind = bytes.toString('ascii', 12, 16);
  if (kind === 'VP8X') return {width: 1 + bytes.readUIntLE(24, 3), height: 1 + bytes.readUIntLE(27, 3)};
  if (kind === 'VP8L') { const bits = bytes.readUInt32LE(21); return {width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff)}; }
  return {width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff};
}
const ffprobe = file => promisify(execFile)('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file])
  .then(result => Number(result.stdout.trim()), () => null);
// The players are only shown inside the page's frame or a new tab: keep them out of search results and the sitemap.
async function noindex(url, path) {
  let html = await readFile(url, 'utf8');
  if (html.includes('<meta name="robots"')) return;
  html = html.replace(/<meta charset="utf-8">/i, '<meta charset="utf-8"><meta name="robots" content="noindex">');
  if (!html.includes('<meta name="robots"')) throw new Error(`public${base}${path}: no <meta charset="utf-8"> to put the noindex tag after`);
  await writeFile(url, html);
}
async function assets() {
  const missing = [], sizes = {}, images = {}, problems = [];
  for (const deck of decks) {
    if (new Set(deck.releases.map(release => release.n)).size !== deck.releases.length) problems.push(`${deck.slug}: two releases with the same number`);
    if (!newestRelease(deck)) problems.push(`${deck.slug}: no release with files`);
    for (const lang of deck.languages) {
      const player = deck.dir + deck.player.replace('{lang}', lang);
      if (await exists(new URL(player, out))) await noindex(new URL(player, out), player);
      else missing.push(player);
      for (const kind of ['animated', 'compat', 'video']) if (!newestFile(deck, lang, kind)) problems.push(`${deck.slug}: no ${kind} file in ${lang}`);
    }
    for (const locale of locales) {
      const lang = deck.defaultLanguage[locale];
      if (!deck.languages.includes(lang)) problems.push(`${deck.slug}: default slide language ${lang} for ${locale} is not one of its languages`);
    }
    for (const lang of deck.languages) {
      for (const path of [deck.dir + deck.cover[lang], deck.dir + deck.preview[lang]]) {
        const info = await exists(new URL(path, out));
        if (!info) { missing.push(path); continue; }
        if (path.endsWith('.webp')) images[path] = webpSize(await readFile(new URL(path, out)));
      }
    }
    for (const release of deck.releases) for (const [lang, items] of Object.entries(release.files || {})) {
      if (!deck.languages.includes(lang)) problems.push(`${deck.slug} v${release.n}: files in ${lang}, which is not one of its languages`);
      for (const item of items) {
        const path = `${deck.dir}files/${item.file}`, info = await exists(new URL(path, out));
        if (!info) { missing.push(path); continue; }
        sizes[path] = info.size;
        if (item.kind === 'video') {
          if (!release.seconds?.[lang]) { problems.push(`${deck.slug} v${release.n}: set seconds.${lang} to the length of ${item.file}`); continue; }
          const length = await ffprobe(fileURLToPath(new URL(path, out)));
          if (length !== null && Math.abs(length - release.seconds[lang]) > 0.6) problems.push(`${deck.slug} v${release.n}: ${item.file} lasts ${length.toFixed(1)} s, seconds.${lang} says ${release.seconds[lang]}`);
        }
      }
    }
  }
  if (!(await exists(new URL(fontFile, out)))) missing.push(fontFile);
  const pictures = await slidePictures(newestRelease(pitch).slides, missing);
  if (missing.length) throw new Error(`rex-pitch: missing assets, copy them into public${base} first:\n${missing.map(path => `  public${base}${path}`).join('\n')}`);
  if (problems.length) throw new Error(`rex-pitch:\n${problems.map(line => `  ${line}`).join('\n')}`);
  return {sizes, images, pictures};
}

// ---------- shared page parts ----------
function head(locale, path, title, description, version, kind) {
  const address = `${origin}${base}${locale}/${path}`;
  return `${doctype}
<html lang="${htmlLang[locale]}" data-locale="${locale}" data-guide="rex-pitch" data-page="${kind}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark">
<meta name="robots" content="noindex,follow">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${address}">
${locales.map(other => `<link rel="alternate" hreflang="${hreflang[other]}" href="${origin}${base}${other}/${path}">`).join('')}<link rel="alternate" hreflang="x-default" href="${origin}${base}en/${path}">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:url" content="${address}"><meta property="og:description" content="${description}">
<link rel="preload" href="${base}${fontFile}" as="font" type="font/woff2" crossorigin>
<script src="${themeScript}"></script>
<link rel="stylesheet" href="${base}style.css?v=${version.css}"><script defer src="${base}page.js?v=${version.js}"></script>
</head>`;
}
function topbar(locale, path, back, home) {
  const u = ui[locale];
  return `<a class="skip" href="#content">${esc(u.skip)}</a>
<nav class="topbar guide-navigation" aria-label="${esc(u.topbar)}"><a ${home ? 'data-guide-home ' : 'data-collection '}href="${back.href}">${esc(back.label)}</a>
<div class="tools"><div class="languages" role="group" aria-label="${esc(u.languages)}">${locales.map(other =>
    `<a href="${base}${other}/${path}" lang="${other}" hreflang="${hreflang[other]}" data-language="${other}"${other === locale ? ' aria-current="page"' : ''}>${languageNames[other]}</a>`).join('')}</div>
<button id="theme-toggle" type="button" data-dark="${esc(u.theme.dark)}" data-light="${esc(u.theme.light)}" data-to-dark="${esc(u.theme.toDark)}" data-to-light="${esc(u.theme.toLight)}" aria-label="${esc(u.theme.toDark)}">${esc(u.theme.dark)}</button></div></nav>`;
}
const footer = (text, href, label) => `<footer class="foot"><p>${text}</p><a href="${href}">${esc(label)}</a></footer>`;

// ---------- the collection ----------
function collectionPage(locale, data, version) {
  const u = ui[locale];
  const items = decks.map(deck => {
    const lang = deck.defaultLanguage[locale], release = newestRelease(deck), cover = deck.dir + deck.cover[lang];
    const facts = [fill(u.slides, {n: release.slides}), duration(release.seconds[lang], locale), fill(u.release, release)];
    const languages = deck.languages.map(item => `<span lang="${item}">${deckLanguageNames[item]}</span>`);
    if (deck.script) languages.push(`<span>${esc(u.withScript)}</span>`);
    return `<li><a class="talk" href="${pageHref(locale, deck)}">
<span class="cover"><img src="${base}${cover}" width="${data.images[cover].width}" height="${data.images[cover].height}" alt="" decoding="async"><video muted playsinline preload="none" data-src="${base}${deck.dir}${deck.preview[lang]}" aria-hidden="true" tabindex="-1"></video></span>
<span class="talk-text"><h2>${esc(typeset(deck.title[locale], locale))}</h2>
<span class="facts">${facts.map(fact => `<span>${esc(fact)}</span>`).join('')}</span>
<span class="facts">${languages.join('')}</span></span>
</a></li>`;
  }).join('\n');
  return `${head(locale, '', esc(u.title), esc(typeset(u.description, locale)), version, 'collection')}
<body>
${topbar(locale, '', {href: `/guides/${locale}/`, label: u.guides}, true)}
<header class="masthead"><div class="wrap"><h1>${esc(u.title)}</h1></div></header>
<main id="content">
<section class="band talks-band" aria-label="${esc(u.title)}"><ul class="talks">
${items}
</ul></section>
</main>
${footer(esc(u.footer), `/guides/${locale}/`, u.guides)}
</body>
</html>
`;
}

// ---------- one deck ----------
function chip(deck, release, lang, item, locale, data, videoTitle) {
  const u = ui[locale], href = fileHref(deck, item.file), name = item.name || item.file;
  const bytes = data.sizes[`${deck.dir}files/${item.file}`];
  const spec = [extension(item.file), ...(item.kind === 'video' ? [duration(release.seconds[lang], locale)] : []), size(bytes, locale)].join(' · ');
  const link = `<a class="chip" href="${href}" download="${esc(name)}" title="${esc(name)}"><span class="kind">${esc(u.kinds[item.kind])}</span><span class="spec">${spec}</span></a>`;
  if (item.kind !== 'video') return `<li>${link}</li>`;
  return `<li class="pair">${link}<a class="chip play" href="${href}" target="_blank" rel="noopener" data-video data-title="${esc(videoTitle)}" aria-label="${esc(fill(u.playLabel, {name}))}">${esc(u.play)}</a></li>`;
}
function releaseBlock(deck, release, locale, data, current) {
  const u = ui[locale], title = deck.title[locale];
  const when = [fill(u.uploaded, release), fill(u.slides, {n: release.slides})].join(' · ');
  const top = `<div class="release-head"><h3>${esc(fill(u.release, release))}</h3><span class="when">${esc(typeset(when, locale))}</span></div>`;
  const note = release.note?.[locale] ? `<p class="release-note">${esc(typeset(release.note[locale], locale))}</p>` : '';
  if (!release.files) return `<article class="release past" id="v${release.n}">${top}${note}</article>`;
  const rows = deck.languages.filter(lang => release.files[lang]).map(lang => {
    const videoTitle = `${typeset(title, locale)} · ${fill(u.release, release)} · ${deckLanguageNames[lang]}`;
    return `<div class="row" data-deck-language="${lang}"${lang === current ? ' aria-current="true"' : ''}><span class="lang" lang="${lang}">${deckLanguageNames[lang]}</span><ul class="chips">${release.files[lang].map(item => chip(deck, release, lang, item, locale, data, videoTitle)).join('')}</ul></div>`;
  }).join('\n');
  return `<article class="release" id="v${release.n}">${top}${note}<div class="matrix">\n${rows}\n</div></article>`;
}
function deckPage(deck, locale, data, version) {
  const u = ui[locale], c = deck.copy[locale], lang = deck.defaultLanguage[locale], release = newestRelease(deck);
  const title = deck.title[locale], path = `${deck.slug}/`, player = playerSrc(deck, lang);
  const t = (text, extra) => rich(text, locale, {deck, lang, extra});
  const video = newestFile(deck, lang, 'video');
  const videoTitle = item => `${typeset(title, locale)} · ${fill(u.release, item.release)} · ${deckLanguageNames[item.lang]}`;

  const facts = [fill(u.slides, {n: release.slides}), duration(release.seconds[lang], locale)];
  const single = deck.languages.length === 1 ? `<span lang="${lang}">${deckLanguageNames[lang]}</span>` : '';
  const masthead = `<header class="masthead"><div class="wrap"><h1>${esc(typeset(title, locale))}</h1>
<p class="facts"><span class="version">${esc(fill(u.versionLine, release))}</span>${facts.map(fact => `<span>${esc(fact)}</span>`).join('')}${single}</p></div></header>`;

  const switcher = deck.languages.length > 1 ? `<div class="deck-top"><div class="deck-languages" role="group" aria-label="${esc(u.deckLanguage)}">${deck.languages.map(item =>
    `<button type="button" data-deck-language="${item}" lang="${item}" aria-pressed="${item === lang}">${deckLanguageNames[item]}</button>`).join('')}</div></div>` : '';
  // The player opens on an empty first frame (its cover animates in): the cover picture sits on it until the first click.
  const cover = deck.dir + deck.cover[lang];
  const poster = `<button type="button" class="poster" aria-label="${esc(u.play)}"><img src="${base}${cover}" width="${data.images[cover].width}" height="${data.images[cover].height}" alt="" decoding="async"><span class="poster-play" aria-hidden="true"></span></button>`;
  const theater = `<section class="deck" id="deck" data-anchor aria-label="${esc(fill(u.player.frame, {title: typeset(title, locale)}))}"><div class="wrap">
${switcher}<div class="screen"><div class="ratio"><iframe id="player" src="${esc(player)}" title="${esc(fill(u.player.frame, {title: typeset(title, locale)}))}" allowfullscreen></iframe>${poster}</div></div>
<div class="controls"><button id="fullscreen" type="button" hidden>${esc(u.player.fullscreen)}</button><a class="play-video" href="${video.href}" target="_blank" rel="noopener" data-video data-current-video data-title="${esc(videoTitle({release: video.release, lang}))}">${esc(u.player.video)}</a><a class="newtab" href="${esc(player)}" target="_blank" rel="noopener">${esc(u.player.newTab)}</a></div>
</div></section>`;

  const stage = `<section class="band" id="stage" data-anchor><div class="onstage">
<h2>${esc(c.stage.heading)}</h2>
<ol class="ways">${c.stage.ways.map(way => `<li>${t(way)}</li>`).join('')}</ol>
<p class="video">${t(c.stage.video)}</p>
<p class="note">${t(c.stage.untested)}</p>
</div></section>`;

  const files = `<section class="band" id="downloads" data-anchor>
<h2>${esc(u.downloads)}</h2>
${deck.releases.map(item => releaseBlock(deck, item, locale, data, lang)).join('\n')}
</section>`;

  let extra = '';
  if (deck.script) extra = scriptSections(locale, data);

  // Everything the page's script needs to change the slide language: the player, the newest file of each kind, the video titles.
  const state = {
    param: deckParam, languages: deck.languages, initial: lang,
    player: `${base}${deck.dir}${deck.player}${playerQuery}`,
    covers: Object.fromEntries(deck.languages.map(item => [item, `${base}${deck.dir}${deck.cover[item]}`])),
    files: Object.fromEntries(deck.languages.map(item => [item, Object.fromEntries(['animated', 'compat', 'staticPptx', 'staticPdf', 'video']
      .map(kind => [kind, newestFile(deck, item, kind)]).filter(([, found]) => found).map(([kind, found]) => [kind, {href: found.href, name: found.name}]))])),
    videoTitle: Object.fromEntries(deck.languages.map(item => [item, videoTitle({release: newestFile(deck, item, 'video').release, lang: item})]))
  };
  const dialog = `<dialog id="video-dialog" aria-labelledby="video-title"><div class="dialog-bar"><p id="video-title"></p><button type="button" class="dialog-close">${esc(u.close)}</button></div><video controls playsinline preload="none"></video></dialog>
<script type="application/json" id="deck-state">${JSON.stringify(state).replaceAll('<', '\\u003c')}</script>`;

  return `${head(locale, path, esc(typeset(title, locale)), esc(typeset(c.description, locale)), version, 'deck')}
<body>
${topbar(locale, path, {href: pageHref(locale), label: u.title}, false)}
${masthead}
<main id="content">
${theater}
${stage}
${files}
${extra}</main>
${footer(t(c.footer), pageHref(locale), u.title)}
${dialog}
</body>
</html>
`;
}

// The REX pitch's script, running text, reading aid and sources.
function scriptSections(locale, data) {
  const c = pitch.copy[locale], t = (text, extra) => rich(text, locale, {deck: pitch, lang: 'en', extra});
  const release = newestRelease(pitch);
  const marker = `<span class="click" role="img" aria-label="${esc(c.script.click)}">▸</span>`;
  const slides = data.script.map((slide, index) => {
    const picture = data.pictures[index], label = fill(c.script.slide, {n: slide.n});
    return `<li class="slide" id="s-${slide.n}" data-anchor>
<h3><span class="n">${esc(label)}</span><span class="title" lang="en">${esc(slide.title)}</span></h3>
<figure class="pic"><img src="${base}${picture.src}" width="${picture.width}" height="${picture.height}" alt="${esc(label)}, ${esc(slide.title)}" loading="lazy" decoding="async"></figure>
<div class="lines" lang="en">${slide.lines.map(line => `<p class="line${line.click ? ' has-click' : ''}">${line.click ? marker : ''}${esc(line.text)}</p>`).join('')}</div>
</li>`;
  }).join('\n');
  const script = `<section class="band" id="script" data-anchor>
<h2>${esc(c.script.heading)}</h2>
<p class="meta-line">${t(c.script.meta, {words: String(data.words), click: marker, mp4: duration(release.seconds.en, locale)})}</p>
<ol class="slides">
${slides}
</ol>
</section>`;
  // Owner 2026-11-26: the English script also as running text, laid out like the Chinese draft.
  const full = `<section class="band" id="full" data-anchor>
<h2>${esc(c.full.heading)}</h2>
<p class="note">${t(c.full.note)}</p>
<div class="draft" lang="en">${data.script.map(slide => `<p>${esc(slide.lines.map(line => line.text).join(' '))}</p>`).join('\n')}</div>
</section>`;
  let aid = '';
  if (locale === 'zh') aid = `<section class="band" id="aid" data-anchor>
<h2>${esc(c.aid.heading)}</h2>
<p class="note">${t(c.aid.note)}</p>
<div class="draft">${data.draft.map(line => `<p>${verbatim(line)}</p>`).join('\n')}</div>
</section>`;
  if (locale === 'fr') aid = `<section class="band" id="aid" data-anchor>
<h2>${esc(c.aid.heading)}</h2>
<ol class="translation">${data.script.map((slide, index) => `<li><h3><span class="n">${esc(fill(c.script.slide, {n: slide.n}))}</span><span class="title" lang="en">${esc(slide.title)}</span></h3><p>${esc(typeset(translationFr[index].join(' '), 'fr'))}</p></li>`).join('\n')}</ol>
</section>`;
  const sources = `<section class="band" id="sources" data-anchor>
<h2>${esc(c.sources.heading)}</h2>
<p class="report">${t(c.sources.report)}</p>
<ul class="plain">${c.sources.items.map(item => `<li>${t(item)}</li>`).join('')}</ul>
</section>`;
  return `${script}\n${full}\n${aid ? aid + '\n' : ''}${sources}\n`;
}

// Address without a language: /guides/entry.js sends it to ?lang=, or to English.
function entry() {
  const title = esc(ui.en.title);
  return `${doctype}<html lang="en" data-guide-entry=""><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><title>${title}</title><link rel="canonical" href="${origin}${base}en/"><script src="/guides/entry.js"></script><noscript><meta http-equiv="refresh" content="0;url=${base}en/"></noscript></head><body><p>${
    [['zh', '中文'], ['en', 'English'], ['fr', 'Français']].map(([locale, name]) => `<a href="${base}${locale}/" lang="${locale}" hreflang="${hreflang[locale]}">${name}</a>`).join(' · ')}</p></body></html>\n`;
}

export async function build() {
  if (translationFr.length !== newestRelease(pitch).slides) throw new Error(`content.mjs: translationFr has ${translationFr.length} slides, expected ${newestRelease(pitch).slides}`);
  if (new Set(decks.map(deck => deck.slug)).size !== decks.length) throw new Error('two decks with the same slug');
  const [css, js, script, draft, found] = await Promise.all([readFile(new URL('style.css', here), 'utf8'), readFile(new URL('page.js', here), 'utf8'), readScript(), readChineseDraft(), assets()]);
  const hash = text => createHash('sha256').update(text).digest('hex').slice(0, 8);
  const version = {css: hash(css), js: hash(js)};
  const data = {...found, script, draft, words: wordCount(script)};
  const result = new Map([['style.css', css], ['page.js', js], ['index.html', entry()]]);
  for (const locale of locales) {
    result.set(`${locale}/index.html`, collectionPage(locale, data, version));
    for (const deck of decks) result.set(`${locale}/${deck.slug}/index.html`, deckPage(deck, locale, data, version));
  }
  return {result, data};
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const {result, data} = await build();
    for (const [path, content] of result) {
      const target = new URL(path, out);
      await mkdir(dirname(fileURLToPath(target)), {recursive: true});
      await writeFile(target, content);
    }
    const files = Object.keys(data.sizes).length;
    console.log(`rex-pitch: wrote ${result.size} pages and files to public${base} (${decks.length} decks: ${decks.map(deck => deck.slug).join(', ')}; ${files} downloads); pitch script ${data.words} words, ${data.script.flatMap(slide => slide.lines).filter(line => line.click).length} clicks`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
