// 会话状态机。每个函数接收课程与会话，返回新的会话，不改动传入的对象，不读系统时钟。
// now 一律是调用方传入的本地时间字符串，如 2026-12-30T14:45:00。

import { assign, fill, resolve, same, test } from './expr.mjs';
import { understand } from './intent.mjs';
import { INTENTS, mergeLexicon } from './lexicon.mjs';
import { derive } from './models.mjs';
import { moneyDigits } from './french.mjs';
import { shuffle } from './rng.mjs';

/** @typedef {Record<string, any>} Lesson */
/** @typedef {Record<string, any>} Session */
/** @typedef {Record<string, any>} Step */
/** @typedef {import('./intent.mjs').Said} Said */
/**
 * @typedef {object} Evidence
 * @property {string} id
 * @property {string} attempt
 * @property {string} lesson
 * @property {string} step
 * @property {string} goal
 * @property {string} item        复习条目编号
 * @property {string} domain
 * @property {'listen' | 'read' | 'write' | 'speak'} dim
 * @property {'met' | 'missed'} result
 * @property {'independent' | 'hinted' | 'demo'} assist
 * @property {boolean} selfReport 学习者自评，未经核对
 * @property {string} context     场景编号，用于判断是否跨情境复用
 * @property {string} at
 */

const VOICED = new Set(['voice', 'announce']);

/** @type {WeakMap<object, { steps: Map<string, Step>, lines: Map<string, any>, lexicon: any, intents: any }>} */
const indexes = new WeakMap();

/** @param {Lesson} lesson */
export function indexOf(lesson) {
  let index = indexes.get(lesson);
  if (!index) {
    index = {
      steps: new Map(lesson.steps.map((/** @type {Step} */ step) => [step.id, step])),
      lines: new Map(lesson.lines.map((/** @type {any} */ line) => [line.id, line])),
      lexicon: mergeLexicon(lesson.lexicon),
      intents: { ...INTENTS, ...lesson.intents },
    };
    indexes.set(lesson, index);
  }
  return index;
}

/** @param {Lesson} lesson @param {string} id @returns {Step} */
function stepOf(lesson, id) {
  const step = indexOf(lesson).steps.get(id);
  if (!step) throw new Error(`${lesson.id} 没有步骤 ${id}`);
  return step;
}

/** @param {Lesson} lesson @param {Session} session */
function checkVersion(lesson, session) {
  if (lesson.id !== session.lessonId || lesson.version !== session.lessonVersion) {
    throw new Error(`会话属于 ${session.lessonId} 第 ${session.lessonVersion} 版，传入的是 ${lesson.id} 第 ${lesson.version} 版`);
  }
}

/**
 * @param {Lesson} lesson
 * @param {Session} session
 * @param {Record<string, any>} [more]
 */
export function envOf(lesson, session, more = {}) {
  const env = { story: session.story, draft: session.draft, words: lesson.words ?? {}, said: null, checks: {}, ...more };
  return { ...env, derived: derive(lesson, env) };
}

/** @param {Session} session @returns {any} */
function helpOf(session, stepId = session.step) {
  session.help[stepId] ??= { hints: [], choices: false, shown: [], translated: [], demo: false, replays: {}, slow: 0, solved: false };
  return session.help[stepId];
}

/** @param {Session} session @param {string} now @param {boolean} [turn] 作答或剧情是否变化 */
function touch(session, now, turn = false) {
  session.revision += 1;
  if (turn) session.turn += 1;
  session.updatedAt = now;
  return session;
}

/** 变量取值在录音编号里的写法。@param {any} value */
export function variantName(value) {
  if (value && typeof value === 'object') return Object.keys(value).filter((key) => value[key] > 0).sort().map((key) => `${key}${value[key]}`).join('-');
  return String(value).replace(':', '');
}

/**
 * 按当前状态生成一句话的文本。金额、时间等变量由状态填入。
 * @param {Lesson} lesson
 * @param {string} lineId
 * @param {Record<string, any>} env
 */
export function renderLine(lesson, lineId, env) {
  const line = indexOf(lesson).lines.get(lineId);
  if (!line) throw new Error(`${lesson.id} 没有台词 ${lineId}`);
  const segments = line.segments.map((/** @type {any} */ seg) => ({ id: seg.id, fr: fill(seg.fr, env), zh: fill(seg.zh, env) }));
  let audioRef = `${lesson.id}/${line.id}`;
  if (line.vary) {
    const value = resolve({ ref: line.vary.by }, env);
    audioRef = line.vary.values.some((/** @type {any} */ item) => same(item, value)) ? `${audioRef}-${variantName(value)}` : '';
  }
  return {
    line: line.id,
    speaker: line.speaker,
    form: line.form,
    fr: segments.map((/** @type {any} */ seg) => seg.fr).join(' '),
    zh: segments.map((/** @type {any} */ seg) => seg.zh).join(''),
    segments,
    audioRef: audioRef || null,
  };
}

/** @param {Lesson} lesson @param {Session} session @param {readonly any[] | undefined} lines @param {Record<string, any>} env */
function speak(lesson, session, lines, env) {
  const said = [];
  for (const entry of lines ?? []) {
    const { line, when } = typeof entry === 'string' ? { line: entry, when: undefined } : entry;
    if (!test(when, env)) continue;
    const spoken = { ...renderLine(lesson, line, env), step: session.step, seq: session.transcript.length };
    session.transcript.push(spoken);
    session.cue.push(spoken.seq);
    said.push(spoken);
  }
  return said;
}

