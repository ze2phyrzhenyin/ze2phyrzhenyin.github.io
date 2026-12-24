import { md, esc } from '../lib/text.mjs'; import { stage } from './regles.mjs';
export default function render(c, ctx) {
  const { ui, assets, all } = ctx, road = all.regles.lessons, people = all.personnes.lessons, up = '';
  return `<main id="main" class="home">
<section class="hero"><div class="hero-t"><h1>${md(c.h1, ctx)}</h1>${c.lead.map(x => `<p>${md(x, ctx)}</p>`).join('')}<p class="acts"><a class="go" href="regles/">${esc(c.first)}</a><a href="${ctx.lang === 'fr' ? 'plan/' : 'inscription/#fork'}">${esc(c.planLink)}</a></p></div>
<div class="hero-s"><picture class="ghost"><source media="(max-width:760px)" srcset="${assets}/posters/prio-m.webp"><img class="on-l" src="${assets}/posters/hero.webp" alt="" fetchpriority="high"><img class="on-d" src="${assets}/posters/hero-dark.webp" alt="" loading="lazy"></picture>${stage(ctx, 'prio')}</div></section>
<section class="six"><h2>${md(c.stepsName, ctx)}</h2><ol>${c.steps.map(([a, b, to]) => `<li><h3><a href="${to.slice(1).replace(/#|$/, m => '/' + m)}">${md(a, ctx)}</a></h3><p>${md(b, ctx)}</p></li>`).join('')}</ol></section>
<section class="facts"><h2>${md(c.factsName, ctx)}</h2><ul>${c.facts.map(([a, b]) => `<li><b>${md(a, ctx)}</b><span>${md(b, ctx)}</span></li>`).join('')}</ul></section>
<section class="lands"><header><h2>${md(c.landsName, ctx)}</h2><p class="wide-only">${md(c.landsNote, ctx)}</p><p class="phone-only">${md(c.landsNotePhone, ctx)}</p></header><ol>${road.map((l, i) => `<li><a class="land" href="regles/#${l.id}" data-id="${l.id}"><span class="land-pic"><img class="on-l" src="${assets}/posters/${l.id}${i < 2 ? '' : '-s'}.webp" alt="" loading="lazy" width="640" height="480"><img class="on-d" src="${assets}/posters/${l.id}${i < 2 ? '' : '-s'}-dark.webp" alt="" loading="lazy" width="640" height="480"></span><span class="land-n"><b>${i + 1}</b>${md(l.name, ctx)}</span></a></li>`).join('')}</ol></section>
<section class="rest"><div><h2>${md(c.restName, ctx)}</h2><p>${md(c.restNote, ctx)}</p></div><ol start="${road.length + 1}">${people.map((l, i) => `<li><a href="personnes/#${l.id}"><b>${road.length + i + 1}</b>${md(l.name, ctx)}</a></li>`).join('')}</ol></section>
<section class="more"><h2>${md(c.moreName, ctx)}</h2><dl>${c.more.map(([p, t]) => `<div><dt><a href="${p}/">${esc(ui.pages[p])}</a></dt><dd>${md(t, ctx)}</dd></div>`).join('')}</dl></section>
</main>`;
}
export const need = { scenes: true, css: ['stage', 'home'], js: ['home'] };
