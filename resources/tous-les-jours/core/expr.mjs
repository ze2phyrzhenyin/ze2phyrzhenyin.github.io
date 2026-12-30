// 课程数据里的条件、赋值和填空。全部是普通 JSON，课程文件不含函数。
//
// 条件：
//   { eq: ['draft.place', 'marche'] }        相等，第一个是路径，第二个是值或 { ref: '路径' }
//   { ne: [...] } { in: ['路径', [值, 值]] } { gt|gte|lt|lte: ['路径', 值] }
//   { has: '路径' }                          有值（不为 null、undefined、空数组）
//   { includes: ['路径', 值] }                数组里有这一项
//   { ok: ['检查编号', …] }                   这些检查都通过
//   { all: [条件] } { any: [条件] } { not: 条件 }

import { moneyDigits, moneyWords, numberWords, timeDigits, timeWords, toMinutes, toTime } from './french.mjs';

/** @typedef {Record<string, any>} Env */
/** @typedef {Record<string, any>} Cond */

/**
 * @param {string} path
 * @param {Env} env
 * @returns {any}
 */
export function read(path, env) {
  let value = env;
  for (const key of path.split('.')) {
    if (value === null || value === undefined) return undefined;
    value = value[key];
  }
  return value;
}

/**
 * 取值：普通值原样返回；{ ref } 读路径；{ later: [时间, 分钟] } 把时间往后推。
 * @param {any} value
 * @param {Env} env
 * @returns {any}
 */
export function resolve(value, env) {
  if (Array.isArray(value)) return value.map((item) => resolve(item, env));
  if (value && typeof value === 'object') {
    if ('ref' in value) {
      const found = read(value.ref, env);
      return found === undefined ? null : structuredClone(found);
    }
    if ('later' in value) {
      const [time, minutes] = value.later.map((/** @type {any} */ part) => resolve(part, env));
      return time === null || minutes === null ? null : toTime(toMinutes(time) + minutes);
    }
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item, env)]));
  }
  return value;
}

/**
 * @param {any} a
 * @param {any} b
 * @returns {boolean}
 */
export function same(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && [...a].sort().every((item, i) => same(item, [...b].sort()[i]));
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].every((key) => same(a[key], b[key]));
}

/**
 * @param {Cond | undefined} cond
 * @param {Env} env
 * @returns {boolean}
 */
export function test(cond, env) {
  if (cond === undefined) return true;
  const [op] = Object.keys(cond);
  const arg = cond[op];
  switch (op) {
    case 'all': return arg.every((/** @type {Cond} */ item) => test(item, env));
    case 'any': return arg.some((/** @type {Cond} */ item) => test(item, env));
    case 'not': return !test(arg, env);
    case 'has': {
      const value = read(arg, env);
      return value !== null && value !== undefined && value !== '' && !(Array.isArray(value) && value.length === 0);
    }
    case 'ok': return arg.every((/** @type {string} */ id) => env.checks?.[id] === true);
    case 'includes': return (read(arg[0], env) ?? []).includes(resolve(arg[1], env));
    case 'in': return resolve(arg[1], env).some((/** @type {any} */ item) => same(item, read(arg[0], env)));
    default: break;
  }
  const left = read(arg[0], env) ?? null;
  const right = resolve(arg[1], env);
  switch (op) {
    case 'eq': return same(left, right);
    case 'ne': return !same(left, right);
    case 'gt': return left !== null && right !== null && left > right;
    case 'gte': return left !== null && right !== null && left >= right;
    case 'lt': return left !== null && right !== null && left < right;
    case 'lte': return left !== null && right !== null && left <= right;
    default: throw new Error(`未知条件：${op}`);
  }
}

/**
 * 返回赋值后的新状态，原对象不变。所有取值都以赋值前的状态为准。
 * @param {Record<string, any>} story
 * @param {Record<string, any> | undefined} set
 * @param {Env} env
 * @returns {Record<string, any>}
 */
export function assign(story, set, env) {
  if (!set) return story;
  const next = structuredClone(story);
  for (const [path, value] of Object.entries(set)) {
    const keys = path.split('.');
    const last = /** @type {string} */ (keys.pop());
    let target = next;
    for (const key of keys) target = target[key];
    target[last] = resolve(value, env);
  }
  return next;
}

/** @param {string} text */
const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

/** 购物袋的读法：deux croissants et un pain aux raisins。@param {Record<string, number>} cart @param {Env} env */
function cartWords(cart, env) {
  const parts = Object.entries(cart).filter(([, n]) => n > 0).map(([item, n]) => (n === 1 ? env.words.un[item] : `${numberWords(n)} ${env.words.pluriel[item]}`));
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} et ${parts[parts.length - 1]}` : parts.join('');
}

/** @type {Record<string, (value: any, env: Env, arg?: string) => string>} */
const FORMATS = {
  text: (value) => String(value),
  euros: (value) => moneyWords(value),
  Euros: (value) => capital(moneyWords(value)),
  panier: (value, env) => cartWords(value, env),
  Panier: (value, env) => capital(cartWords(value, env)),
  panierZh: (value, env) => Object.entries(value).filter(([, n]) => /** @type {number} */ (n) > 0).map(([item, n]) => `${n} 个${env.words.zh[item]}`).join('、'),
  prix: (value) => moneyDigits(value),
  heure: (value) => timeDigits(value),
  heureDite: (value) => timeWords(value),
  nombre: (value) => numberWords(value),
  mot: (value, env, arg) => env.words?.[arg ?? '']?.[value] ?? `⟨${arg}:${value}⟩`,
};

export const FORMAT_NAMES = Object.keys(FORMATS);

/**
 * 填空：「Ça fait {derived.shop.total|euros}.」；取词表用「{story.x|mot:cote}」。
 * @param {string} template
 * @param {Env} env
 * @returns {string}
 */
export function fill(template, env) {
  return template.replace(/\{([a-zA-Z0-9_.-]+)(?:\|([a-zA-Z]+)(?::([a-zA-Z0-9_-]+))?)?\}/g, (_, path, format = 'text', arg) => {
    const value = read(path, env);
    if (value === undefined || value === null) return `⟨${path}⟩`;
    return FORMATS[format](value, env, arg);
  });
}

/**
 * 条件中用到的所有路径与字面值，供校验器核对。
 * @param {Cond | undefined} cond
 * @returns {{ path: string, values: any[] }[]}
 */
export function pathsIn(cond) {
  if (!cond) return [];
  const [op] = Object.keys(cond);
  const arg = cond[op];
  if (op === 'all' || op === 'any') return arg.flatMap(pathsIn);
  if (op === 'not') return pathsIn(arg);
  if (op === 'has') return [{ path: arg, values: [] }];
  if (op === 'ok') return arg.map((/** @type {string} */ id) => ({ path: `checks.${id}`, values: [] }));
  if (op === 'includes') return [{ path: arg[0], values: [] }];
  const right = op === 'in' ? arg[1] : [arg[1]];
  const refs = right.filter((/** @type {any} */ v) => v && typeof v === 'object' && 'ref' in v).map((/** @type {any} */ v) => ({ path: v.ref, values: [] }));
  const literals = right.filter((/** @type {any} */ v) => v === null || typeof v !== 'object');
  return [{ path: arg[0], values: literals }, ...refs];
}
