// Reads the files written by models/pack_reports.py.
import * as THREE from 'three';
export async function loadPack(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`);
  let buf = await r.arrayBuffer(); const b = new Uint8Array(buf);
  if (b[0] === 0x1f && b[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
  let o = 4 + hl; const N = new Int8Array(buf, o, h.nv * 4); o += h.nv * 4; const V = new Uint16Array(buf, o, h.nv * 3); o += h.nv * 6; o += h.nv * 6 % 4; const I = new Uint16Array(buf, o);
  const geoms = h.geoms.map(g => {
    const G = new THREE.BufferGeometry(), p = new Float32Array(g.nv * 3); for (let i = 0; i < p.length; i++) p[i] = V[g.vo * 3 + i] / 100;
    G.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.setAttribute('normal', new THREE.BufferAttribute(N.slice(g.vo * 4, (g.vo + g.nv) * 4), 4, true)); G.setIndex(new THREE.BufferAttribute(I.slice(g.io, g.io + g.ni), 1)); return G;
  });
  return { geoms, parts: h.parts };
}
