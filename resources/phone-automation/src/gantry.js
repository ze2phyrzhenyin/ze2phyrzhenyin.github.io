// CoreXY touch station for /guides/phone-automation/<lang>/gantry/. Geometry: PhysiClaw assembly (MIT, (c) 2026 Qiao Qian) packed by
// models/pack_reports.py, plus the REX liner. Belts, spring, tube and gooseneck are drawn here so they follow the head.
// Model space is the assembly's: mm, X right, Y away from the operator, Z up. The root group turns it into three.js Y-up.
import * as THREE from 'three';
import { makeStage, mats, ground, lights, roundedShape, ease, isDark } from './scenes.js';
import { loadPack } from './pack.js';
import { LIMITS, PHONE, beltPath, cells } from './corexy.js';

const groupOf = i => i >= 400 ? 6 : i < 52 ? 0 : i < 132 ? 1 : i < 188 ? 2 : i < 237 ? 3 : i < 244 ? 4 : i < 264 ? 5 : i < 283 ? 6 : i < 325 ? 7 : 8;
const stepOf = i => i >= 400 ? 7 : i < 52 ? 1 : i < 100 ? 2 : i < 132 ? 3 : i < 237 ? 4 : i < 244 ? 5 : i < 264 ? 6 : i < 283 ? 7 : 8;
const isHead = i => i === 204 || (i >= 238 && i <= 263 && i !== 243);
const isBridge = i => i === 133 || i === 161 || (i >= 188 && i < 237 && i !== 204);
const OFFSET = [[0, 0, -10], [0, 26, 63], [0, 0, 27], [0, 0, 100], [0, 0, 145], [0, -19, 187], [0, 0, -91], [0, 96, 39], [65, 0, 15]];
const VIEW = {
  hero: { d: [.62, .78, .95], c: [0, 5, 20], r: 246 }, parts: { d: [.62, .62, .95], c: [8, 0, 40], r: 262 },
  belts: { d: [0.0, 1, .34], c: [0, 5, 45], r: 205 }, s1: { d: [.6, .75, .9], c: [0, 0, 0], r: 240 }, s2: { d: [-.45, .7, .8], c: [0, 40, 30], r: 215 },
  s3: { d: [-.25, .7, .8], c: [0, 130, 20], r: 105 }, s4: { d: [.5, .8, .8], c: [0, 0, 25], r: 185 }, s5: { d: [.15, 1, .6], c: [0, 5, 45], r: 190 },
  s6: { d: [-.75, .3, .9], c: [0, 5, 32], r: 60 }, s7: { d: [.5, .9, .9], c: [0, -15, -10], r: 130 }, s8: { d: [.8, .5, .7], c: [10, 40, 70], r: 215 },
  s9: { d: [.12, .28, -1], c: [0, 180, 20], r: 84 }, s10: { d: [-.6, .25, 1], c: [0, -5, 24], r: 52 },
  stack: { d: [.75, .5, .95], c: [-3, -12, 12], r: 135 }, travel: { d: [0, 1, .001], c: [0, -25, 0], r: 170 }, pulse: { d: [-.6, .22, 1], c: [0, -5, 20], r: 46 },
};

