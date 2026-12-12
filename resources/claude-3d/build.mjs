// Builds the guide to 3D and AI video in Chinese, English and French.
// Run from the repository root: node resources/claude-3d/build.mjs
// Text: pages/{zh,en,fr}/*.mjs, one file per page (Chinese is the source). Shared by all languages: catalog.mjs (addresses,
// tools, cases), styles.json (the styles, three languages in one file), pages/shared.mjs (code), kit/ (the sample film, zipped
// for readers). Written by hand in public/guides/claude-3d/: media/, fonts/, guide.css, guide.js, theme.js, entry.js.
// Inline marks in the text: `code`, [label](key of urls in catalog.mjs), [label](#page/section).
// scripts/tests/claude-3d.mjs imports `files` to check that public/ holds exactly what this file generates.
import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {urls, tools, cases, categories, routes, sources, wall, styleGroups} from './catalog.mjs';
import {code} from './pages/shared.mjs';
import {zip} from './zip.mjs';

const origin = 'https://zhaoyang.fr';
const base = '/guides/claude-3d/';
const output = new URL('../../public' + base, import.meta.url);
const assetVersion = '4';
export const slugs = ['', 'styles', 'workflow', '3d', 'ai', 'agents', 'estimate', 'delivery', 'tools', 'cases', 'handbook'];
// Pages of the second edition and where their content is now.
export const moved = {picture: '3d/', hybrid: 'ai/#control'};
const pageNames = slugs.map(slug => slug || 'home');
const languages = [['zh', 'zh-Hans', '中文', '中文'], ['en', 'en', 'EN', 'English'], ['fr', 'fr', 'FR', 'Français']];
const styles = JSON.parse(await readFile(new URL('styles.json', import.meta.url), 'utf8'));

// The picture at the top of a page: the same frame of the sample film, in the pass that belongs to the subject.
// [file, colour of the bar on it, colour of the title on it]
const heroes = {home: ['final'], styles: ['styles'], workflow: ['frames'], '3d': ['macro'], ai: ['depth'], agents: ['mask','dark'], estimate: ['noise'],
  delivery: ['crops'], tools: ['normal','dark','dark'], cases: ['films'], handbook: ['wire']};
// Pictures that are compared by dragging: the choices for the left side, the picture on the right, the size.
const compares = {
  default: [['default-flat'], 'base'], light: [['light-flat'], 'base'], material: [['material-plain'], 'base'], lens: [['lens-24'], 'base'],
  focus: [['focus-all', 'focus-f1'], 'base'], contact: [['contact-floating'], 'contact-touching', 960, 540], blur: [['blur-off'], 'blur-on'],
  colour: [['colour-standard'], 'base'], grey: [['still-clay'], 'still-final'], samples: [['samples-4', 'samples-32'], 'samples-128', 960, 540], shot: [['shot-3d', 'shot-depth'], 'shot-ai', 1280, 720]
};
const stagePictures = ['wire', 'clay', 'light', 'final'];

const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const src = name => base + 'media/' + name;
const pagePath = (locale,slug) => base + locale + '/' + (slug ? slug + '/' : '');
const fill = (template,values) => template.replace(/\{(\w+)\}/g, (match,key) => values[key] ?? match);
// A wide picture in three sizes. On a phone it is cropped to the right half, so it needs a few more pixels than the screen is wide.
const picture = (name,alt,{eager,sizes = '(max-width: 760px) 120vw, 100vw'} = {}) => `<img src="${src(`h-${name}-1600.webp`)}" srcset="${[900,1600,2400].map(width => `${src(`h-${name}-${width}.webp`)} ${width}w`).join(', ')}" sizes="${sizes}" width="2400" height="1350" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;

// Typography applied to the written text, so the page files can be typed with plain spaces and apostrophes.
// Code between backticks stays as typed.
const outsideCode = change => text => text.split(/(`[^`]*`)/).map((part,i) => i % 2 ? part : change(part)).join('');
const apostrophes = text => text.replace(/(?<=\p{L})'(?=\p{L}|\s|[.,;:)]|$)/gu, '’');
const french = text => apostrophes(text)
  .replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»')
  .replace(/(?<=\S|^) (?=[;!?])/g, '\u202f')
  .replace(/(?<=\S|^) (?=:(?:\s|$))/g, '\u00a0')
  .replace(/(?<=\d) (?=\d{3}(?!\d))/g, '\u202f')
  .replace(/(?<=[\d}]) (?=[\p{L}€$%°×])/gu, '\u00a0');
