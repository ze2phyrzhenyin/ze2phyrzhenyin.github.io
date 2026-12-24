// Who goes first at a crossroads. Pure logic: no drawing, tested by tests/priority.test.mjs.
// Arms: 'S' 'E' 'N' 'W' = where the vehicle comes from. turn: 's' straight on, 'l' left, 'r' right.
// control per arm: 'none' | 'stop' | 'yield' | 'prio' (AB6 or AB2 on that road).
export const ARMS = ['S', 'E', 'N', 'W'];
const idx = a => ARMS.indexOf(a);
/** The arm on the right hand of a driver coming from `a`. */
export const rightOf = a => ARMS[(idx(a) + 1) % 4];
export const facing = a => ARMS[(idx(a) + 2) % 4];
export const exitOf = v => ARMS[(idx(v.arm) + ({ s: 2, l: 3, r: 1 })[v.turn]) % 4];

const minor = c => c === 'stop' || c === 'yield';

/** Do the two paths meet? Straight and turning lines on a road with one lane each way. */
export function conflict(a, b) {
  if (a.arm === b.arm) return false;
  const ea = exitOf(a), eb = exitOf(b);
  if (ea === eb) return true;                       // both leave by the same road
  if (b.arm === facing(a.arm)) return (a.turn === 'l') !== (b.turn === 'l') && (a.turn === 'l' ? b.turn !== 'r' || ea === eb : a.turn !== 'r' || ea === eb);
  if (a.turn === 'r' || b.turn === 'r') return false; // a right turn hugs the corner: only a shared exit matters
  if (a.turn === 'l' && b.turn === 'l') return true;
  if (b.arm === rightOf(a.arm)) return true;
  return true;
}
/** Who lets whom go: null when neither has to, else { first, second, why }. Cars from two different roads always have an order, whatever way they turn (R415-5); cars facing each other only when their paths meet (R415-4). */
export function between(a, b, control) {
  if (a.arm === b.arm || (b.arm === facing(a.arm) && !conflict(a, b))) return null;
  const win = (first, second, why) => ({ first: first.id, second: second.id, why });
  if (a.kind === 'urgent' || b.kind === 'urgent') return a.kind === 'urgent' ? win(a, b, 'urgent') : win(b, a, 'urgent');
  if ((a.kind === 'tram') !== (b.kind === 'tram')) return a.kind === 'tram' ? win(a, b, 'tram') : win(b, a, 'tram');
  const ma = minor(control[a.arm]), mb = minor(control[b.arm]);
  if (ma !== mb) return ma ? win(b, a, control[a.arm]) : win(a, b, control[b.arm]);
  if (b.arm === facing(a.arm)) {
    if (a.turn === 'l' && b.turn !== 'l') return win(b, a, 'left');
    if (b.turn === 'l' && a.turn !== 'l') return win(a, b, 'left');
    return null;
  }
  return b.arm === rightOf(a.arm) ? win(b, a, 'right') : win(a, b, 'right');
}
/** Order of passage: { order: [[ids that may go together], …], blocked: ids caught in a circle, pairs } */
export function solve(vehicles, control) {
  const pairs = [];
  for (let i = 0; i < vehicles.length; i++) for (let j = i + 1; j < vehicles.length; j++) { const r = between(vehicles[i], vehicles[j], control); if (r) pairs.push(r); }
  const left = new Set(vehicles.map(v => v.id)), order = [];
  while (left.size) {
    const free = [...left].filter(id => !pairs.some(p => p.second === id && left.has(p.first)));
    if (!free.length) return { order, blocked: [...left], pairs };
    order.push(free); free.forEach(id => left.delete(id));
  }
  return { order, blocked: [], pairs };
}
