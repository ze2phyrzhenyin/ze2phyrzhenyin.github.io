// Builds the 3D video guide for Claude Code and Codex in Chinese, English and French.
// Run from the repository root: node resources/claude-3d/build.mjs
// Text: pages/{zh,en,fr}/*.mjs, one file per page (Chinese is the source). Shared by all languages: catalog.mjs (addresses,
// tools, cases), pages/shared.mjs (code), kit/ (the sample film, zipped for readers), media/, guide.css, guide.js, entry.js.
// Inline marks in the text: `code`, [label](key of urls in catalog.mjs), [label](#page/section).
// scripts/tests/claude-3d.mjs imports `files` to check that public/ holds exactly what this file generates.
import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {urls, tools, cases, categories, caseTypes, sources} from './catalog.mjs';
import {code} from './pages/shared.mjs';
import {zip} from './zip.mjs';

const origin = 'https://zhaoyang.fr';
const base = '/guides/claude-3d/';
const output = new URL('../../public' + base, import.meta.url);
const assetVersion = '3';
export const slugs = ['', 'workflow', 'agents', 'picture', 'estimate', 'hybrid', 'delivery', 'tools', 'cases', 'handbook'];
const pageNames = slugs.map(slug => slug || 'home');
const languages = [['zh', 'zh-Hans', '中文', '中文'], ['en', 'en', 'EN', 'English'], ['fr', 'fr', 'FR', 'Français']];

// Pictures that are compared in place. Each entry lists the files in the order of the labels in the text.
const compares = {
  default: ['default-flat', 'base'], light: ['light-flat', 'base'], material: ['material-plain', 'base'], lens: ['lens-24', 'base'],
  focus: ['focus-all', 'base', 'focus-f1'], contact: ['contact-floating', 'contact-touching'], blur: ['blur-off', 'blur-on'],
  colour: ['colour-standard', 'base'], samples: ['samples-4', 'samples-32', 'samples-128']
};
const pictureSize = {contact: [960, 540], samples: [960, 540]};

