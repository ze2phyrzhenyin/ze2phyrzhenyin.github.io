// AirPods acoustic station for /guides/phone-automation/<lang>/airpods/. Deck and D10 insert are the kit's STL files; earbuds, microphones,
// speakers, cover and sound card are simple shapes at the sizes given in the report. Units: mm, Y up, operator at +Z.
import * as THREE from 'three';
import { makeStage, mats, ground, lights, box, cyl, isDark, ease } from './scenes.js';
import { loadPack } from './pack.js';

const DECK = 236, PITCH = 140, TOP = DECK + 5 + 2.4;
const VIEW = {
  hero: { d: [.42, .5, 1], c: [100, 150, -10], r: 345 }, fixture: { d: [.45, .42, 1], c: [0, 232, -5], r: 185 },
  cover: { d: [.75, .5, 1], c: [0, 250, -90], r: 350 }, wiring: { d: [.3, .75, 1], c: [75, 130, 20], r: 360 },
  roundA: { d: [.3, .26, 1], c: [0, 228, 0], r: 150 }, roundB: { d: [.5, .8, 1], c: [0, 235, -70], r: 205 },
};
export async function createAirpods({ strings, reduced, base, v, run }) {
  const S = makeStage({ reduced, fov: 26, near: 10, far: 5000 });
  const pack = await loadPack(base + 'airpods.bin.gz?' + v);
  const { scene, request, tween, tag } = S;
  S.controls.minDistance = 90; S.controls.maxDistance = 2400; S.controls.maxPolarAngle = Math.PI * .56;
  const gr = ground(scene, [1500, 1300], [40, 0]); const key = lights(scene, [-460, 520, 480, -480]); key.position.set(-320, 820, 420); key.target.position.set(40, 100, 0);
  const M = mats(), std = (c, m, r, e = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r, ...e });
  const X = { deck: std(0x3a3c41, .1, .6), insert: std(0xe6e2d6, 0, .6), white: std(0xfbfaf7, 0, .22), soft: std(0xff7a45, 0, .8), mic: std(0xb9b8b3, .75, .3), black: std(0x17181a, .05, .6), tip: std(0xd9d7d0, 0, .5), spk: std(0x46484d, .05, .5), cone: std(0x55575c, .1, .7), cover: std(0xcfcabd, 0, .8, { transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false }), foam: std(0x2d2f33, 0, .95), alu: M.alu, card: std(0x26282c, .5, .45) };
  const pods = {}, all = new THREE.Group(); scene.add(all);
  const add = (o, parent = all) => { o.traverse(m => { if (m.isMesh) { m.castShadow = !m.material.transparent; m.receiveShadow = true; } }); parent.add(o); return o; };
  const kit = (g, mat) => { const m = new THREE.Mesh(pack.geoms[g], mat), [, , , x, y, z] = pack.parts[g]; m.position.set(x, y, z); const r = new THREE.Group(); r.rotation.x = -Math.PI / 2; r.add(m); return r; };
  const deck = add(kit(0, X.deck)); deck.position.y = DECK;
  // two rails and four posts under the deck
  for (const z of [-34, 34]) { const b = box(236, 10, 12, X.alu, 1); b.position.set(0, DECK - 5, z); add(b); }
  for (const x of [-112, 112]) for (const z of [-34, 34]) { const p = box(12, DECK - 10, 12, X.alu, 1); p.position.set(x, (DECK - 10) / 2, z); add(p); }
  const screwGeo = new THREE.CylinderGeometry(2.8, 2.8, 2, 16);
  ['L', 'R'].forEach((k, i) => {
    const x = (i ? 1 : -1) * PITCH / 2, P = pods[k] = { x, insert: new THREE.Group(), bud: new THREE.Group(), mic: new THREE.Group(), spk: new THREE.Group() };
    P.insert.add(kit(1, X.insert)); for (const [a, b] of [[-20, -23], [20, -23], [-20, 23], [17, 23]]) { const s = new THREE.Mesh(screwGeo, X.mic); s.position.set(a, 3.2, -b); P.insert.add(s); }
    for (const s of [-1, 1]) { const pad = box(5, 5, 14, X.soft, 1.6); pad.position.set(s * 10, 5, 1); P.insert.add(pad); }
    P.insert.position.set(x, DECK + 5, 0); add(P.insert);
    // earbud, outlet down, stem to the speaker
    const shell = new THREE.Mesh(new THREE.SphereGeometry(8.4, 40, 28), X.white); shell.scale.set(1, .95, 1.12); shell.position.y = 14; P.bud.add(shell);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 3.6, 5.5, 32), X.white); neck.position.y = 5.6; P.bud.add(neck);
    const tipm = new THREE.Mesh(new THREE.LatheGeometry([[2.1, 0], [3.4, -.2], [5.6, 2.4], [6, 4], [4, 5.2], [2.6, 5], [2.3, 1]].map(p => new THREE.Vector2(...p)), 36), X.tip); tipm.position.y = 1; P.bud.add(tipm);
    const stem = new THREE.Mesh(new THREE.CapsuleGeometry(2.9, 20, 8, 20), X.white); stem.position.set(0, 18.5, -15); stem.rotation.x = -Math.PI / 2 + .42; P.bud.add(stem);
    const vent = box(6.4, 1.5, .8, X.black, .4); vent.position.set(0, 18.4, 7.4); vent.rotation.x = -.5; P.bud.add(vent);
    const port = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .6, 16), X.black); port.position.set(0, 24.2, -26.2); port.rotation.x = -Math.PI / 2 + .42; P.bud.add(port);
    P.bud.position.set(x, TOP, 0); add(P.bud);
    // ECM8000 style measurement microphone, capsule up
    const cap = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [4.4, 0], [4.8, -1.5], [4.8, -62], [10.4, -84], [10.4, -186], [8.6, -190], [0, -190]].map(p => new THREE.Vector2(...p)), 40), X.mic); P.mic.add(cap);
    const grid = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, .4, 24), std(0x17181a, .2, .5, { emissive: 0xff4f1a, emissiveIntensity: 0 })); grid.position.y = .1; P.mic.add(grid); P.grid = grid;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 9, 32), X.black); ring.position.y = -100; P.mic.add(ring);
    P.mic.position.set(x, DECK + 5 - 1.6 - .0, 0); P.micHome = P.mic.position.y; add(P.mic);
    const holder = box(30, 9, 46, X.black, 2); holder.position.set(x, P.micHome - 100, -34); add(holder);
    // wired speaker 122 x 116 x 115, driver tilted up 45 degrees
    const bodyS = new THREE.Mesh(new THREE.SphereGeometry(58, 48, 32), X.spk); bodyS.scale.set(1.05, 1, .99); P.spk.add(bodyS);
    const dr = new THREE.Group(); const rim = new THREE.Mesh(new THREE.TorusGeometry(31, 3, 14, 48), X.black), cone = new THREE.Mesh(new THREE.ConeGeometry(29, 14, 48, 1, true), std(0x6b6c70, .1, .7, { side: THREE.DoubleSide })), dust = new THREE.Mesh(new THREE.SphereGeometry(9, 24, 16), X.black);
    cone.rotation.x = -Math.PI / 2; cone.position.z = -6; dust.position.z = -8; dr.add(rim, cone, dust); dr.position.set(0, 35, 36); dr.rotation.x = -Math.PI / 4; P.spk.add(dr); P.cone = dr;
    P.spk.position.set(x, DECK - 58, -158); add(P.spk); const stand = box(96, DECK - 116, 80, X.alu, 2); stand.position.set(x, (DECK - 116) / 2, -158); add(stand);
  });
  // removable divider and cover: 400 x 350 x 230 mm clear inside
  const divider = add(box(8, 150, 150, X.foam, 1)); divider.position.set(0, DECK + 10, -128);
  const cover = new THREE.Group(); { const W = 400, D = 350, H = 230, t = 15; const wall = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), X.cover); m.position.set(x, y, z); cover.add(m); const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0x8e8d88 })); e.position.copy(m.position); cover.add(e); };
    wall(W + 2 * t, t, D + 2 * t, 0, H + t / 2, 0); wall(t, H, D + 2 * t, -W / 2 - t / 2, H / 2, 0); wall(t, H, D + 2 * t, W / 2 + t / 2, H / 2, 0); wall(W, H, t, 0, H / 2, -D / 2 - t / 2); wall(W, H, t, 0, H / 2, D / 2 + t / 2); }
  cover.position.set(0, DECK - 60, -85); scene.add(cover);
  // sound card with two inputs, and the laptop
  const card = new THREE.Group(); { const b = box(185, 46, 130, X.card, 4); b.position.y = 23; card.add(b); for (let k = 0; k < 5; k++) { const n = cyl(k < 2 ? 12 : 7, 8, k < 2 ? X.black : X.alu, 28); n.rotation.x = Math.PI / 2; n.position.set(-66 + k * 33, 24, 68); card.add(n); } } card.position.set(215, 0, 110); add(card);
  const mac = new THREE.Group(), cvs = document.createElement('canvas'); cvs.width = 640; cvs.height = 400; const g = cvs.getContext('2d'); const tex = new THREE.CanvasTexture(cvs); tex.colorSpace = THREE.SRGBColorSpace;
  { const b = box(304, 10, 212, X.alu, 4); b.position.y = 5; mac.add(b); const kb = box(262, .6, 92, X.black, .2); kb.position.set(0, 10.2, -38); mac.add(kb); const lid = new THREE.Group(); const l = box(304, 204, 5, X.alu, 2); l.position.y = 102; lid.add(l); const s = new THREE.Mesh(new THREE.PlaneGeometry(290, 184), new THREE.MeshStandardMaterial({ color: 0, emissive: 0xffffff, emissiveMap: tex, roughness: .4 })); s.position.set(0, 104, 2.7); lid.add(s); lid.position.set(0, 9, -104); lid.rotation.x = -.3; mac.add(lid); }
  mac.position.set(365, 0, -95); mac.rotation.y = -.38; add(mac);
  const wire = (pts, c, r = 2.2) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 60, r, 10), c); return add(m); };
  const wa = std(0xff4f1a, 0, .55), wb = std(0x2866d6, 0, .55), wires = [];
  for (const [k, n] of [['L', 0], ['R', 1]]) wires.push(wire([[pods[k].x, 44, 0], [pods[k].x, 18, 4], [pods[k].x + 40, 3, 60], [110 + n * 10, 3, 200 + n * 12], [149 + n * 33, 12, 212], [149 + n * 33, 24, 180]], wa));
  wires.push(wire([[281, 24, 176], [285, 6, 214], [330, 3, 150], [318, 3, 20], [240, 3, -205], [70, 3, -232], [70, 60, -214]], wb), wire([[70, 70, -214], [50, 90, -236], [-50, 90, -236], [-70, 70, -214]], wb), wire([[215, 24, 44], [222, 8, 10], [250, 3, -20], [262, 6, -58]], X.black, 1.8));

  // sound: rings that leave a source along its axis
  const ringGeo = new THREE.RingGeometry(.9, 1, 56), waves = [];
  function emit(from, dir, size, travel, color, ms = 900, n = 3) {
    if (reduced) return; const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); m.quaternion.copy(q); scene.add(m); waves.push(m); const t0 = performance.now() + i * ms / 3.2;
      const tick = now => { const k = (now - t0) / ms; if (k < 0) return; if (k >= 1 || stopped) { scene.remove(m); m.material.dispose(); S.tickers.delete(tick); return; } m.position.copy(from).addScaledVector(dir, travel * k); m.scale.setScalar(size * (.35 + .65 * k)); m.material.opacity = .85 * (1 - k); }; S.tickers.add(tick); }
    request();
  }
  let stopped = false; const ORANGE = 0xff4f1a, BLUE = 0x2866d6, down = new THREE.Vector3(0, -1, 0), spkDir = new THREE.Vector3(0, .62, .78).normalize();
  const budOut = k => new THREE.Vector3(pods[k].x, pods[k].bud.position.y + 1, 0), spkOut = k => new THREE.Vector3(pods[k].x, DECK - 58 + 38, -158 + 40);
  const glow = (k, on) => { pods[k].grid.material.emissiveIntensity = on; request(); };
  const playBud = (k, ms = 900) => { emit(budOut(k).add(new THREE.Vector3(0, 12, 0)), down, 26, 46, ORANGE, ms); glow(k, 1.6); };
  const playSpk = (k, ms = 900) => emit(spkOut(k), spkDir, 46, 104, BLUE, ms);
  // laptop screen: the running segment as a level strip
  let bars = [], label = '';
  function drawMac() { g.fillStyle = '#101214'; g.fillRect(0, 0, 640, 400); g.fillStyle = '#ecebe6'; g.font = '600 30px system-ui'; g.fillText(label, 30, 56); g.strokeStyle = '#33373b'; g.beginPath(); g.moveTo(30, 210); g.lineTo(610, 210); g.moveTo(30, 330); g.lineTo(610, 330); g.stroke(); bars.slice(-96).forEach(([a, b, c], i) => { g.fillStyle = c; g.fillRect(30 + i * 6, 210 - a * 60, 4, a * 120); g.fillRect(30 + i * 6, 330 - b * 50, 4, b * 100); }); tex.needsUpdate = true; }
  drawMac();
  const env = t => Math.abs(Math.sin(t * 21) * .5 + Math.sin(t * 7.3) * .5) * .8 + .12;

  const T = strings.tags, tags = {}; const mk = (k, at, txt = T[k]) => tags[k] = tag(txt, { at: new THREE.Vector3(...at) });
  mk('bud', [-70, TOP + 46, -8]); mk('insert', [92, DECK + 62, 20]); mk('deck', [0, DECK + 2, 36]); mk('mic', [-70, DECK - 60, 10]); mk('speaker', [-70, DECK + 12, -158]); mk('divider', [0, DECK + 92, -128]); mk('cover', [0, DECK + 190, -85]); mk('card', [215, 56, 110]); mk('mac', [330, 220, -140]);
  mk('spkL', [-70, DECK + 12, -158], 'L'); mk('spkR', [70, DECK + 12, -158], 'R');
  const SHOW = { hero: [], fixture: ['bud', 'insert', 'deck', 'mic'], cover: ['cover', 'divider', 'speaker'], wiring: ['mic', 'speaker', 'card', 'mac'], roundA: ['bud', 'mic'], roundB: ['spkL', 'spkR', 'bud'] };
  let cur = null;
  function frameView(instant) {
    const V = VIEW[cur]; if (!V) return; const cam = S.camera, vf = THREE.MathUtils.degToRad(cam.fov) / 2, hf = Math.atan(Math.tan(vf) * cam.aspect), dist = V.r / Math.sin(Math.min(vf, hf)) * .86;
    const c = new THREE.Vector3(...V.c), p = c.clone().addScaledVector(new THREE.Vector3(...V.d).normalize(), dist);
    if (instant) { cam.position.copy(p); S.controls.target.copy(c); request(); } else S.fly(p.toArray(), V.c, 1000);
  }
  S.onResize = (w, h) => { if (cur === 'hero' && w > 900) S.camera.setViewOffset(w, h, w * .14, 0, w, h); else S.camera.clearViewOffset(); if (cur) frameView(true); };
  function explode(k) { for (const P of Object.values(pods)) { P.bud.position.y = TOP + 52 * k; P.insert.position.y = DECK + 5 + 26 * k; P.mic.position.y = P.micHome - 34 * k; } request(); }
  let loop = 0;
  async function mode(m) {
    if (m === cur) return; const prev = cur; cur = m; loop++; const id = loop; runId++;
    if (m === 'hero' || prev === 'hero') { const r = S.slot?.getBoundingClientRect(); if (r) S.onResize(r.width, r.height); }
    cover.visible = m === 'cover';
    glow('L', 0); glow('R', 0); for (const t of Object.values(tags)) t.show(false); SHOW[m].forEach(k => tags[k].show()); tags.bud.at.y = TOP + (m === 'fixture' ? 92 : 40);
    gr.theme();
    frameView(prev == null);
    if (m === 'fixture') await tween(reduced ? 0 : 900, k => cur === m && explode(k)); else explode(0);
    if (m === 'cover' && !reduced) { await tween(1000, k => cur === m && (cover.position.y = DECK - 60 + 170 * (1 - k))); }
    if ((m === 'roundA' || m === 'roundB') && !reduced) cycle(id, m);
  }
  async function cycle(id, m) { const seq = m === 'roundA' ? ['L', 'R'] : ['L', 'R', 'R', 'L']; for (let i = 0; id === loop && S.slot; i++) { const k = seq[i % seq.length]; if (m === 'roundA') { glow('L', 0); glow('R', 0); playBud(k); } else playSpk(k); await S.wait(1500); } }
  // the whole run, compressed: A left, A right, B1 LRRL, B2 LRRL
  let runId = 0;
  async function runAll() {
    const id = ++runId; run?.reset(); bars = [];
    const seg = async (key, txt, fn, k, a, b, color, ms) => { if (id !== runId) return false; label = txt; run?.step(key); fn(k, ms * .8); const t0 = performance.now(); await tween(ms, () => { const t = (performance.now() - t0) / 1000, e = env(t); if (!bars.length || bars.at(-1)[3] !== Math.floor(t * 16) + key) { bars.push([e * a, e * b, color, Math.floor(t * 16) + key]); drawMac(); } }); glow('L', 0); glow('R', 0); return id === runId; };
    if (!await seg('aL', 'A · L', playBud, 'L', 1, .18, '#ff6a3d', 1500)) return; if (!await seg('aR', 'A · R', playBud, 'R', .18, 1, '#ff6a3d', 1500)) return;
    for (const [key, hi, lo] of [['b1', 'L', 1], ['b2', 'R', 0]]) for (const k of ['L', 'R', 'R', 'L']) { const s = (k === 'L') === !!lo ? 1 : .45; if (!await seg(key, `B · ${hi} mic · ${k}`, playSpk, k, s, s, '#6098ff', 850)) return; }
    run?.step('route'); if (id === runId) run?.end();
  }
  S.setPickables([]);
  return { attach: S.attach, detach() { S.detach(); loop++; runId++; }, mode(m) { const same = m === cur; mode(m); if (same && (m === 'roundA' || m === 'roundB') && !reduced) cycle(++loop, m); }, runAll, theme() { gr.theme(); request(); } };
}
