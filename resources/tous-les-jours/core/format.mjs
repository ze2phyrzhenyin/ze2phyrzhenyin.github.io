// 课程格式：defineLesson 整理排版并冻结，validateLesson 给出全部问题。

import { typeset, typographyIssues } from './french.mjs';
import { FORMAT_NAMES, pathsIn, same } from './expr.mjs';
import { MODELS } from './models.mjs';
import { INTENTS, mergeLexicon } from './lexicon.mjs';
import { understand } from './intent.mjs';
import { envOf, renderLine } from './engine.mjs';
import { play } from './walk.mjs';

/** @typedef {Record<string, any>} Lesson */
/** @typedef {{ code: string, at: string, message: string }} Problem */

/**
 * 整理一节课：所有 fr 字段按法语排版处理，然后冻结。
 * @param {Lesson} raw
 * @returns {Lesson}
 */
export function defineLesson(raw) {
  /** @param {any} value @param {string} [key] @returns {any} */
  const tidy = (value, key) => {
    if (typeof value === 'string') return key === 'fr' || key === 'words' ? typeset(value) : value;
    if (Array.isArray(value)) return Object.freeze(value.map((item) => tidy(item)));
    if (value && typeof value === 'object') return Object.freeze(Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined).map(([name, item]) => [name, tidy(item, name)])));
    return value;
  };
  return tidy(raw);
}

/** @param {any} spec @param {any} value */
function legal(spec, value) {
  if (value === null) return spec.nullable === true;
  switch (spec.type) {
    case 'bool': return typeof value === 'boolean';
    case 'int': return Number.isInteger(value) && value >= (spec.min ?? -Infinity) && value <= (spec.max ?? Infinity);
    case 'time': return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
    case 'enum': return spec.values.includes(value);
    case 'list': return Array.isArray(value) && value.every((item) => spec.values.includes(item));
    case 'cart': return typeof value === 'object' && Object.entries(value).every(([item, n]) => spec.values.includes(item) && Number.isInteger(n) && /** @type {number} */ (n) >= 0);
    default: return false;
  }
}