/** @param {Lesson} lesson @param {Session} session @param {string} stepId */
function enter(lesson, session, stepId) {
  const step = stepOf(lesson, stepId);
  session.step = stepId;
  session.pending = null;
  session.demo = null;
  session.past = [];
  session.future = [];
  session.gesture = null;
  session.draft = {};
  session.story = assign(session.story, step.enter?.set, envOf(lesson, session));
  const env = envOf(lesson, session);
  session.draft = Object.fromEntries((step.fields ?? []).map((/** @type {any} */ field) => [field.id, resolve(field.init ?? null, env)]));
  if (session.output === 'tap') helpOf(session).choices = true;
  return speak(lesson, session, step.lines, envOf(lesson, session));
}

/**
 * 开始一次学习。entry 为 main 或复练编号，也可以是课程声明的中途入口。
 * @param {Lesson} lesson
 * @param {object} options
 * @param {string} options.id            会话编号，由调用方生成
 * @param {string} options.now
 * @param {string} [options.seed]        默认用会话编号
 * @param {string} [options.entry]
 * @param {'audio' | 'text'} [options.medium]    听，或改为读消息
 * @param {'free' | 'tap'} [options.output]      自由作答，或只点选现成的句子
 * @param {boolean} [options.subtitles]          常显法语字幕
 * @returns {Session}
 */
export function createSession(lesson, { id, now, seed = id, entry = 'main', medium = 'audio', output = 'free', subtitles = false }) {
  const start = lesson.entries.find((/** @type {any} */ item) => item.id === entry);
  if (!start) throw new Error(`${lesson.id} 没有入口 ${entry}`);
  /** @type {Session} */
  const session = {
    schema: 'session.v1', id, lessonId: lesson.id, lessonVersion: lesson.version, entry, seed,
    status: 'active', revision: 0, turn: 0, medium, output, subtitles, missingAudio: [],
    step: start.step, story: structuredClone({ ...lesson.initial, ...start.initial }), draft: {}, past: [], future: [], gesture: null,
    transcript: [], cue: [], pending: null, demo: null, help: {}, history: [], attempts: [], evidence: [],
    feedback: null, ending: null, createdAt: now, updatedAt: now, activeMs: 0,
  };
  enter(lesson, session, start.step);
  return session;
}

/**
 * 当前步骤的可选项。金额类选项由程序按订单计算。
 * @param {Lesson} lesson
 * @param {Session} session
 * @param {any} field
 * @returns {{ value: any, fr?: string, zh?: string }[]}
 */
export function fieldOptions(lesson, session, field) {
  const env = envOf(lesson, session);
  if (Array.isArray(field.options)) {
    return field.options.filter((/** @type {any} */ option) => test(option.when, env)).map((/** @type {any} */ { when, ...option }) => option);
  }
  const values = resolve(field.options, env) ?? [];
  return values.map((/** @type {number} */ value) => ({ value, fr: moneyDigits(value) }));
}

/**
 * 修改一项尚未提交的作答，不产生作答记录。同一次连续拖动传相同的 gesture，只留一条撤销记录。
 * @param {Lesson} lesson
 * @param {Session} session
 * @param {{ field: string, value: any, gesture?: string, now: string }} change
 * @returns {{ ok: boolean, reason?: string, session: Session }}
 */
export function edit(lesson, session, { field: fieldId, value, gesture, now }) {
  checkVersion(lesson, session);
  if (session.status !== 'active') return { ok: false, reason: 'not-active', session };
  if (session.demo) return { ok: false, reason: 'demo', session };
  const field = stepOf(lesson, session.step).fields?.find((/** @type {any} */ item) => item.id === fieldId);
  if (!field) return { ok: false, reason: 'unknown-field', session };
  const allowed = fieldOptions(lesson, session, field).map((option) => option.value);
  const list = field.type === 'multi' ? value : [value];
  if (value !== null && (!Array.isArray(list) || !list.every((item) => allowed.some((option) => same(option, item))))) {
    return { ok: false, reason: 'not-an-option', session };
  }
  if (same(session.draft[fieldId], value)) return { ok: true, session };
  const next = structuredClone(session);
  if (!gesture || next.gesture !== gesture) next.past.push(next.draft);
  next.gesture = gesture ?? null;
  next.future = [];
  next.draft = { ...next.draft, [fieldId]: structuredClone(value) };
  return { ok: true, session: touch(next, now, true) };
}

/** @param {Session} session @param {'past' | 'future'} from @param {'past' | 'future'} to @param {string} now */
function shift(session, from, to, now) {
  if (session[from].length === 0 || session.demo) return session;
  const next = structuredClone(session);
  next[to].push(next.draft);
  next.draft = next[from].pop();
  next.gesture = null;
  return touch(next, now, true);
}

/** @param {Session} session @param {string} now */
export const undo = (session, now) => shift(session, 'past', 'future', now);
/** @param {Session} session @param {string} now */
export const redo = (session, now) => shift(session, 'future', 'past', now);

/**
 * 本步作答恢复到进入时的样子，可以撤销。
 * @param {Lesson} lesson @param {Session} session @param {string} now
 */
export function resetDraft(lesson, session, now) {
  if (session.demo) return session;
  const step = stepOf(lesson, session.step);
  const next = structuredClone(session);
  const env = envOf(lesson, next);
  next.past.push(next.draft);
  next.draft = Object.fromEntries((step.fields ?? []).map((/** @type {any} */ field) => [field.id, resolve(field.init ?? null, env)]));
  next.gesture = null;
  return touch(next, now, true);
}

/** @param {Session} session @param {string} [stepId] */
function missesOf(session, stepId = session.step) {
  /** @type {Record<string, number>} */
  const misses = {};
  let submits = 0;
  for (const attempt of session.attempts) {
    if (attempt.step !== stepId || attempt.superseded) continue;
    if (attempt.result.status === 'retry') submits += 1;
    for (const id of attempt.missed) misses[id] = (misses[id] ?? 0) + 1;
  }
  return { misses, submits };
}

