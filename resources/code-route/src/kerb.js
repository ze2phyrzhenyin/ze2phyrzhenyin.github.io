// The kerb of the scene "garer", left to right in metres, in the direction of travel. fine in euros, points on the licence.
export const PARTS = [
  { id: 'bay', a: 6, b: 24, fine: 0 },
  { id: 'gate', a: 28, b: 33, fine: 35 },
  { id: 'yellow', a: 35, b: 45, fine: 35 },
  { id: 'before', a: 47, b: 52, fine: 135 },     // five metres before the crossing
  { id: 'cross', a: 52, b: 56, fine: 135 },
  { id: 'hydrant', a: 60.5, b: 63.5, fine: 135 },
  { id: 'bus', a: 66, b: 78, fine: 35 },
  { id: 'corner', a: 82, b: 95, fine: 135, points: 3 },
  { id: 'no', a: 97, b: 112, fine: 35 },
];
/** Worst thing under the car between x0 and x1. */
export function spotAt(x0, x1) {
  const hit = PARTS.filter(p => p.b > x0 + 0.15 && p.a < x1 - 0.15).sort((p, q) => q.fine - p.fine || (q.points ?? 0) - (p.points ?? 0));
  const p = hit.find(h => h.fine) ?? (hit[0]?.id === 'bay' && x0 >= 5.9 && x1 <= 24.1 ? hit[0] : null);
  return p ? { id: p.id, fine: p.fine, points: p.points ?? 0, part: p } : { id: 'free', fine: 0, points: 0 };
}
