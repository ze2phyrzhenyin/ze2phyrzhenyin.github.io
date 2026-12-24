import test from 'node:test'; import assert from 'node:assert/strict';
import { blocked, corners, hiddenGround, needs, FIRST } from '../src/street.js';
const VAN = { x0: 3.2, x1: 5.2, z0: 27.8, z1: 33.4 }, eye = [1.19, 50];
test('the van hides the child on the pavement, not the one on the road', () => { for (const z of [66, 50, 36]) assert.equal(blocked([1.19, z], [5.95, 26.5], VAN), true); assert.equal(blocked(eye, [2.4, 26.5], VAN), false); assert.equal(blocked(eye, [1.55, 10], VAN), false); });
test('beside the van and past it the view opens', () => assert.equal(blocked([1.19, 27], [7, 26.5], VAN), false));
test('hidden ground: starts at the two outer corners, stays inside the area, and is hidden all over', () => {
  assert.deepEqual(corners(eye, VAN).map(p => p.join()).sort(), ['3.2,27.8', '5.2,33.4']);
  const area = { x0: 3.1, x1: 10.3, z0: 14, z1: 47 }, p = hiddenGround(eye, VAN, area); assert.ok(p.length > 3);
  for (const [x, z] of p) assert.ok(x >= 3.0999 && x <= 10.3001 && z >= 13.999 && z <= 47.001); const m = p.reduce(([a, c], [x, z]) => [a + x / p.length, c + z / p.length], [0, 0]); assert.equal(blocked(eye, m, VAN), true);
  assert.deepEqual(hiddenGround(eye, VAN, { x0: -9, x1: -3, z0: 14, z1: 47 }), []);
});
test('30 km/h: 13 m on hard brakes, 16 m on firm ones', () => { assert.equal(Math.round(needs(30, 7)), 13); assert.equal(Math.round(needs(30, 4.5)), 16); });
test('nobody the street shows has to wait for the blue car', () => { for (const [k, f] of Object.entries(FIRST)) { assert.equal(f.first, k); assert.match(f.article, /^R41[25]-\d+$/); } assert.deepEqual([FIRST.walker.fine, FIRST.walker.points, FIRST.bus.fine], [135, 6, 35]); });