/** @param {Lesson} lesson @param {Session} session @param {string | undefined} lineId */
function dimOf(lesson, session, lineId) {
  const line = lineId ? indexOf(lesson).lines.get(lineId) : null;
  const heard = line && VOICED.has(line.form) && session.medium === 'audio' && !session.missingAudio.includes(lineId);
  return heard ? 'listen' : 'read';
}

/**
 * @param {Lesson} lesson @param {Session} session
 * @param {{ check?: string, line?: string, express?: boolean, said?: Said | null }} about
 * @returns {'independent' | 'hinted' | 'demo'}
 */
function assistOf(lesson, session, { check, line, express, said }) {
  const help = helpOf(session);
  const opened = (stepOf(lesson, session.step).hints ?? []).filter((/** @type {any} */ hint) => help.hints.includes(hint.id)
    && (!check || !hint.for || hint.for.includes(check)));
  if (help.demo || opened.some((/** @type {any} */ hint) => hint.full)) return 'demo';
  if (opened.length > 0 || help.solved) return 'hinted';
  if (express) return help.choices || said?.mixed ? 'hinted' : 'independent';
  if (check && missesOf(session).misses[check]) return 'hinted';
  const heard = dimOf(lesson, session, line) === 'listen';
  if (heard && (session.subtitles || help.shown.includes(line))) return 'hinted';
  if (line && help.translated.includes(line)) return 'hinted';
  return 'independent';
}

/**
 * @param {Lesson} lesson @param {Session} session @param {string} goalId
 * @param {{ attempt: string, result: 'met' | 'missed', dim: string | null, assist: 'independent' | 'hinted' | 'demo', selfReport: boolean, at: string }} facts
 * @returns {Evidence | null}
 */
function evidence(lesson, session, goalId, facts) {
  const goal = lesson.goals.find((/** @type {any} */ item) => item.id === goalId);
  if (!goal.item || !facts.dim) return null;
  return {
    id: `${facts.attempt}/${goalId}`, attempt: facts.attempt, lesson: `${lesson.id}@${lesson.version}`, step: session.step,
    goal: goalId, item: goal.item, domain: lesson.domain, dim: /** @type {any} */ (facts.dim), result: facts.result, assist: facts.assist,
    selfReport: facts.selfReport, context: `${lesson.id}:${session.entry}`, at: facts.at,
  };
}

/** @param {Lesson} lesson @param {string} id */
function feedbackOf(lesson, id) {
  const found = lesson.feedback.find((/** @type {any} */ item) => item.id === id);
  if (!found) throw new Error(`${lesson.id} 没有反馈 ${id}`);
  return found;
}

const COMMON_FEEDBACK = {
  missing: (/** @type {string[]} */ names) => ({ id: 'common-missing', kind: 'missing', zh: `请先选择：${names.join('、')}。` }),
  unsure: { id: 'common-unsure', kind: 'unsure', zh: '暂时无法判断这句话的意思，本次不计对错。可以换一种说法、查看提示，或点选现成的句子。' },
  chinese: { id: 'common-chinese', kind: 'unsure', zh: '这句是中文，不计入法语练习。可以查看提示，再用法语说一遍。' },
  'low-confidence': { id: 'common-low-confidence', kind: 'unsure', zh: '录音识别不清，本次不计对错。可以修改识别出的文字，或重新录音。' },
  dropped: { id: 'common-dropped', kind: 'info', zh: '已取消，请重新说明。' },
  tu: { id: 'common-tu', kind: 'note', zh: '你们互相称 tu，这里用 tu 更自然。' },
  vous: { id: 'common-vous', kind: 'note', zh: '对这位说话人用 vous 更合适。' },
};

/**
 * @typedef {object} Input
 * @property {string} id              提交编号；同一编号只记一次
 * @property {string} now
 * @property {string} [option]        点选的行动
 * @property {string} [choice]        点选的现成句子
 * @property {string} [text]          输入或识别出的法语
 * @property {'speak' | 'write' | 'tap'} [channel]
 * @property {number} [confidence]    语音识别可信度
 * @property {boolean} [selfReport]   出声说过、由学习者自评
 * @property {number} [baseTurn]      作答所依据的 session.turn，不符时返回 stale
 */

/**
 * 提交。只有这里会产生作答记录与学习证据。
 * @param {Lesson} lesson
 * @param {Session} session
 * @param {Input} input
 * @returns {{ session: Session, result: Record<string, any> }}
 */
