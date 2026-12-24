import { md, ps, esc, plain } from '../lib/text.mjs';
export const table = (t, ctx) => `<div class="tbl"><table><thead><tr>${t.head.map((h, i) => i || h ? `<th scope="col">${md(h, ctx)}</th>` : '<td></td>').join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, i) => i ? `<td data-h="${esc(plain(t.head[i]))}">${c === '' ? '' : md(c, ctx)}</td>` : `<th scope="row">${md(c, ctx)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export function lesson(l, n, ctx, extra = '') {
  const { ui } = ctx;
  return `<section class="lesson" id="${l.id}" data-lesson="${l.id}" aria-labelledby="h-${l.id}">
<h2 id="h-${l.id}"><span class="no">${n}</span>${md(l.name, ctx)}</h2>
${l.steps.map((s, i) => `<div class="step" id="${l.id}-${i + 1}"${s.put ? ` data-put="${esc(s.put)}"` : ''}><h3>${md(s.h, ctx)}</h3>${s.list ? `<ol class="seq">${s.list.map(x => `<li>${md(x, ctx)}</li>`).join('')}</ol>` : ''}${s.table ? table(s.table, ctx) : ''}${ps(s.p, ctx)}${s.html ?? ''}</div>`).join('\n')}
${l.slips?.length ? `<div class="step slips"><h3>${esc(ui.slips)}</h3><ul>${l.slips.map(x => `<li>${md(x, ctx)}</li>`).join('')}</ul></div>` : ''}
${l.fine ? `<p class="fine"><b>${esc(ui.fine)}</b> ${md(l.fine, ctx)}</p>` : ''}
${l.fr?.length ? `<div class="phr"><h3>${esc(ui.phr)}</h3><dl>${l.fr.map(([a, b]) => `<div><dt>${md(a, ctx)}</dt><dd>${md(b, ctx)}</dd></div>`).join('')}</dl></div>` : ''}
${extra}</section>`;
}
export function stage(ctx, first, cls = '') { const { ui, assets } = ctx; return `<div class="stage ${cls}" data-scene="${first}"><div class="stage-pic"><picture><source media="(max-width:760px)" srcset="${assets}/posters/${first}-m.webp"><img class="stage-poster" src="${assets}/posters/${first}.webp" alt="" fetchpriority="high"></picture></div><div class="stage-none" hidden></div></div>`; }
export default function render(c, ctx) {
  return `<main id="main" class="road">
<nav class="rail" aria-label="${esc(ctx.ui.lessons)}"><ol>${c.lessons.map((l, i) => `<li><a href="#${l.id}"${i ? '' : ' aria-current="true"'}><b>${i + 1}</b><span>${md(l.name, ctx)}</span></a></li>`).join('')}</ol></nav>
<div class="read"><header class="head"><h1>${md(c.title, ctx)}</h1><p class="wide-only">${md(c.intro, ctx)}</p><p class="phone-only">${md(c.introPhone, ctx)}</p></header>
${c.lessons.map((l, i) => lesson(l, i + 1, ctx, ctx.practice?.(l.id) ?? '')).join('\n')}</div>
<aside class="model">${stage(ctx, c.lessons[0].id)}<p class="how">${esc(ctx.ui.stage.how)} <span>${esc(ctx.ui.stage.again)}</span></p></aside>
</main>`;
}

export const need = { scenes: true, css: ['stage', 'regles', 'quiz'], js: ['regles'] };
