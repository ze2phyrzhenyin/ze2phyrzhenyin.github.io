import test from 'node:test'; import assert from 'node:assert/strict';
import { ARMS, solve, between, conflict, exitOf } from '../src/priority.js';
const v = (id, arm, turn = 's', kind = 'car') => ({ id, arm, turn, kind }), none = { S: 'none', E: 'none', N: 'none', W: 'none' }, minorSN = { S: 'stop', E: 'prio', N: 'stop', W: 'prio' };
test('no sign: the car from the right goes first', () => assert.deepEqual(solve([v('me', 'S'), v('A', 'E')], none).order, [['A'], ['me']]));
test('no sign: the car from the left waits', () => assert.deepEqual(solve([v('me', 'S'), v('C', 'W')], none).order, [['me'], ['C']]));
test('four arms, nobody first', () => { const r = solve(ARMS.map(a => v(a, a)), none); assert.equal(r.order.length, 0); assert.equal(r.blocked.length, 4); });
test('stop: both cars of the big road go before', () => assert.deepEqual(solve([v('me', 'S'), v('A', 'E'), v('C', 'W')], minorSN).order, [['A', 'C'], ['me']]));
test('left turn waits for the car straight ahead, also between two stops', () => { const r = solve([v('me', 'S', 'l'), v('B', 'N')], minorSN); assert.deepEqual(r.order, [['B'], ['me']]); assert.equal(r.pairs[0].why, 'left'); });
test('two left turns facing each other do not meet', () => assert.equal(conflict(v('a', 'S', 'l'), v('b', 'N', 'l')), false));
test('right turn meets the car from the left that drives into the same road', () => assert.equal(between(v('me', 'S', 'r'), v('C', 'W'), none).first, 'me'));
test('ambulance goes first even past a stop of its own', () => assert.deepEqual(solve([v('me', 'S'), v('U', 'W', 's', 'urgent')], { S: 'prio', E: 'yield', N: 'prio', W: 'yield' }).order, [['U'], ['me']]));
test('turning right does not cancel the car from the right', () => { assert.equal(between(v('me', 'S', 'r'), v('A', 'E'), none).first, 'A'); assert.equal(between(v('me', 'S', 'r'), v('A', 'E'), minorSN).first, 'A'); });
test('every pair: symmetric, one winner at most, opposite cars wait only when they meet', () => {
  const T = ['s', 'l', 'r'], C = [none, minorSN, { S: 'yield', E: 'prio', N: 'yield', W: 'prio' }, { S: 'prio', E: 'stop', N: 'prio', W: 'yield' }]; let n = 0;
  for (const c of C) for (const a of ARMS) for (const b of ARMS) if (a !== b) for (const s of T) for (const t of T) {
    const x = v('x', a, s), y = v('y', b, t), p = between(x, y, c), q = between(y, x, c); n++;
    assert.equal(conflict(x, y), conflict(y, x)); assert.equal(!!p, b !== ARMS[(ARMS.indexOf(a) + 2) % 4] || conflict(x, y)); assert.equal(p?.first, q?.first);
    if (exitOf(x) === exitOf(y)) assert.ok(p);
    if (p && ['stop', 'yield'].includes(c[p.first === 'x' ? a : b]) && c[p.first === 'x' ? b : a] === 'prio') assert.fail('minor road before the big one');
  }
  assert.equal(n, 4 * 12 * 9);
});