export function submit(lesson, session, input) {
  checkVersion(lesson, session);
  const known = session.attempts.find((/** @type {any} */ item) => item.id === input.id);
  if (known) return { session, result: { ...known.result, evidence: [], duplicate: true } };
  if (session.status !== 'active') return { session, result: { status: 'blocked', reason: 'not-active' } };
  if (session.demo) return { session, result: { status: 'blocked', reason: 'demo' } };
  if (input.baseTurn !== undefined && input.baseTurn !== session.turn) return { session, result: { status: 'stale', turn: session.turn } };

  const next = structuredClone(session);
  next.cue = [];
  const step = stepOf(lesson, next.step);
  const before = { step: next.step, story: structuredClone(next.story), draft: structuredClone(next.draft), transcript: next.transcript.length };

  /** @type {any} */
  const out = { status: 'noted', feedback: [], say: [], evidence: [], done: [], missed: [], rule: null, said: null, checks: {}, hint: null, next: null };
  const channel = input.channel ?? (input.text !== undefined ? 'write' : 'tap');

  if (input.option !== undefined) choose(lesson, next, step, input, out);
  else if (input.text !== undefined || input.choice !== undefined) talk(lesson, next, step, input, channel, out);
  else check(lesson, next, step, input, out);

  if (out.status === 'blocked') return { session, result: { status: 'blocked', reason: out.reason } };

  if (out.status === 'retry') {
    const count = missesOf(next).submits + 1;
    if (count >= 2) out.hint = openNextHint(lesson, next, count - 1);
  }
  const result = {
    id: input.id, status: out.status, step: before.step, next: out.next, rule: out.rule, feedback: out.feedback, checks: out.checks,
    said: out.said, say: out.say, hint: out.hint, done: out.done, evidence: out.evidence, duplicate: false,
  };
  next.attempts.push({
    id: input.id, at: input.now, step: before.step, lessonVersion: lesson.version, turn: session.turn, kind: input.option !== undefined ? 'option' : input.text !== undefined || input.choice !== undefined ? 'talk' : 'form',
    answer: { draft: before.draft, option: input.option ?? null, choice: input.choice ?? null, text: input.text ?? null },
    changes: diff(session.past[0] ?? before.draft, before.draft),
    channel, medium: session.medium, confidence: input.confidence ?? null, selfReport: input.selfReport === true,
    hints: [...helpOf(session, before.step).hints], demo: helpOf(session, before.step).demo, replays: { ...helpOf(session, before.step).replays },
    missed: out.missed, before, result: { ...result, evidence: [] }, superseded: null,
  });
  next.evidence.push(...out.evidence);
  next.feedback = { step: before.step, status: out.status, items: out.feedback };

  if (out.next && out.next !== before.step) {
    helpOf(next, before.step).solved = true;
    if (out.next.startsWith('end:')) {
      next.status = 'ended';
      next.ending = out.next.slice(4);
      next.endedAt = input.now;
      next.pending = null;
    } else {
      next.history.push(before);
      result.say = [...out.say, ...enter(lesson, next, out.next)];
    }
  } else if (out.next === before.step) {
    next.pending = null;
  }
  return { session: touch(next, input.now, true), result };
}

/** @param {Record<string, any>} a @param {Record<string, any>} b */
function diff(a, b) {
  return Object.keys(b).filter((key) => !same(a[key], b[key])).map((key) => ({ field: key, from: a[key] ?? null, to: b[key] }));
}

/** @param {Lesson} lesson @param {Session} next @param {Step} step @param {Input} input @param {any} out */
function choose(lesson, next, step, input, out) {
  const env = envOf(lesson, next);
  const option = (step.options ?? []).find((/** @type {any} */ item) => item.id === input.option && test(item.when, env));
  if (!option) { out.status = 'blocked'; out.reason = 'unknown-option'; return; }
  applyRule(lesson, next, step, option, { said: null, checks: {}, input, channel: 'tap' }, out);
}

/** @param {Lesson} lesson @param {Session} next @param {Step} step @param {Input} input @param {any} out */
function check(lesson, next, step, input, out) {
  if (!step.fields) { out.status = 'blocked'; out.reason = 'no-form'; return; }
  const env = envOf(lesson, next);
  const missing = step.fields.filter((/** @type {any} */ field) => field.required !== false && !test({ has: `draft.${field.id}` }, env));
  if (missing.length > 0) {
    out.status = 'missing';
    const special = missing.map((/** @type {any} */ field) => field.missing).find(Boolean);
    if (special && missing.length === 1) out.feedback = [feedbackOf(lesson, special)];
    else out.feedback = [COMMON_FEEDBACK.missing(missing.map((/** @type {any} */ field) => field.zh))];
    return;
  }
  /** @type {Record<string, boolean>} */
  const checks = {};
  for (const item of step.checks ?? []) {
    checks[item.id] = test(item.when, env);
    if (!checks[item.id]) out.missed.push(item.id);
    if (item.goal) {
      if (checks[item.id]) out.done.push(item.goal);
      const record = evidence(lesson, next, item.goal, {
        attempt: input.id, result: checks[item.id] ? 'met' : 'missed', dim: dimOf(lesson, next, item.line),
        assist: assistOf(lesson, next, { check: item.id, line: item.line }), selfReport: false, at: input.now,
      });
      if (record) out.evidence.push(record);
    }
  }
  out.checks = checks;
  const full = { ...env, checks };
  const rule = step.rules?.find((/** @type {any} */ item) => item.form && test(item.when, full));
  if (rule) {
    applyRule(lesson, next, step, rule, { said: null, checks, input, channel: 'tap' }, out);
    return;
  }
  out.status = 'retry';
  out.feedback = (step.checks ?? []).filter((/** @type {any} */ item) => !checks[item.id] && item.onMiss).map((/** @type {any} */ item) => feedbackOf(lesson, item.onMiss));
}

/** @param {Said} a @param {Said} b 新的一句是否与待确认的内容相容 */
function agrees(a, b) {
  if (a.slots.order?.items?.length) return same(a.slots.order.cart, b.slots.order?.cart) || same(a.slots.order.counts, b.slots.order?.counts);
  return ['time', 'place', 'minutes', 'ord', 'day'].every((key) => a.slots[key] === undefined || a.slots[key] === b.slots[key]);
}

