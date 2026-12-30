// 自动走课：照脚本走一条路，或把每个状态下的所有动作都试一遍。校验器、测试和内容检查共用。

import { back, createSession, demo, edit, envOf, fieldOptions, indexOf, openChoices, openHint, replay, submit, view } from './engine.mjs';
import { same, test } from './expr.mjs';

/** @typedef {Record<string, any>} Lesson */
/** @typedef {Record<string, any>} Session */
/** @typedef {Record<string, any>} Move */

const DAY = '2027-01-16';

/** 走课用的假时钟，每个动作往后一秒 */
function ticker() {
  let n = 0;
  return () => {
    n += 1;
    const s = 9 * 3600 + (n % 36000);
    return `${DAY}T${[Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((x) => String(x).padStart(2, '0')).join(':')}`;
  };
}

/**
 * 执行一个动作。
 * @param {Lesson} lesson @param {Session} session @param {Move} move @param {{ id: string, now: string }} stamp
 * @returns {{ session: Session, result: any }}
 */
export function applyMove(lesson, session, move, { id, now }) {
  if (move.edit) {
    let next = session;
    for (const [field, value] of Object.entries(move.edit)) {
      const done = edit(lesson, next, { field, value, now });
      if (!done.ok) return { session, result: { status: 'blocked', reason: `${field}=${JSON.stringify(value)} ${done.reason}` } };
      next = done.session;
    }
    return { session: next, result: { status: 'edited' } };
  }
  if (move.hint !== undefined) return { session: openHint(lesson, session, { level: move.hint === true ? undefined : move.hint, now }).session, result: { status: 'hint' } };
  if (move.back) return { session: back(lesson, session, now), result: { status: 'back' } };
  if (move.option) return submit(lesson, session, { id, now, option: move.option });
  if (move.choice) return submit(lesson, session, { id, now, choice: move.choice, channel: 'tap' });
  if (move.say !== undefined) return submit(lesson, session, { id, now, text: move.say, channel: move.channel ?? 'write', confidence: move.confidence });
  return submit(lesson, session, { id, now });
}

/**
 * 照脚本走一条路。
 * @param {Lesson} lesson
 * @param {{ entry?: string, moves: readonly Move[], options?: Record<string, any> }} plan
 * @returns {{ session: Session, trail: { step: string, move: Move, status: string, rule: string | null, to: string }[], stuck: string | null }}
 */
export function play(lesson, { entry = 'main', moves, options = {} }) {
  const clock = ticker();
  let session = createSession(lesson, { id: `play-${entry}`, now: clock(), entry, ...options });
  const trail = [];
  for (const [i, move] of moves.entries()) {
    const from = session.step;
    const { session: next, result } = applyMove(lesson, session, move, { id: `m${i}`, now: clock() });
    trail.push({ step: from, move, status: result.status, rule: result.rule ?? null, to: next.ending ? `end:${next.ending}` : next.step });
    if (result.status === 'blocked') return { session: next, trail, stuck: `第 ${i + 1} 个动作 ${JSON.stringify(move)} 在 ${from} 不能执行：${result.reason}` };
    session = next;
  }
  return { session, trail, stuck: null };
}

/** @param {any[][]} lists @returns {any[][]} */
const product = (lists) => lists.reduce((rows, list) => rows.flatMap((row) => list.map((/** @type {any} */ item) => [...row, item])), /** @type {any[][]} */ ([[]]));

/** @param {any[]} list @returns {any[][]} */
const subsets = (list) => list.reduce((rows, item) => rows.concat(rows.map((/** @type {any[]} */ row) => [...row, item])), /** @type {any[][]} */ ([[]])).filter((row) => row.length > 0);

/**
 * 当前状态下能做的全部动作：表单的每种组合、每个选项、每句现成句子、每条规则的示例说法。
 * @param {Lesson} lesson @param {Session} session
 * @returns {Move[][]}
 */
