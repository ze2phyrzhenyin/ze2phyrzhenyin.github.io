// Small pure rules behind the scenes, tested by tests/rules.test.mjs.
/** May the reader start to overtake? line: dash | solid | mixed (broken on our side) | mixedno. R412-19, R412-20. */
export function may(target, line) {
  if (line === 'dash') return { ok: true, why: 'dash' };
  if (line === 'mixed') return { ok: true, why: 'mixed' };
  return target === 'velo' ? { ok: true, why: 'straddle' } : { ok: false, why: line };
}
/** Metres covered while reacting and while braking, v in km/h. */
export const reaction = (v, seconds = 1) => v / 3.6 * seconds;
export const braking = (v, decel) => (v / 3.6) ** 2 / (2 * decel);
/** Speed left (km/h) after `room` metres, 0 when the car stops in time. */
export function impact(v, room, decel, seconds = 1) { const left = room - reaction(v, seconds); if (left <= 0) return v; const q = (v / 3.6) ** 2 - 2 * decel * left; return q <= 0 ? 0 : Math.sqrt(q) * 3.6; }