const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const toolId = name => name.toLowerCase().replaceAll(/[^a-z0-9]+/g,'-').replace(/-$/, '');
const options = items => items.map(([key,value]) => `<option value="${key}">${esc(value)}</option>`).join('');
const src = name => base + 'media/' + name;
const pagePath = (locale,slug) => base + locale + '/' + (slug ? slug + '/' : '');
const fill = (template,values) => template.replace(/\{(\w+)\}/g, (match,key) => values[key] ?? match);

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
const partKeys = ['id','code','compare','figure','calculator','tool','download'];
const isPart = (key,value) => partKeys.includes(key) && /^[a-z][A-Za-z0-9-]*$/.test(value);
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
  render: ['three',[['seconds',20,0.001],['fps',24,0.001],['per',10,0.001]],urls.frames],
  quota: ['three',[['percent',8,0.001,100],['tested',2,1],['shots',5,1]],urls.limits],
  api: ['two',[['input',500000,0],['output',50000,0],['inprice','',0],['outprice','',0]],urls.pricing]
};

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
  const cell = (text,head) => `<td${head ? ` data-label="${esc(head)}"` : ''}>${inline(text)}</td>`;
  const table = ({head,rows}) => `<div class="table${head.length === 2 ? ' pairs' : ''}"><table><thead><tr>${head.map(item => item ? `<th scope="col">${inline(item)}</th>` : '<td></td>').join('')}</tr></thead><tbody>${
    rows.map(([first,...rest]) => `<tr><th scope="row">${inline(first)}</th>${rest.map((text,i) => cell(text,head[i + 1])).join('')}</tr>`).join('')}</tbody></table></div>`;
  function compare(block,eager) {
    const names = compares[block.compare], [width,height] = pictureSize[block.compare] || [1280,720];
    if (names.length !== block.labels.length) throw new Error(`${locale}: labels of ${block.compare}`);
    return `<figure class="compare" data-compare><div class="stack">${names.map((name,i) => `<div class="layer${i === names.length - 1 ? ' shown' : ''}"><img src="${src(name + '.webp')}" width="${width}" height="${height}"${eager ? '' : ' loading="lazy"'} decoding="async" alt="${esc(block.alt)}${locale === 'zh' ? '：' : locale === 'fr' ? '\u00a0: ' : ': '}${esc(block.labels[i])}"><span class="layer-label">${esc(block.labels[i])}</span></div>`).join('')}</div>
      <figcaption><span>${inline(block.caption)}</span><div class="segmented only-js" role="group" aria-label="${esc(c.compareLabel)}">${block.labels.map((label,i) => `<button type="button" data-layer="${i}" aria-pressed="${i === names.length - 1}">${esc(label)}</button>`).join('')}</div></figcaption></figure>`;
  }
  const figures = {
    safezone: alt => `<svg class="safezone" viewBox="0 0 1080 1920" role="img" aria-label="${esc(alt)}"><rect class="zone-out" width="1080" height="1920" rx="24"/><rect class="zone-in" x="65" y="269" width="950" height="979" rx="10"/><g><text x="540" y="160">14%</text><text x="540" y="1610">35%</text><text x="540" y="780">950 × 979</text></g></svg>`
  };
  function block(item,eager) {
    if (typeof item === 'string') return `<p>${inline(item)}</p>`;
    if (item.list) return `<ul class="notes">${item.list.map(text => `<li>${inline(text)}</li>`).join('')}</ul>`;
    if (item.table) return table(item.table);
    if (item.gate) return `<dl class="gate">${item.gate.map((text,i) => `<div><dt>${esc(c.gate[i])}</dt><dd>${inline(text)}</dd></div>`).join('')}</dl>`;
    if (item.code) return `<div class="code">${copyButton}<pre tabindex="0" aria-label="${esc(c.codeLabel)}"><code>${esc(code[item.code])}</code></pre></div>`;
    if (item.prompt) return `<div class="prompt">${item.label ? `<h3>${esc(item.label)}</h3>` : ''}${copyButton}<pre>${esc(item.prompt)}</pre></div>`;
    if (item.compare) return compare(item,eager);
    if (item.figure) return `<figure class="figure">${figures[item.figure](item.alt)}<figcaption><span>${inline(item.caption)}</span></figcaption></figure>`;
    if (item.download) return `<p><a class="button primary" href="${base}film-kit.zip" download>${esc(item.label)}</a> <span class="size">${Math.round(kitZip.length / 1024)}\u00a0${esc(c.kilobytes)}</span></p>`;
    throw new Error('Unknown block ' + JSON.stringify(item).slice(0,80));
  }
  function calculator(key) {
    const [columns,fields,url] = calculators[key], copy = t.site.calculators[key];
    return `${copy.intro ? `<p>${esc(copy.intro)}</p>` : ''}<div class="fields ${columns}">${fields.map(([id,value,min,max]) => `<label>${esc(copy.fields[id])}<input type="number" id="${id}" min="${min}" ${max ? `max="${max}"` : ''} step="${['tested','shots','input','output'].includes(id) ? '1' : 'any'}" value="${value}" ${value === '' ? `placeholder="${esc(t.site.calculators.pricePlaceholder)}"` : ''} required></label>`).join('')}</div>
    <output class="only-js" id="${key}-result" aria-live="polite"></output><p class="formula">${esc(copy.note)}</p><a href="${esc(url)}">${esc(copy.source)}</a>`;
  }
  const special = {
    developerPrompt: page => {
      const p = page.promptTool;
      return `<div class="only-js"><div class="fields two">${p.brief.map(([label,example]) => `<label>${esc(label)}<input data-brief="${esc(label)}" placeholder="${esc(example)}"></label>`).join('')}</div>
  <div class="actions"><button class="button primary" id="copy" type="button">${esc(p.copy)}</button><button class="button" id="download" type="button">${esc(p.download)}</button></div><p id="copy-status" role="status"></p></div>
  <details id="prompt-details"><summary>${esc(p.fullPrompt)}</summary><pre id="prompt-text">${esc(prompt[locale])}</pre></details><a href="${base}${promptFile[locale]}" download>${esc(p.original)}</a>`;
    },
    sources: page => Object.entries(page.sourceGroups).map(([key,title]) => `<h3>${esc(title)}</h3><div class="references">${sources[key].map(([name,url]) => `<div><a href="${esc(urls[url])}">${esc(name)}</a><span>${new URL(urls[url]).hostname}</span></div>`).join('')}</div>`).join('')
  };
  return {t,c,path,address,inline,block,table,calculator,special,copyButton};
}

