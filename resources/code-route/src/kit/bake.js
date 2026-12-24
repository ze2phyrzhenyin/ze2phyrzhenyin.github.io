// Things that never move, put together: one mesh for each material, whatever the number of vehicles.
import { BufferGeometry, CylinderGeometry, Float32BufferAttribute, Group, Matrix3, Mesh, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { materials } from './materials.js';

/** group: vehicles already in their places, not yet in the scene. Lamps that are off are left out. */
export function bake(group) {
  const M = materials(), sets = new Map(), v = new Vector3(), nm = new Matrix3(), out = new Group(); group.updateMatrixWorld(true);
  group.traverse(o => {
    if (!o.isMesh) return; for (let p = o; p && p !== group; p = p.parent) if (!p.visible) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, n = g.attributes.position.count, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), src = g.attributes; nm.getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(src.position, i).applyMatrix4(o.matrixWorld).toArray(pos, i * 3); v.fromBufferAttribute(src.normal, i).applyMatrix3(nm).normalize().toArray(nor, i * 3); if (src.uv) { uv[i * 2] = src.uv.getX(i); uv[i * 2 + 1] = src.uv.getY(i); } }
    if (o.matrixWorld.determinant() < 0) for (let i = 0; i < n; i += 3) for (const [a, w] of [[pos, 3], [nor, 3], [uv, 2]]) for (let q = 0; q < w; q++) { const x = a[(i + 1) * w + q]; a[(i + 1) * w + q] = a[(i + 2) * w + q]; a[(i + 2) * w + q] = x; }
    const b = new BufferGeometry(); b.setAttribute('position', new Float32BufferAttribute(pos, 3)); b.setAttribute('normal', new Float32BufferAttribute(nor, 3)); b.setAttribute('uv', new Float32BufferAttribute(uv, 2));
    const key = o.material.uuid; if (!sets.has(key)) sets.set(key, { mat: o.material, list: [], cast: false, receive: false, order: o.renderOrder }); const s = sets.get(key); s.list.push(b); s.cast ||= o.castShadow; s.receive ||= o.receiveShadow;
  });
  for (const { mat, list, cast, receive, order } of sets.values()) { const m = new Mesh(mergeGeometries(list), mat); m.castShadow = cast && mat !== M.glass; m.receiveShadow = receive; m.renderOrder = order; out.add(m); }
  return out;
}

/** A parked car seen from outside only: no seats, no underbody, plain tyres. About a third of the triangles. */
export function parked(v) {
  const M = materials(), gone = []; v.traverse(o => { if (!o.isMesh) return; let p = o; while (p && !/^(interior|underbody|wheel_..)/.test(p.name) && p !== v) p = p.parent; if (/^(interior|underbody)/.test(p?.name ?? '')) gone.push(o); });
  for (const o of gone) o.visible = false;
  for (const w of v.wheels) { w.traverse(o => { if (o.isMesh) { o.castShadow = false; if (o.material === M.rubber) o.visible = false; } }); const side = Math.sign(w.getWorldPosition(new Vector3()).applyMatrix4(v.matrixWorld.clone().invert()).x) || 1, t = new Mesh(new CylinderGeometry(v.rad, v.rad, 0.2, 26).rotateZ(Math.PI / 2), M.rubber); t.position.x = -side * 0.012; t.castShadow = true; w.add(t); }
  return v;
}
/** Put together what does not move inside a vehicle; lamps and wheels stay as they are. */
export function slim(v) {
  const lamps = new Set([...v.blinkers.l, ...v.blinkers.r, ...v.brakes]), still = v.body.children.filter(o => o.isMesh && !lamps.has(o)), g = new Group(); g.add(...still); v.body.add(bake(g)); return v;
}
