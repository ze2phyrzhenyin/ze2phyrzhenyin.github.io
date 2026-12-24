// What the reader has done stays in this browser. Nothing is sent anywhere.
const KEY = 'code-route-1', STEP = [1, 3, 7]; let S; const subs = new Set();
export const day = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
export function state() { if (!S) { try { S = JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { S = {}; } S.q ??= {}; S.sets ??= []; S.done ??= {}; S.opt ??= {}; } return S; }
export function save() { try { localStorage.setItem(KEY, JSON.stringify(state())); } catch {} for (const f of subs) f(S); }
export const onChange = f => subs.add(f);
/** q[id] = { r: right in a row since the last mistake, w: ever wrong, due: day, n: times seen } */
export function answer(id, good) {
  const s = state(), e = s.q[id] ??= { r: 0, w: 0, due: 0, n: 0 }; e.n++;
  if (!good) Object.assign(e, { r: 0, w: 1, due: day() + STEP[0] }); else { e.r++; if (e.w) e.r >= 3 ? Object.assign(e, { w: 0, due: 0 }) : (e.due = day() + STEP[e.r]); } save(); return e;
}
export const due = (d = day()) => Object.entries(state().q).filter(([, e]) => e.w && e.due <= d).map(([id]) => id);
export const later = () => Object.entries(state().q).filter(([, e]) => e.w).map(([id]) => id);
export const waiting = () => Object.values(state().q).filter(e => e.w).length;
export const wipe = () => { S = { q: {}, sets: [], done: {}, opt: {} }; save(); };
addEventListener('storage', e => { if (e.key === KEY) { S = null; state(); for (const f of subs) f(S); } });
