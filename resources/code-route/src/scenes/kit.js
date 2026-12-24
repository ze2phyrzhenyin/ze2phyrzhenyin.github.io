// Shared by the scenes.
import { Group, Mesh, MeshBasicMaterial, PlaneGeometry, Vector3 } from 'three';
import { Paint } from '../kit/flat.js';
import { materials } from '../kit/materials.js';
import { Path } from '../kit/path.js';

/** Moves a list of { id, body, path, drive, blink } with their drives. blink: value or (s, t) => value. */
export function crew(list, t) { for (const d of list) { const k = d.drive.at(t), b = typeof d.blink === 'function' ? d.blink(k.s, t) : d.blink ?? null; d.body.put(d.path, k.s, k.v, k.a); d.body.signal({ t, blink: b, brake: k.a < -0.5 || k.v < 0.05 }); d.now = k; } }
/** When has drive o (with its body) left the ground needed by `path` from s0 to s1? */
export function cleared(o, path, s0, s1, wide = 2.3) { let last = -1; for (let s = 0; s < o.path.length; s += 0.4) { const p = o.path.at(s); for (let q = s0; q < s1; q += 0.6) { const w = path.at(q); if ((p.x - w.x) ** 2 + (p.y - w.y) ** 2 < wide * wide) { last = s; break; } } } return last < 0 ? 0 : o.drive.when(last + o.body.len + 0.4); }
export const paintMesh = (p, mat = 'paint') => { const m = new Mesh(p.geometry(), materials()[mat]); m.receiveShadow = true; m.renderOrder = 1; return m; };
export const line = (x0, z0, x1, z1) => Path.through([[x0, z0], [x1, z1]]);
/** Translucent rectangle on the road, for distances and zones. */
export class Band extends Mesh {
  constructor(color, opacity = 0.72, y = 0.018) { super(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); this.position.y = y; this.renderOrder = 3; }
  span(x0, x1, z0, z1) { this.visible = x1 - x0 > 0.01 && z1 - z0 > 0.01; this.position.x = (x0 + x1) / 2; this.position.z = (z0 + z1) / 2; this.scale.set(Math.max(0.01, x1 - x0), 1, Math.max(0.01, z1 - z0)); return this; }
}
export const INKS = { yellow: 0xf2b400, red: 0xd3263a, blue: 0x2f6fe0, green: 0x1f9d63, white: 0xffffff };
export const at = (x, y, z) => new Vector3(x, y, z);
export const smooth = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
export const kmh = v => v / 3.6;
/** Side road markings of a two-way road along x. */
export function edges(b, len, half) { for (const s of [1, -1]) for (let x = -len / 2 + 0.3; x < len / 2 - 0.3; x += 6.5) b.white.rect(x + 1.5, s * (half - 0.25), Math.min(3, len / 2 - x), 0.14); }
export { Group, Mesh, Paint };