export function movesAt(lesson, session) {
  const step = /** @type {any} */ (indexOf(lesson).steps.get(session.step));
  const env = envOf(lesson, session);
  /** @type {Move[][]} */
  const out = [];
  if (session.pending) {
    out.push([{ choice: 'yes' }], [{ choice: 'no' }]);
    return out;
  }
  if (step.fields) {
    const lists = step.fields.map((/** @type {any} */ field) => {
      const values = fieldOptions(lesson, session, field).map((option) => option.value);
      return field.type === 'multi' ? subsets(values) : values;
    });
    for (const row of product(lists)) {
      out.push([{ edit: Object.fromEntries(step.fields.map((/** @type {any} */ field, /** @type {number} */ i) => [field.id, row[i]])) }, { submit: true }]);
    }
  }
  for (const option of step.options ?? []) if (test(option.when, env)) out.push([{ option: option.id }]);
  for (const choice of step.talk?.choices ?? []) if (test(choice.when, env)) out.push([{ choice: choice.id }]);
  for (const rule of step.rules ?? []) for (const sample of rule.samples ?? []) out.push([{ say: sample }]);
  return out;
}

/** @param {Session} session */
const keyOf = (session) => JSON.stringify([session.step, session.status, session.ending, session.story, session.pending ? [session.pending.rule, session.pending.said.slots] : null]);

/**
 * 从一个入口出发，走遍所有状态。
 * @param {Lesson} lesson @param {string} entry
 */
export function explore(lesson, entry) {
  const clock = ticker();
  let count = 0;
  /** @type {string[]} */
  const problems = [];
  const fired = new Set();
  const spoken = new Map();
  const endings = new Set();
  /** @type {Map<string, { session: Session, next: Map<string, string> }>} */
  const states = new Map();

  const start = createSession(lesson, { id: 'walk', now: clock(), entry });
  /** @param {Session} session */
  const remember = (session) => {
    for (const line of session.transcript) spoken.set(`${line.line}|${line.fr}`, line);
    const light = { ...session, transcript: session.transcript.slice(-6), attempts: [], history: [], evidence: [], past: [], help: {} };
    const key = keyOf(light);
    if (!states.has(key)) {
      states.set(key, { session: light, next: new Map() });
      queue.push(key);
    }
    return key;
  };
  /** @type {string[]} */
  const queue = [];
  remember(start);

  while (queue.length > 0) {
    const key = /** @type {string} */ (queue.shift());
    const state = /** @type {{ session: Session, next: Map<string, string> }} */ (states.get(key));
    const { session } = state;
    if (session.status === 'ended') { endings.add(session.ending); continue; }
    problems.push(...inspect(lesson, session, clock));
    const step = /** @type {any} */ (indexOf(lesson).steps.get(session.step));
    let moved = false;
    for (const moves of movesAt(lesson, session)) {
      let next = session;
      /** @type {any} */
      let result = null;
      for (const move of moves) {
        count += 1;
        ({ session: next, result } = applyMove(lesson, next, move, { id: `w${count}`, now: clock() }));
        if (result.status === 'blocked') break;
      }
      const label = JSON.stringify(moves[0]);
      if (result.status === 'blocked') problems.push(`${session.step}：${label} 不能执行（${result.reason}）`);
      if (result.status === 'unsure' && !session.pending) problems.push(`${session.step}：现成的句子没有被识别 ${label}（${result.said?.reason}）`);
      if (JSON.stringify([next.story, next.transcript.slice(-4), result.feedback ?? []]).includes('⟨')) problems.push(`${session.step}：${label} 之后有没填上的变量`);
      if (result.rule) fired.add(`${session.step}/${result.rule}`);
      const to = remember({ ...next, draft: next.step === session.step ? session.draft : next.draft });
      state.next.set(label, to);
      if (to !== key) moved = true;
    }
    if (!moved) problems.push(`${step.id}：没有任何动作能离开`);
  }

  const good = new Set([...states].filter(([, state]) => state.session.status === 'ended').map(([key]) => key));
  for (let grew = true; grew;) {
    grew = false;
    for (const [key, state] of states) {
      if (!good.has(key) && [...state.next.values()].some((to) => good.has(to))) { good.add(key); grew = true; }
    }
  }
  for (const [key, state] of states) if (!good.has(key)) problems.push(`${state.session.step}：从这个状态走不到结尾 ${key.slice(0, 200)}`);

  return { entry, states: states.size, moves: count, problems: [...new Set(problems)], fired, endings, spoken, routes: routes(states) };
}