export async function createGantry({ strings, reduced, base, v, run, onHead }) {
  const S = makeStage({ reduced, fov: 26, near: 20, far: 4000 });
  const pack = await loadPack(base + 'gantry.bin.gz?' + v);
  const { scene, request, tween, tag } = S;
  S.controls.minDistance = 120; S.controls.maxDistance = 1800; S.controls.minPolarAngle = 0; S.controls.maxPolarAngle = Math.PI * .6;
  const gr = ground(scene, [1100, 1000], [0, 0]);
  const key = lights(scene, [-320, 320, 320, -320]); key.target.position.set(0, 0, 0); key.position.set(-240, 620, 300);
  const M = mats();
  const std = (c, m, r, e = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r, ...e });
  const X = {
    frame: std(0x3a3c41, .5, .46), rail: std(0xc9c9c6, .85, .26), block: std(0x6d6f74, .7, .34), print: std(0xe6e2d6, 0, .66), screw: std(0x9b9b98, .85, .3),
    motor: std(0x1f2023, .35, .5), pulley: std(0xd3d2cd, .8, .3), mount: std(0xff4f1a, .05, .5), coil: std(0xb9b8b3, .8, .3), tip: std(0x17181a, 0, .85),
    pcb: std(0x1f6b4c, .05, .55), dark: std(0x232427, .2, .55), glass: std(0x2866d6, .2, .1), liner: std(0x2aa198, 0, .6), pad: std(0xff7a45, 0, .8),
  };
  const faded = std(0xc9c6bc, 0, .9), ghost = new THREE.MeshBasicMaterial({ color: 0x7c7b76, transparent: true, opacity: .07, depthWrite: false });
  function matFor(i, n) {
    if (i === 400) return X.liner;
    if (/Screw|Nut|Ring/.test(n)) return X.screw;
    if (i === 249) return X.mount;
    if (/Mount|Holder|Joint|BeltClamp|PhoneBed/.test(n)) return X.print;
    if (n === 'Bumper' || i === 248) return X.tip;
    if (n === 'Pulley2GT20T') return X.pulley;
    if (i === 100 || i === 110) return X.motor;
    if (i >= 120 && i <= 128) return X.pulley;
    if ([132, 160, 203].includes(i)) return X.rail;
    if ([133, 161, 204].includes(i)) return X.block;
    if (i === 244) return X.coil;
    if (i === 288) return X.pcb;
    if (i === 334) return X.glass;
    if (i === 333 || (i > 288 && i < 311)) return X.dark;
    if (/Bracket/.test(n)) return X.block;
    return X.frame;
  }
  const root = new THREE.Group(); root.rotation.x = -Math.PI / 2; root.position.y = 42; scene.add(root);
  const bridge = new THREE.Group(), head = new THREE.Group(), tipG = new THREE.Group(); bridge.add(head); head.add(tipG); root.add(bridge);
  const parts = [];
  function reg(id, name, obj, parent, material) {
    const p = { id, name, obj, g: groupOf(id), step: stepOf(id), mat: material, home: obj.position.clone(), fast: /Screw|Nut|Ring/.test(name) };
    obj.userData.pick = 'g' + p.g;
    obj.traverse(o => { if (o.isMesh) { o.castShadow = !p.fast; o.receiveShadow = true; o.material = material; } });
    parent.add(obj); parts.push(p); return p;
  }
  for (const [id, name, g, x, y, z] of pack.parts) {
    const m = new THREE.Mesh(pack.geoms[g]); m.position.set(x, y, z);
    reg(id, name, m, id === 248 || id === 246 ? tipG : isHead(id) ? head : isBridge(id) ? bridge : root, matFor(id, name));
  }
  const spin = [];   // motor pulleys turn around their own axis
  for (const [ids, cx, cy] of [[[120, 121, 122], -47.5, 130.5], [[126, 127, 128], 47.5, 130.5]]) {
    const g = new THREE.Group(); g.position.set(cx, cy, 0); root.add(g);
    for (const p of parts.filter(p => ids.includes(p.id))) { p.obj.position.x -= cx; p.obj.position.y -= cy; p.home.copy(p.obj.position); g.add(p.obj); }
    spin.push(g);
  }
  // plunger extension, spring
  { const rod = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 14, 14)); rod.rotation.x = Math.PI / 2; rod.position.set(0, -7.55, 18); reg(246, 'rod', rod, tipG, X.coil);
    const pts = []; for (let k = 0; k <= 150; k++) { const a = k / 150 * Math.PI * 14; pts.push(new THREE.Vector3(Math.cos(a) * 5.7, -7.5 + Math.sin(a) * 5.7, 48.9 + k / 150 * 9.8)); }
    reg(245, 'Spring', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, .32, 5)), head, X.coil); }
  // gooseneck
  { const c = new THREE.CatmullRomCurve3([[130, -25, 20], [130, -25, 70], [122, -25, 120], [96, -25, 158], [58, -25, 173], [26, -25, 173.6]].map(p => new THREE.Vector3(...p)));
    reg(330, 'neck', new THREE.Mesh(new THREE.TubeGeometry(c, 60, 5, 12)), root, X.dark); }
  // belts
  const belts = ['A', 'B'].map(k => {
    const cv = document.createElement('canvas'); cv.width = 32; cv.height = 4; const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, 32, 4); cx.fillStyle = '#55565a'; cx.fillRect(0, 0, 5, 4);
    const tex = new THREE.CanvasTexture(cv); tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace;
    const mat = std(k === 'A' ? 0xff4f1a : 0x2866d6, 0, .6, { map: tex, side: THREE.DoubleSide });
    const N = 260, geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 4 * 3), 3)); geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(N * 4 * 2), 2));
    const idx = []; for (let i = 0; i < N - 1; i++) for (let s = 0; s < 4; s++) { const a = i * 4 + s, b = i * 4 + (s + 1) % 4, c = a + 4, d = b + 4; idx.push(a, c, b, b, c, d); } geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; const p = reg(k === 'A' ? 237 : 243, 'Belt ' + k, mesh, root, mat);
    return { k, tex, geo, mesh, N, z: k === 'A' ? 42.75 : 51.75, p };
  });
  function drawBelt(b, x, y) {
    const { pts, len } = beltPath(b.k, x, y, 15), P = b.geo.attributes.position, U = b.geo.attributes.uv, n = Math.min(b.N, pts.length);
    for (let i = 0; i < n; i++) {
      const p = pts[i], a = pts[Math.max(0, i - 1)], c = pts[Math.min(n - 1, i + 1)]; let nx = -(c[1] - a[1]), ny = c[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx = nx / l * .7; ny = ny / l * .7;
      P.setXYZ(i * 4, p[0] + nx, p[1] + ny, b.z - 3); P.setXYZ(i * 4 + 1, p[0] + nx, p[1] + ny, b.z + 3); P.setXYZ(i * 4 + 2, p[0] - nx, p[1] - ny, b.z + 3); P.setXYZ(i * 4 + 3, p[0] - nx, p[1] - ny, b.z - 3);
      for (let s = 0; s < 4; s++) U.setXY(i * 4 + s, len[i] / 12, s < 2 ? s : 3 - s);
    }
    b.geo.setDrawRange(0, (n - 1) * 24); P.needsUpdate = U.needsUpdate = true; b.geo.computeVertexNormals();
  }
  // cable over the PTFE tube, redrawn with the head
  const cable = new THREE.Mesh(new THREE.BufferGeometry()); const cableP = reg(324, 'Teflon', cable, root, X.dark); cable.frustumCulled = false;
  function drawCable(x, y) {
    const c = new THREE.CatmullRomCurve3([[-65, 176, 40], [-65, 174, 92], [-48 + x * .25, 130 + y * .25, 122], [-14 + x * .8, 62 + y * .8, 112], [x, 18 + y, 84], [x, 16 + y, 58]].map(p => new THREE.Vector3(...p)));
    cable.geometry.dispose(); cable.geometry = new THREE.TubeGeometry(c, 44, 2.5, 8);
  }
  // phone or dummy, with a live 5 x 9 page
  const phone = new THREE.Group(); phone.position.set(PHONE.cx, PHONE.cy, PHONE.z0);
  const cvs = document.createElement('canvas'); cvs.width = 358; cvs.height = 738; const g2 = cvs.getContext('2d');
  const tex = new THREE.CanvasTexture(cvs); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(roundedShape(PHONE.w - 2, PHONE.h - 2, 9), { depth: PHONE.t - 2, bevelEnabled: true, bevelThickness: 1, bevelSize: 1, bevelSegments: 3, curveSegments: 12 })); body.position.z = 1;
  const sg = new THREE.ShapeGeometry(roundedShape(PHONE.w - 3.2, PHONE.h - 3.2, 8.4), 12); { const p = sg.attributes.position, uv = sg.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / PHONE.w + .5, p.getY(i) / PHONE.h + .5); }
  const screen = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x050607, roughness: .2, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1 })); screen.position.z = PHONE.t + .04;
  const bodyM = new THREE.Group(); bodyM.add(body); phone.add(bodyM, screen); root.add(phone);
  const phoneP = reg(401, 'R2', bodyM, phone, std(0x8c8f95, .3, .4)); bodyM.userData.pick = 'g6';
  const liner = new THREE.Mesh((() => { const s = new THREE.Shape(); [[-39.2, -83.3], [30.8, -83.3], [30.8, 11.5], [-14, 11.5], [-14, 60.7], [-39.2, 60.7]].forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); return new THREE.ExtrudeGeometry(s, { depth: .5, bevelEnabled: false }); })()); liner.position.z = -13;
  const linerP = reg(402, 'R3', liner, root, X.pad); const r1P = parts.find(p => p.id === 400);
  const hit = new Set(); let pen = -1;
  function drawScreen() {
    const s = cvs.width / PHONE.w; g2.fillStyle = '#0b0d10'; g2.fillRect(0, 0, cvs.width, cvs.height);
    cells.forEach((c, i) => {
      const x = (c.x - PHONE.cx + PHONE.w / 2) * s, y = (PHONE.h / 2 - (c.y - PHONE.cy)) * s, w = c.w * s - 4, h = c.h * s - 4;
      g2.fillStyle = hit.has(i) ? '#1f9a63' : '#1c2126'; g2.beginPath(); g2.roundRect(x - w / 2, y - h / 2, w, h, 6); g2.fill();
      if (i === pen) { g2.strokeStyle = '#ff6a3d'; g2.lineWidth = 4; g2.stroke(); }
      g2.fillStyle = hit.has(i) ? '#fff' : '#7d858c'; g2.font = '500 17px ui-monospace,Menlo,monospace'; g2.textAlign = 'center'; g2.fillText(String(i + 1).padStart(2, '0'), x, y + 6);
    });
    g2.fillStyle = '#cfd4d8'; g2.font = '600 20px system-ui'; g2.textAlign = 'left'; g2.fillText('REX45', 36, 56); g2.textAlign = 'right'; g2.fillText(`${hit.size} / 45`, cvs.width - 36, 56);
    tex.needsUpdate = true; request();
  }
  // reach rectangle for the travel chapter
  const reach = new THREE.Group(); root.add(reach); reach.visible = false;
  const rect = (x0, y0, x1, y1, z, c) => new THREE.Line(new THREE.BufferGeometry().setFromPoints([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]].map(p => new THREE.Vector3(p[0], p[1], z))), new THREE.LineBasicMaterial({ color: c, depthTest: false, transparent: true }));
  reach.add(rect(LIMITS.x0, LIMITS.y0 - 7.5, LIMITS.x1, LIMITS.y1 - 7.5, -4.6, 0xff4f1a)); const phoneRect = rect(-.5, -.5, .5, .5, -4.6, 0x2866d6); reach.add(phoneRect); reach.traverse(o => { o.renderOrder = 9; });
  function setPhoneRect(cx, cy, w, h) { phoneRect.position.set(cx, cy, 0); phoneRect.scale.set(w, h, 1); request(); }
  setPhoneRect(PHONE.cx, PHONE.cy, PHONE.w, PHONE.h);

  const toWorld = (x, y, z) => new THREE.Vector3(x, z + 42, -y);
  const pos = { x: 0, y: 0 }; let tip = 0;
  function setHead(x, y) {
    x = Math.min(LIMITS.x1, Math.max(LIMITS.x0, x)); y = Math.min(LIMITS.y1, Math.max(LIMITS.y0, y)); pos.x = x; pos.y = y;
    bridge.position.y = y; head.position.x = x; belts.forEach(b => drawBelt(b, x, y));   // path length starts at the clamp, so the tooth marks stay on the belt
    spin[0].rotation.z = -(x + y) * Math.PI / 20; spin[1].rotation.z = -(x - y) * Math.PI / 20;   // clockwise from above is positive in the read-outs
    drawCable(x, y); onHead?.(pos); request();
  }
  const setTip = k => { tip = k; tipG.position.z = -4.75 * k; request(); };
  const moveTo = (x, y, ms) => { const a = { ...pos }; return tween(ms, k => setHead(a.x + (x - a.x) * k, a.y + (y - a.y) * k)); };
  async function tap(down = 70, hold = 0) { await tween(down, setTip2(1)); if (hold) await S.wait(hold); await tween(down, setTip2(0)); }
  const setTip2 = to => { const from = tip; return k => setTip(from + (to - from) * k); };

  // 45 taps, animation speed, not the coil's duty cycle
  let runId = 0;
  async function run45() {
    const id = ++runId; hit.clear(); pen = -1; drawScreen(); setTip(0); run?.reset();
    for (let i = 0; i < 45; i++) {
      pen = i; await moveTo(cells[i].x, cells[i].y + 7.5, i % 5 ? 110 : 190); if (id !== runId) return;
      await tween(55, setTip2(1)); hit.add(i); drawScreen(); run?.step(i + 1); await tween(55, setTip2(0)); if (id !== runId) return;
    }
    pen = -1; drawScreen(); await moveTo(0, 40, 700); if (id === runId) run?.end();
  }
  function stopRun(full) { runId++; if (full) { cells.forEach((_, i) => hit.add(i)); pen = -1; drawScreen(); } setTip(0); }

  // labels
  const T = strings.tags, tags = {};
  const mk = (k, at, txt = T[k]) => tags[k] = tag(txt, { at: toWorld(...at) });
  mk('frame', [-105, -120, 24]); mk('motorA', [-50, 130, 55]); mk('motorB', [50, 130, 60]); mk('yrail', [105, -70, 30]); mk('xbeam', [45, 18, 42]); mk('beltA', [-98, -60, 48]); mk('beltB', [98, -60, 58]);
  mk('stylus', [0, 10, 72]); mk('bed', [40, -70, 0]); mk('board', [0, 186, 72]); mk('camera', [12, -25, 190]);
  mk('r2', [-4, -12, 78]); mk('r3', [30, -60, 52]); mk('r1', [34, -60, 24]); mk('pa12', [55, -80, -14]);
  mk('mL', [-47, -30, -4], '14.55'); mk('mR', [43, -30, -4], '22.95'); mk('mF', [-4, -108, -4], '45.95'); mk('mB', [-4, 66, -4], '5.55');
  const SHOW = { hero: [], parts: [], belts: ['motorA', 'motorB', 'beltA', 'beltB'], s1: ['frame'], s3: ['motorA', 'motorB'], s4: ['yrail', 'xbeam'], s5: ['beltA', 'beltB'], s6: ['stylus'], s7: ['bed'], s8: ['board', 'camera'], s9: ['board'], s10: ['stylus'], stack: ['r2', 'r3', 'r1', 'pa12'], travel: ['mL', 'mR', 'mF', 'mB'], pulse: ['stylus'] };
  const groupTag = { 0: 'frame', 2: 'yrail', 3: 'xbeam', 5: 'stylus', 6: 'bed', 7: 'board', 8: 'camera' };

  let cur = null, sel = -1, ex = 0;
  function paint() {
    const n = /^s(\d+)$/.exec(cur || '')?.[1] | 0;
    for (const p of parts) {
      let vis = true, m = p.mat;
      if (n) { vis = p.step <= Math.min(n, 8); if (n <= 8 ? p.step < n : n === 9 ? !(p.id >= 283 && p.id < 325) && !(p.id >= 100 && p.id < 129) : p.g !== 5 && p.id !== 305) m = faded; if (p.id === 401 || p.id === 402) vis = n >= 7; }
      if (cur === 'belts') { if (![4].includes(p.g) && !(/Pulley|COMPOUND/.test(p.name) && p.id < 237) && p.id !== 100 && p.id !== 110) m = p.g === 0 || p.g === 3 || p.g === 2 ? faded : ghost; if (p.g === 5 || p.g > 5) vis = p.g === 5; }
      if (cur === 'stack') vis = p.g === 6;
      if (cur === 'travel') { vis = p.g !== 8 && p.id !== 324; m = p.g === 2 || p.g === 6 || p.g === 5 || p.g === 3 ? p.mat : faded; }
      if (cur === 'parts' && sel >= 0 && p.g !== sel) m = ghost;
      p.obj.visible = vis; p.obj.traverse(o => { if (o.isMesh) o.material = m; });
    }
    phone.visible = !n || n >= 7; if (cur === 'belts') phone.visible = false;
    screen.visible = cur === 'hero' || cur === 'pulse' || cur === 'travel' || (cur === 'parts' && (sel < 0 || sel === 6));
    reach.visible = cur === 'travel'; gr.theme(); request();
  }
  const lift = {}; // extra offset per part in the current mode
  function place(k = 1) {
    for (const p of parts) {
      const o = OFFSET[p.g]; let dx = o[0] * ex, dy = o[1] * ex, dz = o[2] * ex; if (p.id >= 52 && p.id < 100) { dx = dy = 0; dz = 65 * ex; }
      if (p.id === 401) { dx = 0; dy = 0; dz = 0; }
      const l = lift[p.id]; if (l) dz += l * k;
      p.obj.position.set(p.home.x + dx, p.home.y + dy, p.home.z + dz);
    }
    const base = OFFSET[6]; phone.position.z = PHONE.z0 + base[2] * ex + (lift.phone || 0) * k; request();
  }
  function showTags() { Object.values(tags).forEach(t => t.show(false)); if (cur === 'parts') { if (sel >= 0 && ex < .02) (sel === 4 ? ['beltA', 'beltB'] : sel === 1 ? ['motorA', 'motorB'] : [groupTag[sel]]).forEach(k => tags[k]?.show()); } else (SHOW[cur] || []).forEach(k => tags[k].show()); }
  function frameView(instant) {
    const V = VIEW[cur]; if (!V) return; const cam = S.camera, vf = THREE.MathUtils.degToRad(cam.fov) / 2, hf = Math.atan(Math.tan(vf) * cam.aspect);
    const r = V.r * (1 + (cur === 'parts' ? ex * .28 : 0)), dist = r / Math.sin(Math.min(vf, hf)) * (cam.aspect < 1 ? .9 : .86), c = toWorld(V.c[0], V.c[1], V.c[2] + (cur === 'parts' ? ex * 25 : 0)), d = new THREE.Vector3(...V.d).normalize();
    const p = c.clone().addScaledVector(d, dist);
    if (instant) { cam.position.copy(p); S.controls.target.copy(c); request(); } else S.fly(p.toArray(), c.toArray(), 1000);
  }
  S.onResize = (w, h) => { if (cur === 'hero' && w > 900) S.camera.setViewOffset(w, h, w * .13, 0, w, h); else S.camera.clearViewOffset(); if (cur) frameView(true); };
  let pulseOn = 0;
  async function mode(m) {
    if (m === cur) return; const prev = cur; cur = m; pulseOn++;
    for (const k in lift) delete lift[k]; if (m !== 'parts') ex = 0;
    if (prev === 'hero') stopRun(true);
    if (m === 'hero' || prev === 'hero') { const r = S.slot?.getBoundingClientRect(); if (r) S.onResize(r.width, r.height); }
    if (m !== 'hero') { if (m === 'belts') setHead(belt.x, belt.y); else setHead(0, 0); }
    paint(); showTags(); frameView(prev == null); place();
    const n = /^s(\d+)$/.exec(m)?.[1] | 0;
    if (n && n <= 8) { for (const p of parts) if (p.step === n) lift[p.id] = p.g === 6 ? -60 : 70 + (p.fast ? 40 : 0); if (n === 7) { lift[400] = 30; lift[402] = 50; lift[401] = 0; lift.phone = 70; } place(1); await tween(reduced ? 0 : 1100, k => { if (cur === m) place(1 - k); }); if (cur === m) { for (const k in lift) delete lift[k]; place(); } }
    if (m === 'stack') { lift[400] = 32; lift[402] = 56; lift.phone = 80; await tween(reduced ? 0 : 900, k => { if (cur === m) place(k); }); }
    if (m === 's10' || m === 'pulse') pulses(++pulseOn);
  }
  async function pulses(id) { if (reduced) return; while (id === pulseOn && (cur === 's10' || cur === 'pulse') && S.slot) { await tap(60, 40); await S.wait(900); } }
  const belt = { x: 0, y: 0 };
  S.setPickables([root]); S.onPick = k => { if (cur === 'parts') { api.select(+k.slice(1) === sel ? -1 : +k.slice(1)); api.onSelect?.(sel); } };
  setHead(0, 0); drawScreen();
  const api = {
    attach: S.attach, detach() { S.detach(); pulseOn++; }, mode(m) { const same = m === cur; mode(m); if (same && (m === 's10' || m === 'pulse')) pulses(++pulseOn); },
    run45, stopRun, setHead(x, y) { belt.x = x; belt.y = y; if (cur === 'belts') setHead(x, y); }, setPhoneRect(cx, cy, w, h, m) { setPhoneRect(cx, cy, w, h); ['mL', 'mR', 'mF', 'mB'].forEach((k, i) => tags[k].set(strings.mm ? strings.mm(m[i]) : m[i].toFixed(2))); tags.mL.at.copy(toWorld((LIMITS.x0 + cx - w / 2) / 2, cy, -4)); tags.mR.at.copy(toWorld((LIMITS.x1 + cx + w / 2) / 2, cy, -4)); tags.mF.at.copy(toWorld(cx, (LIMITS.y0 - 7.5 + cy - h / 2) / 2, -4)); tags.mB.at.copy(toWorld(cx, (LIMITS.y1 - 7.5 + cy + h / 2) / 2, -4)); },
    select(g) { sel = g; paint(); showTags(); }, explode(k) { ex = k; place(); showTags(); frameView(true); },
    view(name) { const D = { iso: [.62, .62, .95], top: [0, 1, .001], front: [0, .001, 1], side: [1, .001, 0] }[name]; VIEW.parts.d = D; frameView(false); },
    theme() { gr.theme(); request(); },
  };
  return api;
}
