import { play, stop, record, call, code, WHY } from './voix.js?v=04b871a5';
import { advice, has } from './sons.js?v=04b871a5';
const $ = (q, e = document) => e.querySelector(q), V = $('#v'), esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fr = (s, c = '') => `<span lang="fr" class="${c}">${esc(s)}</span>`, ICON = '<svg viewBox="0 0 15 17" aria-hidden="true"><path d="M1 1v15l13-7.5z"/></svg>';
const pbtn = (k, label = '播放', c = '') => !SONS.has(k) ? '' : `<button class="play ${c}" data-play="${k}" aria-label="${esc(label)}">${ICON}</button>`;
const mem = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('tlj-' + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem('tlj-' + k, JSON.stringify(v)) };
const day = '01', J = await (await fetch(`jours/${day}.json`)).json(), snd = k => `audio/${day}/${k}.mp3`, IM = await fetch('mots/index.json').then(r => r.json()).catch(() => ({})), P = await fetch('images/points.json').then(r => r.json()).catch(() => ({})), SONS = new Set(await fetch(`audio/${day}/sons.json`).then(r => r.json()).catch(() => [])), slow = k => SONS.has(k) ? `<button class="sm" data-slow="${k}">慢速</button>` : '', said = (k, t) => SONS.has(k) ? `<button class="linkish" data-play="${k}" lang="fr">${esc(t)}</button>` : fr(t);
let S = { sc: 0, st: 0, fr: true, zh: false, all: false }, talk = null, busy = null;
// ---- one recording button for the whole site ----
/** @param opt {btn, text, out, after}: records, checks the pronunciation of `text`, writes the result into `out` */
async function speak({ btn, out, idle, go }) {
  if (busy) { busy.stop(); return; } stop(); const say = h => { out.innerHTML = h; };
  try {
    btn.disabled = true; const r = await record({}); busy = r; btn.disabled = false; btn.classList.add('rec'); btn.innerHTML = '<i></i>停止录音'; say('');
    const a = await r.done; busy = null; btn.classList.remove('rec'); btn.disabled = true; btn.textContent = '正在检查'; await go(a);
  } catch (e) { say(`<p class="err" role="alert">${WHY[e.message] || WHY.panne}</p>`); }
  busy = null; btn.disabled = false; btn.classList.remove('rec'); btn.innerHTML = idle;
}
/** the sentence with the words to correct underlined, and one line of advice per word */
function result(o, text, url) {
  const mine = url ? `<button class="sm" data-url="${url}">播放我的录音</button>` : ''; if (!o.compris) return `<div class="res"><p>没有听清这句话。请靠近麦克风，按原句再读一遍。</p><p class="bar">${mine}</p></div>`;
  let i = 0; const low = s => s.toLowerCase().replace(/’/g, "'"), marked = o.mots.reduce((h, m) => { const k = low(text).indexOf(m.mot, i); if (k < 0) return h; h += esc(text.slice(i, k)) + (has(m) ? `<mark>${esc(text.slice(k, k + m.mot.length))}</mark>` : esc(text.slice(k, k + m.mot.length))); i = k + m.mot.length; return h; }, '') + esc(text.slice(i));
  const bad = o.mots.filter(has); note(bad);
  return `<div class="res">${bad.length ? `<p class="fr" lang="fr">${marked}</p><ul>${bad.map(m => `<li>${fr(m.mot, 'b')} <span class="ipa">[${esc(m.ipa.normalize('NFC'))}]</span>　${advice(m).map(esc).join('<br>')}</li>`).join('')}</ul>` : '<p class="ok">未发现需要纠正的发音。</p>'}<p class="bar">${mine}</p></div>`;
}
function note(bad) { const m = mem.get('sons', {}); for (const w of bad) for (const f of w.fautes) { const k = f.son; (m[k] ??= { n: 0, mots: [] }).n++; m[k].mots = [...new Set([w.mot, ...m[k].mots])].slice(0, 6); } mem.set('sons', m); }
const checker = (text, out, after) => async a => { const o = await call('prononcer', { texte: text, son: a.son }); out.innerHTML = result(o, text.replace(/\(e\)/g, ''), a.url); after?.(o); };
// ---- the picture ----
const LAYERS = { gare: ['gare-train', 'gare-devant', 'gare-moi-guichet', 'gare-moi-quai'], ambassade: ['ambassade-moi', 'ambassade-passeport'], cafe: [] };
const HEAD = { gare: { moi: 'moi-guichet', agente: 'employee', annonce: 'board' }, quai: { moi: 'moi-quai', employe: 'moi-quai', annonce: 'board' }, ambassade: { moi: 'moi', employe: 'clerk' }, cafe: { moi: 'moi', lea: 'lea' } };
function picture(sc) {
  const p = P[sc.image]; if (!p) return '<div class="plan"></div>';
  const b = p.board && sc.tableau ? `<div class="board" lang="fr" style="left:${p.board.x * 100}%;top:${p.board.y * 100}%;width:${p.board.w * 100}%;height:${p.board.h * 100}%">${sc.tableau.map(t => `<div><span>${t[0]}</span><span>${t[1]}</span><b class="${/heure/.test(t[2]) ? 'ok' : ''}">${t[2]}</b></div>`).join('')}</div>` : '';
  const c = p.calendar && sc.calendrier ? `<div class="cal" lang="fr" style="left:${p.calendar.x * 100}%;top:${p.calendar.y * 100}%;width:${p.calendar.w * 100}%;height:${p.calendar.h * 100}%"><b>${sc.calendrier.split(' ')[0]}</b>${sc.calendrier.split(' ')[1]}</div>` : '';
  return `<div class="plan" style="--ar:${p.w / p.h}"><img src="images/${sc.image}.webp" alt="">${LAYERS[sc.image].map(l => `<img src="images/${l}.webp" data-l="${l}" alt="" ${l.endsWith('devant') ? '' : 'hidden'}>`).join('')}${b}${c}${p.clock && sc.heure ? face(p.clock, minutes(sc.heure)) : ''}</div>`;
}
function stage(sc, who, k) {
  const el = $('.plan'), p = P[sc.image]; if (!el || !p) return; const box = el.parentElement, show = (l, v) => { const i = $(`[data-l="${l}"]`, el); if (i) i.hidden = !v; };
  if (sc.image === 'gare') { show('gare-moi-guichet', sc.id === 'gare'); show('gare-moi-quai', sc.id === 'quai'); const t = $('[data-l="gare-train"]', el); if (t) { const here = sc.id === 'quai' && k >= steps(sc).length - 1; if (t.hidden) { t.style.transform = `translateX(${-p.train * 100}%)`; t.hidden = false; t.getBoundingClientRect(); } t.style.transform = here ? 'none' : `translateX(${-p.train * 100}%)`; } }
  if (sc.image === 'ambassade') { show('ambassade-moi', true); show('ambassade-passeport', true); }
  const h = p.heads?.[HEAD[sc.id][who]] || p.heads?.[HEAD[sc.id].moi]; $('.tag', el)?.remove();
  if (h) { const t = document.createElement('div'), n = J.personnes[who]; t.className = 'tag' + (h.up ? ' up' : ''); t.textContent = who === 'employe' && sc.id === 'quai' ? '电话：大使馆' : n.zh; t.style.left = h.x * 100 + '%'; t.style.top = h.y * 100 + '%'; el.append(t); }
  const w = el.offsetWidth, W = box.clientWidth, x = Math.min(0, Math.max(W - w, W / 2 - (h ? h.x : .5) * w)); el.style.transform = `translateX(${x}px)`;
}
// ---- dialogue: a step is what the others say, then the learner's turn ----
function steps(sc) { const o = []; let c = { them: [], me: null }; sc.tours.forEach((t, i) => { t = { ...t, k: `t-${sc.id}-${i}` }; if (t.qui === 'moi') { c.me = t; o.push(c); c = { them: [], me: null }; } else c.them.push(t); }); if (c.them.length) o.push(c); return o; }
const IDLE = '<i></i>开始录音';
function dialogue(auto) {
  const sc = J.scenes[S.sc], L = steps(sc), c = L[S.st], next = S.st < L.length - 1, ns = J.scenes[S.sc + 1];
  V.innerHTML = `<div class="scene ${sc.id === 'cafe' ? 'soir' : ''}">${picture(sc)}<div class="top"><h1>${J.titre.zh}</h1><p lang="fr">${J.titre.fr}</p></div><div class="stops">${J.scenes.map((s, i) => `<button class="st" data-sc="${i}" ${i === S.sc ? 'aria-current="step"' : ''}>${s.zh}<small lang="fr">${s.heure}</small></button>`).join('')}</div></div>
  <div class="low"><section>${S.st ? '' : `<p class="situ">${sc.situ}</p>`}${c.them.map(t => `<div class="say"><div class="who"><b>${J.personnes[t.qui].zh}${t.tel ? '（电话）' : ''}</b>${pbtn(t.k)}${slow(t.k)}</div>${S.fr ? `<p class="fr" lang="fr">${esc(t.fr)}</p>` : ''}${S.zh ? `<p class="zh">${t.zh}</p>` : ''}</div>`).join('')}
  <div class="bar"><button class="sm" data-t="fr" aria-pressed="${S.fr}">法语原文</button><button class="sm" data-t="zh" aria-pressed="${S.zh}">中文译文</button><button class="sm" data-t="all" aria-pressed="${S.all}">整段对话</button></div>
  ${S.all ? `<ul class="all">${sc.tours.map((t, i) => `<li><b>${J.personnes[t.qui].zh}</b>${said(`t-${sc.id}-${i}`, t.fr)}${S.zh ? `<p class="zh">${t.zh}</p>` : ''}</li>`).join('')}</ul>` : ''}</section>
  <section class="turn">${c.me ? `<p class="lab">你要说</p><p class="but">${c.me.but}</p>${S.fr ? `<p class="fr" lang="fr">${esc(c.me.fr)}</p>${S.zh ? `<p class="zh">${c.me.zh}</p>` : ''}<div class="who">${pbtn(c.me.k, '播放示范', 's')}${slow(c.me.k)}</div>` : ''}<div class="go"><button class="main" data-rec>${IDLE}</button>${S.st || S.sc ? '<button data-prev>上一句</button>' : ''}<button data-next>${next ? '下一句' : '继续'}</button></div><p class="note">录音只用于检查发音，检查后不保存。</p><div data-out aria-live="polite"></div>` : `<div class="go"><button data-prev>上一句</button><button class="main" data-next>${ns ? `下一段：${ns.zh}` : J.libre.zh}</button></div>`}</section></div>`;
  stage(sc, c.them[0]?.qui || 'moi', S.st); preload(sc, L[S.st + 1]);
  const run = async () => { for (const t of c.them) { stage(sc, t.qui, S.st); if (!SONS.has(t.k)) return; if (!await play(snd(t.k), { btn: $(`[data-play="${t.k}"]`) })) return; } if (c.me) stage(sc, 'moi', S.st); }; if (auto && c.them.length) run();
  const rec = $('[data-rec]'); if (rec) rec.onclick = () => { stage(sc, 'moi', S.st); const out = $('[data-out]'); speak({ btn: rec, out, idle: IDLE, go: checker(c.me.fr, out) }); };
}
const pre = new Set(), preload = (sc, n) => [...(n?.them || []), n?.me].filter(t => t && SONS.has(t.k)).forEach(t => { if (!pre.has(t.k)) { pre.add(t.k); const l = document.createElement('link'); l.rel = 'prefetch'; l.href = snd(t.k); document.head.append(l); } });
function move(d) {
  if (busy) return; const L = steps(J.scenes[S.sc]); S.all = false;
  if (d > 0) { if (S.st < L.length - 1) S.st++; else if (S.sc < J.scenes.length - 1) { S.sc++; S.st = 0; } else { location.hash = '#/parler'; return; } } else if (S.st) S.st--; else if (S.sc) { S.sc--; S.st = steps(J.scenes[S.sc]).length - 1; }
  mem.set('ici', { sc: S.sc, st: S.st }); dialogue(d > 0); $('.low').scrollIntoView({ block: 'nearest' });
}
// ---- words in pictures: the same event before, while and after it happens ----
let W = { i: null, k: 1 }; const NOW = matchMedia('(prefers-reduced-motion:reduce)').matches, minutes = h => { const [a, b] = h.split(' h'); return +a * 60 + (+b || 0); };
const face = (c, m) => `<svg class="clock" viewBox="-50 -50 100 100" style="left:${(c[0] - c[2]) * 100}%;top:${(c[1] - c[3]) * 100}%;width:${c[2] * 200}%;height:${c[3] * 200}%" preserveAspectRatio="none" aria-hidden="true"><circle r="50" fill="#fbfaf5"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0-46V${i % 3 ? -40 : -36}" transform="rotate(${i * 30})" stroke="#172724" stroke-width="${i % 3 ? 3 : 5}"/>`).join('')}<path data-hh style="transform:rotate(${m / 2}deg)" d="M0 6V-25" stroke="#172724" stroke-width="7" stroke-linecap="round"/><path data-mm style="transform:rotate(${m * 6}deg)" d="M0 8V-38" stroke="#172724" stroke-width="4.5" stroke-linecap="round"/><circle r="4" fill="#B3400F"/></svg>`;
const setClock = m => { const h = $('[data-hh]'), n = $('[data-mm]'); if (!h) return; h.style.transform = `rotate(${m / 2}deg)`; n.style.transform = `rotate(${m * 6}deg)`; };
const ANIM = {
  partir: (k, go) => { const out = go.away(1); k === 0 ? go.train(0, 0) : k === 1 ? go.train([[0, 0], [.12, 0], [.86, out], [1, out]], 6500, 'cubic-bezier(.55,0,.8,.6)', .3) : go.train(out, 0); },
  arriver: (k, go) => { const from = go.away(-1); k === 0 ? go.train(from, 0) : k === 1 ? go.train([[0, from], [.8, 0], [1, 0]], 5200, 'cubic-bezier(.15,.5,.35,1)', 0) : go.train(0, 0); },
  annuler: (k, go) => { go.train(go.away(-1), 0); go.board([['12 h', 'Paris', k === 2 ? 'supprimé' : 'à l’heure']]); if (k === 1) go.flip('supprimé'); },
};
function wordStage(m) {
  const sc = { image: m.anim.scene, tableau: [['12 h', 'Paris', 'à l’heure']] }, p = P[sc.image], el = $('.plan'), tr = $('[data-l="gare-train"]', el), st = m.anim.temps[W.k], box = el.parentElement, w = el.offsetWidth;
  el.style.transform = `translateX(${Math.min(0, Math.max(box.clientWidth - w, box.clientWidth / 2 - .5 * w))}px)`; const moi = $('[data-l="gare-moi-quai"]', el); if (moi) moi.hidden = false;
  clearTimeout(W.timer); el.getAnimations({ subtree: true }).forEach(a => a.cancel()); W.at = minutes(st.h); setClock(W.at);
  const go = {
    away: d => d > 0 ? 100 * (1 + .012) : -p.train * 100,
    train: (x, ms, ease, rest) => { tr.hidden = false; tr.style.transition = 'none'; const at = v => `translateX(${v}%)`; if (!ms) { tr.style.transform = at(x); return; } const to = x.at(-1)[1]; if (NOW) { tr.style.transform = at((x[0][1] + to) * .35); return; } tr.style.transform = at(rest === 0 ? to : to * rest); tr.animate(x.map(([o, v], i) => ({ offset: o, transform: at(v), easing: i === (x.length === 4 ? 1 : 0) ? ease : 'linear' })), { duration: ms }); },
    board: R => { const b = $('.board', el); if (b) b.innerHTML = R.map(t => `<div><span>${t[0]}</span><span>${t[1]}</span><b class="${/heure/.test(t[2]) ? 'ok' : ''}">${t[2]}</b></div>`).join(''); },
    flip: t => { const b = $('.board b', el), n = b.textContent.length, put = i => { b.textContent = i < 12 ? Array.from({ length: Math.max(t.length, 8) }, () => 'abcdefghilmnoprstu'[Math.floor(Math.random() * 18)]).join('').slice(0, i > 8 ? t.length : n) : t; if (i >= 12) b.className = ''; else W.timer = setTimeout(put, 90, i + 1); }; W.timer = setTimeout(put, NOW ? 0 : 1100, NOW ? 12 : 0); },
  };
  ANIM[m.lemme](W.k, go);
}
const blue = (s, v) => { const i = s.indexOf(v); return i < 0 ? esc(s) : `${esc(s.slice(0, i))}<em>${esc(v)}</em>${esc(s.slice(i + v.length))}`; };
function word(i) {
  const m = J.mots[i], L = J.mots.map((x, n) => x.anim ? n : -1).filter(n => n >= 0), at = L.indexOf(i), T = m.anim.temps, t = T[W.k], sc = { image: m.anim.scene, tableau: [['12 h', 'Paris', 'à l’heure']] }, NAME = { futur: '将来时', 'présent': '现在时', 'passé composé': '复合过去时' };
  V.innerHTML = `<div class="scene">${picture(sc)}<div class="top"><h1 lang="fr">${esc(m.fr)}</h1><p>${m.zh}</p></div><div class="stops">${T.map((x, k) => `<button class="st" data-tense="${k}" ${k === W.k ? 'aria-current="step"' : ''}><span lang="fr">${esc(x.v)}</span><small lang="fr">${x.h}</small></button>`).join('')}</div></div>
  <div class="low"><section aria-live="polite"><p class="lab zh">${NAME[t.t]}　<span lang="fr">${t.t}</span></p><p class="fr big" lang="fr">${blue(t.fr, t.v)}</p><p class="zh">${t.zh}</p><div class="go"><button class="main" data-rec>${IDLE}</button><button data-again>重播动画</button></div><div data-out></div></section>
  <section class="turn"><div class="who">${pbtn('m' + i, '播放 ' + m.fr, 's')}<b class="fr" lang="fr">${esc(m.fr)}</b><span class="ipa zh">[${m.ipa.normalize('NFC')}]</span></div><div class="ex who">${pbtn('x' + i, '播放例句', 's')}<p>${fr(m.ex)}<br><span class="zh">${m.exzh}</span></p></div><div class="go"><button data-word="${L.at(at - 1)}">上一个词</button><button data-word="${L[(at + 1) % L.length]}">下一个词</button><a class="btn" href="#/mots/tous">全部单词</a></div></section></div>`;
  const c = P[sc.image]?.clock; if (c) $('.plan').insertAdjacentHTML('beforeend', face(c, W.at ?? minutes(t.h))); wordStage(m);
  const rec = $('[data-rec]'), out = $('[data-out]'); rec.onclick = () => speak({ btn: rec, out, idle: IDLE, go: checker(t.fr, out) }); $('[data-again]').onclick = () => wordStage(m);
  V.querySelectorAll('[data-tense]').forEach(b => b.onclick = () => { if (busy) return; W.k = +b.dataset.tense; word(i); }); V.querySelectorAll('[data-word]').forEach(b => b.onclick = () => { if (!busy) { W.k = 1; W.at = null; location.hash = `#/mots/${J.mots[+b.dataset.word].lemme}/temps`; } });
}
// ---- one word, one picture ----
const CARDS = J.mots.map((m, i) => IM[m.lemme] ? i : -1).filter(i => i >= 0); let hz = false, wait = 0, son = false;
function carte(i) {
  const m = J.mots[i], at = CARDS.indexOf(i), to = d => J.mots[CARDS[(at + d + CARDS.length) % CARDS.length]].lemme, f = `mots/${m.lemme}`, [fond, genre] = IM[m.lemme].split(' '); mem.set('mot', m.lemme);
  V.innerHTML = `<div class="scene vue" style="background:${fond}">${genre ? `<img src="${f}.${genre === 'svg' ? 'svg' : 'webp'}" alt="${esc(m.fr)}">` : `<video src="${f}.mp4" poster="${f}.webp" muted playsinline preload="auto" aria-label="${esc(m.fr)}" ${NOW ? '' : 'autoplay'}></video>`}</div>
  <div class="low carte"><section><div class="who mot">${pbtn('m' + i, '播放 ' + m.fr)}<h1 lang="fr">${esc(m.fr)}</h1><span class="ipa zh">[${m.ipa.normalize('NFC')}]</span></div><p class="sens" ${hz ? '' : 'hidden'}>${m.zh}</p>
  <div class="ex who${SONS.has('x' + i) ? '' : ' sans'}">${pbtn('x' + i, '播放例句', 's')}<p>${fr(m.ex)}<span class="sens zh" ${hz ? '' : 'hidden'}><br>${m.exzh}</span></p></div></section>
  <section><div class="go"><a class="btn" href="#/mots/${to(-1)}" data-go>上一个</a><a class="btn main" href="#/mots/${to(1)}" data-go>下一个</a></div><div class="bar"><button class="sm" data-hz aria-pressed="${hz}">中文</button>${m.anim ? `<a class="sm" href="#/mots/${m.lemme}/temps">三个时态</a>` : ''}<a class="sm" href="#/mots/tous">全部单词</a></div></section></div>`;
  const v = $('video'), suite = () => { const q = to(1), k = IM[q].split(' ')[1]; for (const e of k === 'svg' ? ['svg'] : k ? ['webp'] : ['webp', 'mp4']) fetch(`mots/${q}.${e}`, { priority: 'low' }).catch(() => {}); }, again = () => { clearTimeout(wait); v.getAnimations().forEach(a => a.cancel()); v.currentTime = 0; v.play().catch(() => {}); };
  clearTimeout(wait); if (!v) { const im = $('.vue img'); im.onload = () => { im.onload = null; suite(); }; if (genre === 'svg') im.onclick = () => { im.src = `${f}.svg?${Date.now()}`; }; } else { v.onclick = again; v.onended = () => { if (NOW) return; wait = setTimeout(async () => { if (!v.isConnected) return; await v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: 'forwards' }).finished.catch(() => {}); again(); v.animate([{ opacity: 0 }, { opacity: 1 }], 320); }, 1700); }; v.oncanplaythrough = () => { v.oncanplaythrough = null; suite(); }; }
  $('[data-hz]').onclick = e => { hz = !hz; e.target.setAttribute('aria-pressed', hz); V.querySelectorAll('.sens').forEach(x => x.hidden = !hz); };
  V.querySelectorAll('[data-go]').forEach(a => a.onclick = () => { son = true; }); let x0 = null; const s = $('.vue'); s.ontouchstart = e => { x0 = e.touches[0].clientX; }; s.ontouchend = e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) { son = true; location.hash = '#/mots/' + to(d < 0 ? 1 : -1); } };
  if (son && SONS.has('m' + i)) play(snd('m' + i), { btn: $('.mot .play') }); son = false;
}
addEventListener('keydown', e => { if (!$('.vue') || e.target.closest('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return; const a = V.querySelectorAll('[data-go]'); if (e.key === 'ArrowRight') a[1].click(); else if (e.key === 'ArrowLeft') a[0].click(); });
// ---- words and phrases ----
let hide = '';
function list(kind) {
  const W = kind === 'mots', R = J[kind];
  V.innerHTML = `<div class="page"><h1>${W ? '单词' : '短语'}<span lang="fr">${W ? 'Mots' : 'Expressions'}</span></h1><div class="bar"><button class="sm" data-hide="hz" aria-pressed="${hide === 'hz'}">隐藏中文</button><button class="sm" data-hide="hf" aria-pressed="${hide === 'hf'}">隐藏法语</button></div>
  <div class="${hide}">${R.map((m, i) => W ? `<div class="row" data-i="${i}">${pbtn('m' + i, '播放 ' + m.fr, 's') || '<span></span>'}<div><p class="w" lang="fr">${esc(m.fr)}</p><p class="ipa">[${m.ipa.normalize('NFC')}]</p></div><div>${IM[m.lemme] ? `<a class="mini" href="#/mots/${m.lemme}" aria-label="${esc(m.fr)}"><img src="mots/${m.lemme}.${IM[m.lemme].endsWith('svg') ? 'svg' : 'webp'}" alt="" loading="lazy"></a>` : ''}<p class="zh">${m.zh}</p></div><div class="e">${m.temps ? `<p class="t" lang="fr">${m.temps.map(esc).join(' · ')}</p>` : ''}<p class="f">${SONS.has('x' + i) ? pbtn('x' + i, '播放例句', 's t') : ''}${fr(m.ex)}</p><p class="zh">${m.exzh}</p></div><button class="sm" data-say="${esc(m.fr.split(',')[0])}">跟读</button><div class="res" data-out hidden></div></div>`
    : `<div class="row p" data-i="${i}">${pbtn('p' + i, '播放 ' + m.fr, 's') || '<span></span>'}<div><p class="w" lang="fr">${esc(m.fr)}</p><p class="ipa">[${m.ipa.normalize('NFC')}]</p></div><p class="zh">${m.zh}</p><p class="e">${m.use}</p><button class="sm" data-say="${esc(m.fr)}">跟读</button><div class="res" data-out hidden></div></div>`).join('')}</div></div>`;
}
// ---- review: 1, 3, 7, 16, 35 days ----
const GAP = [0, 1, 3, 7, 16, 35], today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), ITEMS = [...J.mots.map((m, i) => ({ id: `${day}m${i}`, k: 'm' + i, ...m })), ...J.phrases.map((m, i) => ({ id: `${day}p${i}`, k: 'p' + i, ...m }))];
function review() {
  const R = mem.get('rev', {}), due = ITEMS.filter(m => (R[m.id]?.d ?? 0) <= today()), m = due[0], sons = Object.entries(mem.get('sons', {})).sort((a, b) => b[1].n - a[1].n).slice(0, 5);
  V.innerHTML = `<div class="page"><h1>复习<span lang="fr">Révisions</span></h1>${m ? `<div class="card"><p class="lab zh">用法语说出</p><p class="but fr">${m.zh}</p><div class="go"><button class="main" data-rec>${IDLE}</button><button data-see>显示答案</button></div><div data-out aria-live="polite"></div><div data-ans hidden><p class="fr" lang="fr" style="margin-top:18px">${esc(m.fr)}</p><p class="ipa zh">[${m.ipa.normalize('NFC')}]</p><div class="who" style="margin-top:8px">${pbtn(m.k, '播放', 's')}</div><div class="go"><button data-know="0">没记住</button><button data-know="1">记住了</button></div></div></div>` : '<p style="margin-top:20px">今天的复习已完成。</p>'}
  ${sons.length ? `<h2 style="margin-top:44px;font-size:19px">需要多练的音</h2><ul class="all">${sons.map(([s, x]) => `<li><span class="ipa">/${esc(s)}/</span>　${fr(x.mots.join('、'))}</li>`).join('')}</ul>` : ''}</div>`;
  if (!m) return; const out = $('[data-out]'), rec = $('[data-rec]'), see = () => { $('[data-ans]').hidden = false; $('[data-see]').hidden = true; };
  rec.onclick = () => speak({ btn: rec, out, idle: IDLE, go: checker(m.fr.split(',')[0], out, see) }); $('[data-see]').onclick = () => { see(); if (SONS.has(m.k)) play(snd(m.k)); };
  V.querySelectorAll('[data-know]').forEach(b => b.onclick = () => { const b0 = R[m.id]?.b ?? 0, n = +b.dataset.know ? Math.min(5, b0 + 1) : 0; R[m.id] = { b: n, d: today() + (n ? GAP[n] : 1) }; mem.set('rev', R); stop(); review(); });
}
// ---- free conversation with Léa ----
function conversation() {
  const sc = J.scenes.find(s => s.id === 'cafe'), head = `<div class="scene soir">${picture(sc)}<div class="top"><h1>${J.libre.zh}</h1><p lang="fr">${J.libre.fr}</p></div></div>`;
  if (!code.get()) {
    V.innerHTML = `${head}<div class="page"><form style="max-width:420px"><label class="zh" for="code">访问码</label><div class="go" style="margin-top:6px"><input id="code" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1;min-width:0;border:1px solid var(--edge);border-radius:8px;padding:10px 12px;background:#fff"><button class="main" style="flex:none">进入</button></div><p class="err" role="alert"></p></form></div>`;
    $('form').onsubmit = async e => { e.preventDefault(); const b = $('form .main'); b.disabled = true; code.set($('#code').value.trim()); try { await call('entrer', {}); conversation(); } catch (x) { code.set(''); $('.err').textContent = WHY[x.message] || WHY.panne; b.disabled = false; } }; stage(sc, 'lea'); return;
  }
  talk ??= { sujet: null, tours: [], zh: false, draft: '', son: null, aide: [] };
  V.innerHTML = `${head}<div class="talk"><section data-msgs></section><aside></aside></div>`;
  stage(sc, talk.tours.at(-1)?.qui === 'moi' ? 'moi' : 'lea'); msgs(); pane();
}
const lastLea = () => talk.tours.findLastIndex(t => t.qui === 'lea');
function msgs() {
  $('[data-msgs]').innerHTML = talk.tours.map((t, i) => t.qui === 'lea' ? `<div class="msg"><div class="who"><b>Léa</b><button class="play s" data-lea="${i}" aria-label="播放">${ICON}</button><button class="sm" data-leaslow="${i}">慢速</button><button class="sm" data-leazh="${i}" aria-pressed="${!!t.vu}">译文</button></div><p class="fr" lang="fr">${esc(t.texte)}</p>${t.vu ? `<p class="zh">${esc(t.zh || '')}</p>` : ''}</div>`
    : `<div class="msg"><div class="who"><b>你</b></div><p class="fr" lang="fr">${esc(t.texte)}</p>${t.fix ? fix(t) : t.wait ? '<p class="zh">正在回复</p>' : ''}${t.pron || ''}</div>`).join(''); $('[data-msgs]').lastElementChild?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
const same = (a, b) => a.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === b.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const fix = t => { const c = t.fix; return !c.points.length && same(c.phrase, t.texte) ? '<p class="ok">表达正确。</p>' : `<div class="fixed"><p class="fr" lang="fr">${esc(c.phrase)}</p>${c.points.length ? `<ul>${c.points.map(p => `<li>${fr(p.avant)} → ${fr(p.apres)}<br><span class="zh">${esc(p.explication)}</span></li>`).join('')}</ul>` : ''}</div>`; };
function pane() {
  const A = $('.talk aside'); if (!talk.sujet) {
    A.innerHTML = `<p class="lab zh">选择话题</p><div class="starts" style="margin-top:8px">${J.libre.sujets.map((s, i) => `<button data-topic="${i}">${s.zh}<small lang="fr">${esc(s.fr)}</small></button>`).join('')}</div>`;
    A.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => { const i = +b.dataset.topic, s = J.libre.sujets[i]; talk.sujet = s.fr; talk.tours = [{ qui: 'lea', texte: s.fr, zh: s.zh, }]; msgs(); pane();  }); return;
  }
  A.innerHTML = `${talk.aide.length ? `<p class="lab zh">可以这样开头</p><div class="starts" style="margin:6px 0 4px">${talk.aide.map((a, i) => `<button data-aide="${i}">${fr(a.fr)}<small>${esc(a.zh)}</small></button>`).join('')}</div>` : ''}<div class="go" style="margin-top:10px"><button class="main" data-rec>${IDLE}</button></div><div data-out aria-live="polite"></div><label for="txt">你说的话（可修改）</label><textarea id="txt" rows="3" maxlength="500" lang="fr">${esc(talk.draft)}</textarea><div class="go" style="margin-top:10px"><button class="main" data-send>发送</button><button data-new>更换话题</button></div><p class="note">录音转成文字后请先核对再发送。文字由 Claude 回应，录音由 OpenAI 转写，本站不保存。</p>`;
  const x = $('#txt'), out = $('[data-out]'), rec = $('[data-rec]'); x.oninput = () => talk.draft = x.value;
  rec.onclick = () => speak({ btn: rec, out, idle: IDLE, go: async a => { const o = await call('transcrire', { son: a.son }); if (!o.texte) throw new Error('silence'); talk.draft = x.value = o.texte; talk.son = a; out.innerHTML = ''; } });
  A.querySelectorAll('[data-aide]').forEach(b => b.onclick = () => { talk.draft = x.value = talk.aide[+b.dataset.aide].fr.replace(/\s*…$/, ' '); x.focus(); x.setSelectionRange(x.value.length, x.value.length); });
  $('[data-new]').onclick = () => { stop(); talk = null; conversation(); }; $('[data-send]').onclick = send;
}
async function send() {
  const t = talk.draft.trim(), T = talk; if (!t || T.busy) return; T.busy = true; const me = { qui: 'moi', texte: t, wait: true }, son = T.son; T.tours.push(me); T.draft = ''; T.son = null; T.aide = []; msgs(); pane(); $('[data-send]').disabled = $('[data-rec]').disabled = true; stage(J.scenes.find(s => s.id === 'cafe'), 'moi');
  if (son) call('prononcer', { texte: t, son: son.son }).then(o => { if (o.compris) { me.pron = result(o, t, son.url); if (talk === T && $('[data-msgs]')) msgs(); } }).catch(() => {});
  try {
    const r = await call('parler', { jour: day, sujet: T.sujet, tours: T.tours.map(x => ({ qui: x.qui, texte: x.texte })) }, true), rd = r.body.getReader(), dec = new TextDecoder(); let b = '', lea = null;
    for (;;) { const { done, value } = await rd.read(); b += dec.decode(value || new Uint8Array(), { stream: !done }); let n; while ((n = b.indexOf('\n')) >= 0) { const o = JSON.parse(b.slice(0, n)); b = b.slice(n + 1); if (o.erreur) throw new Error(o.erreur); if (o.reponse) { lea = { qui: 'lea', texte: o.reponse }; T.tours.push(lea); if (talk === T && $('[data-msgs]')) { msgs(); stage(J.scenes.find(s => s.id === 'cafe'), 'lea'); } } if (o.correction) { me.fix = o.correction; me.wait = false; lea.zh = o.reponse_zh; T.aide = o.aide; } } if (done) break; }
    if (!me.fix) throw new Error('panne');
  } catch (e) { if (!T.tours.some((x, i) => x.qui === 'lea' && i > T.tours.indexOf(me))) { T.tours.splice(T.tours.indexOf(me), 1); T.draft = t; T.son = son; } me.wait = false; T.err = WHY[e.message] || WHY.panne; }
  T.busy = false; if (talk !== T || !$('[data-msgs]')) return; msgs(); pane(); if (T.err) { $('[data-out]').innerHTML = `<p class="err" role="alert">${T.err}</p>`; T.err = null; }
}
async function hear(i, slow) { const t = talk.tours[i]; try { t.src ??= URL.createObjectURL(await (await call('voix', { texte: t.texte }, true)).blob()); await play(t.src, { btn: $(`[data-lea="${i}"]`), slow }); } catch { } }
// ---- sources ----
async function sources() {
  const N = await fetch(`audio/${day}/sources.json`).then(r => r.json()).catch(() => ({})), by = {}; for (const [k, x] of Object.entries(N)) (by[`${x.auteur}|${x.licence}|${k[0] === 'm' ? 'Lingua Libre' : 'Tatoeba'}`] ??= []).push(x);
  V.innerHTML = `<div class="page src-l"><h1>资料来源</h1><p><b>单词和短语</b><br>单词取自 Lexique 3.83 电影字幕词频表的前 5000 位。短语按 OpenSubtitles 2018 法语字幕中的出现次数筛选，每百万词至少 3 次。带录音的例句来自 Tatoeba。</p><p><b>音标</b><br>Lexique 3.83 与法语维基词典（WikiPron 整理）逐词核对，短语的联诵由人工标注。<span class="ipa">e/ɛ、o/ɔ、ɛ̃/œ̃</span> 在法国各地读法不同，发音检查不据此判错。</p><p><b>真人录音</b><br>单词录音来自 Lingua Libre，例句录音来自 Tatoeba，均由法语母语者录制。音量和首尾空白经过调整。</p>${Object.entries(by).map(([k, L]) => { const [a, l, o] = k.split('|'); return `<p>${esc(a)}，${o}，${esc(l)}<br>${L.map(x => `<a href="${esc(x.url)}" lang="fr">${esc(x.t)}</a>`).join('　')}</p>`; }).join('')}${[...SONS].some(k => k[0] === 't') ? '<p><b>对话录音</b><br>合成语音，Kyutai TTS 1.6B（CC BY 4.0），音色来自法国录音者（CC0、CML-TTS CC BY 4.0）。</p>' : ''}<p><b>发音检查</b><br>Cnam-LMSSC wav2vec2-french-phonemizer（MIT），在本站服务器上运行。</p><p><b>字体</b><br>Luciole，Laurent Bourcellier 与 Jonathan Perez（CC BY 4.0）。</p></div>`;
}
// ---- one place for clicks ----
V.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.play) { if (b.classList.contains('on')) stop(); else play(snd(d.play), { btn: b.classList.contains('play') ? b : null }); } else if (d.slow) play(snd(d.slow), { slow: true }); else if (d.url) play(d.url);
  else if (d.sc) { if (busy) return; S.sc = +d.sc; S.st = 0; mem.set('ici', { sc: S.sc, st: 0 }); dialogue(true); } else if (d.t) { S[d.t] = !S[d.t]; dialogue(); } else if ('next' in d) move(1); else if ('prev' in d) move(-1);
  else if (d.hide) { hide = hide === d.hide ? '' : d.hide; list(route()); } else if (d.say) { const r = b.closest('.row'), out = $('[data-out]', r); out.hidden = false; r.classList.add('open'); speak({ btn: b, out, idle: '跟读', go: checker(d.say, out) }); }
  else if (d.lea) { if (b.classList.contains('on')) stop(); else hear(+d.lea); } else if (d.leaslow) hear(+d.leaslow, true); else if (d.leazh) { const t = talk.tours[+d.leazh]; t.vu = !t.vu; msgs(); }
});
const route = () => (location.hash.match(/^#\/(\w+)/) || [])[1] || 'dialogue', VIEWS = { dialogue, mots: () => { const [, , a, b] = location.hash.split('/'), l = decodeURIComponent(a || mem.get('mot', '') || J.mots[CARDS[0]]?.lemme || 'tous'), i = J.mots.findIndex(m => m.lemme === l); i >= 0 && J.mots[i].anim && (b === 'temps' || !IM[l]) ? word(i) : i >= 0 && IM[l] ? carte(i) : list('mots'); }, phrases: () => list('phrases'), parler: conversation, revoir: review, sources };
function show() { busy?.stop(); stop(); clearTimeout(wait); const v = VIEWS[route()] ? route() : 'dialogue'; document.querySelectorAll('nav [data-v]').forEach(a => a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); VIEWS[v](); scrollTo(0, 0); }
const at = mem.get('ici', {}); if (J.scenes[at.sc] && steps(J.scenes[at.sc])[at.st]) Object.assign(S, at); addEventListener('hashchange', show); addEventListener('resize', () => { if (route() === 'dialogue' && !busy) { const sc = J.scenes[S.sc]; stage(sc, steps(sc)[S.st].me ? 'moi' : steps(sc)[S.st].them[0].qui, S.st); } }); show();