function chapters(w,name) {
  const page = w.t.pages[name];
  return `<header class="page-title"><h1>${esc(page.title)}</h1></header><div class="desk-layout"><nav class="section-index" aria-label="${esc(w.t.site.chrome.index)}">${page.sections.map(section => `<a href="#${section.id}">${esc(section.title)}</a>`).join('')}</nav><div>${
    page.sections.map((section,i) => `<section class="${section.calculator ? 'worksheet' : 'chapter'}" id="${section.id}"><h2>${esc(section.title)}</h2>${section.blocks.map(item => w.block(item,i === 0)).join('\n')}${section.calculator ? w.calculator(section.calculator) : ''}${section.tool ? w.special[section.tool](page) : ''}</section>`).join('\n')}</div></div>`;
}
function home(w) {
  const h = w.t.pages.home, {inline} = w;
  const stages = {head: h.stagesHead, rows: h.stages};
  return `<section class="cover">
    <div class="cover-copy"><h1>${h.h1}</h1>
      <p>${esc(h.intro)}</p>
      <div class="actions"><a class="button primary" href="${base}film-kit.zip" download>${esc(h.download)}</a><a class="text-link" href="${w.path('workflow')}">${esc(h.start)}</a></div>
    </div>
    <figure class="viewer"><video id="study" controls playsinline preload="none" width="1280" height="720" poster="${src('film.webp')}" src="${src('film.mp4')}" aria-label="${esc(h.filmLabel)}"></video>
      <figcaption><span>${esc(h.filmName)}</span><div class="segmented only-js" aria-label="${esc(h.viewsLabel)}" role="group">
      ${Object.entries(h.views).map(([key,label],i) => `<button type="button" data-view="${key}" aria-pressed="${i === 0}">${esc(label)}</button>`).join('')}</div></figcaption>
    </figure>
  </section>
  <section class="section"><h2>${esc(h.routesTitle)}</h2>
    <div class="route-layout"><div class="route-options" aria-label="${esc(h.routesLabel)}">
    ${Object.entries(h.routes).map(([key,route],i) => `<a href="#route-${key}" data-route="${key}" ${i === 0 ? 'aria-current="true"' : ''}>${esc(route[0])}<span class="chevron" aria-hidden="true"></span></a>`).join('')}</div>
    <div class="route-reading">${Object.entries(h.routes).map(([key,route]) => `<article id="route-${key}"><h3>${esc(route[0])}</h3><dl class="facts">${Object.values(h.routeFacts).map((label,i) => `<div><dt>${esc(label)}</dt><dd>${inline(route[i + 1])}</dd></div>`).join('')}</dl></article>`).join('')}</div></div>
  </section>
  <section class="section"><h2>${esc(h.stagesTitle)}</h2><div class="numbered">${w.table(stages)}</div></section>
  <section class="section"><h2>${esc(h.rolesTitle)}</h2><dl class="facts roles">${h.roles.map(([who,what]) => `<div><dt>${esc(who)}</dt><dd>${inline(what)}</dd></div>`).join('')}</dl><p class="after">${inline(h.rolesMore)}</p></section>
  <section class="section"><h2>${esc(h.tryTitle)}</h2><ol class="steps">${h.trySteps.map(([title,text],i) => `<li><h3>${esc(title)}</h3><p>${inline(text)}</p>${i === 1 ? w.block({code:'run'}) : ''}${i === 2 ? w.block({prompt:h.tryPrompt}) : ''}</li>`).join('')}</ol><p class="updated">${esc(h.updated)}</p></section>`;
}
function toolsPage(w) {
  const c = w.t.pages.tools;
  return `<header class="page-title"><h1>${esc(c.title)}</h1></header>
  <div class="toolbar only-js"><label>${esc(c.search)}<input type="search" id="search" placeholder="${esc(c.searchPlaceholder)}"></label>
  <label>${esc(c.category)}<select id="category">${options([['all',c.allCategories],...categories.map(key => [key,c.categories[key]])])}</select></label><a class="button" href="#comparison">${esc(c.viewComparison)}<span id="picked"></span></a></div>
  <p id="found" class="status only-js" role="status"></p>
  <div id="tools-list" class="catalog">${tools.map(([name,category,key]) => {
    const [use,limit,setup] = c.entries[name];
    return `
    <article data-category="${category}" data-tool="${toolId(name)}">
      <div class="tool-description"><h2><a href="${esc(w.address(key))}">${esc(name)}</a></h2><p>${w.inline(use)}</p></div><span class="type">${esc(c.categories[category])}</span>
      <label class="compare-choice only-js"><input type="checkbox" value="${toolId(name)}" aria-label="${esc(fill(c.compareAria,{name}))}">${esc(c.compare)}</label>
      <details><summary>${esc(c.details)}</summary><dl><dt>${esc(c.limit)}</dt><dd data-limit>${w.inline(limit)}</dd><dt>${esc(c.setup)}</dt><dd data-setup>${w.inline(setup)}</dd></dl></details>
    </article>`;}).join('')}</div><div id="no-tools" hidden><p>${esc(c.none)}</p><button id="reset-filter" type="button">${esc(c.reset)}</button></div>
  <section class="section only-js" id="comparison" tabindex="-1"><div class="section-head"><h2>${esc(c.selected)}</h2><button type="button" class="quiet" id="clear" hidden>${esc(c.clear)}</button></div><p class="status" id="compare-hint">${esc(c.hint)}</p><div id="compare-table"></div></section><a href="#comparison" id="compare-shortcut" class="button primary" hidden>${esc(c.viewComparison)}</a>`;
}
function casesPage(w) {
  const c = w.t.pages.cases;
  return `<header class="page-title"><h1>${esc(c.title)}</h1></header>
  <section class="chapter"><div class="section-head"><h2>${esc(c.worksTitle)}</h2><label class="inline-label only-js">${esc(c.type)}<select id="case-type">${options([['all',c.allTypes],...caseTypes.map(key => [key,c.types[key]])])}</select></label></div>
  <p>${esc(c.note)}</p>
  <div class="works">${cases.map(([type,author,key],i) => {
    const [name,description] = c.entries[i];
    return `<article data-case="${type}"><div><span class="byline">${esc(author)}</span><h3><a href="${esc(w.address(key))}">${esc(name)}</a></h3></div><p>${w.inline(description)}</p><span class="type">${esc(c.types[type])}</span></article>`;}).join('')}</div></section>
  <section class="sample" id="studio"><video playsinline controls preload="none" width="720" height="474" aria-label="${esc(c.videoLabel)}" poster="${src('studio.webp')}" src="${src('twin-66.mp4')}"></video>
  <div><h2>${esc(c.studyTitle)}</h2><p>${w.inline(c.studyText)}</p>
  <div class="actions"><a class="button" href="${src('twin-66.blend')}" download>${esc(c.download)}</a><a href="${src('twin-66.mp4')}">${esc(c.openVideo)}</a></div></div></section>`;
}

