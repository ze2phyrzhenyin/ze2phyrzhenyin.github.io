// 由程序计算、课程数据只引用结果的派生量。金额与到站时间只在这里算，语音、购物袋和小票读同一份结果。

import { toMinutes, toTime } from './french.mjs';

/** @typedef {Record<string, any>} Env */

/**
 * 购物袋：item → 数量。
 * @param {Record<string, number>} cart
 * @param {Record<string, number>} prices 单价，整数分
 * @returns {number} 整数分
 */
export function cartTotal(cart, prices) {
  let total = 0;
  for (const [item, count] of Object.entries(cart ?? {})) {
    if (!(item in prices)) throw new Error(`没有定价的商品：${item}`);
    total += prices[item] * count;
  }
  return total;
}

/**
 * 三个可选金额，由小到大排列。正确金额落在哪个位置由金额本身决定，不固定在中间。
 * @param {number} cents
 * @returns {number[]}
 */
export function amountChoices(cents) {
  const patterns = [[0, 10, 60], [-20, 0, 10], [-60, -10, 0]];
  const usable = patterns.filter((offsets) => cents + offsets[0] > 0);
  return usable[Math.floor(cents / 10) % usable.length].map((offset) => cents + offset);
}

/** @type {Record<string, (lesson: any, env: Env) => Record<string, any>>} */
export const MODELS = {
  // 读 lesson.shop 与 story.cart、said.slots.order
  shop(lesson, { story, said }) {
    const { prices, budgetCents, cashCents, mission } = lesson.shop;
    const total = cartTotal(story.cart, prices);
    const planned = said?.slots?.order?.cart ?? null;
    const plannedSold = planned ? Object.keys(planned).every((item) => item in prices) : null;
    const plannedTotal = plannedSold ? cartTotal(/** @type {any} */ (planned), prices) : null;
    const order = said?.slots?.order;
    const gone = order ? order.gone.includes(mission.self) || (said.cues.gone && order.gone.length === 0) : false;
    const wrong = order ? order.items.some((/** @type {string} */ item) => (order.counts[item] ?? 0) > (story.cart[item] ?? 0)) : false;
    const own = Object.entries(story.cart).reduce((sum, [item, n]) => sum + n - (item === mission.friend ? 1 : 0), 0);
    return {
      total,
      over: Math.max(0, total - budgetCents),
      totalChoices: total > 0 ? amountChoices(total) : [],
      change: cashCents - total,
      changeChoices: cashCents - total > 0 ? amountChoices(cashCents - total) : [],
      cash: cashCents,
      price: prices,
      quoted: story.quoted ? prices[story.quoted] : null,
      plannedSold,
      plannedTotal,
      plannedOver: plannedTotal === null ? null : Math.max(0, plannedTotal - budgetCents),
      plannedCovered: plannedTotal === null ? null : plannedTotal <= cashCents,
      friendServed: (story.cart[mission.friend] ?? 0) >= 1,
      selfServed: own >= 1,
      told: { gone, wrong, taken: Boolean(order && order.items.length > 0 && !wrong) },
    };
  },

  // 读 lesson.line 与 draft.stop、story.meetPlace、story.meetTime：按所选车站能否准时到
  line(lesson, { story, draft }) {
    const { stops, walks } = lesson.line;
    const delayed = story.delay ? toTime(toMinutes(story.meetTime) + story.delay) : null;
    const stop = stops.find((/** @type {any} */ item) => item.id === draft?.stop);
    if (!stop) return { plan: null, arrival: null, delayed };
    if (stop.id === story.meetPlace) return { plan: 'direct', arrival: stop.time, delayed };
    const walk = walks.find((/** @type {any} */ item) => item.between.includes(stop.id) && item.between.includes(story.meetPlace));
    if (!walk) return { plan: 'none', arrival: null, delayed };
    const arrival = toTime(toMinutes(stop.time) + walk.minutes);
    return { plan: toMinutes(arrival) <= toMinutes(story.meetTime) ? 'walk' : 'late', arrival, delayed };
  },
};

/**
 * @param {any} lesson
 * @param {Env} env
 * @returns {Record<string, any>}
 */
export function derive(lesson, env) {
  return Object.fromEntries((lesson.models ?? []).map((/** @type {string} */ name) => [name, MODELS[name](lesson, env)]));
}
