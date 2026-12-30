// 有限分支对话的意图识别。词表驱动：句子先切成概念和数值，再按课程声明的意图逐条核对。
// 忽略大小写、重音、连字符和口语省略；词表之外的内容不推测，返回「需要确认」或「无法判断」。
//
// 返回的 status：
//   clear    含义清楚
//   confirm  有候选意思，要由对方复述一遍请学习者确认
//   unsure   无法判断，不计对错

import { numberWords, toMinutes, toTime } from './french.mjs';

/**
 * @typedef {{ t: string, v?: any, c?: string, w?: string, neg?: boolean, gone?: boolean, article?: boolean }} Token
 * @typedef {{ all?: string[], any?: string[], none?: string[], open?: boolean, strict?: boolean, neg?: boolean }} IntentRule
 * @typedef {object} Said
 * @property {'clear' | 'confirm' | 'unsure'} status
 * @property {string | null} intent
 * @property {string | null} reason     无法判断的原因：empty、chinese、low-confidence、no-match、unknown-words、conflict、negation
 * @property {Record<string, any>} slots
 * @property {Record<string, true>} cues   出现过的概念；被否定的写作 !概念
 * @property {string[]} unknown         没有识别的实词
 * @property {{ heard: string, meant: string }[]} spelling  按相近拼写理解的词
 * @property {'tu' | 'vous' | 'mixte' | null} register
 * @property {boolean} mixed            夹有中文
 * @property {string} text
 */

const STOP = new Set(`a à au aux avec c ca ce ces cet cette comme d dans de des du elle elles en es est et etait eu ai as avait avais aurai
  ete il ils j je l la le les leur lui m ma me mes moi mon n ne nos notre nous on ont ou par peu pour pourrais qu que qui s sa se ses si son
  sont suis sur t ta te tes toi ton tu un une vos votre vous y y a etre avoir va vais vas aller fait faire faut bien tres plus tout toute tous
  moi-meme ici la finalement retrouve retrouver retrouvera voit vois voir attends arrive arrivera pense crois alors donc euh ben bah hein quoi deja aussi encore juste voila puis mais car parce quand devant sont sera serai serez seras`
  .split(/\s+/));

const NUMBERS = new Map();
for (let n = 199; n >= 0; n -= 1) NUMBERS.set(numberWords(n).replace(/-/g, ' '), n);
for (const [word, n] of [['zero', 0], ['une', 1], ['septante', 70], ['huitante', 80], ['nonante', 90]]) NUMBERS.set(word, n);
const NUMBER_FORMS = [...NUMBERS].map(([form, n]) => ({ words: strip(form).split(' '), n }))
  .sort((a, b) => b.words.length - a.words.length);

const ORDINALS = new Map(Object.entries({
  premier: 1, premiere: 1, deuxieme: 2, second: 2, seconde: 2, troisieme: 3, quatrieme: 4, cinquieme: 5, sixieme: 6,
}));

// 与词表中的词只差一个字母、但本身就是另一个常用词，不当作拼写错误
const REAL_WORDS = new Set(['poisson', 'poissons', 'marcher', 'marches', 'marchez', 'raison', 'raisons', 'pensant', 'devoir', 'grande', 'grands']);

/** @param {string} text */
function strip(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
}

/**
 * 统一写法：小写、去重音、撇号和连字符变空格。
 * @param {string} text
 * @returns {string}
 */