const typography = {zh: text => text, en: outsideCode(apostrophes), fr: outsideCode(french)};
function mapText(value,change) {
  if (typeof value === 'string') return change(value);
  if (Array.isArray(value)) return value.map(item => mapText(item,change));
  return Object.fromEntries(Object.entries(value).map(([key,item]) => [key,isPart(key,item) ? item : mapText(item,change)]));
}

// A translation must have the same entries as the Chinese source. Plural forms may differ by language.
// These entries name parts of the page (a picture, a calculator). A label for the reader that has the same key is text.
const partKeys = ['id','styles','clip','code','compare','figure','calculator','tool','download'];
const isPart = (key,value) => partKeys.includes(key) && /^[a-z][A-Za-z0-9 -]*$/.test(value);
const pluralKeys = new Set(['zero','one','two','few','many','other']);
const isPlural = value => typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length > 0 && Object.keys(value).every(key => pluralKeys.has(key));
function sameShape(source,target,where) {
  if (typeof source === 'string') {
    if (typeof target !== 'string' || (source !== '') !== (target !== '')) throw new Error(`Missing text: ${where}`);
    return;
  }
  if (target === undefined || target === null || typeof target !== 'object') throw new Error(`Missing entry: ${where}`);
  if (isPlural(source)) { if (!isPlural(target) || !target.other) throw new Error(`Missing plural form: ${where}`); return; }
  const sourceKeys = Object.keys(source).sort(), targetKeys = Object.keys(target).sort();
  if (sourceKeys.join() !== targetKeys.join()) throw new Error(`Different entries at ${where}: ${sourceKeys} / ${targetKeys}`);
  for (const key of sourceKeys) {
    if (isPart(key,source[key]) && source[key] !== target[key]) throw new Error(`${where}.${key} must stay ${source[key]}`);
    sameShape(source[key],target[key],`${where}.${key}`);
  }
}
const only = process.env.GUIDE_LOCALES?.split(',');       // GUIDE_LOCALES=zh: look at one language while the others are being written
const codes = languages.map(([locale]) => locale).filter(locale => !only || only.includes(locale));
const written = {}, locales = {};
for (const locale of codes) {
  written[locale] = {site: (await import(`./pages/${locale}/site.mjs`)).default, pages: {}};
  for (const name of pageNames) written[locale].pages[name] = (await import(`./pages/${locale}/${name}.mjs`)).default;
  sameShape(written.zh,written[locale],locale);
  locales[locale] = mapText(written[locale],typography[locale]);
}
if (Object.keys(written.zh.pages.tools.entries).sort().join() !== tools.map(([name]) => name).sort().join()) throw new Error('pages/zh/tools.mjs and catalog.mjs list different tools');
if (written.zh.pages.cases.entries.length !== cases.length) throw new Error('pages/zh/cases.mjs and catalog.mjs have a different number of cases');
const grouped = Object.values(styleGroups).flat();
if (grouped.length !== styles.length || styles.some(style => !grouped.includes(style.id))) throw new Error('styles.json and styleGroups in catalog.mjs list different styles');
const styleOf = Object.fromEntries(styles.map(style => [style.id,style]));
const groupOf = Object.fromEntries(Object.entries(styleGroups).flatMap(([group,ids]) => ids.map(id => [id,group])));

// Generated files, by path under public/guides/claude-3d/.
export const files = new Map();

// The sample film as a ZIP with fixed dates and order, so the same sources always give the same file.
const kitRoot = new URL('kit/',import.meta.url);
async function walk(folder = '') {
  const found = [];
  for (const entry of await readdir(new URL(folder,kitRoot),{withFileTypes:true})) {
    if (['__pycache__','out','.DS_Store'].includes(entry.name) || entry.name.endsWith('.pyc')) continue;
    if (entry.isDirectory()) found.push(...await walk(folder + entry.name + '/'));
    else found.push(folder + entry.name);
  }
  return found.sort();
}
const kitFiles = await Promise.all((await walk()).map(async name => [`film-kit/${name}`,await readFile(new URL(name,kitRoot))]));
const kitZip = zip(kitFiles);
files.set('film-kit.zip',kitZip);

// The Chinese prompt is the original and stays where readers already download it.
const prompt = {zh: await readFile(new URL('developer-kit-prompt.txt',output),'utf8')};
const promptFile = {zh: 'developer-kit-prompt.txt'};
for (const locale of ['en','fr']) {
  promptFile[locale] = `developer-kit-prompt.${locale}.txt`;
  prompt[locale] = typography[locale](await readFile(new URL('prompts/' + promptFile[locale],import.meta.url),'utf8'));
  files.set(promptFile[locale],prompt[locale]);
}

