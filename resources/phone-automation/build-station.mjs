// AirPods station tutorial → public/guides/phone-automation/<lang>/airpods-build/. Text in station/content.mjs, prices in station/bom.json.
//   node build-station.mjs [node_modules with esbuild + three@0.187.0]   (the argument also rebuilds the 3D bundle)
// Full order after a change: build-station.mjs, station/pdf.mjs, pack_public.py (in the station project), build-station.mjs, build.mjs.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, PARTS, STEPS } from './station/content.mjs';
import { SERIES, PAGES } from './reports/strings.mjs';
import { station, asset, esc, read, pub, R, HTML, IDS } from './station/render.mjs';
const here = dirname(fileURLToPath(import.meta.url)), HREF = { zh: 'zh', en: 'en', fr: 'fr' }, model = read('model.json');
if (process.argv[2]) {
  const nm = process.argv[2], esbuild = await import(join(nm, 'esbuild/lib/main.js'));
  await esbuild.build({ entryPoints: [join(here, 'src/station.js')], bundle: true, format: 'esm', minify: true, target: 'es2022', nodePaths: [nm], outfile: join(pub, 'assets/station.js'), legalComments: 'eof' });
}

for (const lang of LANGS) {
  const S = station(lang), { T, K, body } = S, route = `${R}/${lang}/airpods-build/`;
  const nav = c => `<nav class="series ${c}" aria-label="${SERIES[lang].label}">${PAGES.map(([k, path]) => `<a href="${R}/${lang}/${path}"${k === 'build' ? ' aria-current="page"' : ''}>${SERIES[lang][k]}</a>`).join('')}</nav>`;
  const data = { model: { ...model, url: asset('station.glb') }, parts: Object.fromEntries(Object.entries(PARTS).map(([k, v]) => [k, v[lang]])), steps: STEPS.map(s => ({ t: s.t[lang], p: s.p, e: s.e })), ui: { lid: T.lid, how: T.how, nogl: T.nogl } };
  const page = `<!doctype html>
<html lang="${HTML[lang]}" data-locale="${lang}" data-guide="phone-automation" data-boxes="1">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script src="/guides/theme.js?v=20260924c"></script>
<title>${T.title} · REX</title>
<meta name="description" content="${esc(T.desc)}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#f2f0ea" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0f1112" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="https://zhaoyang.fr${route}">${LANGS.map(l => `<link rel="alternate" hreflang="${HREF[l]}" href="https://zhaoyang.fr${R}/${l}/airpods-build/">`).join('')}<link rel="alternate" hreflang="x-default" href="https://zhaoyang.fr${R}/en/airpods-build/">
<meta property="og:title" content="${esc(T.title)}"><meta property="og:description" content="${esc(T.desc)}"><meta property="og:type" content="article"><meta property="og:url" content="https://zhaoyang.fr${route}">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<link rel="stylesheet" href="${asset('app.css')}"><link rel="stylesheet" href="${asset('report.css')}"><link rel="stylesheet" href="${asset('station.css')}">
<script type="module" src="${asset('station.js')}"></script>
</head>
<body class="rep b-page">
<a class="skip" href="#main">${T.h[0]}</a>
<header class="top">
<nav class="guide-navigation" aria-label="${T.title}"><a class="top-back" data-guide-home href="/guides/${lang}/">${T.back}</a></nav>
${nav('in-top')}
<button type="button" class="top-toc" aria-controls="toc" aria-expanded="false"><b data-current>${T.title}</b></button>
<nav class="top-langs" aria-label="${T.lang}">${LANGS.map(l => `<a href="${R}/${l}/airpods-build/" hreflang="${HREF[l]}" lang="${HTML[l]}"${l === lang ? ' aria-current="page"' : ''}>${l === 'zh' ? '中文' : l.toUpperCase()}</a>`).join('')}</nav>
<button type="button" class="top-theme" data-dark="${T.dark}" data-light="${T.light}"></button>
<div class="top-progress" aria-hidden="true"><i></i></div>
</header>
<nav class="toc" id="toc" aria-label="${T.title}">${nav('in-toc')}<ol><li class="toc-part"><span>${T.title}</span><ol>${IDS.map((id, n) => `<li><a href="#${id}"><span>${String(n + 1).padStart(2, '0')}</span>${[...T.nav, K.files][n]}</a></li>`).join('')}</ol></li></ol></nav>
<main id="main">
<section class="b-hero" id="top"><div class="b-copy"><h1>${T.title}</h1><p>${T.state}</p></div>
<div class="b-stage" data-slot="hero"><div class="b-view"><div class="b-gl"><img src="${asset('station-poster.webp')}" width="1200" height="800" alt="" fetchpriority="high"></div><p class="b-part" aria-live="polite">${T.how}</p><div class="b-ctl"><label>${T.ex}<input type="range" min="0" max="100" value="0" data-ex></label><button type="button" class="btn-line" data-lid aria-pressed="false">${T.lid[0]}</button><button type="button" class="btn-line" data-cut aria-pressed="false">${T.cut}</button><button type="button" class="btn-line" data-reset>${T.reset}</button></div></div></div>
</section>
${IDS.map((id, n) => `<section class="ch" id="${id}"><h2>${[...T.h, K.files][n]}</h2>${body[id]}</section>`).join('\n')}
</main>
<footer class="foot"><p>REX SAS · Toulouse</p><p><a data-guide-home href="/guides/${lang}/">${T.back}</a></p></footer>
<script type="application/json" id="page-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
  mkdirSync(join(pub, lang, 'airpods-build'), { recursive: true }); writeFileSync(join(pub, lang, 'airpods-build/index.html'), page);
  console.log(lang, page.length, 'g/h one', S.totals('a'), 'two', S.totals('b'));
}
