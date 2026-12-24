// A piece of motorway, one direction: two lanes of 3.5 m, hard shoulder, legal line lengths, barriers.
import { Block } from '../kit/block.js';
import { tree } from '../kit/build.js';
export function motorway(len, { ramp = null, d = 34 } = {}) {
  const b = new Block({ w: len, d, ground: 'grass' }), N = b.bin, x0 = -len / 2, x1 = len / 2, OUT = 3.5 + 3; // lanes from z = -3.5 to 3.5, shoulder 3 m
  b.road([[x0, -4.6], [x1, -4.6], [x1, OUT + 0.3], [x0, OUT + 0.3]]);
  for (let x = x0 + 0.5; x < x1 - 3; x += 13) b.white.rect(x + 1.5, 0, 3, 0.15); b.white.rect(0, -3.6, len - 0.6, 0.22);
  if (!ramp) for (let x = x0; x < x1; x += 52) { const e = Math.min(x + 39, x1 - 0.3); if (e > x) b.white.rect((x + e) / 2 + 0.15, 3.6, e - x - 0.3, 0.225); }
  const rail = (z, a = x0 + 0.5, e = x1 - 0.5) => { N.box('steel', e - a, 0.31, 0.06, (a + e) / 2, 0.62, z); for (let x = a + 1; x < e; x += 4) N.box('steel', 0.09, 0.75, 0.12, x, 0.37, z + 0.09); };
  rail(-5.1); if (!ramp) rail(OUT + 0.9); for (let i = 0; i < len / 24; i++) tree(N, { x: x0 + 10 + i * 24 + (i % 3) * 3, z: -11.5 - (i % 2) * 1.5, h: 6.5 + (i % 4) * 0.6, r: 2.1, seed: i + 40 });
  return { block: b, x0, x1, lane: i => 1.75 - i * 3.5, shoulder: OUT, rail, finish: () => b.done(), ...(ramp ? {} : (b.done(), {})) };
}