const calculators = {
  render: [[['seconds',20,0.001],['fps',24,0.001],['per',10,0.001]],urls.frames],
  generate: [[['length',30,0.001],['rate',0.3,0.001],['takes',5,1]],urls.runwayPricing],
  quota: [[['percent',8,0.001,100],['tested',2,1],['shots',5,1]],urls.limits],
  api: [[['input',500000,0],['output',50000,0],['inprice','',0],['outprice','',0]],urls.pricing]
};
const wholeNumbers = ['tested','shots','input','output'];

// One renderer per language: it knows where links go and which words the buttons carry.
function writer(locale) {
  const t = locales[locale], c = t.site.common;
  const path = slug => pagePath(locale,slug);
  const address = key => {
    if (key.startsWith('#')) {
      const [slug,section] = key.slice(1).split('/');
      const page = t.pages[slug || 'home'];
      if (!slugs.includes(slug) || section && page.sections && !page.sections.some(item => item.id === section)) throw new Error(`${locale}: link to ${key}`);
      return path(slug) + (section ? '#' + section : '');
    }
    if (!urls[key]) throw new Error(`${locale}: no address for ${key}`);
    return urls[key].replace('{L}',locale);
  };
  const inline = text => esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match,label,key) => `<a href="${esc(address(key))}">${label}</a>`);
  const copyButton = `<button type="button" class="copy only-js" data-copy>${esc(c.copy)}</button>`;
  const cell = (text,head) => `<td${head ? ` data-label="${esc(head)}"` : ''}${text ? '' : ' class="empty"'}><div>${inline(text)}</div></td>`;
  const table = ({head,rows},kind = '') => `<div class="table"><table class="cols-${head.length}${kind}"><thead><tr>${head.map(item => item ? `<th scope="col">${inline(item)}</th>` : '<td></td>').join('')}</tr></thead><tbody>${
    rows.map(([first,...rest]) => `<tr><th scope="row">${inline(first)}</th>${rest.map((text,i) => cell(text,head[i + 1])).join('')}</tr>`).join('')}</tbody></table></div>`;
  // Two pictures in one frame, with a border the reader drags. With several choices for the left side, buttons swap it.
  function compare({compare: key,alt,labels,caption}) {
    const [left,right,width = 1280,height = 720] = compares[key];
    if (labels.length !== left.length + 1) throw new Error(`${locale}: labels of ${key}`);
    const join = {zh: '：', en: ': ', fr: '\u00a0: '}[locale], last = labels.at(-1);
    const image = (name,label,attributes = '') => `<img src="${src(name + '.webp')}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(alt + join + label)}"${attributes}>`;
    return `<figure class="wipe" data-wipe><div class="frame" style="aspect-ratio:${width}/${height}">${image(right,last)}<div class="over">${left.map((name,i) => image(name,labels[i],i ? ' hidden' : '')).join('')}</div>
      <span class="tag left">${esc(labels[0])}</span><span class="tag right">${esc(last)}</span><span class="handle" aria-hidden="true"></span><input class="only-js" type="range" min="0" max="100" value="50" aria-label="${esc(c.wipe)}"></div>
      <figcaption><span>${inline(caption)}</span>${left.length > 1 ? `<span class="choices only-js" role="group" aria-label="${esc(c.compareLabel)}">${left.map((name,i) => `<button type="button" data-left="${i}" aria-pressed="${i === 0}">${esc(labels[i])}</button>`).join('')}</span>` : ''}</figcaption></figure>`;
  }
  const figures = {
    safezone: alt => `<svg class="safezone" viewBox="0 0 1080 1920" role="img" aria-label="${esc(alt)}"><rect class="zone-out" width="1080" height="1920" rx="24"/><rect class="zone-in" x="65" y="269" width="950" height="979" rx="10"/><g><text x="540" y="160">14%</text><text x="540" y="1610">35%</text><text x="540" y="780">950 × 979</text></g></svg>`
  };
  const lane = item => Array.isArray(item) ? item.map(text => `<p>${inline(text)}</p>`).join('') : `<p>${inline(item)}</p>`;
  function block(item) {
    if (typeof item === 'string') return `<p>${inline(item)}</p>`;
    if (item.list) return `<ul class="notes">${item.list.map(text => `<li>${inline(text)}</li>`).join('')}</ul>`;
    if (item.table) return table(item.table);
    if (item.split) return `<div class="split">${item.split.map(pair => pair.map((text,i) => `<div><h3><a href="${path(['3d','ai'][i])}">${esc(c.split[i])}</a></h3>${lane(text)}</div>`).join('')).join('')}</div>`;
    if (item.gate) return `<dl class="gate">${item.gate.map((text,i) => `<div><dt>${esc(c.gate[i])}</dt><dd>${inline(text)}</dd></div>`).join('')}</dl>`;
    if (item.code) return `<div class="code">${copyButton}<pre tabindex="0" aria-label="${esc(c.codeLabel)}"><code>${esc(code[item.code])}</code></pre></div>`;
    if (item.prompt) return `<div class="prompt">${item.label ? `<h3>${esc(item.label)}</h3>` : ''}${copyButton}<pre>${esc(item.prompt)}</pre></div>`;
    if (item.compare) return compare(item);
    if (item.clip) return `<figure class="clip"><div class="frame"><video data-clip controls muted loop playsinline preload="none" width="1920" height="1080" poster="${src(`${item.clip}.webp`)}" src="${src(`${item.clip}.mp4`)}" aria-label="${esc(item.alt)}"></video>${item.labels.map(label => `<span class="tag">${esc(label)}</span>`).join('')}</div><figcaption><span>${inline(item.caption)}</span></figcaption></figure>`;
    if (item.styles) return `<div class="examples">${item.styles.split(' ').map(id => `<a href="${path('styles')}#${id}"><img src="${src(`styles/${id}-s.webp`)}" width="480" height="320" loading="lazy" decoding="async" alt=""><span>${esc(styleOf[id].name[locale])}</span></a>`).join('')}</div>${item.caption ? `<p class="small">${inline(item.caption)}</p>` : ''}`;
    if (item.figure) return `<figure class="figure">${figures[item.figure](item.alt)}<figcaption><span>${inline(item.caption)}</span></figcaption></figure>`;
    if (item.download) return `<p><a class="button" href="${base}film-kit.zip" download>${esc(item.label)}</a> <span class="size">${Math.round(kitZip.length / 1024)}\u00a0${esc(c.kilobytes)}</span></p>`;
    throw new Error('Unknown block ' + JSON.stringify(item).slice(0,80));
  }
  function calculator(key) {
    const [fields,url] = calculators[key], copy = t.site.calculators[key];
    return `<div class="calculator" id="calc-${key}">${copy.intro ? `<p>${esc(copy.intro)}</p>` : ''}<div class="fields">${fields.map(([id,value,min,max]) => `<label>${esc(copy.fields[id])}<input type="number" id="${id}" min="${min}" ${max ? `max="${max}"` : ''} step="${wholeNumbers.includes(id) ? '1' : 'any'}" value="${value}" ${value === '' ? `placeholder="${esc(t.site.calculators.pricePlaceholder)}"` : ''} required></label>`).join('')}</div>
    <output class="only-js" id="${key}-result" aria-live="polite"></output><p class="small">${esc(copy.note)} <a href="${esc(url)}">${esc(copy.source)}</a></p></div>`;
  }
  const special = {
    developerPrompt: page => {
      const p = page.promptTool;
      return `<div class="only-js"><div class="fields">${p.brief.map(([label,example]) => `<label>${esc(label)}<input data-brief="${esc(label)}" placeholder="${esc(example)}"></label>`).join('')}</div>
  <div class="actions"><button class="button" id="copy" type="button">${esc(p.copy)}</button><button class="button quiet" id="download" type="button">${esc(p.download)}</button></div><p id="copy-status" role="status"></p></div>
  <details id="prompt-details"><summary>${esc(p.fullPrompt)}</summary><pre id="prompt-text">${esc(prompt[locale])}</pre></details><p><a href="${base}${promptFile[locale]}" download>${esc(p.original)}</a></p>`;
    },
    sources: page => `<div class="references">${Object.entries(page.sourceGroups).map(([key,title]) => `<div><h3>${esc(title)}</h3><ul>${sources[key].map(([name,url]) => `<li><a href="${esc(urls[url])}">${esc(name)}</a> <span>${new URL(urls[url]).hostname}</span></li>`).join('')}</ul></div>`).join('')}</div>`
  };
  return {locale,t,c,path,address,inline,block,table,compare,calculator,special,copyButton};
}

