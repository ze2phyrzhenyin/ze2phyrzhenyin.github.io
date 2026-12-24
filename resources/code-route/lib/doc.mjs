// The reading pages: a heading, the list of parts on the left, the parts.
import { md, esc } from './text.mjs';
export { table } from '../pages/regles.mjs';
export const pairs = (list, ctx, cls = '') => `<dl class="pairs ${cls}">${list.map(([a, b]) => `<div><dt>${md(a, ctx)}</dt><dd>${md(b, ctx)}</dd></div>`).join('')}</dl>`;
export const ol = (list, ctx) => `<ol class="seq2">${list.map(([a, b]) => `<li><h3>${md(a, ctx)}</h3><p>${md(b, ctx)}</p></li>`).join('')}</ol>`;
export const paras = (list, ctx) => list.map(x => `<p>${md(x, ctx)}</p>`).join('');
export const bullets = (list, ctx) => `<ul class="plain">${list.map(x => `<li>${md(x, ctx)}</li>`).join('')}</ul>`;
/** parts: [id, name, html, class?] */
export function doc(c, ctx, parts, { lead = '', cls = '' } = {}) {
  return `<main id="main" class="doc ${cls}"><header class="head"><h1>${md(c.title, ctx)}</h1>${c.intro ? `<p>${md(c.intro, ctx)}</p>` : ''}${lead}</header>
<nav class="toc" aria-label="${esc(ctx.ui.more)}"><ol>${parts.map(([id, n]) => `<li><a href="#${id}">${md(n, ctx).replace(/<span class="src">.*?<\/span>/g, '')}</a></li>`).join('')}</ol></nav>
<div class="parts">${parts.map(([id, n, h, k = '']) => `<section id="${id}" class="${k}"><h2>${md(n, ctx)}</h2>${h}</section>`).join('\n')}</div></main>`;
}