const DAY_MS = 86400000;
const WEEKDAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const RELATIVE = /(?<!\p{L})(aujourd’hui|demain|hier soir|hier|ce soir|ce matin|cet après-midi|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(?!\p{L})/giu;

/** @param {string} date */
const dayNumber = (date) => Date.UTC(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1, Number(date.slice(8, 10))) / DAY_MS;

/** @param {string} words @param {string} from @param {string} to */
function dateFits(words, from, to) {
  const word = words.toLowerCase();
  const gap = dayNumber(to) - dayNumber(from);
  if (word === 'demain') return gap === 1;
  if (word === 'hier' || word === 'hier soir') return gap === -1;
  if (WEEKDAYS.includes(word)) return WEEKDAYS[new Date(dayNumber(to) * DAY_MS).getUTCDay()] === word && gap >= 0 && gap <= 7;
  return gap === 0;
}

const TU_WORD = /(^|[\s(«\u202f-])(tu|te|toi|ton|ta|tes)(?=[\s,.!?;:\u202f]|$)|(^|[\s(«\u202f])t’/i;
const VOUS_FORM = /(^|[\s(«\u202f-])(vous|votre|vos)(?=[\s,.!?;:\u202f]|$)/i;

/** « rendez-vous » 是名词，不算称呼 @param {string} text */
const usesVous = (text) => VOUS_FORM.test(text.replace(/rendez-vous/gi, 'rencontre'));

const HINT_KEYS = new Set(['id', 'level', 'for', 'when', 'zh', 'fr', 'replay', 'compare', 'full', 'path']);

/**
 * 校验一节课。assets 为已经存在的素材编号，传入时逐一核对。
 * @param {Lesson} lesson
 * @param {{ assets?: Set<string> }} [options]
 * @returns {{ ok: boolean, problems: Problem[] }}
 */
export function validateLesson(lesson, { assets } = {}) {
  /** @type {Problem[]} */
  const problems = [];
  const bad = (/** @type {string} */ code, /** @type {string} */ at, /** @type {string} */ message) => problems.push({ code, at, message });

  for (const key of ['id', 'version', 'domain', 'level', 'fr', 'zh', 'outcome', 'minutes', 'acts', 'clock', 'cast', 'state', 'initial', 'entries', 'goals', 'items', 'lines', 'feedback', 'steps', 'endings', 'solutions', 'activities']) {
    if (lesson[key] === undefined) bad('missing-key', lesson.id ?? '?', `缺少 ${key}`);
  }
  if (problems.length > 0) return { ok: false, problems };
  if (!['daily', 'campus', 'art'].includes(lesson.domain)) bad('domain', lesson.id, `领域不合法：${lesson.domain}`);
  if (!Number.isInteger(lesson.version) || lesson.version < 1) bad('version', lesson.id, '版本应为正整数');

  // 编号唯一
  /** @param {any[]} list @param {string} what */
  const unique = (list, what) => {
    const seen = new Set();
    for (const item of list) {
      if (!item.id || seen.has(item.id)) bad('duplicate-id', what, `${what}编号重复或缺失：${item.id}`);
      seen.add(item.id);
    }
    return seen;
  };
  const stepIds = unique(lesson.steps, '步骤');
  const lineIds = unique(lesson.lines, '台词');
  unique(lesson.lines.flatMap((/** @type {any} */ line) => line.segments), '分段');
  const feedbackIds = unique(lesson.feedback, '反馈');
  const goalIds = unique(lesson.goals, '目标');
  const itemIds = unique(lesson.items, '复习条目');
  const castIds = unique(lesson.cast, '人物');
  const endingIds = unique(lesson.endings, '结尾');
  unique(lesson.entries, '入口');
  unique(lesson.steps.flatMap((/** @type {any} */ step) => step.hints ?? []), '提示');
  const intents = { ...INTENTS, ...lesson.intents };
  const lexicon = mergeLexicon(lesson.lexicon);

  // 状态
  /** @param {Record<string, any>} values @param {string} at @param {boolean} whole */
  const checkState = (values, at, whole) => {
    for (const [key, value] of Object.entries(values)) {
      if (!lesson.state[key]) bad('unknown-state', at, `状态 ${key} 没有声明`);
      else if (!legal(lesson.state[key], value)) bad('illegal-state', at, `${key} 的值不合法：${JSON.stringify(value)}`);
    }
    if (whole) for (const key of Object.keys(lesson.state)) if (!(key in values)) bad('illegal-state', at, `初始状态缺少 ${key}`);
  };
  checkState(lesson.initial, 'initial', true);
  for (const entry of lesson.entries) {
    if (!stepIds.has(entry.step)) bad('missing-ref', entry.id, `入口指向不存在的步骤 ${entry.step}`);
    checkState(entry.initial ?? {}, entry.id, false);
  }

  /** @param {any} ref @param {string} at */
  const checkReplay = (ref, at) => {
    const [line, segment] = String(ref).split('#');
    if (!lineIds.has(line)) bad('missing-ref', at, `重播引用了不存在的台词 ${line}`);
    else if (segment && !lesson.lines.find((/** @type {any} */ item) => item.id === line).segments.some((/** @type {any} */ item) => item.id === segment)) bad('missing-ref', at, `${line} 没有分段 ${segment}`);
  };

  // 台词
  for (const line of lesson.lines) {
    if (!castIds.has(line.speaker)) bad('missing-ref', line.id, `说话人不存在：${line.speaker}`);
    if (!['voice', 'announce', 'message', 'sign'].includes(line.form)) bad('line-form', line.id, `台词形式不合法：${line.form}`);
    const who = lesson.cast.find((/** @type {any} */ item) => item.id === line.speaker);
    const text = line.segments.map((/** @type {any} */ seg) => seg.fr).join(' ');
    if (line.segments.some((/** @type {any} */ seg) => !seg.fr || !seg.zh)) bad('missing-text', line.id, '有分段缺少法语或中文');
    if (who?.register === 'tu' && usesVous(text)) bad('register', line.id, `${who.name} 用 tu，这句出现了 vous`);
    if (who?.register === 'vous' && TU_WORD.test(text)) bad('register', line.id, `${who.name} 用 vous，这句出现了 tu`);
    if (line.vary && (!Array.isArray(line.vary.values) || line.vary.values.length === 0)) bad('vary', line.id, '有变量的台词要列出全部取值，供配音使用');
    if (line.vary && !/^(story|said)\./.test(line.vary.by)) bad('vary', line.id, 'vary.by 只能取 story 或 said 里的值');
    if (!line.vary && /\{(story|said)/.test(text) && line.form !== 'message') bad('vary', line.id, '带变量的语音缺少 vary');
    if (/(\d|euros?|centimes?)\s*€|\beuros?\b/.test(text.replace(/\{[^}]*\}/g, ''))) bad('price-in-text', line.id, '金额要由订单计算，不写死在台词里');
    const dated = [...text.matchAll(RELATIVE)].map((match) => match[0].toLowerCase());
    for (const words of dated) {
      const entry = lesson.dates?.find((/** @type {any} */ item) => item.line === line.id && item.words.toLowerCase() === words);
      if (!entry) bad('relative-date', line.id, `「${words}」没有在 dates 里写明参照日期`);
      else if (!dateFits(words, entry.from, entry.to)) bad('relative-date', line.id, `「${words}」与 ${entry.from} → ${entry.to} 不符`);
    }
  }
  for (const entry of lesson.dates ?? []) if (!lineIds.has(entry.line)) bad('missing-ref', 'dates', `日期引用了不存在的台词 ${entry.line}`);

  // 模拟物价
  if (lesson.shop) {
    for (const [item, cents] of Object.entries({ ...lesson.shop.prices, budgetCents: lesson.shop.budgetCents, cashCents: lesson.shop.cashCents })) {
      if (!Number.isInteger(cents) || /** @type {number} */ (cents) <= 0) bad('price', item, `金额应为正整数分：${cents}`);
    }
  }
  if ((lesson.shop || lesson.line) && lesson.simulated !== true) bad('simulated', lesson.id, '含模拟物价或线路的课程要标明 simulated');

  // 目标与复习条目
  const usedGoals = new Set(lesson.steps.flatMap((/** @type {any} */ step) => [
    ...(step.checks ?? []).map((/** @type {any} */ item) => item.goal),
    ...[...(step.rules ?? []), ...(step.options ?? [])].flatMap((rule) => [...(rule.credit ?? []), ...(rule.miss ?? [])].map((entry) => entry.goal ?? entry)),
  ].filter(Boolean)));
  for (const goal of lesson.goals) {
    if (!['understand', 'express', 'operation'].includes(goal.mode)) bad('goal-mode', goal.id, `目标类型不合法：${goal.mode}`);
    if (goal.mode !== 'operation' && !itemIds.has(goal.item)) bad('missing-ref', goal.id, `复习条目不存在：${goal.item}`);
    if (goal.mode === 'operation' && goal.item) bad('goal-mode', goal.id, '操作不计入语言复习，不应绑定条目');
    if (!usedGoals.has(goal.id)) bad('unused', goal.id, '没有任何判定用到这个目标');
  }
  for (const goal of usedGoals) if (!goalIds.has(goal)) bad('missing-ref', String(goal), '判定引用了不存在的目标');

  // 反馈
  for (const item of lesson.feedback) {
    for (const ref of item.replay ?? []) checkReplay(ref, item.id);
    for (const mark of item.marks ?? []) {
      const line = lesson.lines.find((/** @type {any} */ entry) => entry.id === mark.line);
      if (!line) bad('missing-ref', item.id, `标注引用了不存在的台词 ${mark.line}`);
      else if (!line.segments.map((/** @type {any} */ seg) => seg.fr).join(' ').includes(mark.words)) bad('missing-ref', item.id, `「${mark.words}」不在 ${mark.line} 里`);
    }
  }

  /** @type {Map<string, Set<string>>} */
  const edges = new Map();
  for (const step of lesson.steps) {
    const at = step.id;
    const fields = new Map((step.fields ?? []).map((/** @type {any} */ field) => [field.id, field]));
    const checks = new Set((step.checks ?? []).map((/** @type {any} */ item) => item.id));
    unique(step.fields ?? [], `${at} 的填写项`);
    unique(step.checks ?? [], `${at} 的检查`);
    unique([...(step.rules ?? []), ...(step.options ?? [])], `${at} 的规则`);
    unique(step.talk?.choices ?? [], `${at} 的现成句子`);
    if (!(step.act >= 1 && step.act <= lesson.acts.length)) bad('act', at, `第 ${step.act} 幕不存在`);
    if (!step.fields && !step.options && !step.talk) bad('no-action', at, '没有可以做的动作');
    if (step.talk && !step.talk.choices?.length && !step.options) bad('no-tap-path', at, '缺少不用打字的路径');

    /** @param {string} path @param {any[]} values */
    const checkPath = (path, values) => {
      const [root, key] = path.split('.');
      if (root === 'story') {
        if (!lesson.state[key]) bad('missing-ref', at, `条件引用了没有声明的状态 ${path}`);
        else if (path.split('.').length === 2) for (const value of values) if (value !== null && !legal(lesson.state[key], value)) bad('illegal-state', at, `${path} 不会等于 ${JSON.stringify(value)}`);
      } else if (root === 'draft') {
        const field = fields.get(key);
        if (!field) bad('missing-ref', at, `条件引用了本步没有的填写项 ${path}`);
        else if (Array.isArray(field.options) && field.type !== 'multi') for (const value of values) if (value !== null && !field.options.some((/** @type {any} */ option) => same(option.value, value))) bad('illegal-state', at, `${path} 没有选项 ${JSON.stringify(value)}`);
      } else if (root === 'derived') {
        if (!(lesson.models ?? []).includes(key) || !MODELS[key]) bad('missing-ref', at, `条件引用了没有启用的计算 ${path}`);
      } else if (root === 'checks') {
        if (!checks.has(key)) bad('missing-ref', at, `条件引用了不存在的检查 ${key}`);
      } else if (root !== 'said') bad('missing-ref', at, `不认识的路径 ${path}`);
    };
    /** @param {any} cond */
    const checkCond = (cond) => { for (const { path, values } of pathsIn(cond)) checkPath(path, values); };
    /** @param {any} value */
    const refsIn = (value) => (value && typeof value === 'object' ? ('ref' in value ? [value.ref] : Object.values(value).flatMap(refsIn)) : []);
    /** @param {Record<string, any> | undefined} set */
    const checkSet = (set) => {
      for (const [path, value] of Object.entries(set ?? {})) {
        const [key, ...rest] = path.split('.');
        if (!lesson.state[key]) bad('unknown-state', at, `赋值给没有声明的状态 ${key}`);
        else if (rest.length === 0 && refsIn(value).length === 0 && !(value && typeof value === 'object' && 'later' in value) && !legal(lesson.state[key], value)) bad('illegal-state', at, `${key} 不能设为 ${JSON.stringify(value)}`);
        for (const ref of refsIn(value)) checkPath(ref, []);
      }
    };
    /** @param {any[] | undefined} lines */
    const checkLines = (lines) => {
      for (const entry of lines ?? []) {
        const id = entry.line ?? entry;
        if (!lineIds.has(id)) bad('missing-ref', at, `台词不存在：${id}`);
        checkCond(entry.when);
      }
    };

    checkSet(step.enter?.set);
    checkLines(step.lines);
    for (const field of step.fields ?? []) {
      if (field.missing && !feedbackIds.has(field.missing)) bad('missing-ref', at, `反馈不存在：${field.missing}`);
      if (Array.isArray(field.options)) {
        const values = field.options.map((/** @type {any} */ option) => JSON.stringify(option.value));
        if (new Set(values).size !== values.length) bad('duplicate-id', at, `${field.id} 有重复选项`);
        if (field.options.length < 2) bad('field', at, `${field.id} 至少要有两个选项`);
        if (field.init !== undefined && field.init !== null && refsIn(field.init).length === 0 && field.type !== 'multi' && !values.includes(JSON.stringify(field.init))) bad('illegal-state', at, `${field.id} 的初始值不在选项里`);
      } else if (refsIn(field.options).length === 0) bad('field', at, `${field.id} 没有选项`);
    }
    for (const item of step.checks ?? []) {
      checkCond(item.when);
      if (item.line && !lineIds.has(item.line)) bad('missing-ref', at, `检查引用了不存在的台词 ${item.line}`);
      if (item.onMiss && !feedbackIds.has(item.onMiss)) bad('missing-ref', at, `反馈不存在：${item.onMiss}`);
      const goal = lesson.goals.find((/** @type {any} */ entry) => entry.id === item.goal);
      if (goal?.mode === 'understand' && !item.line) bad('goal-mode', at, `理解类目标 ${item.goal} 要写明依据哪句台词`);
    }

    const to = new Set();
    for (const rule of [...(step.rules ?? []), ...(step.options ?? [])]) {
      const where = `${at}/${rule.id}`;
      checkCond(rule.when);
      checkCond(rule.confirmWhen);
      checkSet(rule.set);
      checkLines(rule.say);
      checkLines(rule.confirm ? [rule.confirm] : []);
      checkLines(rule.declined?.say);
      for (const entry of [rule.feedback ?? [], rule.declined?.feedback ?? []].flat()) {
        checkCond(entry.when);
        if (!feedbackIds.has(entry.id ?? entry)) bad('missing-ref', where, `反馈不存在：${entry.id ?? entry}`);
      }
      for (const id of [rule.intent ?? []].flat()) {
        if (!intents[id]) bad('missing-ref', where, `意图不存在：${id}`);
        else if (!step.talk?.listen.includes(id)) bad('missing-ref', where, `意图 ${id} 没有列在 listen 里`);
      }
      const targets = Array.isArray(rule.next) ? rule.next.map((/** @type {any} */ item) => { checkCond(item.when); return item.to; }) : rule.next ? [rule.next] : [];
      if (Array.isArray(rule.next) && rule.next[rule.next.length - 1].when) bad('branch', where, '条件去向的最后一项不应带条件');
      for (const target of targets) {
        if (target.startsWith('end:') ? !endingIds.has(target.slice(4)) : !stepIds.has(target)) bad('missing-ref', where, `去向不存在：${target}`);
        to.add(target);
      }
    }
    edges.set(at, to);
    for (const id of step.talk?.listen ?? []) {
      if (!intents[id]) bad('missing-ref', at, `意图不存在：${id}`);
      else if (!(step.rules ?? []).some((/** @type {any} */ rule) => [rule.intent ?? []].flat().includes(id))) bad('unused', at, `意图 ${id} 没有对应的规则`);
    }
    if (step.talk && !castIds.has(step.talk.to)) bad('missing-ref', at, `对话对象不存在：${step.talk.to}`);
    for (const choice of step.talk?.choices ?? []) {
      checkCond(choice.when);
      if (step.talk.register === 'tu' && usesVous(choice.fr)) bad('register', `${at}/${choice.id}`, '对方用 tu，现成句子出现了 vous');
      if (step.talk.register === 'vous' && TU_WORD.test(choice.fr)) bad('register', `${at}/${choice.id}`, '对方用 vous，现成句子出现了 tu');
    }

    // 提示只能给信息，不能带赋值；需要判断对错的步骤最后一级给完整示例
    const levels = (step.hints ?? []).map((/** @type {any} */ hint) => hint.level);
    for (const hint of step.hints ?? []) {
      for (const key of Object.keys(hint)) if (!HINT_KEYS.has(key)) bad('hint-writes', `${at}/${hint.id}`, `提示不能包含 ${key}`);
      for (const ref of hint.replay ?? []) checkReplay(ref, hint.id);
      for (const id of hint.for ?? []) if (!checks.has(id)) bad('missing-ref', hint.id, `提示针对的检查不存在：${id}`);
      checkCond(hint.when);
    }
    if (levels.some((/** @type {number} */ level, /** @type {number} */ i) => i > 0 && level < levels[i - 1])) bad('hint-order', at, '提示应按级别由低到高排列');
    if ((step.checks?.length || step.talk) && !(step.hints ?? []).some((/** @type {any} */ hint) => hint.full)) bad('no-full-hint', at, '缺少给出完整示例的最后一级提示');
    for (const frame of step.demo?.frames ?? []) {
      for (const key of Object.keys(frame.set ?? {})) if (!(key in step.demo.init)) bad('demo', at, `示范改动了没有声明的 ${key}`);
      if (frame.replay) checkReplay(frame.replay, at);
    }
  }

  // 每个步骤可达，每个步骤都通向某个结尾
  const reached = new Set(lesson.entries.map((/** @type {any} */ entry) => entry.step));
  const queue = [...reached];
  while (queue.length > 0) {
    for (const target of edges.get(/** @type {string} */ (queue.pop())) ?? []) if (!reached.has(target)) { reached.add(target); if (!target.startsWith('end:')) queue.push(target); }
  }
  for (const id of stepIds) if (!reached.has(id)) bad('unreachable', String(id), '从任何入口都走不到');
  for (const id of endingIds) if (!reached.has(`end:${id}`)) bad('unreachable', String(id), '没有步骤通向这个结尾');
  const exits = new Set([...edges].filter(([, to]) => [...to].some((target) => target.startsWith('end:'))).map(([id]) => id));
  for (let grew = true; grew;) {
    grew = false;
    for (const [id, to] of edges) if (!exits.has(id) && [...to].some((target) => exits.has(target))) { exits.add(id); grew = true; }
  }
  for (const id of edges.keys()) if (!exits.has(id)) bad('dead-end', id, '走不到任何结尾');

  // 法语排版与变量格式
  /** @param {any} value @param {string} at @param {string} [key] */
  const scan = (value, at, key) => {
    if (typeof value === 'string') {
      for (const match of value.matchAll(/\{[a-zA-Z0-9_.-]+\|([a-zA-Z]+)/g)) if (!FORMAT_NAMES.includes(match[1])) bad('template', at, `不认识的格式 ${match[1]}`);
      if (key === 'fr') for (const issue of typographyIssues(value)) bad('typography', at, `${issue}：${value}`);
    } else if (value && typeof value === 'object') for (const [name, item] of Object.entries(value)) scan(item, value.id ?? at, name);
  };
  scan(lesson, lesson.id);

  for (const id of lesson.assets ?? []) if (assets && !assets.has(id)) bad('missing-asset', id, '素材不存在');

  if (problems.length === 0) {
    for (const solution of lesson.solutions) {
      const { session, stuck } = play(lesson, solution);
      if (stuck) bad('solution', solution.id, stuck);
      else if (session.ending !== solution.ending) bad('solution', solution.id, `应到达 ${solution.ending}，实际停在 ${session.ending ?? session.step}`);
    }
    for (const step of lesson.steps) {
      for (const rule of step.rules ?? []) {
        for (const sample of rule.samples ?? []) {
          const said = understand(sample, { lexicon, intents, listen: step.talk.listen, context: { now: lesson.clock.now, cart: lesson.shop ? {} : undefined } });
          if (said.reason === 'no-match') bad('sample', `${step.id}/${rule.id}`, `示例说法没有被识别：${sample}`);
        }
      }
    }
  }
  return { ok: problems.length === 0, problems };
}

/**
 * 一节课需要的全部录音：编号、说话人和逐字文本，变量的每个取值各一条。
 * @param {Lesson} lesson
 * @returns {{ audioRef: string, speaker: string, form: string, fr: string, segments: string[] }[]}
 */
export function listSpeech(lesson) {
  return lesson.lines.flatMap((/** @type {any} */ line) => (line.vary ? line.vary.values : [null]).map((/** @type {any} */ value) => {
    const session = { story: structuredClone(lesson.initial), draft: {} };
    /** @type {any} */
    const said = { slots: { order: { cart: {}, items: [], gone: [], counts: {} } }, cues: {} };
    if (line.vary) {
      const [root, ...keys] = line.vary.by.split('.');
      const last = keys.pop();
      const target = keys.reduce((/** @type {any} */ item, /** @type {string} */ key) => item[key], root === 'story' ? session.story : said);
      target[last] = value;
    }
    const { audioRef, speaker, form, fr, segments } = renderLine(lesson, line.id, envOf(lesson, session, { said }));
    return { audioRef: /** @type {string} */ (audioRef), speaker, form, fr, segments: segments.map((/** @type {any} */ seg) => seg.fr) };
  }));
}