// The picture at the top of every page but the first. 3D and AI generation share one: the other title is a link.
function hero(w,name) {
  const page = w.t.pages[name], [file,bar = 'light',ink = 'light'] = heroes[name];
  const pair = {'3d': 'ai', ai: '3d'}[name];
  const title = `<h1>${esc(page.title)}</h1>`, other = pair && `<a href="${w.path(pair)}">${esc(w.t.pages[pair].title)}</a>`;
  return `<header class="hero ink-${ink} bar-${bar}">${picture(file,page.heroAlt,{eager:true,...name === 'styles' && {sizes:'(max-width: 760px) 75vw, 100vw'}})}<div class="hero-title">${pair ? (name === '3d' ? title + other : other + title) : title}</div></header>`;
}
const sectionIndex = (w,items) => `<nav class="section-index" aria-label="${esc(w.t.site.chrome.index)}">${items.map(([id,title,group]) => `${group ? `<b>${esc(group)}</b>` : ''}<a href="#${id}">${esc(title)}</a>`).join('')}</nav>`;

function chapters(w,name) {
  const page = w.t.pages[name];
  return `${hero(w,name)}<div class="desk">${sectionIndex(w,page.sections.map(section => [section.id,section.title,section.group]))}<div class="reading">${
    page.sections.map(section => `<section id="${section.id}"><h2>${esc(section.title)}</h2>${section.calculator ? w.calculator(section.calculator) : ''}${section.blocks.map(item => w.block(item)).join('\n')}${section.tool ? w.special[section.tool](page) : ''}</section>`).join('\n')}</div></div>`;
}
function home(w) {
  const h = w.t.pages.home, {t,inline} = w, tag = id => esc(styleOf[id].name[w.locale]);
  return `<section class="cover ink-light">${picture('final',h.heroAlt,{eager:true})}<video id="roll" muted playsinline preload="none" tabindex="-1" aria-hidden="true" data-src="${src('roll.mp4')}"></video>
    <div class="cover-title"><h1>${h.h1}</h1><nav class="doors" aria-label="${esc(h.routesTitle)}">${Object.entries(h.doors).map(([slug,label]) => `<a href="${w.path(slug)}">${esc(label)}</a>`).join('')}</nav></div>
    <button type="button" id="play" class="play only-js">${esc(h.play)}</button><noscript><a class="play" href="${src('film.mp4')}">${esc(h.play)}</a></noscript></section>
  <dialog id="film" aria-label="${esc(h.filmLabel)}"><video id="study" controls playsinline preload="none" width="1280" height="720" poster="${src('film.webp')}" data-src="${src('film.mp4')}" aria-label="${esc(h.filmLabel)}"></video>
    <div class="film-bar"><span class="choices" role="group" aria-label="${esc(h.viewsLabel)}">${Object.entries(h.views).map(([key,label],i) => `<button type="button" data-view="${key}" aria-pressed="${i === 0}">${esc(label)}</button>`).join('')}</span><button type="button" class="close">${esc(h.close)}</button></div></dialog>
  <section class="band" id="routes"><h2>${esc(h.routesTitle)}</h2>
    ${w.compare({compare: h.routesCompare, alt: h.routesAlt, labels: h.routesLabels, caption: h.routesCaption})}
    ${w.table(h.routes,' versus')}<p class="wide-text">${inline(h.both)}</p></section>
  <section class="stage" id="stage" aria-labelledby="stage-title"><div class="stage-view">${stagePictures.map(name => picture(name,'')).join('')}
    <div class="stage-words"><h2 id="stage-title">${esc(h.stageTitle)}</h2><ol>${stagePictures.map((name,i) => { const [title,text,link] = h.stages[name]; return `<li${i ? '' : ' class="now"'}><h3>${esc(title)}</h3><p>${inline(text)}</p><a href="${esc(w.address('#' + link))}">${esc(h.stagesMore)}</a></li>`; }).join('')}</ol></div><div class="stage-line only-js" aria-hidden="true"><i></i></div></div></section>
  <section class="wall" id="styles"><div class="wall-head"><h2>${esc(h.stylesTitle)}</h2><a class="more" href="${w.path('styles')}">${esc(h.stylesMore)}</a></div>
    <div class="wall-grid">${wall.map(id => `<a href="${w.path('styles')}#${id}"><img src="${src(`styles/${id}-s.webp`)}" width="480" height="320" loading="lazy" decoding="async" alt=""><span>${tag(id)}</span></a>`).join('')}</div></section>
  <section class="band" id="contents"><h2>${esc(h.contentsTitle)}</h2><div class="contents">${slugs.slice(1).map(slug => {
    const page = t.pages[slug], part = {styles: page => Object.values(page.groups).map(title => ['',title]), tools: page => categories.map(key => ['#' + key,page.categories[key]]), cases: page => [['#own',page.ownTitle],['#works',page.worksTitle],['#tests',page.testsTitle]]}[slug] || (page => page.sections.map(section => ['#' + section.id,section.title]));
    const keys = Object.keys(page.groups || {});
    return `<div><h3><a href="${w.path(slug)}">${esc(page.title)}</a></h3><ul>${part(page).map(([hash,title],i) => `<li><a href="${w.path(slug)}${slug === 'styles' ? '?group=' + keys[i] : hash}">${esc(title)}</a></li>`).join('')}</ul></div>`;
  }).join('')}</div></section>
  <section class="band" id="try"><h2>${esc(h.tryTitle)}</h2><ol class="steps">${h.trySteps.map(([title,text],i) => `<li><h3>${esc(title)}</h3><p>${inline(text)}</p>${i === 1 ? `<p><a class="button" href="${base}film-kit.zip" download>${esc(h.download)}</a> <span class="size">${Math.round(kitZip.length / 1024)}\u00a0${esc(w.c.kilobytes)}</span></p>` + w.block({code:'run'}) : ''}${i === 2 ? w.block({prompt:h.tryPrompt}) : ''}</li>`).join('')}</ol></section>`;
}
function stylesPage(w) {
  const s = w.t.pages.styles, {locale,c} = w, change = typography[locale];
  const chip = (key,label) => `<button type="button" data-group="${key}" aria-pressed="${key === 'all'}">${esc(label)}</button>`;
  return `${hero(w,'styles')}<div class="filters only-js"><div class="chips" role="group">${chip('all',s.all)}${Object.entries(s.groups).map(([key,label]) => chip(key,label)).join('')}</div>
  <div class="filter-tools"><div class="chips" role="group" data-routes><button type="button" data-route="all" aria-pressed="true">${esc(s.allRoutes)}</button>${routes.map(key => `<button type="button" data-route="${key}" aria-pressed="false">${esc(c.routes[key])}</button>`).join('')}</div>
  <label class="search"><span class="hidden">${esc(s.search)}</span><input type="search" id="search" placeholder="${esc(s.searchPlaceholder)}"></label><p id="found" role="status"></p></div></div>
  <div class="gallery" id="gallery">${Object.keys(styleGroups).flatMap(group => styleGroups[group]).map(id => {
    const style = styleOf[id], text = key => esc(change(style[key][locale]));
    return `<article id="${id}" data-group="${groupOf[id]}" data-route="${style.route}"><a class="open" href="#${id}"><img src="${src(`styles/${id}-s.webp`)}" width="480" height="320" loading="lazy" decoding="async" alt=""><h2>${text('name')}</h2></a><p class="tools">${esc(style.tools.join(locale === 'zh' ? '、' : ', '))}</p>
    <div class="detail"><dl><div><dt>${esc(s.fields.tools)}</dt><dd>${esc(style.tools.join(locale === 'zh' ? '、' : ', '))} <span class="route">${esc(c.routes[style.route])}</span></dd></div><div><dt>${esc(s.fields.look)}</dt><dd>${text('look')}</dd></div><div><dt>${esc(s.fields.how)}</dt><dd>${text('how')}</dd></div><div><dt>${esc(s.fields.limit)}</dt><dd>${text('limit')}</dd></div>${
      style.examples.length ? `<div><dt>${esc(s.fields.examples)}</dt><dd>${style.examples.map(example => `<p><a href="${esc(example.url)}">${esc(example.title)}</a> ${esc(example.author)}${example.made ? `<br><span class="made">${esc(fill(s.made,{tools:example.made}))}</span>` : ''}</p>`).join('')}</dd></div>` : ''}</dl>
    <div class="prompt"><h3>${esc(s.fields.prompt)}</h3>${w.copyButton}<pre lang="en">${esc(style.picture)}</pre></div></div></article>`;
  }).join('\n')}</div><div id="none" class="none" hidden><p>${esc(s.none)}</p><button type="button" class="button quiet" id="reset">${esc(s.reset)}</button></div><p class="desk-note">${esc(s.note)}</p>
  <dialog id="style" class="style-dialog"><div class="style-picture"><img alt="" width="1200" height="800"><div class="style-prompt"></div></div><div class="style-text"><div class="style-bar"><button type="button" data-step="-1">${esc(s.previous)}</button><button type="button" data-step="1">${esc(s.next)}</button><button type="button" class="close">${esc(s.close)}</button></div><h2></h2><div class="style-body"></div></div></dialog>`;
}
function toolsPage(w) {
  const c = w.t.pages.tools, [first,...columns] = c.columns;
  return `${hero(w,'tools')}<div class="desk">${sectionIndex(w,categories.map(key => [key,c.categories[key]]))}<div class="reading"><div class="filters inline only-js"><label class="search"><span class="hidden">${esc(c.search)}</span><input type="search" id="search" placeholder="${esc(c.searchPlaceholder)}"></label><p id="found" role="status"></p></div>
  ${categories.map(key => `<section id="${key}"><h2>${esc(c.categories[key])}</h2><div class="table"><table class="cols-4 fixed"><thead><tr><th scope="col">${esc(first)}</th>${columns.map(label => `<th scope="col">${esc(label)}</th>`).join('')}</tr></thead><tbody>${tools.filter(([,category]) => category === key).map(([name,,link]) =>
    `<tr data-row><th scope="row"><a href="${esc(w.address(link))}">${esc(name)}</a></th>${c.entries[name].map((text,i) => `<td data-label="${esc(columns[i])}"><div>${w.inline(text)}</div></td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`).join('\n')}
  <div id="none" class="none" hidden><p>${esc(c.none)}</p><button type="button" class="button quiet" id="reset">${esc(c.reset)}</button></div></div></div>`;
}
function casesPage(w) {
  const c = w.t.pages.cases, own = ['1200','babel','eau'];
  const entry = cases.map(([group,route,author,key],i) => ({group,route,author,url:w.address(key),name:c.entries[i][0],text:c.entries[i][1]}));
  const list = group => `<div class="table"><table class="cols-4 works"><thead><tr><th scope="col">${esc(c.columns[0])}</th><td></td><th scope="col">${esc(c.columns[1])}</th><th scope="col">${esc(c.columns[2])}</th></tr></thead><tbody>${entry.filter(item => item.group === group).map(item => `<tr data-row data-route="${item.route}"><th scope="row"><a href="${esc(item.url)}">${esc(item.name)}</a></th><td>${esc(w.c.routes[item.route])}</td><td data-label="${esc(c.columns[1])}"><div>${esc(item.author)}</div></td><td data-label="${esc(c.columns[2])}"><div>${w.inline(item.text)}</div></td></tr>`).join('')}</tbody></table></div>`;
  return `${hero(w,'cases')}<div class="desk">${sectionIndex(w,[['own',c.ownTitle],['works',c.worksTitle],['tests',c.testsTitle],['studio',c.studyTitle]])}<div class="reading">
  <section id="own"><h2>${esc(c.ownTitle)}</h2><div class="own">${entry.filter(item => item.group === 'own').map((item,i) => `<a href="${esc(item.url)}"><img src="${src(`own-${own[i]}.webp`)}" width="600" height="750" loading="lazy" decoding="async" alt=""><h3>${esc(item.name)}</h3><p>${w.inline(item.text)}</p></a>`).join('')}</div></section>
  <section id="works"><h2>${esc(c.worksTitle)}</h2><div class="filters inline only-js"><div class="chips" role="group" data-routes><button type="button" data-route="all" aria-pressed="true">${esc(c.all)}</button>${routes.map(key => `<button type="button" data-route="${key}" aria-pressed="false">${esc(w.c.routes[key])}</button>`).join('')}</div><p id="found" role="status"></p></div>${list('work')}<p class="small">${esc(c.note)}</p></section>
  <section id="tests"><h2>${esc(c.testsTitle)}</h2>${list('test')}</section>
  <section id="studio"><h2>${esc(c.studyTitle)}</h2><div class="study"><video playsinline controls preload="none" width="720" height="474" aria-label="${esc(c.videoLabel)}" poster="${src('studio.webp')}" src="${src('twin-66.mp4')}"></video>
  <div><p>${w.inline(c.studyText)}</p><p><a class="button quiet" href="${src('twin-66.blend')}" download>${esc(c.download)}</a></p></div></div></section></div></div>`;
}

const pageTitle = (t,name) => name === 'home' ? t.site.title : t.pages[name].title + t.site.titleJoin + t.site.title;
const sun = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>';

for (const locale of codes) {
  const w = writer(locale), {t,path} = w, c = t.site.chrome;
  for (const [index,slug] of slugs.entries()) {
    const name = pageNames[index], next = slugs[index + 1];
    const render = {home,styles:stylesPage,tools:toolsPage,cases:casesPage}[name];
    const title = pageTitle(t,name), [heroFile,ink = 'light'] = heroes[name];
    const description = (name === 'home' ? '' : t.pages[name].title + t.site.descriptionJoin) + t.site.description;
    const runtime = {...t.site.runtime.common,...t.site.runtime[name]};      // guide.js reads its text from this block
    files.set(locale + '/' + (slug ? slug + '/' : '') + 'index.html',`<!doctype html>
<html lang="${t.site.htmlLang}" data-locale="${locale}" data-page="${name}" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<meta name="description" content="${esc(description)}"><link rel="canonical" href="${origin}${path(slug)}">
${languages.map(([code,hreflang]) => `<link rel="alternate" hreflang="${hreflang}" href="${origin}${pagePath(code,slug)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${origin}${pagePath('en',slug)}">
<link rel="icon" href="${base}media/icon.webp" type="image/webp"><meta property="og:title" content="${esc(title)}"><meta property="og:image" content="${origin}${src(`h-${heroFile}-1600.webp`)}">
<script src="${base}theme.js?v=${assetVersion}"></script><link rel="preload" href="${base}fonts/mona.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${base}guide.css?v=${assetVersion}"><script defer src="${base}guide.js?v=${assetVersion}"></script></head>
<body><a class="skip" href="#main">${esc(c.skip)}</a><header class="mast ink-${ink}" id="mast"><a id="all-guides" href="/guides/${locale}/"><span aria-hidden="true">←</span> ${esc(c.hub)}</a><a class="brand" href="${path('')}">${esc(c.brand)}</a>
<nav class="main-nav" id="pages" aria-label="${esc(c.nav)}">${slugs.slice(1).map((item,i) => `<a href="${path(item)}" ${item === slug ? 'aria-current="page"' : ''}>${esc(t.pages[pageNames[i + 1]].nav)}</a>`).join('')}</nav>
<div class="languages" aria-label="${esc(c.languages)}">${languages.map(([code,hreflang,label]) => `<a href="${pagePath(code,slug)}" lang="${code}" hreflang="${hreflang}" data-language="${code}" ${code === locale ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</div><button id="theme" class="only-js" type="button" aria-label="${esc(t.site.runtime.common.theme.toLight)}">${sun}</button><button id="menu" class="only-js" type="button" aria-expanded="false" aria-controls="pages" data-close="${esc(c.closeMenu)}">${esc(c.menu)}</button></header>
<main id="main">${render ? render(w) : chapters(w,name)}</main>
${next === undefined ? '' : `<a class="next ink-${heroes[next][2] || 'light'}" href="${path(next)}">${picture(heroes[next][0],'')}<span><small>${esc(c.next)}</small>${esc(t.pages[next].title)}</span></a>`}<footer class="foot"><a href="${path('')}">${esc(t.site.title)}</a><a href="${path('handbook')}#sources">${esc(c.references)}</a><span>${esc(t.pages.home.updated)}</span></footer>
<script type="application/json" id="guide-copy">${JSON.stringify(runtime).replaceAll('<','\\u003c')}</script></body></html>\n`);
  }
  for (const [old,target] of Object.entries(moved)) files.set(`${locale}/${old}/index.html`,redirect(locale,locale + '/' + target,locale));
}

// Old addresses. entry.js sends those without a language to one (English by default) and keeps the query and the section.
function redirect(lang,target,fixed) {
  const [page] = target.split('#');
  return `<!doctype html><html lang="${fixed ? locales[lang].site.htmlLang : 'en'}" data-guide-entry="${fixed ? target : target.replace(/^en\//,'')}"${fixed ? ` data-guide-locale="${lang}"` : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="icon" href="${base}media/icon.webp" type="image/webp"><title>${esc(locales[lang].site.title)}</title><link rel="canonical" href="${origin}${base}${page}"><script src="${base}entry.js?v=${assetVersion}"></script><noscript><meta http-equiv="refresh" content="0;url=${base}${target}"></noscript></head><body><p>${fixed ? `<a href="${base}${target}">${esc(locales[lang].site.title)}</a>` : languages.map(([code,hreflang,,name]) => `<a href="${base}${code}/${target.replace(/^en\//,'')}" lang="${code}" hreflang="${hreflang}">${name}</a>`).join(' · ')}</p></body></html>\n`;
}
if (locales.en) {
  for (const slug of slugs) files.set((slug ? slug + '/' : '') + 'index.html',redirect('en','en/' + (slug ? slug + '/' : '')));
  for (const [old,target] of Object.entries(moved)) files.set(`${old}/index.html`,redirect('en','en/' + target));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [path,content] of files) {
    const target = new URL(path,output);
    await mkdir(new URL('.',target),{recursive:true});
    await writeFile(target,content);
  }
  console.log(`Built ${codes.length * slugs.length} pages in ${codes.length} languages, ${styles.length} styles, the film kit (${kitFiles.length} files, ${Math.round(kitZip.length / 1024)} KB) and 2 translated prompts.`);
}
