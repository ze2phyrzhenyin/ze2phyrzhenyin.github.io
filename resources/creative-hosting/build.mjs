// Builds /guides/creative-hosting/ from content/*.mjs.
//   node resources/creative-hosting/build.mjs
// Optional: PYFTSUBSET=<pyftsubset> NOTO_SERIF=<NotoSerifSC-SemiBold.otf> re-subsets the heading font
// when the heading text changed (the build stops if the font lacks a character).
//
// Concept: the page runs like script C. It opens on a camera monitor with two knocks to guess,
// gives the methods, facts and scripts in between, and pays the guess off in the last section.
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import { scripts, shortVersions, lastFifteen, shotPlanC, recommended, topic } from './content/scripts.mjs';
import { cards, groups } from './content/cards.mjs';
import { topicSources, methodSources, examRules, ruleSources } from './content/sources.mjs';
import * as T from './content/text.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const out = path.join(root, 'public/guides/creative-hosting');
const assets = path.join(out, 'assets');
const UPDATED = process.env.CH_UPDATED ? new Date(process.env.CH_UPDATED) : new Date();
const parisTime = new Intl.DateTimeFormat('zh-CN', { timeZone: 'Europe/Paris', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(UPDATED);
const LIMIT = 180, TARGET = 150; // exam ceiling and the length the scripts are written for

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const allSources = [...topicSources, ...methodSources, ...ruleSources];
const sourceById = Object.fromEntries(allSources.map(s => [s.id, s]));
const cardById = Object.fromEntries(cards.map(c => [c.id, c]));
const scriptById = Object.fromEntries(scripts.map(s => [s.id, s]));

// ---------- references ----------
function refLink(id) {
  if (cardById[id]) return `<a class="ref" href="#card-${id}" data-ref="${id}">${id}</a>`;
  if (sourceById[id]) return `<a class="ref" href="#src-${id}" data-ref="${id}">${id}</a>`;
  throw new Error('unknown reference ' + id);
}
const scriptLink = id => { if (!scriptById[id]) throw new Error('unknown script ' + id); return `<a class="sref" href="#script-${id}" data-script="${id}">${id} 稿</a>`; };
function rich(text) {
  return esc(text).replace(/\{script:([A-H])\}/g, (_, id) => scriptLink(id)).replace(/\{([CEWXIMSPR]\d\d)\}/g, (_, id) => refLink(id));
}

// ---------- script markup ----------
function splitModes(line) {
  const seg = []; const re = /\{-([\s\S]*?)-\}|\{\+([\s\S]*?)\+\}/g; let last = 0, m;
  while ((m = re.exec(line))) {
    if (m.index > last) seg.push({ mode: 'both', text: line.slice(last, m.index) });
    seg.push(m[1] !== undefined ? { mode: 'full', text: m[1] } : { mode: 'short', text: m[2] });
    last = re.lastIndex;
  }
  if (last < line.length) seg.push({ mode: 'both', text: line.slice(last) });
  return seg;
}
const SLOT_CHARS = 4; // a column name such as 《城市观察》 is read as about four characters
function spokenUnits(text) {
  const t = text.replace(/\[[^\]]*\]/g, '');
  const han = (t.match(/[\u3400-\u9fff]/g) || []).length;
  const words = (t.match(/[A-Za-z0-9]+(?:[’'][A-Za-z]+)?/g) || []).length;
  const slots = (t.match(/#/g) || []).length;
  return han + words * 2 + slots * SLOT_CHARS;
}
const cueCount = text => (text.match(/\[[^\]]*\]/g) || []).length;
function inline(text) {
  return esc(text)
    .replace(/\[([^\]]*)\]/g, '<span class="cue">$1</span>')
    .replace(/#/g, '<span class="slot" title="换成自己的栏目名">《栏目名》</span>');
}
function parseScript(text) {
  return text.trim().split('\n').map(raw => {
    const [fn, line] = raw.split('|');
    const segs = splitModes(line);
    const full = segs.filter(s => s.mode !== 'short').map(s => s.text).join('');
    const short = segs.filter(s => s.mode !== 'full').map(s => s.text).join('');
    const html = segs.map(s => s.mode === 'both' ? inline(s.text) : s.mode === 'full' ? `<del>${inline(s.text)}</del>` : `<ins>${inline(s.text)}</ins>`).join('');
    return { fn, full, short, html, knock: /嗒、嗒/.test(full) };
  });
}
// Timing model from the source report: 190 to 235 characters a minute, plus 9 to 16 s for actions and breath.
function timing(lines, key) {
  const units = lines.map(l => spokenUnits(l[key]));
  const cues = lines.map(l => cueCount(l[key]));
  const total = units.reduce((a, b) => a + b, 0), totalCues = cues.reduce((a, b) => a + b, 0) || 1;
  const lo = total / 235 * 60 + 9, hi = total / 190 * 60 + 16;
  const mid = (lo + hi) / 2, perCue = (mid - total / 212.5 * 60) / totalCues;
  let t = 0;
  const segs = lines.map((l, i) => {
    const d = units[i] === 0 && cues[i] === 0 ? 0 : units[i] / 212.5 * 60 + cues[i] * perCue;
    const s = { start: t, dur: d }; t += d; return s;
  });
  return { chars: total, lo, hi, mid, segs };
}
const clock = s => { s = Math.round(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const prime = s => { s = Math.round(s); return `${Math.floor(s / 60)}′${String(s % 60).padStart(2, '0')}″`; };
const pct = s => (s / LIMIT * 100).toFixed(3) + '%';

const parsed = scripts.map(s => {
  const lines = parseScript(s.text);
  const full = timing(lines, 'full');
  const hasCut = lines.some(l => l.full !== l.short);
  const short = hasCut ? timing(lines, 'short') : null;
  const extra = shortVersions[s.id] ? (() => { const l = parseScript(shortVersions[s.id].text); return { label: shortVersions[s.id].label, lines: l, t: timing(l, 'full') }; })() : null;
  if (full.hi > LIMIT) throw new Error(`${s.id} runs over three minutes at the slow rate`);
  return { ...s, lines, full, short, extra };
});
const C = parsed.find(p => p.id === 'C');

// ---------- small renderers ----------
const table = (head, rows, cls = '') => `<div class="tbl ${cls}"><table><thead><tr>${head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-label="${esc(head[i])}">${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const paras = arr => arr.map(p => `<p>${rich(p)}</p>`).join('');
const serifText = new Set();
const H = (lvl, text, attrs = '') => { for (const ch of text) serifText.add(ch); return `<h${lvl}${attrs}>${esc(text)}</h${lvl}>`; };
const section = (id, title, body, cls = '') => `<section class="sec ${cls}" id="${id}" aria-labelledby="h-${id}"><div class="sec-head">${H(2, title, ` id="h-${id}"`)}</div><div class="sec-body">${body}</div></section>`;
let qaN = 0;
// A table whose first column is a situation: on screen you pick one and read the answer.
function qa(tbl, cls = '') {
  const n = ++qaN;
  return `<div class="qa ${cls}" data-qa>
<p class="tcap">${esc(tbl.caption)}</p>
<div class="qa-list" role="tablist" aria-label="${esc(tbl.caption)}" hidden>${tbl.rows.map((r, i) => `<button type="button" role="tab" id="qa${n}-t${i}" aria-controls="qa${n}-p${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}"><span class="qa-n">${i + 1}</span>${rich(r[0])}</button>`).join('')}</div>
<div class="qa-stack">${tbl.rows.map((r, i) => `<div class="qa-p" role="tabpanel" id="qa${n}-p${i}" aria-labelledby="qa${n}-t${i}"${i ? ' data-off' : ''}><p class="qa-q"><span class="k">${esc(tbl.head[0])}</span>${rich(r[0])}</p><dl>${r.slice(1).map((c, j) => `<div><dt>${esc(tbl.head[j + 1])}</dt><dd>${rich(c)}</dd></div>`).join('')}</dl></div>`).join('')}</div>
</div>`;
}
const knockBtn = (label = '听这两声') => `<button type="button" class="knock-btn" data-knock aria-label="${label}" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6h2.5L9 3v10L5.5 10H3z" fill="currentColor"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.6 3.8a6 6 0 0 1 0 8.4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg></button>`;

// ---------- wall (first screen): the eight scripts on air, the other channels on preview monitors ----------
const FN = { hook: '开场', frame: '栏目与背景', fact: '报道事实', ask: '请观众选择', turn: '转折', close: '收尾呼应' };
const FNS = Object.keys(FN);
const spoken = s => s.replace(/\{-([\s\S]*?)-\}/g, '$1').replace(/\{\+[\s\S]*?\+\}/g, '').replace(/\[[^\]]*\]/g, '').replace(/#/g, '《栏目名》').replace(/\s+/g, ' ').replace(/ (?=[^\x00-\x7F])|(?<=[^\x00-\x7F]) /g, '').trim();
function hookOf(p) {
  const text = spoken(p.lines.map(l => l.full).join(''));
  const parts = text.match(/[^。？！]+[。？！]?/g) || [text];
  let out = '';
  for (const x of parts) { out += x; if (out.length >= 10) break; }
  return out.length > 30 ? out.slice(0, 29) + '…' : out;
}
const miniBar = p => `<span class="rd-bar" aria-hidden="true">${p.lines.map((l, i) => { const g = p.full.segs[i]; return g.dur ? `<i class="fn-${l.fn}" style="left:${pct(g.start)};width:${pct(g.dur)}"></i>` : ''; }).join('')}<em style="left:${pct(TARGET)}"></em></span>`;
const playIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>';
const CHANS = [[1, '串联单'], [2, '考场'], [3, '方法'], [4, '抽题'], [5, '资料']];
const monBar = (n, name, k) => `<p class="mon-bar"><span class="tally" aria-hidden="true"></span><b>${n}</b><span>${name}</span><span class="mon-k" aria-hidden="true">${k}</span></p>`;
const wall = () => `<header class="wall" id="wall" data-ch="0">
<div class="wall-head">${H(1, T.meta.title)}
<dl class="wall-facts"><div><dt>题目</dt><dd>${esc(topic)}</dd></div><div><dt>长度</dt><dd>每套约 2′30″，考试上限 3′00″</dd></div></dl></div>
<div class="mv">
<section class="mon pgm" aria-labelledby="mon-1">
${monBar(1, '<span id="mon-1">串联单</span>', 'PGM')}
<ol class="rundown">${parsed.map(p => `<li class="rd" data-row="${p.id}"><a class="rd-main" href="#script-${p.id}" data-script="${p.id}"><b class="rd-id">${p.id}</b><span class="rd-title">${esc(p.title)}</span><span class="rd-hook">${esc(hookOf(p))}</span>${miniBar(p)}</a><span class="rd-dur">${prime(p.full.mid)}</span><button type="button" class="rd-go" data-prompt="${p.id}" aria-label="用提词器练 ${p.id} 稿" hidden>${playIcon}<span>练</span></button></li>`).join('')}</ol>
<ul class="rd-key" aria-label="段落功能">${FNS.map(f => `<li><i class="fn-${f}"></i>${FN[f]}</li>`).join('')}<li><i class="tgt"></i>2′30″</li></ul>
</section>
<a class="mon pvw" href="#ch-2" data-go="2">${monBar(2, '考场', 'PVW')}<div class="mon-body"><p class="mv-big">3′00″</p><p>浙江传媒学院创意主持的上限，另有 ${examRules.length - 1} 条院校规则和四种讲法。</p><ul class="mv-rules" aria-hidden="true">${examRules.map(r => `<li><span>${esc(r.school.replace('学院', '').replace('大学', ''))} · ${esc(r.task)}</span><i style="width:${pct(r.sec)}"></i></li>`).join('')}</ul></div></a>
<a class="mon pvw" href="#ch-3" data-go="3">${monBar(3, '方法', 'PVW')}<div class="mon-body"><ul class="mv-list"><li>基本功</li>${T.methods.map(m => `<li>${esc(m.title)}</li>`).join('')}</ul></div></a>
<a class="mon pvw" href="#ch-4" data-go="4">${monBar(4, '抽题', 'PVW')}<div class="mon-body"><p class="mv-decks"><span>方法牌<b>${cards.filter(c => c.id[0] !== 'M').length}</b></span><span class="t">选题牌<b>${cards.filter(c => c.id[0] === 'M').length}</b></span></p><p>各抽一张，准备加表演，计时 60、90 或 150 秒。</p></div></a>
<a class="mon pvw" href="#ch-5" data-go="5">${monBar(5, '资料', 'PVW')}<div class="mon-body"><p class="mv-big">S01–S17</p><p>事实追查、能说与不能说、研究提示词、Word 下载和全部来源。</p><ul class="mv-list mv-files" aria-hidden="true"><li>八套示范稿 Word</li><li>研究提示词和八张任务单</li><li>案例库 JSON</li></ul></div></a>
</div>
</header>`;
const chan = (n, body) => `<div class="chan" id="ch-${n}" data-ch="${n}" aria-label="${n} ${CHANS[n - 1][1]}"><p class="slate" aria-hidden="true"><span class="tally"></span><b>${n}</b>${CHANS[n - 1][1]}</p>${body}</div>`;

// ---------- format and length ----------
const rulerTicks = [0, 60, 120, 180];
const lengthRows = [
  ...examRules.map(r => ({ label: `${r.school.replace('学院', '').replace('大学', '')} · ${r.task}`, sec: r.sec, note: r.time, kind: 'rule' })),
];
const defineSec = section('define', '形式与时长', `
<figure class="lengths" aria-labelledby="len-cap">
<figcaption id="len-cap" class="sr">各校题目的时长上限，和八套示范稿的估读范围</figcaption>
<div class="len-axis" aria-hidden="true">${rulerTicks.map(t => `<span style="left:${pct(t)}">${t / 60} 分钟</span>`).join('')}</div>
<ol class="len-rows">
${lengthRows.map(r => `<li><span class="len-label">${esc(r.label)}</span><span class="len-track"><span class="len-bar" style="width:${pct(r.sec)}"></span></span><span class="len-note">${esc(r.note)}</span></li>`).join('')}
<li class="len-ours"><span class="len-label">本页八套示范稿</span><span class="len-track"><span class="len-range" style="left:${pct(Math.min(...parsed.map(p => p.full.lo)))};width:${pct(Math.max(...parsed.map(p => p.full.hi)) - Math.min(...parsed.map(p => p.full.lo)))}"></span><span class="len-mid" style="left:${pct(TARGET)}"></span></span><span class="len-note">估读 ${prime(Math.min(...parsed.map(p => p.full.lo)))}–${prime(Math.max(...parsed.map(p => p.full.hi)))}，中速约 2 分半</span></li>
</ol>
</figure>
<div class="tbl rules"><table><thead><tr><th scope="col">学校与轮次</th><th scope="col">题目</th><th scope="col">要求</th><th scope="col">时长</th></tr></thead><tbody>
${examRules.map(r => `<tr><td data-label="学校与轮次"><b>${esc(r.school)}</b> ${esc(r.year)}<br><span class="dim">${esc(r.round)}</span></td><td data-label="题目">${esc(r.task)}</td><td data-label="要求">${esc(r.wording)} ${refLink(r.ref)}</td><td data-label="时长">${esc(r.time)}</td></tr>`).join('')}
</tbody></table></div>
<p class="note">${rich(T.define.rulesNote)}</p>
<p>${rich(T.define.rulesIntro)}</p>
<p>${rich(T.lead)}</p>
${paras(T.define.setup)}`);

// ---------- one fact, four jobs ----------
const FT = T.fourTasks;
const tasksSec = section('tasks', '同一条消息', `
<div class="tv" data-tv>
<div class="tv-dial" role="tablist" aria-label="四种任务" hidden>${FT.tasks.map((t, i) => `<button type="button" role="tab" id="tv-t${i}" aria-controls="tv-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}"><span>${i + 1}</span>${esc(t[0])}</button>`).join('')}</div>
<ol class="tv-strip" data-tv-strip>${FT.tasks.map((t, i) => `<li class="tv-ch" id="tv-${i}" role="tabpanel" aria-labelledby="tv-t${i}"><p class="tv-name"><span>${i + 1}</span>${esc(t[0])}</p><blockquote>${esc(t[1])}</blockquote><p class="tv-aud"><span>观众</span>${esc(t[2])}</p></li>`).join('')}</ol>
</div>
<p>${esc(FT.after)}</p>`);

// ---------- basics ----------
const basicsSec = section('basics', '基本功', `
<p>${rich(T.basics.intro)}</p>
<div class="sample">${T.basics.sample.map(l => `<p>${esc(l)}</p>`).join('')}</div>
${table(T.basics.table.head, T.basics.table.rows, 'drill')}
<div class="two">
<div>${H(3, '一句话脱稿', ' class="h3s"')}<p>${rich(T.basics.offscript)}</p></div>
<div>${H(3, '忘词', ' class="h3s"')}<p>${rich(T.basics.forget)}</p></div>
</div>
<p class="note">${rich(T.basics.note)}</p>`);

// ---------- methods ----------
const methodsSec = section('methods', '方法', `<nav class="m-index" aria-label="四种方法">${T.methods.map((m, i) => `<a href="#m-${m.id}"><span>${i + 1}</span>${esc(m.title)}</a>`).join('')}</nav>` + T.methods.map(m => `<article class="method" id="m-${m.id}">${H(3, m.title, ' class="h3s"')}${paras(m.body)}${m.table ? qa(m.table, m.id === 'link' ? 'steps' : '') : ''}${paras(m.after || [])}</article>`).join(''));

// ---------- research ----------
const R = T.research;
const researchSec = section('research', '选题追查', `
<p>${rich(R.intro)}</p>
<ol class="chain" data-chain>${R.trail.rows.map((r, i) => `<li><p class="chain-q"><span>${String(i + 1).padStart(2, '0')}</span>${esc(r[0])}</p><p class="chain-e"><span class="k">${esc(R.trail.head[1])}</span>${rich(r[1])}</p><p class="chain-r"><span class="k">${esc(R.trail.head[2])}</span>${rich(r[2])}</p></li>`).join('')}</ol>
<p class="note">${rich(R.stop)}</p>
${H(3, '能说与不能说', ' class="h3s"')}
<p>${rich(R.facts.intro)}</p>
<ol class="desk" data-desk>${R.facts.rows.map(r => `<li class="fc"><p class="fc-topic">${rich(r[0])}</p><p class="fc-bad"><span class="k">${esc(R.facts.head[2])}</span><span class="fc-txt">${rich(r[2])}</span></p><p class="fc-good"><span class="k">${esc(R.facts.head[1])}</span>${rich(r[1])}</p></li>`).join('')}</ol>
<p>${rich(R.facts.attribution)}</p>
<p class="note">${rich(R.facts.tense)}</p>
${H(3, R.rewrite.title, ' class="h3s"')}
<ol class="cuts">${R.rewrite.cuts.map(c => `<li><p class="cut-name">${esc(c.name)}</p><p>${rich(c.body)}</p>${c.lines ? `<div class="sample">${c.lines.map(l => `<p>${esc(l)}</p>`).join('')}</div>` : ''}${c.cantonese ? `<dl class="jyut">${c.cantonese.map(([a, b]) => `<div><dt lang="yue">${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}${c.after ? `<p>${rich(c.after)}</p>` : ''}</li>`).join('')}</ol>
<p>${rich(R.rewrite.ending)}</p>`);

// ---------- scripts: timeline ----------
const timeline = `<figure class="tl" data-tl aria-labelledby="tl-cap">
<figcaption id="tl-cap" class="sr">八套稿的段落结构，按中速估读排在三分钟的时间轴上</figcaption>
<ul class="tl-legend" aria-hidden="true">${FNS.map(f => `<li><i class="fn-${f}"></i>${FN[f]}</li>`).join('')}<li><i class="rng"></i>估读范围</li></ul>
<div class="tl-grid">
<div class="tl-ruler"><div class="tl-axis" aria-hidden="true">${[0, 30, 60, 90, 120, 150, 180].map(t => `<span style="left:${pct(t)}"${t === TARGET ? ' class="tgt"' : t === LIMIT ? ' class="lim"' : ''}>${t === TARGET ? '2:30<em> 目标</em>' : t === LIMIT ? '3:00<em> 上限</em>' : clock(t)}</span>`).join('')}</div>
<input class="tl-scrub" data-scrub type="range" min="0" max="${LIMIT}" step="1" value="0" aria-label="时间点" aria-valuetext="0:00" hidden></div>
<ol class="tl-rows">${parsed.map(p => `<li class="tl-row" data-row="${p.id}"><a class="tl-label" href="#script-${p.id}" data-script="${p.id}"><b>${p.id}</b><span>${esc(p.title)}</span></a><div class="tl-track">${p.lines.map((l, i) => { const s = p.full.segs[i]; if (!s.dur) return ''; return `<a class="seg fn-${l.fn}" href="#script-${p.id}" data-script="${p.id}" data-line="${i}" data-a="${s.start.toFixed(1)}" data-b="${(s.start + s.dur).toFixed(1)}" style="left:${pct(s.start)};width:${pct(s.dur)}" aria-label="${p.id} 稿第 ${i + 1} 段，${FN[l.fn]}，约 ${clock(s.start)} 开始"></a>`; }).join('')}<span class="range" style="left:${pct(p.full.lo)};width:${pct(p.full.hi - p.full.lo)}" aria-hidden="true"></span></div><span class="tl-time">${prime(p.full.mid)}</span></li>`).join('')}</ol>
<span class="tl-head" data-head aria-hidden="true" hidden></span>
</div>
<div class="tl-now" data-tl-now aria-live="polite" hidden></div>
</figure>`;

// ---------- scripts: reader ----------
function scriptLines(lines, t) {
  return lines.map((l, i) => `<li class="ln fn-${l.fn}" data-line="${i}"><span class="tc" aria-hidden="true">${clock(t.segs[i].start)}</span><p>${l.knock ? knockBtn() : ''}${l.html}</p></li>`).join('');
}
const reader = `<div class="reader" id="reader">
<div class="picker" role="tablist" aria-label="八套稿">${parsed.map((p, i) => `<a role="tab" href="#script-${p.id}" data-pick="${p.id}" aria-selected="${i === 0}"><b>${p.id}</b><span>${esc(p.title)}</span><i>${prime(p.full.mid)}</i></a>`).join('')}</div>
${parsed.map((p, i) => `<article class="script" id="script-${p.id}" data-script-id="${p.id}"${i ? ' data-off' : ''} aria-labelledby="st-${p.id}">
<div class="script-main">
<div class="script-head"><span class="script-letter" aria-hidden="true">${p.id}</span><div>${H(3, p.title, ` class="h3s script-title" id="st-${p.id}"`)}<p class="script-sub" aria-live="polite"><span>${esc(p.form)}</span><span data-chars>约 ${p.full.chars} 字</span><span data-est>中速 ${prime(p.full.mid)}，估读 ${prime(p.full.lo)}–${prime(p.full.hi)}</span></p></div></div>
<div class="script-tools" data-tools hidden>
<div class="seg-ctl" role="group" aria-label="版本"><button type="button" data-ver="full" aria-pressed="true">完整</button>${p.short ? `<button type="button" data-ver="short" aria-pressed="false">压缩</button>` : ''}${p.extra ? `<button type="button" data-ver="extra" aria-pressed="false">${esc(p.extra.label)}</button>` : ''}</div>
<button type="button" class="tgl" data-cues aria-pressed="true">动作提示</button>
<button type="button" class="tgl" data-copy-script>复制</button>
<a class="tgl" href="../files/creative-hosting-scripts.docx" download="创意主持-八套示范稿.docx">Word</a>
<span class="tools-gap"></span>
<button type="button" class="tgl" data-rehearse="split">逐段计时</button>
<button type="button" class="go" data-rehearse="prompter">提词器</button>
</div>
<ol class="lines" data-ver="full">${scriptLines(p.lines, p.full)}</ol>
${p.extra ? `<ol class="lines" data-ver="extra" hidden>${scriptLines(p.extra.lines, p.extra.t)}</ol>` : ''}
</div>
<aside class="script-notes">
<dl class="notes-dl">
<div><dt>核心动作</dt><dd>${esc(p.core)}</dd></div>
<div><dt>镜头</dt><dd>${esc(p.camera)}</dd></div>
<div><dt>压缩</dt><dd>${esc(p.compress)}</dd></div>
<div><dt>忘词接法</dt><dd>${esc(p.rescue)}</dd></div>
<div><dt>边界</dt><dd>${esc(p.note)}</dd></div>
${p.id === 'C' ? `<div><dt>那两声</dt><dd>${rich(T.knockNote)}</dd></div>` : ''}
<div><dt>证据</dt><dd class="refs">${p.evidence.map(refLink).join(' ')}</dd></div>
<div><dt>借鉴</dt><dd class="refs">${p.borrow.map(refLink).join(' ')}</dd></div>
</dl>
${p.id === 'C' ? `<p class="shotlink"><a href="#shotplan">C 稿镜头谱</a></p>` : ''}
</aside>
</article>`).join('')}
</div>`;

const recCards = `<ol class="rec">${recommended.map(([id, why, risk], i) => `<li><p class="rec-n">${i + 1}</p><p class="rec-id">${scriptLink(id)}<span>${esc(scriptById[id].form)}</span></p><p>${esc(why)}</p><p class="rec-risk"><span class="k">${esc(T.scriptsText.recommendHead[2])}</span>${esc(risk)}</p></li>`).join('')}</ol>`;
const pickTable = `<div class="tbl pick"><table><thead><tr>${T.scriptsText.pickHead.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${parsed.map(p => `<tr><td data-label="稿">${scriptLink(p.id)}</td><td data-label="适合谁">${esc(p.fits)}</td><td data-label="观众亲自做的事">${esc(p.does)}</td><td data-label="最后怎样兑现">${esc(p.payoff)}</td></tr>`).join('')}</tbody></table></div>`;

const scriptsSec = section('scripts', '八套示范稿', `
${reader}
${H(3, '结构', ' class="h3s" id="structure"')}
<p>${rich(T.scriptsText.intro)}</p>
${timeline}
<p class="note">${rich(T.scriptsText.timing)}</p>
${H(3, '先录哪三套', ' class="h3s"')}${recCards}
${H(3, '按强项选', ' class="h3s"')}${pickTable}
<p class="note">${rich(T.scriptsText.pickNote)}</p>`, 'wide');

// ---------- rehearse ----------
const RH = T.rehearse;
const shotRows = shotPlanC.map(([a, b, ...r]) => { const s = C.full.segs[a].start, e = C.full.segs[b].start + C.full.segs[b].dur; return { s, e, a, b, r }; });
const shotStrip = `<ol class="shots">${shotRows.map(x => `<li><span class="shot-bar" aria-hidden="true" style="--l:${(x.s / C.full.mid * 100).toFixed(2)}%;--wd:${((x.e - x.s) / C.full.mid * 100).toFixed(2)}%"><i></i></span><a class="shot-time" href="#script-C" data-script="C" data-line="${x.a}">${clock(x.s)}–${clock(x.e)}</a><p class="shot-ear">${esc(x.r[0])}</p><p><span class="k">${esc(RH.shotHead[2])}</span>${esc(x.r[1])}</p><p class="shot-risk"><span class="k">${esc(RH.shotHead[3])}</span>${esc(x.r[2])}</p></li>`).join('')}</ol>`;
const rehearseSec = section('rehearse', '排练', `
${H(3, 'C 稿镜头谱', ' class="h3s" id="shotplan"')}
<p>${rich(RH.shotIntro)}</p>
${shotStrip}
<p>${rich(RH.noHands)}</p>
${H(3, '短版', ' class="h3s"')}
<p>${rich(RH.shortIntro)}</p>
<ul class="shorts">${Object.entries(shortVersions).map(([id, v]) => { const x = parsed.find(p => p.id === id).extra.t; return `<li><a class="sref" href="#script-${id}" data-script="${id}" data-open-ver="extra">${id} 稿 ${esc(v.label)}版</a> <span class="dim">约 ${x.chars} 字，估读 ${prime(x.lo)}–${prime(x.hi)}</span></li>`; }).join('')}</ul>
<p>${esc(RH.fifteenIntro)}</p>
<ul class="fifteen">${lastFifteen.map(([id, t]) => `<li>${scriptLink(id)} ${esc(t)}</li>`).join('')}</ul>
${H(3, '试听', ' class="h3s"')}
<p>${rich(RH.testIntro)}</p>
${table(RH.testHead, RH.testRows)}
${H(3, '四次排练', ' class="h3s"')}
<ol class="runs">${RH.fourRuns.map(r => `<li>${esc(r)}</li>`).join('')}</ol>
<p>${rich(RH.fourAfter)}</p>`);

// ---------- library ----------
const usedIn = id => parsed.filter(p => p.borrow.includes(id) || p.evidence.includes(id)).map(p => p.id);
const methodsList = [...new Set(cards.map(c => c.method).filter(Boolean))];
const tagsList = ['经典', '新锐', '冷门', '热点', '常青'].filter(t => cards.some(c => c.tag === t));
function tryHtml(t) { return esc(t).replace(/[［〔\[]([^］〕\]]*)[］〕\]]/g, '<span class="cue">$1</span>'); }
const cardHtml = c => `<article class="card" id="card-${c.id}" data-id="${c.id}" data-g="${c.id[0]}" data-tag="${esc(c.tag)}" data-method="${esc(c.method || '')}">
<p class="card-top"><span class="cid">${c.id}</span><span>${esc(c.type)}</span></p>
<h3 class="card-title"><a href="#card-${c.id}" data-ref="${c.id}">${esc(c.title)}</a></h3>
<p class="card-meta">${esc(c.region)} · ${esc(c.year)} · ${esc(c.tag)}${c.method ? ` · ${esc(c.method)}` : ''}</p>
<p class="card-lesson">${esc(c.lesson)}</p>
<div class="card-more">
<p class="card-fact"><span class="k">${esc(c.level)}</span>${esc(c.fact)}</p>
<p><span class="k">可借的做法</span>${esc(c.lesson)}</p>
<p class="try"><span class="k">试一遍</span>${tryHtml(c.try)}</p>
<p><span class="k">边界</span>${esc(c.risk)}</p>
<p class="src"><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.source)}</a><span class="dim">定位：${esc(c.cue)}</span></p>
${(c.also || []).map(a => `<p class="src"><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.source)}</a><span class="dim">定位：${esc(a.cue)}</span></p>`).join('')}
${usedIn(c.id).length ? `<p class="used"><span class="k">用在</span>${usedIn(c.id).map(scriptLink).join(' ')}</p>` : ''}
</div>
</article>`;
const counts = Object.fromEntries(Object.keys(groups).map(g => [g, cards.filter(c => c.id[0] === g).length]));
const nMethod = cards.filter(c => c.id[0] !== 'M').length, nTopic = cards.length - nMethod;
const librarySec = section('library', '案例库', `
<div class="table-top" data-draw>
${H(3, '即兴配对', ' class="h3s"')}
<p>从方法牌和选题牌里各抽一张。借左边的做法，用右边的事实主持一段，收尾时回答自己开头的问题。</p>
<div class="felt" data-felt hidden>
<button type="button" class="deck" data-deck="m" aria-label="抽一张方法牌"><span class="deck-face">方法牌</span><span class="deck-n">${nMethod} 张</span></button>
<div class="spot" data-slot="m"><p class="slot-empty">方法</p></div>
<div class="spot" data-slot="t"><p class="slot-empty">选题</p></div>
<button type="button" class="deck topic" data-deck="t" aria-label="抽一张选题牌"><span class="deck-face">选题牌</span><span class="deck-n">${nTopic} 张</span></button>
</div>
<div class="draw-tools" data-draw-tools hidden><button type="button" class="go" data-roll>抽一组</button>
<div class="seg-ctl" role="group" aria-label="倒计时长度"><button type="button" data-len="60" aria-pressed="true">60 秒</button><button type="button" data-len="90" aria-pressed="false">90 秒</button><button type="button" data-len="150" aria-pressed="false">150 秒</button></div>
<span class="clock" data-clock role="timer" aria-live="off">1:00</span><button type="button" class="tgl" data-start>开始</button><button type="button" class="tgl" data-reset>重置</button>
<span class="clock-bar" aria-hidden="true"><i data-clock-bar></i></span></div>
</div>
<div class="filters" data-filters hidden>
<div class="f-search"><label for="q">搜索</label><input id="q" type="search" placeholder="例：停顿、采访、地铁、C04" autocomplete="off"></div>
<div class="f-groups" role="group" aria-label="分组"><button type="button" data-group="" aria-pressed="true">全部 <span>${cards.length}</span></button>${Object.entries(groups).map(([g, n]) => `<button type="button" data-group="${g}" aria-pressed="false">${esc(n)} <span>${counts[g]}</span></button>`).join('')}</div>
<div class="f-sel"><label for="fm">主持动作</label><select id="fm"><option value="">全部</option>${methodsList.map(m => `<option>${esc(m)}</option>`).join('')}</select></div>
<div class="f-sel"><label for="ft">标签</label><select id="ft"><option value="">全部</option>${tagsList.map(t => `<option>${esc(t)}</option>`).join('')}</select></div>
<p class="f-count" data-count aria-live="polite"></p>
</div>
<div class="cards" data-cards>${cards.map(cardHtml).join('')}</div>
<p class="empty" data-empty hidden>没有匹配的卡片。<button type="button" class="tgl" data-clear>清除筛选</button></p>
<p class="note">${rich(T.workflow.sampling)} 每张卡的“试一遍”都是原创练习。</p>`, 'wide');

// ---------- workflow ----------
const W = T.workflow;
const files = [
  ['creative-hosting-scripts.docx', '创意主持-八套示范稿.docx', '八套示范稿 Word 版'],
  ['creative-hosting-prompt.md', '创意主持-研究提示词.md', '研究提示词和八张任务单 Markdown'],
  ['creative-hosting-cards.json', '创意主持-案例库.json', '案例库 JSON'],
];
const workflowSec = section('workflow', '研究流程', `
<p>${rich(W.intro)}</p>
<ol class="phases">${W.rows.map((r, i) => `<li><p class="ph-name"><span>${i + 1}</span>${esc(r[0])}</p><p><span class="k">${esc(W.head[1])}</span>${rich(r[1])}</p><p><span class="k">${esc(W.head[2])}</span>${rich(r[2])}</p></li>`).join('')}</ol>
${H(3, W.trial.head, ' class="h3s"')}<p>${rich(W.trial.body)}</p>
${H(3, '研究提示词', ' class="h3s"')}
<p>整段交给能联网的模型，替换方括号里的内容。只想改稿，就把原稿附在最后。</p>
<div class="prompt"><div class="prompt-tools" data-prompt-tools hidden><button type="button" class="tgl" data-copy>复制提示词</button><span class="dim" data-copied aria-live="polite"></span></div><pre id="prompt-text">${esc(T.prompt)}</pre></div>
${H(3, '八张任务单', ' class="h3s"')}
<p>可以单独交给模型，一次只做一件事。</p>
<div class="sheets">${T.taskSheets.map(([id, name, body]) => `<details><summary><b>${id}</b> ${esc(name)}</summary><p>${esc(body)}</p></details>`).join('')}</div>
${H(3, '交稿前自查', ' class="h3s"')}
<ul class="checks">${T.checklist.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
${H(3, '下载', ' class="h3s"')}
<ul class="files">${files.map(([f, name, label]) => `<li><a href="../files/${f}" download="${esc(name)}">${esc(label)}</a> <span class="dim" data-size="${f}"></span></li>`).join('')}</ul>`);

// ---------- sources ----------
const srcItem = s => `<li id="src-${s.id}"><span class="sid">${s.id}</span><div><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a>${s.date ? ` <span class="dim">${esc(s.date)}</span>` : ''}<p>${esc(s.note)}</p>${usedIn(s.id).length ? `<p class="used">用在 ${usedIn(s.id).map(scriptLink).join(' ')}</p>` : ''}</div></li>`;
const sourcesSec = section('sources', '来源', `
<p>所有链接都在 2026 年 12 月 15 日打开核对过。W01 和 S17 的原页拒绝自动访问，按网页存档核对；W08 按同日的体育日报（スポニチ）报道核对。一张关于《格雷厄姆·诺顿秀》红椅环节的卡片，原页打不开，没有收录。</p>
${H(3, '示范题目', ' class="h3s"')}<ol class="srcs">${topicSources.map(srcItem).join('')}</ol>
${H(3, '教学与考试规则', ' class="h3s"')}<ol class="srcs">${[...methodSources, ...ruleSources].map(srcItem).join('')}</ol>
${H(3, '案例与选题', ' class="h3s"')}<ol class="srcs compact">${cards.map(c => `<li><span class="sid">${c.id}</span><div><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.source)}</a></div></li>`).join('')}</ol>`);

// ---------- data for the browser ----------
const data = {
  target: TARGET, limit: LIMIT,
  scripts: Object.fromEntries(parsed.map(p => [p.id, {
    title: p.title,
    full: { lo: p.full.lo, hi: p.full.hi, mid: p.full.mid, chars: p.full.chars, segs: p.full.segs },
    short: p.short && { lo: p.short.lo, hi: p.short.hi, mid: p.short.mid, chars: p.short.chars, segs: p.short.segs },
    extra: p.extra && { label: p.extra.label, lo: p.extra.t.lo, hi: p.extra.t.hi, mid: p.extra.t.mid, chars: p.extra.t.chars, segs: p.extra.t.segs },
    fns: p.lines.map(l => l.fn), xfns: p.extra ? p.extra.lines.map(l => l.fn) : null,
  }])),
  shotPlanC: shotRows.map(x => [x.s, x.e, x.r[1]]),
  fn: FN,
};

// ---------- assets ----------
await mkdir(assets, { recursive: true });
await mkdir(path.join(out, 'zh'), { recursive: true });
await mkdir(path.join(out, 'files'), { recursive: true });
for (const ch of '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz·、，。：；？“”《》（）—–-′″ ') serifText.add(ch);
const fontFile = path.join(assets, 'serif.woff2'), fontChars = path.join(here, 'serif-chars.txt');
const wanted = [...serifText].filter(c => c.trim()).sort().join('');
let have = ''; try { have = await readFile(fontChars, 'utf8'); } catch {}
const missing = [...wanted].filter(c => !have.includes(c));
if (missing.length) {
  if (!process.env.PYFTSUBSET || !process.env.NOTO_SERIF) throw new Error('heading font lacks: ' + missing.join('') + ' (set PYFTSUBSET and NOTO_SERIF)');
  execFileSync(process.env.PYFTSUBSET, [process.env.NOTO_SERIF, '--text=' + wanted + ' ', '--flavor=woff2', '--layout-features=kern,palt,halt,vert', '--output-file=' + fontFile]);
  await writeFile(fontChars, wanted);
}
const hash = async f => createHash('sha256').update(await readFile(f)).digest('hex').slice(0, 8);
const cssV = await hash(path.join(assets, 'app.css')), jsV = await hash(path.join(assets, 'app.js')), fontV = await hash(fontFile);

// downloads
const md = [];
md.push(`# 《${topic}》八套示范稿`, '', `资料截至 2026 年 12 月 15 日。方括号里是动作和停顿，不用念。“《栏目名》”处换成自己的栏目名。每套按中速两分半左右写；估读按每分钟 190 至 235 个汉字，另加 9 至 16 秒给动作和换气，没有经过真人计时。`, '');
const plain = s => s.replace(/\{-([\s\S]*?)-\}/g, '$1').replace(/\{\+[\s\S]*?\+\}/g, '').replace(/#/g, '《栏目名》');
for (const p of parsed) {
  md.push(`## ${p.id}　${p.title}`, '', `${p.form} · 约 ${p.full.chars} 字 · 中速约 ${prime(p.full.mid)}，估读 ${prime(p.full.lo)}–${prime(p.full.hi)}`, '', p.core, '');
  for (const l of p.lines) md.push(plain(l.full).replace(/\[/g, '［').replace(/\]/g, '］'), '');
  md.push(`**镜头**　${p.camera}`, '', `**压缩**　${p.compress}`, '', `**忘词接法**　${p.rescue}`, '', `**边界**　${p.note}`, '', `**证据**　${p.evidence.join(' ')}　**借鉴**　${p.borrow.join(' ')}`, '');
}
md.push('## 短版', '');
for (const [id, v] of Object.entries(shortVersions)) {
  const x = parsed.find(p => p.id === id).extra.t;
  md.push(`### ${id} 稿 ${v.label}版`, '', `约 ${x.chars} 字 · 估读 ${prime(x.lo)}–${prime(x.hi)}`, '');
  for (const l of v.text.trim().split('\n')) md.push(plain(l.split('|')[1]).replace(/\[/g, '［').replace(/\]/g, '］'), '');
}
md.push('## 来源', '');
for (const s of [...topicSources]) md.push(`- ${s.id}　${s.name}${s.date ? `（${s.date}）` : ''}　<${s.url}>`);
md.push('', '案例卡见 https://zhaoyang.fr/guides/creative-hosting/zh/#ch-4', '');
const mdFile = path.join(os.tmpdir(), 'creative-hosting-scripts.md');
await writeFile(mdFile, md.join('\n'));
execFileSync('pandoc', [mdFile, '-o', path.join(out, 'files/creative-hosting-scripts.docx')]);
const promptMd = ['# 创意主持研究提示词', '', '资料截至 2026 年 12 月 15 日。整段交给能联网的模型，替换方括号里的内容。', '', '```text', T.prompt, '```', '', '## 八张任务单', '', ...T.taskSheets.flatMap(([id, n, b]) => [`### ${id}　${n}`, '', b, '']), '## 交稿前自查', '', ...T.checklist.map(c => `- ${c}`), ''].join('\n');
await writeFile(path.join(out, 'files/creative-hosting-prompt.md'), promptMd);
await writeFile(path.join(out, 'files/creative-hosting-cards.json'), JSON.stringify({ updated: '2026-12-15', groups, cards: cards.map(({ id, title, region, year, type, level, fact, lesson, try: t, risk, source, url, cue, tag, method, also }) => ({ id, title, region, year, type, level, fact, lesson, try: t, risk, source, url, cue, tag, method, also })) }, null, 1));
const sizes = {};
for (const [f] of files) { const b = (await stat(path.join(out, 'files', f))).size; sizes[f] = b > 1024 ? `${Math.round(b / 1024)} KB` : `${b} B`; }

let html = `<!doctype html>
<html lang="zh-CN" data-guide="creative-hosting">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,follow">
<meta name="color-scheme" content="light dark">
<title>${esc(T.meta.docTitle)}</title>
<meta name="description" content="${esc(T.meta.description)}">
<link rel="canonical" href="https://zhaoyang.fr/guides/creative-hosting/zh/">
<link rel="alternate" hreflang="zh-Hans" href="https://zhaoyang.fr/guides/creative-hosting/zh/">
<meta property="og:title" content="${esc(T.meta.docTitle)}">
<meta property="og:description" content="${esc(T.meta.description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://zhaoyang.fr/guides/creative-hosting/zh/">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<meta name="theme-color" content="#f3f1ec">
<script>(()=>{const k='guide-color-theme',m=matchMedia('(prefers-color-scheme: dark)');let p;try{p=localStorage.getItem(k)}catch{}const ok=v=>v==='light'||v==='dark';function a(){const t=ok(p)?p:m.matches?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;document.dispatchEvent(new Event('guide-theme-change'))}window.GuideTheme={toggle(){p=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(k,p)}catch{}a()}};m.addEventListener('change',()=>{if(!ok(p))a()});addEventListener('storage',e=>{if(e.key===k||e.key===null){p=e.newValue;a()}});a();document.documentElement.classList.add('js')})()</script>
<style>@font-face{font-family:"CH Serif";src:url(../assets/serif.woff2?v=${fontV}) format("woff2");font-weight:600;font-display:swap}</style>
<link rel="stylesheet" href="../assets/app.css?v=${cssV}">
</head>
<body>
<a class="skip" href="#main">跳到内容</a>
<header class="bar guide-navigation">
<div class="bar-in">
<a class="bar-home" href="/guides/zh/" data-guide-home>攻略总页</a>
<nav class="bar-nav" aria-label="频道"><a href="#wall" data-go="0">总览</a>${CHANS.map(([n, t]) => `<a href="#ch-${n}" data-go="${n}"><b>${n}</b>${t}</a>`).join('')}</nav>
<button type="button" class="theme-btn" data-theme-toggle aria-label="切换到深色模式" title="切换到深色模式"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13z" fill="currentColor"/><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>
</div>
<span class="bar-progress" aria-hidden="true"><i data-progress></i></span>
</header>
<main id="main">
${wall()}
${chan(1, scriptsSec + rehearseSec)}
${chan(2, defineSec + tasksSec)}
${chan(3, basicsSec + methodsSec)}
${chan(4, librarySec)}
${chan(5, researchSec + workflowSec + sourcesSec)}
</main>
<footer class="foot"><p>资料截至 2026 年 12 月 15 日，页面更新于 ${parisTime}（巴黎时间）。示范稿与“试一遍”为原创练习，事实以所列来源为准。</p><p><a href="/guides/zh/">攻略总页</a></p></footer>
<dialog class="drawer" data-drawer aria-labelledby="drawer-title"><div class="drawer-in"><div class="drawer-bar"><span data-drawer-kind></span><button type="button" class="tgl" data-close>关闭</button></div><div class="drawer-body" data-drawer-body></div></div></dialog>
<div class="stage" data-stage hidden role="dialog" aria-modal="true" aria-label="排练"></div>
<script type="application/json" id="ch-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script src="../assets/app.js?v=${jsV}" defer></script>
</body>
</html>
`;
html = html.replace(/<span class="dim" data-size="([^"]+)"><\/span>/g, (_, f) => `<span class="dim">${sizes[f]}</span>`);
await writeFile(path.join(out, 'zh/index.html'), html);
await writeFile(path.join(out, 'index.html'), `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><title>${esc(T.meta.docTitle)}</title><link rel="canonical" href="https://zhaoyang.fr/guides/creative-hosting/zh/"><script>(()=>{const u=new URL(location.href);u.searchParams.delete('lang');location.replace('/guides/creative-hosting/zh/'+u.search+u.hash)})()</script><noscript><meta http-equiv="refresh" content="0;url=/guides/creative-hosting/zh/"></noscript></head><body><p><a href="/guides/creative-hosting/zh/">中文</a></p></body></html>\n`);
console.log('built', (html.length / 1024).toFixed(0) + ' KB html;', parsed.map(p => `${p.id} ${p.full.chars}字 中速${prime(p.full.mid)} (${prime(p.full.lo)}-${prime(p.full.hi)})${p.short ? ` / 压缩 ${prime(p.short.mid)}` : ''}`).join('; '));
