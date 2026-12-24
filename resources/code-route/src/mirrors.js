// Fields of view on the ground. x: metres behind the driver's eye (negative = in front), y: metres to the right of the vehicle's middle line.
// Legal minimum of the mirrors: UN R46 (class I, III for cars; II, IV, V, VI for heavy lorries). Blind box of a car: NHTSA blind-spot test, 0.5 to 3 m from the flank.
const CAR = { half: 0.88, len: 4.06, front: 1.95 }, LORRY = { half: 1.25, len: 9.5, front: 1.2 }, FAR = 34;
const both = (half, pts) => [1, -1].map(s => pts.map(([x, y]) => [x, s * (half + y)]));
export const ZONES = {
  car: [
    ...both(CAR.half, [[4, 0], [4, 1], [20, 4], [FAR, 4], [FAR, 0]]).map((poly, i) => ({ id: i ? 'left' : 'right', poly })),
    { id: 'inside', poly: [[6, -1.6], [FAR, -6], [FAR, 6], [6, 1.6]] },
    ...both(CAR.half, [[-0.35, 0.5], [-0.35, 3], [CAR.len - CAR.front + 3, 3], [CAR.len - CAR.front + 3, 0.5]]).map(poly => ({ id: 'blind', blind: true, poly })),
  ],
  lorry: [
    ...both(LORRY.half, [[4, 0], [4, 1], [30, 5], [FAR, 5], [FAR, 0]]).map((poly, i) => ({ id: i ? 'left' : 'right', poly })),
    ...both(LORRY.half, [[1.5, 0], [1.5, 4.5], [10, 15], [25, 15], [25, 0]]).map((poly, i) => ({ id: i ? 'wideL' : 'wideR', poly })),
    { id: 'near', poly: [[-1, LORRY.half], [-1, LORRY.half + 1.5], [1.75, LORRY.half + 1.5], [1.75, LORRY.half]] },
    { id: 'front', poly: [[-1.2, -1.25], [-3.2, -1.25], [-3.2, 3.25], [-1.2, 3.25]] },
    { id: 'blind', blind: true, poly: [[-1, LORRY.half + 1.5], [-1, LORRY.half + 3], [1.5, LORRY.half + 3], [1.5, LORRY.half + 1.5]] },
    { id: 'blind', blind: true, poly: [[LORRY.len - LORRY.front, -LORRY.half], [LORRY.len - LORRY.front, LORRY.half], [LORRY.len - LORRY.front + 18, LORRY.half], [LORRY.len - LORRY.front + 18, -LORRY.half]] },
  ],
};
function within(poly, x, y) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [p, q] = poly[j]; if ((b > y) !== (q > y) && x < (p - a) * (y - b) / (q - b) + a) c = !c; } return c; }
/** Where does the driver see a two-wheeler at (x, y)? → blind | mirror | window */
export function seen(who, x, y) {
  const z = ZONES[who]; if (z.some(q => q.blind && within(q.poly, x, y))) return 'blind';
  if (z.some(q => !q.blind && within(q.poly, x, y))) return 'mirror';
  return x < 1 ? 'window' : 'edge';
}
