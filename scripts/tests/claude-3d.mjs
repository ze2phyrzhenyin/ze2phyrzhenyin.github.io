// Static checks for the guide to 3D and AI video in Chinese, English and French. No browser needed:
//   node scripts/tests/claude-3d.mjs
// The browser checks are in claude-3d-browser.mjs.
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {tools, cases, wall, styleGroups} from '../../resources/claude-3d/catalog.mjs';

const root = new URL('../../public', import.meta.url).href;
const origin = 'https://zhaoyang.fr';
const base = '/guides/claude-3d/';
const locales = ['zh', 'en', 'fr'];
const hreflang = {zh: 'zh-Hans', en: 'en', fr: 'fr'};
const htmlLang = {zh: 'zh-CN', en: 'en', fr: 'fr'};
const slugs = ['', 'styles/', 'workflow/', '3d/', 'ai/', 'agents/', 'estimate/', 'delivery/', 'tools/', 'cases/', 'handbook/'];
const moved = {'picture/': '3d/', 'hybrid/': 'ai/#control'};
const styles = JSON.parse(await readFile(new URL('../../resources/claude-3d/styles.json', import.meta.url), 'utf8'));
const modules = ['site', ...slugs.map(slug => slug.replace('/', '') || 'home')];
// The only Chinese allowed on English and French pages: the name of the language in the language control, and titles and authors of works.
const allowedChinese = ['中文', '疍家风云', '斩仙台', ...styles.flatMap(style => style.examples.flatMap(example => [example.title, example.author, example.made || '']))].filter(text => text && /[\u3000-\u9fff]/u.test(text)).sort((a, b) => b.length - a.length);
const chinese = /[⺀-⿟　-ヿ㐀-䶿一-鿿豈-﫿＀-￯]/u;
// Units that are written differently in French.
const frenchUnits = {KB: 'ko', GB: 'go', MB: 'mo', GiB: 'gio', KiB: 'kio', fps: 'images', AI: 'ia', Mbps: 'mbit/s'};

const read = path => readFile(new URL(root + path), 'utf8');
const exists = path => access(new URL(root + path)).then(() => true, () => false);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const decode = text => text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&');
const localFile = value => { const path = new URL(value, origin).pathname; return path.endsWith('/') ? path + 'index.html' : path; };

// 1. public/ holds exactly what the generator produces, and the generator gives the same result twice.
const first = (await import('../../resources/claude-3d/build.mjs')).files;
const second = (await import('../../resources/claude-3d/build.mjs?again')).files;
assert.deepEqual([...second], [...first], 'the generator is not deterministic');
for (const [path, content] of first) assert(Buffer.from(content).equals(await readFile(new URL(root + base + path))), `${path} is stale: run node resources/claude-3d/build.mjs`);

function parse(html) {
  const copy = JSON.parse(html.match(/<script type="application\/json" id="guide-copy">(.*?)<\/script>/s)[1]);
  const markup = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, '$1</script>');
  const tagList = [], texts = [];
  for (const [piece] of markup.matchAll(/<[^>]+>|[^<]+/g)) {
    if (!piece.startsWith('<')) { if (piece.trim()) texts.push(decode(piece.trim())); continue; }
    if (piece.startsWith('</') || piece.startsWith('<!')) continue;
    tagList.push(piece);
    for (const name of ['alt', 'aria-label', 'placeholder', 'content', 'data-brief']) {
      const value = attr(piece, name);
      if (value && !(name === 'content' && /^(?:width=|noindex|https:)/.test(value))) texts.push(decode(value));
    }
  }
  const links = tagList.flatMap(tag => ['href', 'src', 'poster'].map(name => attr(tag, name)).filter(Boolean));
  // Canonical, alternates and language controls name the languages themselves; they are checked one by one below.
  const shared = tagList.filter(tag => !/rel="(?:canonical|alternate)"|data-language=/.test(tag)).flatMap(tag => ['href', 'src', 'poster'].map(name => attr(tag, name)).filter(Boolean));
  return {copy, tagList, texts, links, shared};
}
// What must be the same in every language once the language itself is taken out.
const shape = (tag) => tag
  .replace(/\s(alt|aria-label|placeholder|content|data-brief|data-label|data-close|href|lang|data-locale)="[^"]*"/g, ' $1')
  .replace(/(data-language="\w+") aria-current="page"/, '$1').replace(/(data-language="\w+") (?=>)/, '$1');
