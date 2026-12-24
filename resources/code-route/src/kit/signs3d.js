import { CanvasTexture, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Shape, SRGBColorSpace, Color } from 'three';
import { materials } from './materials.js';
import { markup, SHAPE } from './signs.js';

const cache = new Map();
/** Texture of a sign, drawn once. */
export function signTexture(id) {
  if (cache.has(id)) return cache.get(id);
  const s = markup(id), [, w, h] = s.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number), k = 512 / Math.max(w, h);
  const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.userData = { ratio: h / w };
  const im = new Image(); t.userData.ready = new Promise(ok => { im.onload = () => { const x = c.getContext('2d'); x.drawImage(im, 0, 0, c.width, c.height); t.needsUpdate = true; ok(); }; im.onerror = ok; });
  im.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(s.replace('<svg ', `<svg width="${c.width}" height="${c.height}" `));
  cache.set(id, t); return t;
}
export const signsReady = () => Promise.all([...cache.values()].map(t => t.userData.ready));
const poly = (pts, w, h) => { const s = new Shape(); pts.forEach(([x, y], i) => i ? s.lineTo((x - 0.5) * w, (0.5 - y) * h) : s.moveTo((x - 0.5) * w, (0.5 - y) * h)); s.closePath(); return s; };
function shapeOf(kind, w, h) {
  if (kind === 'up') return poly([[0.5, 0.03], [0.985, 0.94], [0.94, 0.965], [0.06, 0.965], [0.015, 0.94]], w, h);
  if (kind === 'down') return poly([[0.5, 0.97], [0.985, 0.06], [0.94, 0.035], [0.06, 0.035], [0.015, 0.06]], w, h);
  if (kind === 'oct') return poly([[0.3, 0.015], [0.7, 0.015], [0.985, 0.3], [0.985, 0.7], [0.7, 0.985], [0.3, 0.985], [0.015, 0.7], [0.015, 0.3]], w, h);
  if (kind === 'dia') return poly([[0.5, 0.01], [0.99, 0.5], [0.5, 0.99], [0.01, 0.5]], w, h);
  if (kind === 'round') { const s = new Shape(); s.absarc(0, 0, w / 2 * 0.985, 0, Math.PI * 2); return s; }
  return poly([[0, 0], [1, 0], [1, 1], [0, 1]], w, h);
}
const SIZE = { up: 1, down: 1, oct: 0.8, dia: 0.9, round: 0.85, rect: 0.7, wide: 1.6, square: 0.7 };
/** One plate facing +z of its own group; size = scale on the legal size. */
export function plate(id, size = 1) {
  const kind = SHAPE[id.split(':')[0]] ?? 'square', t = signTexture(id), w = SIZE[kind] * size, h = w * t.userData.ratio, g = new Group();
  const geo = new ExtrudeGeometry(shapeOf(kind, w, h), { depth: 0.03, bevelEnabled: false, curveSegments: 40 });
  const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  // The cap that looks away from the traffic is bare grey metal, as on a real sign (IISR 1, art. 10).
  const caps = geo.groups[0].count, sides = geo.groups[1]; geo.clearGroups(); geo.addGroup(0, caps / 2, 1); geo.addGroup(caps / 2, caps / 2, 0); geo.addGroup(sides.start, sides.count, 1);
  // Retro-reflective: a little of its own light, more at night.
  const face = new MeshStandardMaterial({ map: t, roughness: 0.55, emissiveMap: t, emissive: new Color(0xffffff), emissiveIntensity: 0.12 }); face.userData.sign = true;
  const back = materials().steel, m = new Mesh(geo, [face, back]); m.castShadow = true; g.add(m); g.userData = { w, h, face };
  return g;
}
/** Post with plates, top to bottom; low edge of the lowest plate at `clear` metres. */
export function post(ids, { x, z, rot = 0, clear = 2.3, size = 1 }) {
  const g = new Group(); let y = clear; const plates = [];
  for (const id of [...ids].reverse()) { const p = plate(id, size); p.position.set(0, y + p.userData.h / 2, 0.06); y += p.userData.h + 0.05; g.add(p); plates.unshift(p); }
  const top = y + 0.02, pole = new Mesh(new CylinderGeometry(0.045, 0.045, top, 12), materials().steel); pole.position.y = top / 2; pole.castShadow = true; g.add(pole);
  g.position.set(x, 0, z); g.rotation.y = rot; g.userData = { plates, top }; return g;
}
