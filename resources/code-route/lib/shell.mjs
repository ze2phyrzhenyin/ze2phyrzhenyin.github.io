import { esc, plain } from './text.mjs';
export const LANGS = ['zh', 'en', 'fr'], HL = { zh: 'zh-Hans', en: 'en', fr: 'fr' }, NAME = { zh: '中文', en: 'EN', fr: 'FR' };
export const ORDER = ['plan', 'regles', 'personnes', 'panneaux', 'lexique', 'questions', 'inscription', 'examen', 'materiel', 'experiences', 'nouveautes'];
const SITE = 'https://zhaoyang.fr', BASE = '/guides/code-de-la-route';
const path = (l, p) => `${BASE}/${l}/${p === 'home' ? '' : p + '/'}`;
export const icon = { back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>', theme: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 1.8a6.2 6.2 0 0 1 0 12.4z" fill="currentColor"/></svg>' };
export function shell({ lang, page, ui, title, desc, body, css, js, bodyClass = '', head = '', assets }) {
  const up = page === 'home' ? '' : '../', t = page === 'home' ? `${ui.site}｜zhaoyang.fr` : `${title}｜${ui.site}`, u = p => up + (p === 'home' ? '' : p + '/') || './';
  return `<!doctype html>
<html lang="${ui.htmlLang}" data-locale="${lang}" data-guide="code-de-la-route" data-page="${page}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<script src="/guides/theme.js?v=20260924c"></script>
<title>${esc(lang === 'zh' ? t : t.replace(/｜/g, ' | '))}</title>
<meta name="description" content="${esc(plain(desc))}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#e9ecec" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#14181b" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${SITE}${path(lang, page)}">
${LANGS.map(l => `<link rel="alternate" hreflang="${HL[l]}" href="${SITE}${path(l, page)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${SITE}${path('en', page)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(plain(desc))}"><meta property="og:type" content="article"><meta property="og:image" content="${SITE}${BASE}/assets/og.jpg">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<link rel="preload" href="${assets}/fonts/barlow-500.woff2" as="font" type="font/woff2" crossorigin>
${css.map(c => `<link rel="stylesheet" href="${assets}/${c}">`).join('')}${head}
${js.map(j => `<script type="module" src="${assets}/${j}"></script>`).join('')}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">${esc(ui.skip)}</a>
<header class="top">
<a class="back" href="/guides/${lang}/" aria-label="${esc(ui.back)}">${icon.back}</a><a class="name" href="${u('home')}"${page === 'home' ? ' aria-current="page"' : ''}>${esc(ui.site)}</a>
<nav class="tabs" id="pages" aria-label="${esc(ui.nav)}">${ORDER.map(p => `<a href="${u(p)}"${p === page ? ' aria-current="page"' : ''}>${esc(ui.pages[p])}</a>`).join('')}</nav>
<button class="all" type="button" aria-expanded="false" aria-controls="pages">${esc(ui.more)}</button>
<div class="tools"><nav class="langs" aria-label="${esc(ui.langs)}">${LANGS.map(l => `<a href="${page === 'home' ? '../' : '../../'}${l}/${page === 'home' ? '' : page + '/'}" hreflang="${HL[l]}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${NAME[l]}</a>`).join('')}</nav><button class="mode" type="button" aria-label="${esc(ui.theme)}">${icon.theme}</button></div>
</header>
${body}
<footer class="foot"><p>${esc(ui.checked)} <a href="${u('sources')}">${esc(ui.footSources)}</a></p><p>${esc(ui.footNote)}</p></footer>
</body>
</html>
`;
}