const inline = tag => /^<(?:code>|a href="(?!\/guides\/claude-3d\/(?:\w+\/)?"))/.test(tag);
const neutral = (link, locale) => link
  .replace(`https://films.rex31.com/${locale}/`, 'https://films.rex31.com/{L}/').replace(`${base}${locale}/`, `${base}{L}/`).replace(`/guides/${locale}/`, '/guides/{L}/')
  .replace(/developer-kit-prompt(?:\.(?:en|fr))?\.txt/, 'developer-kit-prompt{L}.txt');
const months = {en: ['January','February','March','April','May','June','July','August','September','October','November','December'], fr: ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']};
// The sequel of Godzilla vs. Kong has no number in its English and French titles.
// The numbers of a text, whatever the language writes them like: 3000 万 = 30 million = 30 millions, 13,857 = 13 857, 12 月 = December.
function numbers(text, locale = 'zh') {
  let plain = text.replace('《哥斯拉大战金刚 2》', '').replace(/\]\([^)]*\)/g, ']').replace(/\b3D\b/g, ' ');
  if (locale === 'zh') plain = plain.replace(/(\d+(?:\.\d+)?) ?万/g, (match, n) => String(Math.round(n * 1e4)));
  if (locale === 'en') plain = plain.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
  if (locale === 'fr') plain = plain.replace(/(\d)[ \u202f\u00a0](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.');
  plain = plain.replace(/(\d+(?:\.\d+)?)[ \u00a0]millions?/g, (match, n) => String(Math.round(n * 1e6)));
  months[locale]?.forEach((name, i) => { plain = plain.replace(new RegExp(`\\b${name}(?![\\p{L}])`, 'gu'), ` ${i + 1} `); });
  return (plain.match(/\d+(?:\.\d+)?/g) || []).map(Number).map(String);
}
const missing = (source, target) => { const rest = [...target]; return source.filter(item => { const at = rest.indexOf(item); if (at < 0) return true; rest.splice(at, 1); return false; }); };
const latinWords = text => (text.match(/[A-Za-z][A-Za-z0-9]*(?:[.-][A-Za-z0-9]+)*/g) || []).filter(word => word.length > 1);
// Product names, file names, units and identifiers written in Latin letters in the Chinese text stay in the translation.
function lostNames(source, target, locale) {
  const haystack = target.toLowerCase();
  return latinWords(source).filter(word => !haystack.includes(word.toLowerCase()) && !(locale === 'fr' && haystack.includes(frenchUnits[word])));
}
const keepsNames = (source, target, locale, where) => assert.deepEqual(lostNames(source, target, locale), [], `${where}: names from the Chinese text are missing`);
function leaves(value, path = '', out = []) {
  if (typeof value === 'string') out.push([path, value]);
  else for (const [key, item] of Object.entries(value)) leaves(item, `${path}.${key}`, out);
  return out;
}

const pages = {};
let localLinks = 0;
for (const locale of locales) for (const slug of slugs) {
  const file = `${base}${locale}/${slug}index.html`, path = `${base}${locale}/${slug}`;
  assert(await exists(file), `missing page ${file}`);
  const html = await read(file), page = pages[locale + slug] = parse(html);
  // 2. Language, canonical address and alternates.
  assert(html.includes(`<html lang="${htmlLang[locale]}" data-locale="${locale}" data-page="${slug.slice(0, -1) || 'home'}" data-theme="dark">`), `${file}: lang`);
  const head = page.tagList.filter(tag => tag.startsWith('<link'));
  assert.deepEqual(head.filter(tag => attr(tag, 'rel') === 'canonical').map(tag => attr(tag, 'href')), [origin + path], `${file}: canonical`);
  assert.deepEqual(head.filter(tag => attr(tag, 'rel') === 'alternate').map(tag => [attr(tag, 'hreflang'), attr(tag, 'href')]),
    [...locales.map(other => [hreflang[other], `${origin}${base}${other}/${slug}`]), ['x-default', `${origin}${base}en/${slug}`]], `${file}: alternates`);
  assert(!html.includes('noindex'), `${file}: must be indexable`);
  // 3. Return link, language controls on the same sub-page, navigation inside the language.
  assert(html.includes(`<a id="all-guides" href="/guides/${locale}/">`), `${file}: return link`);
  const controls = page.tagList.filter(tag => attr(tag, 'data-language'));
  assert.deepEqual(controls.map(tag => [attr(tag, 'data-language'), attr(tag, 'href'), attr(tag, 'hreflang'), attr(tag, 'aria-current') || '']),
    locales.map(other => [other, `${base}${other}/${slug}`, hreflang[other], other === locale ? 'page' : '']), `${file}: language controls`);
  const nav = html.match(/<nav class="main-nav"[^>]*>(.*?)<\/nav>/s)[1];
  assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(match => match[1]), slugs.slice(1).map(item => `${base}${locale}/${item}`), `${file}: navigation`);
  assert.equal((nav.match(/aria-current="page"/g) || []).length, slug ? 1 : 0);
  // 4. Every local address on the page exists; internal page links stay in the language.
  for (const link of page.links) {
    if (!link.startsWith('/')) { assert(link.startsWith('#') || link.startsWith('https://'), `${file}: ${link}`); continue; }
    assert(await exists(localFile(link)), `${file}: missing ${link}`);
    localLinks++;
  }
  // 5. No Chinese left on English and French pages.
  if (locale !== 'zh') {
    const rest = allowedChinese.reduce((text, name) => text.replaceAll(name, ''), html);
    assert(!chinese.test(rest), `${file}: untranslated ${JSON.stringify(rest.match(new RegExp(`.{0,30}${chinese.source}.{0,30}`, 'u'))?.[0])}`);
  } else assert(chinese.test(html));
}

