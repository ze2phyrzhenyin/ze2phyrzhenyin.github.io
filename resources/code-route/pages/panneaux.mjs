import { existsSync } from 'node:fs';
import { md, esc, refs } from '../lib/text.mjs'; import { doc, bullets } from '../lib/doc.mjs'; import { SIGNS, SHAPES, CATS, PAIRS } from '../content/signs.mjs'; import { SOURCES } from '../content/sources.mjs';
const DIR = new URL('../../../public/guides/code-de-la-route/assets/signs/', import.meta.url).pathname, by = new Map(SIGNS.map(s => [s.code, s]));
const part = n => { const p = n < 42 ? 2 : n < 49 ? 3 : n < 70 ? 4 : 5; return Object.values(SOURCES).find(s => s[0] === `IISR, partie ${p}`)?.[1]; }, arr = Object.values(SOURCES).find(s => s[0].startsWith('Arrêté du 24'))?.[1];
/** "IISR art. 42-3 B", "Code R.415-5", "Arrêté 1967 art. 3" as links to the text they name. */
function source(x, ctx) {
  if (/^c3-/.test(x)) return SOURCES[x] ? [SOURCES[x][0], SOURCES[x][1]] : (ctx.miss(x), null);
  const a = x.match(/^Code ([LRD])\.(\d[\d-]*)/); if (a) { const s = SOURCES[a[1] + a[2]]; return [x.replace(/^Code /, '').replace(/([LRD])\./g, '$1'), s?.[1] ?? 'https://codes.droit.org/PDF/Code%20de%20la%20route.pdf']; }
  const i = x.match(/^IISR art\. (\d+)/); if (i) return [x, part(+i[1])]; if (/^Arrêté 1967/.test(x)) return [x, arr]; return [x, arr];
}
// What people type when they do not know the name: colours, outline, nickname.
const LOOK = {
  zh: s => /^B6/.test(s.code) ? '红边蓝底 蓝底红边 红圈 不能停 不准停 禁停 禁止停车 停车' : s.shape === 'temp' ? '黄底 黄色 临时 施工' : ({ danger: '红边 白底 警告', interdiction: '红边 红圈 白底 不许 禁止', obligation: '蓝底 蓝色 必须', fin: '黑杠 白底 解除 取消', indication: '蓝底 蓝色', service: '蓝边 白底' })[s.cat] ?? { octagon: '红底 停车让行', diamond: '黄底 黄色 优先', inverted: '红边 白底 让行' }[s.shape] ?? '',
  en: s => /^B6/.test(s.code) ? 'red edge ring border blue background no parking no stopping' : s.shape === 'temp' ? 'yellow roadworks temporary' : ({ danger: 'red edge border white warning', interdiction: 'red edge ring border white background no ban forbidden', obligation: 'blue background must', fin: 'black bar white background end', indication: 'blue background', service: 'blue border white' })[s.cat] ?? { octagon: 'red background', diamond: 'yellow background', inverted: 'red border white yield' }[s.shape] ?? '',
  fr: s => /^B6/.test(s.code) ? 'bord rouge fond bleu cercle rouge stationnement arrêt interdit' : s.shape === 'temp' ? 'fond jaune chantier travaux temporaire' : ({ danger: 'bord rouge fond blanc', interdiction: 'bord rouge cercle rouge fond blanc interdit', obligation: 'fond bleu obligatoire', fin: 'barre noire fond blanc fin', indication: 'fond bleu', service: 'bord bleu fond blanc' })[s.cat] ?? { octagon: 'fond rouge', diamond: 'fond jaune', inverted: 'bord rouge fond blanc' }[s.shape] ?? '',
};
export default function render(c, ctx) {
  const l = ctx.lang, img = (code, cls = '') => { const s = by.get(code); if (!s) { ctx.miss('sign ' + code); return ''; } if (!existsSync(DIR + s.svg)) ctx.miss('drawing ' + s.svg); return `<img class="${cls}" src="${ctx.assets}/signs/${s.svg}" alt="${esc(s[l])}" loading="lazy" decoding="async">`; };
  const read = `<ul class="shapes">${c.read.map(([k, a, b]) => `<li>${img(k)}<div><h3>${md(a, ctx)}</h3><p>${md(b, ctx)}</p></div></li>`).join('')}</ul><h3>${md(c.colourName, ctx)}${md(c.colourSrc, ctx)}</h3><ul class="cols">${c.colours.map(([bg, fg, n, t]) => `<li><b style="background:${bg};color:${fg}">${esc(n)}</b><span>${md(t, ctx)}</span></li>`).join('')}</ul>`;
  const pairs = `<ul class="twins">${PAIRS.map(p => `<li><div><a href="#${p.a}">${img(p.a)}<span>${p.a}</span></a><a href="#${p.b}">${img(p.b)}<span>${p.b}</span></a></div><p>${esc(p[l])}</p></li>`).join('')}</ul>`;
  const chips = (g, list) => `<div class="chips" role="group" aria-label="${esc(g === 'shape' ? c.byShape : c.byCat)}"><span>${esc(g === 'shape' ? c.byShape : c.byCat)}</span><button type="button" data-g="${g}" data-v="" aria-pressed="true">${esc(c.any)}</button>${list.map(x => `<button type="button" data-g="${g}" data-v="${x.id}" aria-pressed="false">${esc(x[l])}</button>`).join('')}</div>`;
  const order = CATS.flatMap(k => SIGNS.filter(s => s.cat === k.id));
  const all = `<div class="sg-tools">${chips('cat', CATS)}${chips('shape', SHAPES)}<label><span>${esc(c.find)}</span><input type="search" name="q" autocomplete="off" spellcheck="false" placeholder="${esc(c.hintFind)}"></label><p class="sg-n" role="status"></p></div>
<div class="sg-all"><div>${CATS.map(k => `<section class="sg-cat" data-cat="${k.id}"><h3>${esc(k[l])}</h3><p>${esc(k.how[l])}</p><ul>${order.filter(s => s.cat === k.id).map(s => `<li><button type="button" id="${s.code}" data-shape="${s.shape}">${img(s.code)}<b>${s.code}</b><span>${esc(s[l])}</span></button></li>`).join('')}</ul></section>`).join('')}</div><aside class="sg-one" tabindex="-1"><p class="hint">${esc(c.hint)}</p></aside></div>`;
  const when = d => new Date(d + 'T00:00:00Z').toLocaleDateString({ zh: 'zh-CN', en: 'en-GB', fr: 'fr-FR' }[l], { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' });
  const data = Object.fromEntries(order.map(s => [s.code, { n: s[l], k: `${LOOK[l](s)} ${SHAPES.find(x => x.id === s.shape)?.[l] ?? ''} ${CATS.find(x => x.id === s.cat)?.[l] ?? ''}`, f: l === 'fr' ? '' : s.fr, i: s.svg, r: s.rule[l], a: s.from[l], b: s.to[l], p: s.pair ?? [], d: s.new ? c.isNew.replace('{d}', when(s.new)) : '', s: [...new Map(s.src.map(x => source(x, ctx)).filter(Boolean).map(x => [x[0], x])).values()] }]));
  const t = Object.fromEntries(['from', 'to', 'rule', 'near', 'close', 'hint', 'count', 'none'].map(k => [k, c[k]]));
  return doc(c, ctx, [['lire', c.readName, read, 'wide'], ['jumeaux', c.pairName, pairs, 'wide'], ['ordre', c.orderName, bullets(c.order, ctx)], ['tous', c.allName, all, 'wide']], { cls: 'pan' }) + `<script type="application/json" id="signs">${JSON.stringify({ s: data, t, base: ctx.assets + '/signs/' }).replace(/</g, '\\u003c')}</script>`;
}
export const need = { css: ['doc', 'panneaux'], js: ['panneaux'] };