/**
 * 看提示、看示范、重播、打开现成句子之后，作答和剧情必须与之前一致；任何时候都能暂停和离开。
 * @param {Lesson} lesson @param {Session} session @param {() => string} clock
 */
function inspect(lesson, session, clock) {
  const problems = [];
  const intact = (/** @type {Session} */ next, /** @type {string} */ what) => {
    if (!same(next.story, session.story) || !same(next.draft, session.draft) || next.step !== session.step || next.attempts.length !== session.attempts.length) {
      problems.push(`${session.step}：${what}改动了作答或剧情`);
    }
  };
  let helped = session;
  const total = view(lesson, session).hints.total;
  for (let i = 0; i < total; i += 1) helped = openHint(lesson, helped, { now: clock() }).session;
  intact(helped, '打开提示');
  const shown = view(lesson, helped);
  if (JSON.stringify(shown).includes('⟨')) problems.push(`${session.step}：界面内容有没填上的变量`);
  for (const need of ['pause', 'leave']) if (!shown.actions.includes(need)) problems.push(`${session.step}：缺少退出动作 ${need}`);
  intact(openChoices(session, clock()), '打开现成句子');
  for (const line of session.transcript) intact(replay(session, { line: line.line, now: clock() }).session, '重播');
  let shownDemo = demo(lesson, session, 'start', clock());
  if (shownDemo.demo) {
    for (let i = 0; i < 20; i += 1) shownDemo = demo(lesson, shownDemo, 'next', clock());
    intact(shownDemo, '示范');
    intact(demo(lesson, shownDemo, 'stop', clock()), '结束示范');
  }
  return problems;
}

/**
 * 从入口到结尾、不重复经过同一步骤的路线，按步骤次序去重。
 * @param {Map<string, { session: Session, next: Map<string, string> }>} states
 */
function routes(states) {
  const found = new Set();
  const [first] = states.keys();
  const LIMIT = 200000;
  let visits = 0;
  /** @param {string} key @param {string[]} path */
  const visit = (key, path) => {
    visits += 1;
    if (visits > LIMIT) return;
    const state = /** @type {{ session: Session, next: Map<string, string> }} */ (states.get(key));
    if (state.session.status === 'ended') { found.add([...path, `end:${state.session.ending}`].join(' → ')); return; }
    const { step } = state.session;
    const here = path[path.length - 1] === step ? path : [...path, step];
    if (path.includes(step) && path[path.length - 1] !== step) return;
    for (const to of new Set(state.next.values())) {
      if (to === key || seen.has(to)) continue;
      seen.add(to);
      visit(to, here);
      seen.delete(to);
    }
  };
  const seen = new Set([first]);
  visit(first, []);
  return { list: [...found].sort(), complete: visits <= LIMIT };
}

/**
 * 走完一节课的全部入口，汇总没走到的规则与结尾。
 * @param {Lesson} lesson
 */
export function exploreAll(lesson) {
  const runs = lesson.entries.map((/** @type {any} */ entry) => explore(lesson, entry.id));
  const fired = new Set(runs.flatMap((/** @type {any} */ run) => [...run.fired]));
  const endings = new Set(runs.flatMap((/** @type {any} */ run) => [...run.endings]));
  const missed = lesson.steps.flatMap((/** @type {any} */ step) => [...(step.rules ?? []), ...(step.options ?? [])].map((rule) => `${step.id}/${rule.id}`)).filter((/** @type {string} */ id) => !fired.has(id));
  const spoken = new Map(runs.flatMap((/** @type {any} */ run) => [...run.spoken]));
  return {
    runs, problems: runs.flatMap((/** @type {any} */ run) => run.problems.map((/** @type {string} */ text) => `${run.entry} · ${text}`)),
    missedRules: missed, missedEndings: lesson.endings.map((/** @type {any} */ item) => item.id).filter((/** @type {string} */ id) => !endings.has(id)), spoken,
  };
}