/** @param {Lesson} lesson @param {Session} next @param {Step} step @param {Input} input @param {string} channel @param {any} out */
function talk(lesson, next, step, input, channel, out) {
  if (!step.talk) { out.status = 'blocked'; out.reason = 'no-talk'; return; }
  const { lexicon, intents } = indexOf(lesson);
  const env = envOf(lesson, next);
  let text = input.text;
  if (text === undefined) {
    const choice = pendingChoices(next).concat(step.talk.choices ?? []).find((/** @type {any} */ item) => item.id === input.choice && test(item.when, env));
    if (!choice) { out.status = 'blocked'; out.reason = 'unknown-choice'; return; }
    text = fill(choice.fr, env);
  }
  const context = { now: next.story.now, cart: lesson.shop ? (step.talk.cart === null ? {} : next.story[step.talk.cart ?? 'cart']) : undefined, quoted: next.story.quoted ?? null };
  const options = { lexicon, intents, context, confidence: input.confidence };

  if (next.pending) {
    const reply = understand(text, { ...options, context: { ...context, quoted: null }, listen: ['yes', 'no'] });
    const { pending } = next;
    const rule = step.rules.find((/** @type {any} */ item) => item.id === pending.rule);
    if (reply.status === 'clear' && reply.intent === 'yes' && agrees(reply, pending.said)) {
      next.pending = null;
      out.said = { ...pending.said, status: 'clear', confirmed: true };
      applyRule(lesson, next, step, rule, { said: out.said, checks: {}, input, channel, confirmed: true }, out);
      return;
    }
    const plain = Object.keys(reply.slots.all ?? {}).length === 0;
    if (reply.status !== 'unsure' && reply.intent === 'no' && plain) {
      next.pending = null;
      out.said = reply;
      out.rule = 'common-no';
      out.say = speak(lesson, next, rule.declined?.say, env);
      out.feedback = [rule.declined?.feedback ? feedbackOf(lesson, rule.declined.feedback) : COMMON_FEEDBACK.dropped];
      return;
    }
    if (reply.reason === 'low-confidence' || reply.reason === 'chinese' || reply.reason === 'empty') {
      out.said = reply;
      out.status = 'unsure';
      out.feedback = [COMMON_FEEDBACK[/** @type {'chinese'} */ (reply.reason)] ?? COMMON_FEEDBACK.unsure];
      return;
    }
    next.pending = null;
  }

  const said = understand(text, { ...options, listen: step.talk.listen });
  out.said = said;
  const rule = said.intent ? step.rules.find((/** @type {any} */ item) => item.intent && [item.intent].flat().includes(said.intent) && test(item.when, envOf(lesson, next, { said }))) : null;
  if (said.status === 'unsure' || !rule) {
    out.status = 'unsure';
    out.feedback = [COMMON_FEEDBACK[/** @type {'chinese'} */ (said.reason)] ?? COMMON_FEEDBACK.unsure];
    if (said.reason !== 'low-confidence') out.say = speak(lesson, next, step.talk.unsure, env);
    return;
  }
  applyRule(lesson, next, step, rule, { said, checks: {}, input, channel }, out);
  if (step.talk.register && said.register && said.register !== step.talk.register) {
    out.feedback = [...out.feedback, COMMON_FEEDBACK[/** @type {'tu'} */ (step.talk.register)]];
  }
}

/**
 * @param {Lesson} lesson @param {Session} next @param {Step} step @param {any} rule
 * @param {{ said: any, checks: Record<string, boolean>, input: Input, channel: string, confirmed?: boolean }} facts
 * @param {any} out
 */
function applyRule(lesson, next, step, rule, { said, checks, input, channel, confirmed }, out) {
  const env = envOf(lesson, next, { said, checks });
  out.rule = rule.id;
  const ask = said && !confirmed && (said.status === 'confirm' || (rule.confirm && test(rule.confirmWhen, env)));
  if (ask) {
    const line = rule.confirm ?? step.talk.restate;
    if (!line) {
      out.status = 'unsure';
      out.feedback = [COMMON_FEEDBACK.unsure];
      return;
    }
    out.status = 'confirm';
    out.say = speak(lesson, next, [line], env);
    next.pending = { rule: rule.id, said, line };
    return;
  }

  next.story = assign(next.story, rule.set, env);
  const after = envOf(lesson, next, { said, checks });
  out.say = speak(lesson, next, rule.say, after);
  out.feedback = [rule.feedback ?? []].flat().filter((/** @type {any} */ item) => test(item.when, after))
    .map((/** @type {any} */ item) => ({ ...feedbackOf(lesson, item.id ?? item), zh: fill(feedbackOf(lesson, item.id ?? item).zh, after) }));

  for (const [goals, result] of /** @type {[any[], 'met' | 'missed'][]} */ ([[rule.credit ?? [], 'met'], [rule.miss ?? [], 'missed']])) {
    for (const entry of goals) {
      const { goal: goalId, when } = typeof entry === 'string' ? { goal: entry, when: undefined } : entry;
      if (!test(when, after)) continue;
      const goal = lesson.goals.find((/** @type {any} */ item) => item.id === goalId);
      if (result === 'met') out.done.push(goalId);
      const express = goal.mode === 'express';
      const dim = express ? (channel === 'tap' ? null : channel) : dimOf(lesson, next, rule.line);
      const record = evidence(lesson, next, goalId, {
        attempt: input.id, result, dim, selfReport: input.selfReport === true, at: input.now,
        assist: assistOf(lesson, next, { line: rule.line, express, said }),
      });
      if (record) out.evidence.push(record);
    }
  }
  if (rule.miss) out.missed.push(...rule.miss);

  const target = Array.isArray(rule.next) ? rule.next.find((/** @type {any} */ item) => test(item.when, after))?.to : rule.next;
  out.next = target ?? null;
  out.status = rule.status ?? (target ? 'passed' : rule.form ? 'retry' : 'noted');
}

