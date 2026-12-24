import { md, esc } from '../lib/text.mjs'; import { doc, pairs, bullets, table, paras } from '../lib/doc.mjs';
const when = (d, l) => { const [y, m, j] = d.split('-').map(Number), o = { year: 'numeric', month: 'long', timeZone: 'UTC' }; if (j) o.day = 'numeric'; return new Date(Date.UTC(y, m - 1, j || 1)).toLocaleDateString({ zh: 'zh-CN', en: 'en-GB', fr: 'fr-FR' }[l], o).replace(/^1 /, l === 'fr' ? '1er ' : '1 '); };
export default function render(c, ctx) {
  const years = [...new Set(c.list.map(x => x.d.slice(0, 4)))];
  return doc(c, ctx, [['candidats', c.firstName, bullets(c.first, ctx)], ['examen', c.examName, paras(c.exam, ctx) + table(c.examTable, ctx) + paras([c.examNote], ctx)], ...years.map(y => ['a' + y, y, `<div class="chg-h" aria-hidden="true"><span>${esc(c.head[1])}</span><span>${esc(c.head[2])}</span></div><ol class="chg">${c.list.filter(x => x.d.startsWith(y)).map(x => `<li${x.k ? ` id="${x.k}"` : ''}><time datetime="${x.d}">${esc(when(x.d, ctx.lang).replace(ctx.lang === 'zh' ? /^\d{4}年/ : / \d{4}$/, ''))}</time><h3>${md(x.h, ctx)}</h3><dl><div><dt>${esc(c.head[1])}</dt><dd>${md(x.old, ctx)}</dd></div><div><dt>${esc(c.head[2])}</dt><dd>${md(x.now, ctx)}</dd></div></dl></li>`).join('')}</ol>`]),
    ['bientot', c.soonName, bullets(c.soon, ctx)], ['faux', c.falseName, pairs(c.falses, ctx)]], { cls: 'new' });
}
export const need = { css: ['doc', 'nouveautes'], js: ['toc'] };
