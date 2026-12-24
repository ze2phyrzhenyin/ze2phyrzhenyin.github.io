// What to do when the car breaks down, step by step. Pure; tested by tests/breakdown.test.mjs, drawn by scenes/panne.js.

/** The order. On a motorway nobody goes back along the road with the triangle. */
export const STEPS = {
  autoroute: ['pull', 'hazard', 'vest', 'out', 'over', 'walk', 'call'],
  route: ['pull', 'hazard', 'vest', 'out', 'carry', 'place', 'away'],
};
/** Metres between the car and the triangle, at least. */
export const BACK = 30;
/** Metres between two emergency telephones on a motorway; so the nearest one is never further than half of it. */
export const PHONES = 2000;
/** The triangle is asked for when the car stands on the carriageway, and only when putting it down is not dangerous. */
export const needsTriangle = ({ onCarriageway, motorway = false, dangerous = motorway }) => onCarriageway && !dangerous;
/** Which telephone the arrows point to. at: metres along the motorway. → { to: position, dir: -1 back | 1 ahead, m: metres to walk } */
export function phone(at) { const a = Math.floor(at / PHONES) * PHONES, back = at - a <= PHONES / 2, to = back ? a : a + PHONES; return { to, dir: back ? -1 : 1, m: Math.abs(to - at) }; }
/** marks: { step: second at which it begins }. The step of second t. */
export function stepAt(place, marks, t) { let now = STEPS[place][0]; for (const s of STEPS[place]) if (marks[s] <= t + 1e-6) now = s; return now; }