/** @param {Session} session */
function pendingChoices(session) {
  return session.pending ? [{ id: 'yes', fr: 'Oui, c’est ça.', zh: '对，是这样。' }, { id: 'no', fr: 'Non, pas exactement.', zh: '不，不完全是。' }] : [];
}

/** @param {Lesson} lesson @param {Session} session */
function hintsNow(lesson, session) {
  const env = envOf(lesson, session);
  return (stepOf(lesson, session.step).hints ?? []).filter((/** @type {any} */ hint) => test(hint.when, env))
    .sort((/** @type {any} */ a, /** @type {any} */ b) => a.level - b.level);
}

/** @param {Lesson} lesson @param {Session} session @param {any} hint */
function renderHint(lesson, session, hint) {
  const env = envOf(lesson, session);
  return { ...hint, zh: fill(hint.zh, env), ...(hint.fr ? { fr: fill(hint.fr, env) } : {}) };
}

/** @param {Lesson} lesson @param {Session} session @param {number} level */
function openNextHint(lesson, session, level) {
  const list = hintsNow(lesson, session);
  if (list.length === 0) return null;
  const hint = list.find((/** @type {any} */ item) => item.level >= level && !helpOf(session).hints.includes(item.id)) ?? list[list.length - 1];
  if (!helpOf(session).hints.includes(hint.id)) helpOf(session).hints.push(hint.id);
  return renderHint(lesson, session, hint);
}

/**
 * 打开提示。level 省略时打开下一级，可以直接跳到任一级。只记录获得了哪些帮助，不改动作答。
 * @param {Lesson} lesson @param {Session} session @param {{ level?: number, now: string }} options
 * @returns {{ session: Session, hint: Record<string, any> | null }}
 */
export function openHint(lesson, session, { level, now }) {
  const next = structuredClone(session);
  const list = hintsNow(lesson, next);
  const opened = helpOf(next).hints;
  const hint = level === undefined ? list.find((/** @type {any} */ item) => !opened.includes(item.id)) ?? list[list.length - 1] : list.find((/** @type {any} */ item) => item.level === level);
  if (!hint) return { session, hint: null };
  if (!opened.includes(hint.id)) opened.push(hint.id);
  return { session: touch(next, now), hint: renderHint(lesson, next, hint) };
}

/**
 * 显示可以点选的现成句子。之后写出或说出的句子按「有提示」记录。
 * @param {Session} session @param {string} now
 */
export function openChoices(session, now) {
  const next = structuredClone(session);
  helpOf(next).choices = true;
  return touch(next, now);
}

/**
 * 重播已经出现过的一句或其中一段。只记次数，剧情不变。
 * @param {Session} session
 * @param {{ line: string, segment?: string, slow?: boolean, now: string }} options
 * @returns {{ session: Session, line: Record<string, any> | null }}
 */
export function replay(session, { line, segment, slow = false, now }) {
  const found = [...session.transcript].reverse().find((item) => item.line === line);
  if (!found || (segment && !found.segments.some((/** @type {any} */ item) => item.id === segment))) return { session, line: null };
  const next = structuredClone(session);
  const help = helpOf(next);
  const key = segment ? `${line}#${segment}` : line;
  help.replays[key] = (help.replays[key] ?? 0) + 1;
  if (slow) help.slow += 1;
  return { session: touch(next, now), line: segment ? { ...found, segments: found.segments.filter((/** @type {any} */ item) => item.id === segment) } : found };
}

/**
 * 打开法语字幕或中文。听力题打开后按「有提示」记录。
 * @param {Session} session @param {{ line: string, what: 'fr' | 'zh', now: string }} options
 */
export function reveal(session, { line, what, now }) {
  const next = structuredClone(session);
  const list = helpOf(next)[what === 'fr' ? 'shown' : 'translated'];
  if (!list.includes(line)) list.push(line);
  return touch(next, now);
}

/**
 * 某句录音无法播放：改为读消息，理解记录归入「读」。
 * @param {Session} session @param {{ line: string, now: string }} options
 */
export function audioMissing(session, { line, now }) {
  const next = structuredClone(session);
  if (!next.missingAudio.includes(line)) next.missingAudio.push(line);
  return touch(next, now);
}

/**
 * 切换听或读、自由作答或点选、是否常显字幕。已经完成的部分不变。
 * @param {Session} session @param {{ medium?: 'audio' | 'text', output?: 'free' | 'tap', subtitles?: boolean, now: string }} options
 */
export function configure(session, { now, ...changes }) {
  const next = structuredClone(session);
  for (const key of /** @type {const} */ (['medium', 'output', 'subtitles'])) if (changes[key] !== undefined) next[key] = changes[key];
  if (next.output === 'tap') helpOf(next).choices = true;
  return touch(next, now);
}

/** @param {Session} session @param {string} now 音频已开始播放，清空自动播放清单 */
export function cuePlayed(session, now) {
  if (session.cue.length === 0) return session;
  return touch({ ...structuredClone(session), cue: [] }, now);
}

/**
 * 示范：start 开始，next 下一帧，stop 结束。示范有自己的状态，作答与剧情不受影响。
 * @param {Lesson} lesson @param {Session} session @param {'start' | 'next' | 'stop'} action @param {string} now
 */
export function demo(lesson, session, action, now) {
  const plan = stepOf(lesson, session.step).demo;
  if (!plan) return session;
  const next = structuredClone(session);
  if (action === 'start') {
    next.demo = { frame: 0, state: { ...plan.init } };
    next.cue = [];
    helpOf(next).demo = true;
  } else if (!next.demo) return session;
  else if (action === 'stop') next.demo = null;
  else if (next.demo.frame < plan.frames.length) {
    next.demo = { frame: next.demo.frame + 1, state: { ...next.demo.state, ...plan.frames[next.demo.frame].set } };
  }
  return touch(next, now);
}