const pageTitle = (t,name) => name === 'home' ? t.site.title : t.pages[name].title + t.site.titleJoin + t.site.title;

for (const locale of codes) {
  const w = writer(locale), {t,path} = w, c = t.site.chrome;
  for (const [index,slug] of slugs.entries()) {
    const name = pageNames[index], next = slugs[index + 1];
    const render = {home,tools:toolsPage,cases:casesPage}[name];
    const title = pageTitle(t,name);
    const description = (name === 'home' ? '' : t.pages[name].title + t.site.descriptionJoin) + t.site.description;
    const runtime = {...t.site.runtime.common,...t.site.runtime[name]};      // guide.js reads its text from this block
    files.set(locale + '/' + (slug ? slug + '/' : '') + 'index.html',`<!doctype html>
<html lang="${t.site.htmlLang}" data-locale="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<meta name="description" content="${esc(description)}"><link rel="canonical" href="${origin}${path(slug)}">
${languages.map(([code,hreflang]) => `<link rel="alternate" hreflang="${hreflang}" href="${origin}${pagePath(code,slug)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${origin}${pagePath('en',slug)}">
<link rel="icon" href="${base}media/icon.webp" type="image/webp"><meta property="og:title" content="${esc(title)}"><meta property="og:image" content="${origin}${src('film.webp')}">
<script src="/guides/theme.js?v=20260924c"></script><link rel="stylesheet" href="${base}guide.css?v=${assetVersion}"><script defer src="${base}guide.js?v=${assetVersion}"></script></head>
<body><a class="skip" href="#main">${esc(c.skip)}</a><header class="mast"><div class="mast-inner"><div class="identity"><a id="all-guides" href="/guides/${locale}/"><span class="hub-arrow" aria-hidden="true">←</span><span class="hub-label">${esc(c.hub)}</span></a><span aria-hidden="true">/</span><a class="brand" href="${path('')}">${esc(c.brand)}</a></div>
<div class="mast-tools"><div class="languages" aria-label="${esc(c.languages)}">${languages.map(([code,hreflang,label]) => `<a href="${pagePath(code,slug)}" lang="${code}" hreflang="${hreflang}" data-language="${code}" ${code === locale ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</div><button id="theme" class="only-js" type="button" aria-label="${esc(c.theme)}"><span aria-hidden="true" class="theme-symbol"></span><span id="theme-label">${esc(c.themeLabel)}</span></button></div>
<nav class="main-nav" aria-label="${esc(c.nav)}">${slugs.map((item,i) => `<a href="${path(item)}" ${item === slug ? 'aria-current="page"' : ''}>${esc(t.pages[pageNames[i]].nav)}</a>`).join('')}</nav></div></header>
<main id="main" class="shell">${render ? render(w) : chapters(w,name)}</main><footer class="shell foot"><a href="${path('handbook')}#sources">${esc(c.references)}</a>${next === undefined ? `<a href="${path('')}">${esc(t.site.title)}</a>` : `<a href="${path(next)}">${esc(c.next)} <span>${esc(t.pages[next].title)}</span></a>`}</footer>
<script type="application/json" id="guide-copy">${JSON.stringify(runtime).replaceAll('<','\\u003c')}</script></body></html>\n`);
  }
}

// The addresses used before the guide had languages. entry.js sends them to a language, English by default.
if (locales.en) for (const [index,slug] of slugs.entries()) {
  files.set((slug ? slug + '/' : '') + 'index.html',`<!doctype html><html lang="en" data-guide-entry="${slug ? slug + '/' : ''}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="icon" href="${base}media/icon.webp" type="image/webp"><title>${esc(pageTitle(locales.en,pageNames[index]))}</title><link rel="canonical" href="${origin}${pagePath('en',slug)}"><script src="${base}entry.js?v=${assetVersion}"></script><noscript><meta http-equiv="refresh" content="0;url=${pagePath('en',slug)}"></noscript></head><body><p>${languages.map(([code,hreflang,,name]) => `<a href="${pagePath(code,slug)}" lang="${code}" hreflang="${hreflang}">${name}</a>`).join(' · ')}</p></body></html>\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [path,content] of files) {
    const target = new URL(path,output);
    await mkdir(new URL('.',target),{recursive:true});
    await writeFile(target,content);
  }
  console.log(`Built ${codes.length * slugs.length} pages in ${codes.length} languages, the film kit (${kitFiles.length} files, ${Math.round(kitZip.length / 1024)} KB) and 2 translated prompts.`);
}
