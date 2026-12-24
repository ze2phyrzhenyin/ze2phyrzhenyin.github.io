import { md, esc } from '../lib/text.mjs'; import { SOURCES } from '../content/sources.mjs'; import { Q } from '../content/questions.mjs'; import { stage } from './regles.mjs';
export const FAMILY = ['prio', 'gauche', 'rond', 'agent', 'zone', 'garer', 'doubler'];
export default function render(c, ctx) {
  const lessons = [...ctx.all.regles.lessons.map(l => [l.id, l.name, 'regles']), ...ctx.all.personnes.lessons.map(l => [l.id, l.name, 'personnes'])], tr = ctx.lang === 'en' ? ctx.en : null;
  const data = Q.map(q => { const src = q[2].split(' ').map(i => { if (!SOURCES[i]) ctx.miss(i); else ctx.use(i); return SOURCES[i]?.slice(0, 2); }).filter(Boolean); return [q[0], q[1], src, q[3], q[4], q[5], ...(ctx.lang === 'zh' ? [q[6], q[7]] : ctx.lang === 'en' ? tr?.[q[0]] ?? [null, null] : [null, null])]; });
  const t = Object.fromEntries(Object.entries(c).filter(([k]) => !['title', 'desc', 'intro'].includes(k)));
  return `<main id="main" class="desk"><header class="head"><h1>${md(c.title, ctx)}</h1><p>${md(c.intro, ctx)}</p></header>
<div class="modes" role="group">${Object.entries(c.modes).map(([k, v], i) => `<button type="button" data-mode="${k}" aria-pressed="${!i}">${esc(v)}<span></span></button>`).join('')}</div>
<section class="menu" data-for="lesson"><p>${md(c.lessonNote, ctx)}</p><ul class="pick">${lessons.map(([id, name, page], i) => `<li><button type="button" data-lesson="${id}" data-page="${page}"><b>${i + 1}</b><span>${md(name, ctx)}</span><i></i></button></li>`).join('')}</ul></section>
<section class="menu" data-for="set" hidden>${c.setNote.map(x => `<p>${md(x, ctx)}</p>`).join('')}<p class="row"><button type="button" class="big-go" data-start="set">${esc(c.setStart)}</button><label class="tick" hidden><input type="checkbox" name="read">${esc(c.read)}</label></p><div class="past"></div></section>
<section class="menu" data-for="back" hidden><p>${md(c.backNote, ctx)}</p><p class="back-now"></p><p class="row"><button type="button" class="big-go" data-start="back"></button></p></section>
<section class="play" hidden aria-live="off"><div class="play-bar"><button type="button" class="play-quit">${esc(c.quit)}</button><p class="play-n"></p><div class="play-time"><i></i></div><p class="play-s"></p></div>
<div class="play-in">${stage(ctx, 'prio').replace('class="stage "', 'class="stage" ')}<div class="play-q"></div></div></section>
<section class="end" hidden></section>
<script type="application/json" id="quiz">${JSON.stringify({ q: data, t, family: FAMILY, assets: ctx.assets }).replace(/</g, '\\u003c')}</script></main>`;
}
export const need = { scenes: true, css: ['stage', 'quiz', 'questions'], js: ['questions'] };