/**
 * 返回上一步。剧情和作答恢复到上一步提交前，作答记录保留。
 * @param {Lesson} lesson @param {Session} session @param {string} now
 */
export function back(lesson, session, now) {
  if (session.history.length === 0 || session.status === 'ended') return session;
  const next = structuredClone(session);
  restore(next, next.history.pop());
  return touch(next, now, true);
}

/** @param {Session} next @param {any} point */
function restore(next, point) {
  next.step = point.step;
  next.story = structuredClone(point.story);
  next.draft = structuredClone(point.draft);
  next.transcript = next.transcript.slice(0, point.transcript);
  Object.assign(next, { past: [], future: [], gesture: null, pending: null, demo: null, cue: [], feedback: null });
}

/**
 * 回到本轮第一步重新开始，作答记录保留。
 * @param {Lesson} lesson @param {Session} session @param {string} now
 */
export function restartRound(lesson, session, now) {
  const { round } = stepOf(lesson, session.step);
  let at = session.history.length;
  while (at > 0 && stepOf(lesson, session.history[at - 1].step).round === round) at -= 1;
  if (at === session.history.length) return resetDraft(lesson, session, now);
  const next = structuredClone(session);
  const point = next.history[at];
  next.history = next.history.slice(0, at);
  restore(next, point);
  return touch(next, now, true);
}

/** @param {Session} session @param {string} now @param {'paused' | 'left'} [status] */
export function pause(session, now, status = 'paused') {
  if (session.status === 'ended') return session;
  return touch({ ...structuredClone(session), status, demo: null, cue: [] }, now);
}

/**
 * 中途离开，之后可以用 resume 继续。
 * @param {Session} session @param {string} now
 */
export const leave = (session, now) => pause(session, now, 'left');

/**
 * 继续学习。声音不自动播放；课程已更新而手边没有旧版时返回 ok: false。
 * @param {Lesson} lesson @param {Session} saved @param {string} now
 * @returns {{ ok: boolean, reason?: string, session: Session, act?: number, acts?: number }}
 */
export function resume(lesson, saved, now) {
  if (lesson.id !== saved.lessonId || lesson.version !== saved.lessonVersion) return { ok: false, reason: 'lesson-version', session: saved };
  if (saved.status === 'ended') return { ok: false, reason: 'ended', session: saved };
  const session = touch({ ...structuredClone(saved), status: 'active', cue: [], demo: null }, now);
  const { act } = stepOf(lesson, session.step);
  return { ok: true, session, act, acts: lesson.acts.length };
}

/** @param {Session} session @param {number} ms 有效学习时间，加载、等待和后台不计入 @param {string} now */
export function addActiveTime(session, ms, now) {
  if (session.status !== 'active' || !(ms > 0)) return session;
  return touch({ ...structuredClone(session), activeMs: session.activeMs + ms }, now);
}

/**
 * 更正识别错误：旧作答作废，它产生的证据全部撤回，再按更正后的文字重新判定。
 * 仍在原来的步骤时剧情随之继续；已经走到后面时只替换证据，剧情不倒退。
 * @param {Lesson} lesson @param {Session} session
 * @param {{ attempt: string, text: string, id: string, now: string }} fix
 * @returns {{ ok: boolean, session: Session, result?: Record<string, any>, retracted: string[], storyChanged?: boolean }}
 */
export function correctAttempt(lesson, session, { attempt: attemptId, text, id, now }) {
  const target = session.attempts.find((/** @type {any} */ item) => item.id === attemptId);
  if (!target || target.superseded || target.answer.text === null || session.attempts.some((/** @type {any} */ item) => item.id === id)) {
    return { ok: false, session, retracted: [] };
  }
  const base = structuredClone(session);
  const old = base.attempts.find((/** @type {any} */ item) => item.id === attemptId);
  old.superseded = id;
  const retracted = base.evidence.filter((/** @type {Evidence} */ item) => item.attempt === attemptId).map((/** @type {Evidence} */ item) => item.id);
  base.evidence = base.evidence.filter((/** @type {Evidence} */ item) => item.attempt !== attemptId);

  const input = { id, now, text, channel: target.channel, selfReport: target.selfReport };
  const stillHere = base.step === target.step && base.status === 'active';
  if (stillHere) {
    if (base.attempts[base.attempts.length - 1] === old) {
      base.story = structuredClone(old.before.story);
      base.transcript = base.transcript.slice(0, old.before.transcript);
    }
    base.pending = null;
    const { session: next, result } = submit(lesson, base, input);
    return { ok: true, session: next, result, retracted, storyChanged: true };
  }
  const past = structuredClone(base);
  restore(past, target.before);
  past.status = 'active';
  const { session: replayed, result } = submit(lesson, past, input);
  base.attempts.push(replayed.attempts[replayed.attempts.length - 1]);
  base.evidence.push(...result.evidence);
  return { ok: true, session: touch(base, now), result, retracted, storyChanged: false };
}

/** @param {Lesson} lesson @param {Session} session */
function endingOf(lesson, session) {
  if (!session.ending) return null;
  const ending = lesson.endings.find((/** @type {any} */ item) => item.id === session.ending);
  return { ...ending, zh: fill(ending.zh, envOf(lesson, session)) };
}

