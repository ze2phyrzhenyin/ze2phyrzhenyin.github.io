import { md, esc } from '../lib/text.mjs'; import { doc, table, paras, bullets } from '../lib/doc.mjs';
export default function render(c, ctx) {
  const F = c.fork, set = (name, q, o, hide) => `<fieldset class="ask" data-q="${name}"${hide ? ' hidden' : ''}><legend>${esc(q)}</legend><div>${Object.entries(o).map(([k, v]) => `<label><input type="radio" name="${name}" value="${k}"><span>${esc(v)}</span></label>`).join('')}</div></fieldset>`;
  const fork = `<form class="fork">${set('q1', F.q1, F.a1)}${set('q3', F.q3, F.a3, true)}${set('q2', F.q2, F.a2, true)}<div class="fork-out" aria-live="polite">${Object.entries(F.r).map(([k, v]) => `<p data-r="${k}">${md(v, ctx)}</p>`).join('')}</div></form><h3 class="also">${md(F.alsoName, ctx)}</h3>${bullets(F.also, ctx)}`;
  const stack = t => table(t, ctx).replace('class="tbl"', 'class="tbl stack"');
  return doc(c, ctx, [
    ['fork', c.forkName, fork, 'wide'],
    ['neph', c.nephName, paras(c.neph, ctx) + `<p><a class="go" href="${esc(c.nephGo[1])}" target="_blank" rel="noopener noreferrer">${esc(c.nephGo[0])}</a></p>`],
    ['papiers', c.who.name, stack(c.who), 'wide'], ['refus', c.backName, bullets(c.back, ctx)],
    ['reserver', c.bookName, paras(c.book, ctx) + `<h3>${md(c.ops.name, ctx)}</h3>` + stack(c.ops) + `<p>${md(c.opsNote, ctx)}</p>`],
    ['seul', c.soloName, paras(c.solo, ctx)], ['aides', c.payName, bullets(c.pay, ctx)], ['langue', c.helpName, paras(c.help, ctx)],
  ], { cls: 'reg' });
}
export const need = { css: ['doc', 'inscription'], js: ['inscription'] };
