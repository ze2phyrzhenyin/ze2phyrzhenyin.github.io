import { md, esc } from '../lib/text.mjs'; import { doc, table, pairs, paras, bullets } from '../lib/doc.mjs';
const stack = (t, ctx) => table(t, ctx).replace('class="tbl"', 'class="tbl stack"');
export default (c, ctx) => doc(c, ctx, [
  ['choix', c.comboName, `<div class="combos">${c.combos.map(x => `<section><h3>${md(x.n, ctx)}</h3><p class="cost">${md(x.cost, ctx)}</p>${bullets(x.items, ctx)}<p>${md(x.why, ctx)}</p></section>`).join('')}</div>`, 'wide'],
  ['apps', c.tableName, stack(c.table, ctx), 'wide'], ['trier', c.pickName, bullets(c.pick, ctx)], ['livres', c.bookName, stack(c.books, ctx) + `<p>${md(c.bookNote, ctx)}</p>`],
  ['langues', c.langName, bullets(c.lang, ctx)], ['stage', c.courseName, paras(c.course, ctx)], ['resilier', c.stopName, pairs(c.stop, ctx)]], { cls: 'mat' });
export const need = { css: ['doc', 'materiel'], js: ['toc'] };
