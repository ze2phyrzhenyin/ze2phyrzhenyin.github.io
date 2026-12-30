// 法语的数字、金额、时间读法，以及标点前的不换行空格。

export const NNBSP = '\u202f';
export const NBSP = '\u00a0';

const UNITS = [
  'zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix',
  'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf',
];
const TENS = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };

/**
 * 0 至 999 的法语读法（法国本土的 soixante-dix、quatre-vingts、quatre-vingt-dix）。
 * @param {number} n
 * @returns {string}
 */
export function numberWords(n) {
  if (!Number.isInteger(n) || n < 0 || n > 999) throw new RangeError(`numberWords: ${n}`);
  if (n < 20) return UNITS[n];
  if (n < 70) {
    const ten = Math.floor(n / 10) * 10;
    const rest = n - ten;
    if (rest === 0) return TENS[ten];
    return rest === 1 ? `${TENS[ten]} et un` : `${TENS[ten]}-${UNITS[rest]}`;
  }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${UNITS[n - 60]}`;
  if (n === 80) return 'quatre-vingts';
  if (n < 100) return `quatre-vingt-${UNITS[n - 80]}`;
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  const head = hundreds === 1 ? 'cent' : `${UNITS[hundreds]} cent${rest === 0 ? 's' : ''}`;
  return rest === 0 ? head : `${head} ${numberWords(rest)}`;
}

/**
 * 整数分的口头报价：280 → deux euros quatre-vingts。
 * @param {number} cents
 * @returns {string}
 */
export function moneyWords(cents) {
  if (!Number.isInteger(cents) || cents < 0) throw new RangeError(`moneyWords: ${cents}`);
  const euros = Math.floor(cents / 100);
  const rest = cents % 100;
  if (euros === 0) return `${numberWords(rest)} centime${rest > 1 ? 's' : ''}`;
  const head = `${numberWords(euros)} euro${euros > 1 ? 's' : ''}`;
  return rest === 0 ? head : `${head} ${numberWords(rest)}`;
}

/**
 * 整数分的书面价格：280 → 2,80 €。
 * @param {number} cents
 * @returns {string}
 */
export function moneyDigits(cents) {
  if (!Number.isInteger(cents)) throw new RangeError(`moneyDigits: ${cents}`);
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)},${String(abs % 100).padStart(2, '0')}${NBSP}€`;
}

/**
 * @param {string} time 24 小时制 HH:MM
 * @returns {number} 从零点起的分钟数
 */
export function toMinutes(time) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!match) throw new RangeError(`toMinutes: ${time}`);
  return Number(match[1]) * 60 + Number(match[2]);
}

/**
 * @param {number} minutes
 * @returns {string} HH:MM
 */
export function toTime(minutes) {
  const day = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(day / 60)).padStart(2, '0')}:${String(day % 60).padStart(2, '0')}`;
}

/**
 * 书面时间：15:00 → 15 h，15:10 → 15 h 10。
 * @param {string} time
 * @returns {string}
 */
export function timeDigits(time) {
  const total = toMinutes(time);
  const minutes = total % 60;
  const head = `${Math.floor(total / 60)}${NBSP}h`;
  return minutes === 0 ? head : `${head}${NBSP}${String(minutes).padStart(2, '0')}`;
}

/**
 * 口头的 12 小时制时间：15:10 → trois heures dix，06:45 → sept heures moins le quart。
 * @param {string} time
 * @returns {string}
 */
export function timeWords(time) {
  const total = toMinutes(time);
  const hour = Math.floor(total / 60);
  const minutes = total % 60;
  const name = (/** @type {number} */ h) => {
    if (h % 24 === 0) return 'minuit';
    if (h === 12) return 'midi';
    const twelve = h % 12;
    return twelve === 1 ? 'une heure' : `${numberWords(twelve)} heures`;
  };
  if (minutes === 0) return name(hour);
  if (minutes === 15) return `${name(hour)} et quart`;
  if (minutes === 30) return `${name(hour)} et ${hour % 12 === 0 ? 'demi' : 'demie'}`;
  if (minutes === 45) return `${name(hour + 1)} moins le quart`;
  if (minutes > 30) return `${name(hour + 1)} moins ${numberWords(60 - minutes)}`;
  return `${name(hour)} ${numberWords(minutes)}`;
}

/**
 * 把手写的法语整理成排版要求的样子：弯撇号，; ! ? » 前与 « 后用窄的不换行空格，
 * 冒号、h、€ 前用不换行空格。
 * @param {string} text
 * @returns {string}
 */
export function typeset(text) {
  return text
    .replace(/'/g, '’')
    .replace(/[ \u00a0\u202f]*([;!?»])/g, (match, sign, offset) => {
      const before = text[offset - 1];
      return offset === 0 || before === '?' || before === '!' ? sign : `${NNBSP}${sign}`;
    })
    .replace(/«[ \u00a0\u202f]*/g, `«${NNBSP}`)
    .replace(/[ \u00a0\u202f]+:(?=\s|$)/g, `${NBSP}:`)
    .replace(/(\d)[ \u00a0\u202f]?h(?![a-zà-ÿ])[ \u00a0\u202f]?(\d\d)(?!\d)/g, `$1${NBSP}h${NBSP}$2`)
    .replace(/(\d)[ \u00a0\u202f]?h(?![a-zà-ÿ\u00a0])/g, `$1${NBSP}h`)
    .replace(/(\d)[ \u00a0\u202f]?€/g, `$1${NBSP}€`);
}

/**
 * 排版检查，返回问题清单；没有问题时为空数组。
 * @param {string} text
 * @returns {string[]}
 */
export function typographyIssues(text) {
  const issues = [];
  if (/'/.test(text)) issues.push('直撇号应为 ’');
  if (/[^\u202f?!][;!?»]/.test(text)) issues.push('; ! ? » 前缺窄的不换行空格');
  if (/«[^\u202f]/.test(text)) issues.push('« 后缺窄的不换行空格');
  if (/[^\u00a0\d]:(\s|$)/.test(text)) issues.push('冒号前缺不换行空格');
  if (/\d[ ]?h\b/.test(text.replace(/\u00a0/g, '_'))) issues.push('数字与 h 之间缺不换行空格');
  if (/\.\.\./.test(text)) issues.push('省略号应为 …');
  if (/ {2,}/.test(text)) issues.push('连续空格');
  return issues;
}