/** @param {Lesson} lesson @param {Session} session */
function visibleMessages(lesson, session) {
  return session.transcript.map((/** @type {any} */ item) => {
    const helps = Object.values(session.help);
    const heard = dimOf(lesson, session, item.line) === 'listen';
    const past = item.step !== session.step || session.help[item.step]?.solved || session.status === 'ended';
    const textVisible = !heard || past || session.subtitles || helps.some((/** @type {any} */ help) => help.shown.includes(item.line));
    const zhVisible = helps.some((/** @type {any} */ help) => help.translated.includes(item.line));
    return {
      ...item, textVisible, zhVisible, fr: textVisible ? item.fr : null, zh: zhVisible ? item.zh : null,
      segments: item.segments.map((/** @type {any} */ seg) => ({ id: seg.id, fr: textVisible ? seg.fr : null, zh: zhVisible ? seg.zh : null })),
    };
  });
}

/**
 * 界面需要的全部内容。只含当前可见的信息，不含判定条件、正确答案和隐藏的剧情事实。
 * @param {Lesson} lesson
 * @param {Session} session
 */
export function view(lesson, session) {
  checkVersion(lesson, session);
  const step = stepOf(lesson, session.step);
  const env = envOf(lesson, session);
  const help = session.help[session.step] ?? { hints: [], choices: false, shown: [], translated: [], demo: false };
  const active = session.status === 'active';
  const list = hintsNow(lesson, session);
  const choices = help.choices || session.pending
    ? [...pendingChoices(session), ...(session.pending ? [] : shuffle((step.talk?.choices ?? []).filter((/** @type {any} */ item) => test(item.when, env)), `${session.seed}/${step.id}`))]
      .map((/** @type {any} */ item) => ({ id: item.id, fr: fill(item.fr, env), zh: fill(item.zh, env) }))
    : [];
  const actions = !active ? ['resume'] : session.demo ? ['demo', 'leave'] : [
    ...(step.fields ? ['edit', 'submit'] : []), ...(step.options ? ['option'] : []), ...(step.talk ? ['say', 'openChoices'] : []),
    ...(list.length > 0 ? ['hint'] : []), ...(step.demo ? ['demo'] : []), ...(session.transcript.length > 0 ? ['replay', 'reveal'] : []),
    ...(session.history.length > 0 ? ['back', 'restartRound'] : []), ...(session.past.length > 0 ? ['undo'] : []), ...(session.future.length > 0 ? ['redo'] : []),
    'pause', 'leave',
  ];
  return {
    status: session.status,
    revision: session.revision,
    turn: session.turn,
    step: { id: step.id, act: step.act, acts: lesson.acts.length, actZh: lesson.acts[step.act - 1].zh, round: step.round ?? 1, zh: step.zh, task: step.task ? fill(step.task, env) : null },
    messages: visibleMessages(lesson, session),
    cue: session.cue,
    story: Object.fromEntries(Object.entries(session.story).filter(([key]) => !lesson.state[key].hidden)),
    draft: session.draft,
    fields: (step.fields ?? []).map((/** @type {any} */ field) => ({
      id: field.id, zh: field.zh, type: field.type ?? 'choice', on: field.on ?? 'panel', required: field.required !== false,
      options: fieldOptions(lesson, session, field), value: session.draft[field.id],
    })),
    options: (step.options ?? []).filter((/** @type {any} */ item) => test(item.when, env)).map((/** @type {any} */ item) => ({ id: item.id, zh: item.zh, ...(item.fr ? { fr: item.fr } : {}) })),
    talk: step.talk ? { to: step.talk.to, register: step.talk.register ?? null, confirming: session.pending !== null } : null,
    choices,
    hints: { total: list.length, opened: list.filter((/** @type {any} */ item) => help.hints.includes(item.id)).map((/** @type {any} */ item) => renderHint(lesson, session, item)) },
    demo: session.demo && step.demo ? {
      frame: session.demo.frame, frames: step.demo.frames.length, state: session.demo.state, ...(session.demo.frame > 0 ? { now: step.demo.frames[session.demo.frame - 1] } : {}),
    } : null,
    feedback: session.feedback,
    actions,
    ending: endingOf(lesson, session),
  };
}

/**
 * 结课小结：做成了什么、哪些靠提示完成、值得保留的一句、下次可以试的一处。
 * @param {Lesson} lesson @param {Session} session
 */
export function summarize(lesson, session) {
  const env = envOf(lesson, session);
  const live = session.attempts.filter((/** @type {any} */ item) => !item.superseded);
  const done = new Set(live.flatMap((/** @type {any} */ item) => item.result.done));
  const goals = lesson.goals.filter((/** @type {any} */ goal) => done.has(goal.id)).map((/** @type {any} */ goal) => {
    const records = session.evidence.filter((/** @type {Evidence} */ item) => item.goal === goal.id);
    const met = records.filter((/** @type {Evidence} */ item) => item.result === 'met');
    return {
      id: goal.id, zh: goal.zh, operation: goal.mode === 'operation', dims: [...new Set(met.map((/** @type {Evidence} */ item) => item.dim))],
      alone: met.length > 0 && records.every((/** @type {Evidence} */ item) => item.result === 'met' && item.assist === 'independent'),
    };
  });
  const weak = lesson.goals.find((/** @type {any} */ goal) => goal.item && session.evidence.some((/** @type {Evidence} */ item) => item.goal === goal.id && (item.result === 'missed' || item.assist !== 'independent')));
  const keep = (lesson.keep ?? []).find((/** @type {any} */ item) => test(item.when, env));
  return {
    ending: session.ending, minutes: Math.round(session.activeMs / 60000), goals,
    keep: keep ? { fr: fill(keep.fr, env), zh: fill(keep.zh, env) } : null,
    next: weak ? { goal: weak.id, zh: weak.next ?? weak.zh } : null,
    items: [...new Set(session.evidence.map((/** @type {Evidence} */ item) => item.item))],
  };
}