export function normalize(text) {
  return strip(text.toLowerCase().replace(/[\u00a0\u202f\s]+/g, ' ')).replace(/[’'ʼ`\-‑]/g, ' ').replace(/ {2,}/g, ' ').trim();
}

/**
 * 展开写法：(a|b) 二选一，[x] 可省略。
 * @param {string} form
 * @returns {string[][]}
 */
function expand(form) {
  const open = form.search(/[([]/);
  if (open === -1) {
    const words = normalize(form).split(' ').filter(Boolean);
    return [words];
  }
  const close = form[open] === '(' ? ')' : ']';
  const end = form.indexOf(close, open);
  if (end === -1) throw new Error(`写法缺少 ${close}：${form}`);
  const inner = form.slice(open + 1, end).split('|');
  if (form[open] === '[') inner.push('');
  return inner.flatMap((part) => expand(`${form.slice(0, open)} ${part} ${form.slice(end + 1)}`));
}

/**
 * @typedef {{ byFirst: Map<string, { words: string[], concept: string }[]>, vocab: Set<string>, concepts: Set<string> }} Compiled
 */

/** @type {WeakMap<object, Compiled>} */
const cache = new WeakMap();

/**
 * @param {Record<string, readonly string[]>} lexicon 概念 → 写法
 * @returns {Compiled}
 */
export function compileLexicon(lexicon) {
  const known = cache.get(lexicon);
  if (known) return known;
  const byFirst = new Map();
  const vocab = new Set();
  for (const [concept, forms] of Object.entries(lexicon)) {
    for (const form of forms) {
      for (const words of expand(form)) {
        if (words.length === 0) continue;
        words.forEach((word) => vocab.add(word));
        const list = byFirst.get(words[0]) ?? [];
        list.push({ words, concept });
        byFirst.set(words[0], list);
      }
    }
  }
  for (const list of byFirst.values()) list.sort((/** @type {any} */ a, /** @type {any} */ b) => b.words.length - a.words.length);
  const compiled = { byFirst, vocab, concepts: new Set(Object.keys(lexicon)) };
  cache.set(lexicon, compiled);
  return compiled;
}

/** @param {string} a @param {string} b */
function oneEditApart(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  if (a.length === b.length) {
    if (a.slice(i + 1) === b.slice(i + 1)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }
  const [long, short] = a.length > b.length ? [a, b] : [b, a];
  return long.slice(i + 1) === short.slice(i);
}

/**
 * 切词：普通词为字符串，数字、时间、金额、断句、问号为对象。
 * @param {string} text
 * @returns {(string | Token)[]}
 */
function split(text) {
  const marked = text.toLowerCase().replace(/[\u00a0\u202f\s]+/g, ' ')
    .replace(/(\d+)\s*[,.€]\s*(\d{2})\s*(?:€|euros?)?(?!\d)/g, (match, e, c) => (/€|euro/.test(match) ? ` §m${Number(e) * 100 + Number(c)} ` : match))
    .replace(/(\d+)\s*€/g, (_, e) => ` §m${Number(e) * 100} `)
    .replace(/\b([01]?\d|2[0-4])\s*(?:h|:)\s*([0-5]\d)(?!\d)/g, (_, h, m) => ` §t${h}_${m} `)
    .replace(/\b([01]?\d|2[0-4])\s*h(?![a-zà-ÿ])/g, (_, h) => ` §t${h}_00 `);
  /** @type {(string | Token)[]} */
  const out = [];
  for (const piece of marked.split(/(\?|[.,;:!…()«»"“”\n—–/]+|\s+)/)) {
    if (!piece || /^\s+$/.test(piece)) continue;
    if (piece === '?') { out.push({ t: 'q' }, { t: 'cut' }); continue; }
    if (/^[.,;:!…()«»"“”\n—–/]+$/.test(piece)) { out.push({ t: 'cut' }); continue; }
    if (piece.startsWith('§m')) { out.push({ t: 'money', v: Number(piece.slice(2)) }); continue; }
    if (piece.startsWith('§t')) {
      const [h, m] = piece.slice(2).split('_').map(Number);
      out.push({ t: 'time', v: { h, m } });
      continue;
    }
    for (const word of normalize(piece).split(' ')) {
      if (/^\d+$/.test(word)) out.push({ t: 'num', v: Number(word) });
      else if (/^\d+(e|eme|er|ere|nd|nde)$/.test(word)) out.push({ t: 'ord', v: parseInt(word, 10) });
      else if (/[a-z]/.test(word)) out.push(word.replace(/[^a-z0-9]/g, ''));
    }
  }
  return out;
}

/** @param {(string | Token)[]} words @param {number} i */
function numberAt(words, i) {
  const first = words[i];
  if (typeof first === 'object') return first.t === 'num' ? { n: /** @type {number} */ (first.v), size: 1, article: false } : null;
  const form = NUMBER_FORMS.find((item) => item.words.every((word, k) => words[i + k] === word));
  return form ? { n: form.n, size: form.words.length, article: first === 'un' || first === 'une' } : null;
}

/** @param {(string | Token)[]} words @param {number} i @param {string} phrase */
function follows(words, i, phrase) {
  const parts = phrase.split(' ');
  return parts.every((part, k) => words[i + k] === part) ? parts.length : 0;
}

/**
 * 从位置 i 读一个数值：时间、分钟数、金额、序数、数量。
 * @param {(string | Token)[]} words
 * @param {number} i
 * @returns {{ token: Token, size: number } | null}
 */
function valueAt(words, i) {
  const here = words[i];
  if (typeof here === 'object' && here.t !== 'num') return { token: here, size: 1 };
  for (const [phrase, v] of /** @type {[string, number][]} */ ([['un quart d heure', 15], ['une demi heure', 30], ['une petite demi heure', 30]])) {
    const size = follows(words, i, phrase);
    if (size) return { token: { t: 'minutes', v }, size };
  }
  if (typeof here === 'string' && ORDINALS.has(here)) return { token: { t: 'ord', v: ORDINALS.get(here) }, size: 1 };

  let hour = null;
  let size = 0;
  if (here === 'midi' || here === 'minuit') {
    hour = here === 'midi' ? 12 : 0;
    size = 1;
  }
  const number = numberAt(words, i);
  if (number) {
    const unit = words[i + number.size];
    if (unit === 'minutes' || unit === 'minute' || unit === 'min' || unit === 'mn') {
      return { token: { t: 'minutes', v: number.n }, size: number.size + 1 };
    }
    if (unit === 'euro' || unit === 'euros') {
      const cents = numberAt(words, i + number.size + 1);
      if (cents && cents.n < 100 && !cents.article) {
        return { token: { t: 'money', v: number.n * 100 + cents.n }, size: number.size + 1 + cents.size };
      }
      return { token: { t: 'money', v: number.n * 100 }, size: number.size + 1 };
    }
    if ((unit === 'heure' || unit === 'heures') && number.n <= 24) {
      hour = number.n;
      size = number.size + 1;
      const late = follows(words, i + size, 'de retard');
      if (late) return { token: { t: 'minutes', v: number.n * 60 }, size };
    } else if (hour === null) {
      return { token: { t: 'num', v: number.n, article: number.article }, size: number.size };
    }
  }
  if (hour === null) return null;
  let minutes = 0;
  for (const [phrase, v] of /** @type {[string, number][]} */ ([['et quart', 15], ['et demie', 30], ['et demi', 30], ['moins le quart', -15], ['moins quart', -15]])) {
    const extra = follows(words, i + size, phrase);
    if (extra) { minutes = v; size += extra; break; }
  }
  if (minutes === 0) {
    const minus = words[i + size] === 'moins' ? 1 : 0;
    const extra = numberAt(words, i + size + minus);
    if (extra && !extra.article && extra.n < 60) {
      minutes = minus ? -extra.n : extra.n;
      size += minus + extra.size;
    }
  }
  const total = hour * 60 + minutes;
  return { token: { t: 'time', v: { h: Math.floor(total / 60), m: ((total % 60) + 60) % 60 } }, size };
}

/**
 * 12 小时制的说法按故事里的当前时间取最近的一次：14:45 之后说 trois heures 是 15:00。
 * @param {{ h: number, m: number }} value
 * @param {string | undefined} now
 */
function placeTime(value, now) {
  const raw = (value.h % 24) * 60 + value.m;
  if (!now || value.h > 12 || value.h === 0) return toTime(raw);
  const from = toMinutes(now) - 60;
  const options = [raw % 720, (raw % 720) + 720];
  return toTime(options.find((item) => item >= from) ?? options[1]);
}

/**
 * @param {string} text
 * @param {Compiled} compiled
 * @returns {{ tokens: Token[], spelling: { heard: string, meant: string }[] }}
 */
function lex(text, compiled) {
  const words = split(text);
  /** @type {{ heard: string, meant: string }[]} */
  const spelling = [];
  words.forEach((word, i) => {
    if (typeof word !== 'string' || word.length < 6) return;
    if (compiled.vocab.has(word) || STOP.has(word) || REAL_WORDS.has(word) || ORDINALS.has(word)) return;
    if (numberAt(words, i)) return;
    const near = [...compiled.vocab].filter((item) => item.length >= 6 && oneEditApart(word, item));
    if (near.length === 1) {
      spelling.push({ heard: word, meant: near[0] });
      words[i] = near[0];
    }
  });

  /** @type {Token[]} */
  const tokens = [];
  let i = 0;
  while (i < words.length) {
    const word = words[i];
    const form = typeof word === 'string'
      ? compiled.byFirst.get(word)?.find((item) => item.words.every((part, k) => words[i + k] === part))
      : undefined;
    const value = valueAt(words, i);
    if (form && (!value || form.words.length >= value.size)) {
      const [type, v] = form.concept.split(':');
      tokens.push(v === undefined ? { t: 'concept', c: type } : { t: type, v, c: form.concept });
      i += form.words.length;
    } else if (value) {
      tokens.push({ ...value.token });
      i += value.size;
    } else {
      tokens.push(STOP.has(/** @type {string} */ (word)) ? { t: 'stop', w: /** @type {string} */ (word) } : { t: 'unknown', w: /** @type {string} */ (word) });
      i += 1;
    }
  }
  // 「c’est ça」后面有问号时是在核对，没有问号时是在肯定
  tokens.forEach((token, k) => {
    if (token.c === 'thatsit') token.c = tokens[k + 1]?.t === 'q' ? 'meant' : 'yes';
  });
  return { tokens, spelling };
}

const NOT_SLOTS = new Set(['concept', 'stop', 'unknown', 'cut', 'q', 'num']);

/**
 * 否定只管到它后面的第一个信息点；「X, pas Y」只否定 Y。gone 表示「已经没有了」。
 * @param {Token[]} tokens
 * @returns {boolean} 是否有没落到任何信息点上的否定
 */
function applyScopes(tokens) {
  let dangling = false;
  /** @type {'neg' | 'gone' | null} */
  let scope = null;
  const close = (/** @type {number} */ at) => {
    if (scope === 'neg') dangling = true;
    if (scope === 'gone') {
      for (let k = at - 1; k >= 0; k -= 1) {
        if (!NOT_SLOTS.has(tokens[k].t)) { tokens[k].gone = true; break; }
      }
    }
    scope = null;
  };
  tokens.forEach((token, i) => {
    if (token.t === 'cut' || token.c === 'but') { close(i); return; }
    if (token.c === 'neg' || token.c === 'instead') { scope = 'neg'; return; }
    if (token.c === 'gone') { scope = 'gone'; return; }
    if (scope && !NOT_SLOTS.has(token.t)) {
      token[scope] = true;
      const next = tokens[i + 1];
      if (!(next && next.t === 'stop' && (next.w === 'ni' || next.w === 'ou'))) scope = null;
    }
  });
  close(tokens.length);
  return dangling;
}

/**
 * 点单：把提到的商品与已有的购物袋合成「如果照办，袋里会有什么」。
 * @param {Token[]} tokens
 * @param {{ cart: Record<string, number>, quoted?: string | null }} context
 */
function readOrder(tokens, { cart, quoted }) {
  /** @type {Record<string, number>} */
  const next = { ...cart };
  const mentioned = [];
  const has = (/** @type {string} */ c) => tokens.some((token) => token.c === c);
  const list = tokens.map((token, i) => ({ token, i })).filter(({ token }) => token.t === 'item' && !token.neg && !token.gone);
  if (list.length === 0 && quoted && (has('it') || has('en') || has('yes'))) {
    const count = tokens.find((token) => token.t === 'num')?.v ?? 1;
    list.push({ token: { t: 'item', v: quoted, c: `item:${quoted}` }, i: -1 });
    mentioned.push({ item: quoted, count, more: false });
  }
  for (const { token, i } of list) {
    if (i === -1) continue;
    const near = [tokens[i - 1], tokens[i - 2]].filter(Boolean);
    const count = near.find((item) => item.t === 'num')?.v ?? 1;
    const more = near.some((item) => item.c === 'more') || tokens[i + 1]?.c === 'more'
      || near.some((item) => item.t === 'ord' && item.v === 2);
    mentioned.push({ item: token.v, count, more });
  }
  const only = has('only');
  let again = false;
  for (const { item, count, more } of mentioned) {
    const already = cart[item] ?? 0;
    if (only && mentioned.length === 1 && already > 0) next[item] = count;
    else if (more) next[item] = already + count;
    else if (already > 0 && count <= already && mentioned.length === 1) {
      next[item] = already + count;
      again = true;
    } else next[item] = Math.max(count, already > 0 && count === 1 ? already : count);
  }
  const removed = tokens.filter((token) => token.t === 'item' && token.neg && (cart[token.v] ?? 0) > 0).map((token) => token.v);
  const gone = tokens.filter((token) => token.t === 'item' && (token.gone || token.neg)).map((token) => token.v);
  return {
    items: mentioned.map(({ item }) => item),
    counts: Object.fromEntries(mentioned.map(({ item, count }) => [item, count])),
    cart: next,
    changed: JSON.stringify(next) !== JSON.stringify(cart),
    again,
    only,
    removed,
    gone,
  };
}

/** @param {string} text */
function readRegister(text) {
  const words = new Set(normalize(text.replace(/[^\p{L}\p{N}’'\- ]/gu, ' ')).split(' '));
  const tu = ['tu', 'te', 'toi', 'ton', 'ta', 'tes', 't'].some((word) => words.has(word)) && !/ y a t il /.test(` ${normalize(text)} `);
  const vous = ['vous', 'votre', 'vos'].some((word) => words.has(word));
  if (tu && vous) return 'mixte';
  return tu ? 'tu' : vous ? 'vous' : null;
}

/**
 * @param {string} text
 * @param {object} options
 * @param {Record<string, readonly string[]>} options.lexicon
 * @param {Record<string, IntentRule>} options.intents
 * @param {readonly string[]} options.listen  本步可接受的意图，次序即优先级
 * @param {{ now?: string, cart?: Record<string, number>, quoted?: string | null }} [options.context]
 * @param {number} [options.confidence]  语音识别的可信度，0 至 1；打字时不传
 * @returns {Said}
 */
export function understand(text, { lexicon, intents, listen, context = {}, confidence }) {
  const mixed = /[\u3400-\u9fff]/.test(text);
  const french = text.replace(/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]+/g, ' , ');
  /** @type {Said} */
  const base = { status: 'unsure', intent: null, reason: null, slots: {}, cues: {}, unknown: [], spelling: [], register: readRegister(french), mixed, text };
  if (text.trim() === '') return { ...base, reason: 'empty' };
  if (!/[a-zà-ÿ0-9]/i.test(french)) return { ...base, reason: mixed ? 'chinese' : 'empty' };

  const { tokens, spelling } = lex(french, compileLexicon(lexicon));
  const dangling = applyScopes(tokens);

  const present = new Set();
  /** @type {Record<string, any[]>} */
  const values = {};
  for (const token of tokens) {
    if (token.t === 'time') token.v = placeTime(token.v, context.now);
    const off = token.neg || token.gone;
    if (token.c) present.add(off ? `!${token.c}` : token.c);
    if (token.t === 'q') present.add('q');
    if (!NOT_SLOTS.has(token.t) || token.t === 'num') {
      present.add(off ? `!${token.t}` : token.t);
      if (!off) (values[token.t] ??= []).push(token.v);
    }
  }
  /** @type {Record<string, any>} */
  const slots = {};
  let conflict = false;
  for (const [type, list] of Object.entries(values)) {
    const unique = [...new Set(list)];
    (slots.all ??= {})[type] = unique;
    slots[type] = unique.length === 1 ? unique[0] : null;
    if (unique.length > 1 && type !== 'item' && type !== 'num') conflict = true;
  }
  if (context.cart) slots.order = readOrder(tokens, { cart: context.cart, quoted: context.quoted });

  const unknown = tokens.filter((token) => token.t === 'unknown').map((token) => /** @type {string} */ (token.w));
  const matches = (/** @type {IntentRule} */ rule) => (rule.all ?? []).every((need) => present.has(need))
    && (!rule.any || rule.any.some((need) => present.has(need)))
    && !(rule.none ?? []).some((need) => present.has(need));
  const intent = listen.find((id) => matches(intents[id])) ?? null;
  const found = { ...base, intent, slots, cues: Object.fromEntries([...present].filter((cue) => !cue.includes(':')).map((cue) => [cue, /** @type {const} */ (true)])), unknown, spelling };

  if (confidence !== undefined && confidence < 0.6) return { ...found, reason: 'low-confidence' };
  if (!intent) return { ...found, reason: 'no-match' };
  const rule = intents[intent];
  if (conflict && !rule.open) return { ...found, status: 'confirm', reason: 'conflict' };
  if (!rule.open) {
    if (unknown.length > (rule.strict ? 0 : 3)) {
      return { ...found, status: unknown.length > (rule.strict ? 2 : 6) ? 'unsure' : 'confirm', reason: 'unknown-words' };
    }
    if (dangling && !rule.neg) return { ...found, status: 'confirm', reason: 'negation' };
  }
  return { ...found, status: 'clear' };
}