// 6. The same content in every language. First the written text, entry by entry: numbers, names, code and link targets.
const written = {};
for (const locale of locales) written[locale] = new Map((await Promise.all(modules.map(async name => leaves((await import(`../../resources/claude-3d/pages/${locale}/${name}.mjs`)).default, name)))).flat());
const marks = text => [...text.matchAll(/`[^`]+`|\]\([^)\s]+\)/g)].map(([mark]) => mark).sort();
const differences = [];
let passages = 0;
for (const [path, text] of written.zh) for (const locale of ['en', 'fr']) {
  const where = `${locale} ${path}`;
  const forms = path.endsWith('.other') ? [...written[locale]].filter(([key]) => key.startsWith(path.slice(0, -5))).map(([, value]) => value) : [written[locale].get(path)];
  assert(forms.length && forms.every(form => typeof form === 'string' && Boolean(form) === Boolean(text)), `${where}: missing`);
  for (const form of forms) {
    assert.deepEqual(marks(form), marks(text), `${where}: code or links`);
    assert.deepEqual(form.match(/\{\w+\}/g), text.match(/\{\w+\}/g), `${where}: placeholders`);
    const lost = missing(numbers(text), numbers(form, locale));
    const extra = missing(numbers(form, locale), numbers(text)).filter(item => Number(item) > 100);       // the Chinese writes some small numbers in characters
    const names = /(?:fileName|htmlLang|h1)$/.test(path) ? [] : lostNames(text.replace(/\]\([^)]*\)/g, ']').replace(/`[^`]*`/g, ' '), form, locale);
    if (lost.length || extra.length || names.length) differences.push(`${where}: ${[...lost.map(item => 'number ' + item + ' lost'), ...extra.map(item => 'number ' + item + ' added'), ...names.map(item => item + ' missing')].join(', ')} | ${form.slice(0, 140)}`);
  }
  passages++;
}
assert.deepEqual(differences, [], 'translations differ from the Chinese text');
// Then the pages: structure and row counts, links, media.
for (const slug of slugs) {
  const zh = pages['zh' + slug];
  for (const locale of ['en', 'fr']) {
    const page = pages[locale + slug], where = `${locale}/${slug}`;
    const frame = item => item.tagList.filter(tag => !inline(tag)).map(shape);
    assert.deepEqual(frame(page), frame(zh), `${where}: page structure differs from Chinese`);
    assert.deepEqual(page.shared.map(link => neutral(link, locale)).sort(), zh.shared.map(link => neutral(link, 'zh')).sort(), `${where}: links and media`);
    for (const [path] of leaves(zh.copy)) assert(path.endsWith('.other') || leaves(page.copy).some(([key, value]) => key === path && value), `${where}: runtime text ${path}`);
  }
  for (const locale of locales) for (const tag of pages[locale + slug].tagList) if (tag.startsWith('<img')) assert(attr(tag, 'alt') !== undefined, `${locale}/${slug}: picture without alt`);
  for (const locale of locales) {
    const tagList = pages[locale + slug].tagList, count = pattern => tagList.filter(tag => pattern.test(tag)).length;
    assert.equal(count(/^<h1/), 1, `${locale}/${slug}: one main heading`);
    if (slug === '') { assert.equal(count(/^<figure class="wipe"/), 1); assert.equal(count(/^<video /), 2); assert.equal(count(/^<img [^>]*styles\//), wall.length); }
    if (slug === 'styles/') { assert.equal(count(/^<article id=/), styles.length, `${locale}: styles`); assert.equal(count(/^<button type="button" data-group=/), Object.keys(styleGroups).length + 1); }
    if (slug === 'tools/') assert.equal(count(/^<tr data-row/), tools.length, `${locale}: tool rows`);
    if (slug === 'cases/') { assert.equal(count(/^<tr data-row/), cases.filter(([group]) => group !== 'own').length, `${locale}: case rows`); assert.equal(count(/^<video /), 1); }
    if (slug === 'estimate/') { assert.equal(count(/^<div class="calculator"/), 4); assert.equal(count(/^<input type="number"/), 13); }
    if (slug === '3d/') assert.equal(count(/^<figure class="wipe"/), 9);
    if (slug === 'ai/') { assert.equal(count(/^<video data-clip/), 1); assert.equal(count(/^<span class="tag"/), 4); }
    if (slug === 'handbook/') assert.equal(count(/^<input data-brief/), 4);
  }
}
// The styles: every text in three languages with the same numbers, a picture in two sizes, tools named.
for (const style of styles) {
  for (const key of ['name', 'look', 'how', 'limit']) {
    for (const locale of locales) assert(style[key][locale], `${style.id}.${key}.${locale}`);
    for (const locale of ['en', 'fr']) assert(!chinese.test(allowedChinese.reduce((text, name) => text.replaceAll(name, ''), style[key][locale])), `${style.id}.${key}.${locale}: Chinese text`);
  }
  assert(style.tools.length && ['3d', 'ai', 'code', 'mix'].includes(style.route), style.id);
  for (const size of ['', '-s']) assert(await exists(`${base}media/styles/${style.id}${size}.webp`), `${style.id}${size}.webp`);
}
// The card on the guide index shows the same number of styles as the page.
for (const locale of locales) assert.match(await read(`/guides/${locale}/index.html`), new RegExp(`href="${base}${locale}/">[^]*?<span>${styles.length} (?:种风格|styles)</span>`), `${locale}: number of styles on the guide index`);
// Shared files are not copied per language, and the shared scripts carry no language of their own.
for (const locale of locales) for (const name of ['media', 'guide.css', 'guide.js']) assert(!await exists(`${base}${locale}/${name}`), `${locale}/${name} must not be copied`);
for (const name of ['guide.js', 'entry.js']) assert(!chinese.test(await read(base + name)), `${name} must take its text from the page`);
// The prompt readers copy: the Chinese original keeps its address, English and French have their own file.
const prompts = {zh: await read(base + 'developer-kit-prompt.txt'), en: await read(base + 'developer-kit-prompt.en.txt'), fr: await read(base + 'developer-kit-prompt.fr.txt')};
for (const locale of ['en', 'fr']) {
  assert(!chinese.test(prompts[locale]), `${locale} prompt: untranslated text`);
  assert.equal(prompts[locale].split('\n').length, prompts.zh.split('\n').length, `${locale} prompt: line count`);
  prompts.zh.split('\n').forEach((line, i) => keepsNames(line, prompts[locale].split('\n')[i], locale, `${locale} prompt line ${i + 1}`));
  assert.deepEqual(missing(numbers(prompts.zh), numbers(prompts[locale], locale)), [], `${locale} prompt: numbers`);
  assert(pages[locale + 'handbook/'].texts.includes(prompts[locale].trim()), `${locale}: the handbook shows its own prompt`);
}
// French typography: no plain space before ; : ? ! or inside « ».
for (const text of [...slugs.flatMap(slug => [...pages['fr' + slug].texts, ...leaves(pages['fr' + slug].copy).map(([, value]) => value)]), prompts.fr])
  assert(!/(?:^|\S) [;:?!](?:\s|$)|« | »/.test(text), `French spacing: ${JSON.stringify(text.match(/.{0,20}(?: [;:?!]|« | »).{0,10}/)?.[0])}`);

// 7. Every address from before the guide had languages resolves to a language.
const entry = await read(base + 'entry.js');
function resolve(address, guideEntry) {
  let target;
  vm.runInNewContext(entry, {URL, location: {href: origin + address, replace: href => { target = href; }}, document: {documentElement: {dataset: {guideEntry}}}});
  return target.slice(origin.length);
}
for (const slug of slugs) {
  const file = base + slug + 'index.html', html = await read(file);
  assert(html.includes(`data-guide-entry="${slug}"`) && html.includes(`<script src="${base}entry.js?`), `${file}: entry script`);
  assert(html.includes('<meta name="robots" content="noindex,follow">'), `${file}: noindex`);
  assert(html.includes(`<link rel="canonical" href="${origin}${base}en/${slug}">`), `${file}: canonical`);
  assert(html.includes(`<meta http-equiv="refresh" content="0;url=${base}en/${slug}">`), `${file}: fallback without scripts`);
  for (const locale of locales) assert(html.includes(`<a href="${base}${locale}/${slug}"`), `${file}: link to ${locale}`);
  const routes = [
    ['', `en/${slug}`], ['?from=zh', `zh/${slug}`], ['?from=en', `en/${slug}`], ['?from=fr', `fr/${slug}`],
    ['?lang=zh', `zh/${slug}`], ['?lang=fr&from=zh', `fr/${slug}`], ['?lang=xx', `en/${slug}`],
    ['?from=fr&category=code&q=remotion#comparison', `fr/${slug}?category=code&q=remotion#comparison`], ['#studio', `en/${slug}#studio`]
  ];
  for (const [suffix, expected] of routes) {
    const target = resolve(base + slug + suffix, slug);
    assert.equal(target, base + expected, `${base}${slug}${suffix}`);
    assert(await exists(localFile(target)), `${target} does not exist`);
  }
}

for (const [old, target] of Object.entries(moved)) {
  const html = await read(base + old + 'index.html');
  assert(html.includes(`data-guide-entry="${target}"`) && html.includes('noindex'), `${old}: entry`);
  assert.equal(resolve(`${base}${old}?lang=zh`, target), `${base}zh/${target}`);
  for (const locale of locales) {
    const page = await read(`${base}${locale}/${old}index.html`);
    assert(page.includes(`data-guide-entry="${locale}/${target}"`) && page.includes(`data-guide-locale="${locale}"`) && page.includes(`content="0;url=${base}${locale}/${target}"`), `${locale}/${old}: redirect`);
  }
}

console.log(`PASS ${locales.length * slugs.length} pages (${slugs.length} × ${locales.join(', ')}): generator output current and deterministic; canonical and hreflang; ${localLinks} local links; ${passages} passages with equal numbers, names, code and link targets; structure, links and media equal across languages (${tools.length} tools, ${cases.length} cases); no Chinese on en/fr pages except ${allowedChinese.join(', ')}; ${slugs.length} former addresses resolve.`);
