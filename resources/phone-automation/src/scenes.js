// Two three.js scenes for /guides/phone-automation/: the dual-interface station (run L014) and the SO-101 follower arm.
// Bundled by build-scenes.mjs into public/guides/phone-automation/assets/scenes.js. Units: millimetres, Y up.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const ease = k => k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
export const easeOut = k => 1 - (1 - k) ** 3;
export const lerp = (a, b, k) => a + (b - a) * k;
export const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
export const isDark = () => document.documentElement.dataset.theme === 'dark';
const coarse = matchMedia('(pointer: coarse)').matches;

// ---------- shared stage: renderer, camera, on-demand loop, tags, picking ----------
export function makeStage({ reduced, fov = 30, near = 5, far = 6000 }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.localClippingEnabled = true;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(fov, 1, near, far);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !reduced; controls.dampingFactor = 0.09; controls.enablePan = false;
  controls.rotateSpeed = 0.7; controls.zoomSpeed = 0.8;
  controls.maxPolarAngle = Math.PI * 0.47; controls.minPolarAngle = 0.12;
  controls.touches = { ONE: -1, TWO: THREE.TOUCH.DOLLY_ROTATE };
  canvas.style.touchAction = 'pan-y';
  // wheel only zooms with a pinch (trackpads send ctrlKey) or ctrl/cmd held; otherwise the page scrolls
  canvas.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); }, { capture: true });

  const layer = document.createElement('div');
  layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden';
  const tags = [];
  const tickers = new Set();
  let raf = 0, slot = null, interacting = false, w = 1, h = 1;
  const v = new THREE.Vector3();
  function placeTags() {
    for (const t of tags) {
      if (!t.on) { t.el.hidden = true; continue; }
      if (t.obj) t.obj.getWorldPosition(v); else v.copy(t.at);
      if (t.dy) v.y += t.dy;
      v.project(camera);
      const vis = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
      t.el.hidden = !vis;
      if (vis) { t.el.style.left = `${(v.x + 1) / 2 * w}px`; t.el.style.top = `${(1 - v.y) / 2 * h}px`; }
    }
  }
  function frame(now) {
    raf = 0;
    for (const f of [...tickers]) f(now);
    const moved = controls.update();
    stage.beforeRender?.(now);
    renderer.render(scene, camera);
    placeTags();
    if (tickers.size || moved || interacting) request();
  }
  function request() { if (!raf && slot) raf = requestAnimationFrame(frame); }
  controls.addEventListener('start', () => { interacting = true; request(); });
  controls.addEventListener('end', () => { interacting = false; request(); });
  controls.addEventListener('change', request);
  const ro = new ResizeObserver(() => resize());
  function resize() {
    if (!slot) return;
    const r = slot.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false); camera.aspect = w / h;
    stage.onResize?.(w, h);
    camera.updateProjectionMatrix(); request();
  }
  function tween(ms, fn, e = ease) {
    return new Promise(res => {
      if (reduced || ms <= 0) { fn(1); request(); res(); return; }
      const t0 = performance.now();
      const tick = now => { const k = Math.min(1, (now - t0) / ms); fn(e(k)); if (k >= 1) { tickers.delete(tick); res(); } };
      tickers.add(tick); request();
    });
  }
  const wait = ms => reduced ? Promise.resolve() : tween(ms, () => {});
  // camera moves between poses
  let camAnim = null;
  function fly(pos, target, ms = 1100) {
    const p0 = camera.position.clone(), t0 = controls.target.clone(), p1 = new THREE.Vector3(...pos), t1 = new THREE.Vector3(...target);
    if (camAnim) tickers.delete(camAnim);
    if (reduced) { camera.position.copy(p1); controls.target.copy(t1); request(); return; }
    const start = performance.now();
    camAnim = now => { const k = Math.min(1, (now - start) / ms), e = ease(k); camera.position.lerpVectors(p0, p1, e); controls.target.lerpVectors(t0, t1, e); if (k >= 1) { tickers.delete(camAnim); camAnim = null; } };
    tickers.add(camAnim); request();
  }
  function tag(text, opts = {}) {
    const el = document.createElement('span'); el.className = 'scene-tag' + (opts.cls ? ' ' + opts.cls : ''); el.textContent = text; el.hidden = true;
    layer.appendChild(el); const t = { el, obj: opts.obj, at: opts.at, dy: opts.dy || 0, on: false, set(x) { el.textContent = x; return t; }, show(b = true) { t.on = b; request(); return t; } };
    tags.push(t); return t;
  }
  // pointer picking: hover and click without drag
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let pickables = [], down = null, hovered = null;
  function hit(e) {
    const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hs = ray.intersectObjects(pickables, true);
    for (const x of hs) { let o = x.object; while (o && !o.userData.pick) o = o.parent; if (o?.visible !== false && o) return o; }
    return null;
  }
  canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  canvas.addEventListener('pointerup', e => {
    if (!down) return; const d = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
    if (d < 6) { const o = hit(e); if (o) stage.onPick?.(o.userData.pick, o); }
  });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || down) return;
    const o = hit(e), k = o?.userData.pick || null;
    if (k !== hovered) { hovered = k; canvas.style.cursor = k ? 'pointer' : ''; stage.onHover?.(k); }
  });
  canvas.addEventListener('pointerleave', () => { if (hovered) { hovered = null; canvas.style.cursor = ''; stage.onHover?.(null); } });
  const stage = {
    renderer, scene, camera, controls, canvas, layer, tickers, request, tween, wait, fly, tag,
    setPickables(list) { pickables = list; },
    attach(el) {
      if (slot === el) return;
      slot = el; el.appendChild(canvas); el.appendChild(layer);
      (el.closest('.hero, .dock-sticky, .ch-slot') || el).classList.add('has-3d');
      ro.disconnect(); ro.observe(el); resize(); request();
    },
    detach() { if (raf) cancelAnimationFrame(raf); raf = 0; ro.disconnect(); slot = null; },
    get slot() { return slot; },
  };
  return stage;
}

// ---------- materials ----------
export function mats() {
  const std = (color, metalness, roughness, extra = {}) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  return {
    alu: std(0xcfcdc6, 0.55, 0.36),
    aluDark: std(0x8e8d88, 0.6, 0.42),
    anod: std(0x2d2f33, 0.45, 0.48),
    rubber: std(0x1a1b1d, 0, 0.92),
    frame: std(0x55575c, 0.75, 0.3),
    steel: std(0xc8c8c4, 0.9, 0.22),
    pla: std(0xf0eee8, 0, 0.62),
    servo: std(0x1e1f22, 0.1, 0.55),
    accent: std(0xff4f1a, 0.1, 0.45),
    blocked: std(0xe3a92d, 0.1, 0.45),
  };
}
const accentColor = new THREE.Color(0xff4f1a), blockedColor = new THREE.Color(0xe3a92d);

export function roundedShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s;
}
export const box = (w, h, d, m, r = 1.2) => { const g = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)); const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
export const cyl = (r, h, m, seg = 28) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); o.castShadow = true; o.receiveShadow = true; return o; };
// 20 x 20 aluminium profile with a groove look (two boxes)
function profile(len, axis, m) {
  const g = new THREE.Group();
  const dims = { x: [len, 20, 20], y: [20, len, 20], z: [20, 20, len] }[axis];
  g.add(box(...dims, m, 1.5));
  return g;
}

// ground: fading millimetre grid and a shadow catcher
export function ground(scene, size = [1400, 800], center = [0, 0]) {
  const g = new THREE.Group();
  const pos = [], col = [];
  const [W, D] = size, [cx, cz] = center, step = 20;
  for (let x = -W / 2; x <= W / 2; x += step) for (const z of [-D / 2, D / 2]) { pos.push(cx + x, 0, cz + z); }
  for (let z = -D / 2; z <= D / 2; z += step) for (const x of [-W / 2, W / 2]) { pos.push(cx + x, 0, cz + z); }
  // split each line into short segments so alpha can fade towards the edge
  const P = [], C = [];
  const seg = (a, b, major) => { const n = 24; for (let i = 0; i < n; i++) { const p = a.clone().lerp(b, i / n), q = a.clone().lerp(b, (i + 1) / n); for (const r of [p, q]) { P.push(r.x, 0.02, r.z); const dx = (r.x - cx) / (W / 2), dz = (r.z - cz) / (D / 2); const fade = Math.max(0, 1 - Math.hypot(dx * 0.95, dz * 0.95) ** 2.2); C.push(1, 1, 1, fade * (major ? 0.55 : 0.22)); } } };
  for (let x = -W / 2; x <= W / 2 + 0.1; x += step) seg(new THREE.Vector3(cx + x, 0, cz - D / 2), new THREE.Vector3(cx + x, 0, cz + D / 2), Math.round(x) % 100 === 0);
  for (let z = -D / 2; z <= D / 2 + 0.1; z += step) seg(new THREE.Vector3(cx - W / 2, 0, cz + z), new THREE.Vector3(cx + W / 2, 0, cz + z), Math.round(z) % 100 === 0);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 4));
  const lm = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, color: 0x141517 });
  const lines = new THREE.LineSegments(geo, lm); g.add(lines);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.4, D * 1.6), new THREE.ShadowMaterial({ opacity: 0.16 }));
  sh.rotation.x = -Math.PI / 2; sh.position.set(cx, 0, cz); sh.receiveShadow = true; g.add(sh);
  scene.add(g);
  return { theme() { const d = isDark(); lm.color.set(d ? 0xecebe6 : 0x141517); sh.material.opacity = d ? 0.42 : 0.16; } };
}
export function lights(scene, box3) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9a948a, 1.1));
  const d = new THREE.DirectionalLight(0xffffff, 2.2);
  d.position.set(-260, 700, 420); d.castShadow = true; d.shadow.mapSize.set(2048, 2048);
  const c = d.shadow.camera; [c.left, c.right, c.top, c.bottom] = box3; c.near = 100; c.far = 2000; d.shadow.bias = -0.0004; d.shadow.normalBias = 0.6; d.shadow.radius = 4;
  d.target.position.set(-120, 0, 0); scene.add(d, d.target);
  return d;
}

// ================= station =================
export function createStation({ strings, run, reduced }) {
  const S = makeStage({ reduced, fov: 28 });
  const { scene, tween, wait, request, tag } = S;
  const M = mats();
  const gr = ground(scene, [1500, 820], [-160, 0]);
  lights(scene, [-900, 600, 520, -520]);
  const L = 160.7, Wd = 77.6, T = 7.8, SEAT_Y = 5;
  const mod = {};
  const pickable = (o, k) => { o.userData.pick = k; return o; };

  // ---- phone with live screen ----
  const scr = document.createElement('canvas'); scr.width = 360; scr.height = 746;
  const sx = scr.getContext('2d');
  const scrTex = new THREE.CanvasTexture(scr); scrTex.colorSpace = THREE.SRGBColorSpace; scrTex.anisotropy = 4;
  const phone = new THREE.Group();
  {
    const body = new THREE.ExtrudeGeometry(roundedShape(L - 2.4, Wd - 2.4, 10.6), { depth: T - 2.4, bevelEnabled: true, bevelThickness: 1.2, bevelSize: 1.2, bevelSegments: 3, curveSegments: 12 });
    body.rotateX(-Math.PI / 2); body.translate(0, 1.2, 0);
    const bm = new THREE.Mesh(body, M.frame); bm.castShadow = true; bm.receiveShadow = true; phone.add(bm);
    const sg = new THREE.ShapeGeometry(roundedShape(L - 4.4, Wd - 4.4, 9.4), 14); sg.rotateX(-Math.PI / 2);
    const p = sg.attributes.position, uv = sg.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, ((Wd - 4.4) / 2 - p.getZ(i)) / (Wd - 4.4), ((L - 4.4) / 2 - p.getX(i)) / (L - 4.4));
    const screen = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.12, metalness: 0, emissive: 0xffffff, emissiveMap: scrTex, emissiveIntensity: 1 }));
    screen.position.y = T + 0.04; phone.add(screen); phone.userData.screen = screen;
    const port = box(1.6, 3.2, 9.2, M.rubber, 1.2); port.position.set(L / 2 - 0.5, T / 2, 0); port.castShadow = false; phone.add(port);
    const btn = box(12, 2.6, 1.6, M.frame, 0.6); btn.position.set(-30, T / 2, -Wd / 2 - 0.3); phone.add(btn); phone.userData.button = btn;
  }
  phone.traverse(o => { if (o.isMesh) o.userData.pickPart = 'phone'; });
  pickable(phone, 'phone');
  scene.add(phone);

  // ---- seat ----
  const seat = new THREE.Group();
  { const base = box(196, SEAT_Y, 112, M.alu, 1); base.position.y = SEAT_Y / 2; seat.add(base);
    const stop = box(8, 12, 64, M.anod, 1); stop.position.set(-L / 2 - 4.5, SEAT_Y + 6, 0); seat.add(stop);
    for (const x of [-48, 42]) { const pin = cyl(3, 11, M.anod, 20); pin.position.set(x, SEAT_Y + 5.5, Wd / 2 + 3.2); seat.add(pin); }
    for (const [x, z] of [[-92, -50], [92, -50], [-92, 50], [92, 50]]) { const s = cyl(2.2, 0.6, M.steel, 12); s.position.set(x, SEAT_Y + 0.3, z); seat.add(s); } }
  pickable(seat, 'seat'); scene.add(seat);

  // ---- plug slide on +X ----
  const plug = new THREE.Group();
  const carriage = new THREE.Group();
  { const rail = box(150, 6, 22, M.anod, 1); rail.position.set(170, 3, 0); plug.add(rail);
    const blk = box(34, 12, 30, M.aluDark, 1.5); blk.position.set(17 + 14, 6 + 6, 0); carriage.add(blk); mod.plugAccent = blk;
    const body = box(20, 6.6, 11, M.rubber, 2.2); body.position.set(10, SEAT_Y + T / 2, 0); carriage.add(body);
    const tip = box(8.5, 2.5, 8.3, M.steel, 1.1); tip.position.set(-4.25, SEAT_Y + T / 2, 0); carriage.add(tip);
    const arm = box(8, SEAT_Y + T / 2 - 12, 8, M.aluDark, 1); arm.position.set(24, (12 + SEAT_Y + T / 2) / 2 + 3, 0); carriage.add(arm);
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(20, SEAT_Y + T / 2, 0), new THREE.Vector3(55, SEAT_Y + T / 2 + 2, 4), new THREE.Vector3(80, 30, 30), new THREE.Vector3(70, 2.5, 90), new THREE.Vector3(40, 2.5, 150)]);
    const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 1.8, 10), M.rubber); cable.castShadow = true; carriage.add(cable);
    plug.add(carriage); }
  const PLUG_OUT = L / 2 + 22, PLUG_IN = L / 2 - 6.5;
  carriage.position.x = PLUG_OUT;
  pickable(plug, 'plug'); scene.add(plug);

  // ---- side pusher on -Z ----
  const pusher = new THREE.Group(), rod = new THREE.Group();
  { const house = box(30, 22, 40, M.aluDark, 2); house.position.set(-30, 11, -Wd / 2 - 44); pusher.add(house); mod.pusherAccent = house;
    const r = cyl(3, 18, M.steel, 16); r.rotation.x = Math.PI / 2; r.position.set(0, 0, 9); rod.add(r);
    const pad = cyl(5.5, 3, M.rubber, 20); pad.rotation.x = Math.PI / 2; pad.position.set(0, 0, 19.5); rod.add(pad);
    rod.position.set(-30, SEAT_Y + T / 2, -Wd / 2 - 24); pusher.add(rod);
    const foot = box(44, 3, 56, M.anod, 1); foot.position.set(-30, 1.5, -Wd / 2 - 44); pusher.add(foot); }
  const ROD_OUT = -Wd / 2 - 27.5, ROD_IN = -Wd / 2 - 21.6;
  rod.position.z = ROD_OUT;
  pickable(pusher, 'pusher'); scene.add(pusher);

  // ---- stylus XYZ gantry, back beam along X ----
  const gantry = new THREE.Group(), gx = new THREE.Group(), gz = new THREE.Group(), gy = new THREE.Group();
  { for (const x of [-120, 120]) { const c = profile(120, 'y', M.alu); c.position.set(x, 60, -96); gantry.add(c); }
    const beam = profile(262, 'x', M.alu); beam.position.set(0, 130, -96); gantry.add(beam);
    const car = box(36, 26, 26, M.aluDark, 2); car.position.set(0, 130, -96 + 22); gx.add(car); mod.stylusAccent = car;
    const arm = profile(150, 'z', M.alu); arm.scale.set(0.7, 0.7, 1); arm.position.set(0, 118, -20); gx.add(arm);
    const zc = box(24, 24, 22, M.aluDark, 2); zc.position.set(0, 118 - 16, 0); gz.add(zc);
    const st = cyl(3.2, 86, M.anod, 16); st.position.set(0, 45, 0); gy.add(st);
    const tipc = cyl(4.2, 6, M.rubber, 16); tipc.position.set(0, 2.5, 0); gy.add(tipc);
    gz.add(gy); gx.add(gz); gantry.add(gx); }
  const STY_UP = SEAT_Y + T + 24, STY_DOWN = SEAT_Y + T + 0.3;
  gx.position.x = 118; gz.position.z = -40; gy.position.y = STY_UP - 0; // gy origin = tip bottom
  gy.position.y = STY_UP;
  pickable(gantry, 'stylus'); scene.add(gantry);

  // ---- top camera ----
  const cam = new THREE.Group();
  { const post = profile(300, 'y', M.alu); post.position.set(-150, 150, -110); cam.add(post);
    const arm = profile(160, 'x', M.alu); arm.position.set(-80, 290, -110); cam.add(arm);
    const arm2 = profile(110, 'z', M.alu); arm2.scale.set(0.7, 0.7, 1); arm2.position.set(-6, 290, -62); cam.add(arm2);
    const bodyc = box(34, 30, 34, M.anod, 3); bodyc.position.set(-6, 268, -8); cam.add(bodyc); mod.camAccent = bodyc;
    const lens = cyl(10, 14, M.rubber, 28); lens.position.set(-6, 246, -8); cam.add(lens);
    const glass = new THREE.Mesh(new THREE.CircleGeometry(7, 28), new THREE.MeshStandardMaterial({ color: 0x0c1830, roughness: 0.05, metalness: 0.2, emissive: 0x000000 }));
    glass.rotation.x = Math.PI / 2; glass.position.set(-6, 238.9, -8); cam.add(glass); mod.lens = glass; }
  pickable(cam, 'camera'); scene.add(cam);
  // camera field of view lines
  const fovLines = (() => {
    const o = new THREE.Vector3(-6, 239, -8), c = [[-L / 2 - 8, -Wd / 2 - 8], [L / 2 + 8, -Wd / 2 - 8], [L / 2 + 8, Wd / 2 + 8], [-L / 2 - 8, Wd / 2 + 8]].map(([x, z]) => new THREE.Vector3(x, SEAT_Y + T + 0.5, z));
    const P = []; c.forEach((p, i) => { P.push(o, p, p, c[(i + 1) % 4]); });
    const g = new THREE.BufferGeometry().setFromPoints(P);
    const l = new THREE.LineSegments(g, new THREE.LineDashedMaterial({ color: 0xff4f1a, dashSize: 4, gapSize: 3, transparent: true, opacity: 0 }));
    l.computeLineDistances(); scene.add(l); return l;
  })();
  // inspection box around the port
  const portBox = (() => { const g = new THREE.EdgesGeometry(new THREE.BoxGeometry(14, 12, 22)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xff4f1a, transparent: true, opacity: 0 })); l.position.set(L / 2, SEAT_Y + T / 2, 0); scene.add(l); return l; })();

  // ---- tray of four pockets on -X, rows A/B (z), columns 1/2 (x) ----
  const tray = new THREE.Group();
  const TRAY_X = -420, POCKET = { A1: [-88, -52], A2: [88, -52], B1: [-88, 52], B2: [88, 52] };
  { const base = box(370, 8, 214, M.anod, 2); base.position.set(TRAY_X, 4, 0); tray.add(base);
    for (const [x, z] of Object.values(POCKET)) { const p = box(L + 6, 1, Wd + 6, M.aluDark, 0.4); p.position.set(TRAY_X + x, 8.3, z); tray.add(p); } }
  pickable(tray, 'tray'); scene.add(tray);
  const others = ['A1', 'A2', 'B1'].map(k => { const ph = new THREE.Group(); ph.add(phone.children[0].clone()); const s = new THREE.Mesh(phone.userData.screen.geometry, new THREE.MeshStandardMaterial({ color: 0x07080a, roughness: 0.12 })); s.position.y = T + 0.04; ph.add(s); ph.position.set(TRAY_X + POCKET[k][0], 8.8, POCKET[k][1]); pickable(ph, 'tray'); scene.add(ph); return ph; });

  // ---- pick axis: overhead beam from tray to seat ----
  const picker = new THREE.Group(), head = new THREE.Group(), zrod = new THREE.Group();
  const BEAM_Y = 200, HEAD_UP = 60;
  { for (const x of [-640, 60]) { const c = profile(BEAM_Y + 10, 'y', M.alu); c.position.set(x, (BEAM_Y + 10) / 2, -150); picker.add(c); const a = profile(150, 'z', M.alu); a.position.set(x, BEAM_Y, -85); picker.add(a); }
    const beam = profile(720, 'x', M.alu); beam.scale.set(1, 0.75, 0.75); beam.position.set(-290, BEAM_Y, 0); picker.add(beam);
    const car = box(44, 30, 34, M.aluDark, 2); car.position.set(0, BEAM_Y - 22, 0); head.add(car); mod.pickAccent = car;
    const rodm = cyl(3.5, 125, M.steel, 16); rodm.position.set(0, 66, 0); zrod.add(rodm);
    const plate = box(54, 5, 30, M.anod, 1.5); plate.position.set(0, 2.5 + 6, 0); zrod.add(plate);
    for (const dx of [-18, 18]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 4, 6, 20), M.rubber); cup.position.set(dx, 3, 0); cup.castShadow = true; zrod.add(cup); }
    head.add(zrod); picker.add(head); }
  const headX = x => { head.position.x = x; }, rodY = y => { zrod.position.y = y; };
  head.position.x = TRAY_X + POCKET.B2[0]; zrod.position.y = HEAD_UP;
  pickable(picker, 'tray'); scene.add(picker);

  // ---- tags ----
  const P = strings.parts, sc = strings.scene;
  const tg = {
    phone: tag(P.phone, { obj: phone, dy: 14 }), seat: tag(P.seat, { at: new THREE.Vector3(-L / 2 - 4, 24, 0) }),
    plug: tag(P.plug, { obj: carriage, dy: 30 }), pusher: tag(P.pusher, { at: new THREE.Vector3(-30, 36, -Wd / 2 - 44) }),
    stylus: tag(P.stylus, { obj: gz, dy: 128 }), camera: tag(P.camera, { at: new THREE.Vector3(-6, 292, -8) }), tray: tag(P.tray, { at: new THREE.Vector3(TRAY_X, 30, 0) }),
    status: tag('', { obj: phone, dy: 40, cls: 'st' }),
  };
  tg.status.el.style.background = 'var(--blocked)';
  S.setPickables([phone, seat, plug, pusher, gantry, cam, tray, picker, ...others]);

  // ---- screen states ----
  const touched = new Set(), DEAD = new Set([31, 32]);
  let screenState = 'off', screenT = 0;
  function rr(x, y, w, h, r) { sx.beginPath(); sx.roundRect(x, y, w, h, r); }
  function drawScreen(st = screenState) {
    screenState = st; const W = scr.width, H = scr.height;
    sx.fillStyle = '#000'; sx.fillRect(0, 0, W, H);
    const font = (s, wgt = 500) => `${wgt} ${s}px -apple-system, "PingFang SC", "Noto Sans SC", "Segoe UI", Roboto, sans-serif`;
    if (st === 'logo') { sx.strokeStyle = '#fff'; sx.lineWidth = 9; sx.beginPath(); sx.arc(W / 2, H / 2, 34, 0, 7); sx.stroke(); sx.fillStyle = '#fff'; sx.beginPath(); sx.arc(W / 2, H / 2, 12, 0, 7); sx.fill(); }
    if (st === 'home' || st === 'trust') {
      const g = sx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#26364f'); g.addColorStop(1, '#141a26'); sx.fillStyle = g; sx.fillRect(0, 0, W, H);
      sx.fillStyle = 'rgba(255,255,255,.9)'; sx.font = font(28, 600); sx.textAlign = 'center'; sx.fillText('09:41', W / 2, 92);
      const cols = ['#3c6e91', '#5b8c5a', '#a46a3c', '#7a5b9a', '#3f7f7a', '#94544f', '#6a7d8f', '#8f7f3c'];
      for (let i = 0; i < 16; i++) { const c = i % 4, r = Math.floor(i / 4); sx.fillStyle = cols[(i * 3) % cols.length]; rr(34 + c * 78, 170 + r * 96, 58, 58, 15); sx.fill(); }
    }
    if (st === 'trust') {
      sx.fillStyle = 'rgba(0,0,0,.5)'; sx.fillRect(0, 0, W, H);
      sx.fillStyle = 'rgba(242,242,247,.97)'; rr(40, 270, W - 80, 196, 22); sx.fill();
      sx.fillStyle = '#111'; sx.font = font(25, 650); sx.textAlign = 'center'; sx.fillText(sc.trust, W / 2, 330);
      sx.fillStyle = 'rgba(60,60,67,.29)'; sx.fillRect(40, 380, W - 80, 1.5); sx.fillRect(W / 2, 380, 1.5, 86);
      sx.fillStyle = '#0a64d6'; sx.font = font(23, 500); sx.fillText(sc.trustNo, W / 2 - (W - 80) / 4, 430); sx.font = font(23, 650); sx.fillText(sc.trustYes, W / 2 + (W - 80) / 4, 430);
    }
    if (st === 'charge') {
      sx.strokeStyle = 'rgba(255,255,255,.85)'; sx.lineWidth = 6; rr(W / 2 - 70, H / 2 - 34, 130, 68, 14); sx.stroke(); sx.fillStyle = 'rgba(255,255,255,.85)'; rr(W / 2 + 64, H / 2 - 13, 10, 26, 4); sx.fill();
      sx.fillStyle = '#34c759'; rr(W / 2 - 62, H / 2 - 26, 46 + 68 * Math.min(1, screenT), 52, 8); sx.fill();
      sx.fillStyle = '#fff'; sx.beginPath(); sx.moveTo(W / 2 + 6, H / 2 - 40); sx.lineTo(W / 2 - 18, H / 2 + 6); sx.lineTo(W / 2 - 2, H / 2 + 6); sx.lineTo(W / 2 - 8, H / 2 + 40); sx.lineTo(W / 2 + 18, H / 2 - 6); sx.lineTo(W / 2 + 2, H / 2 - 6); sx.closePath(); sx.fill();
    }
    if (st === 'grid') {
      const C = 5, R = 9, cw = W / C, ch = H / R;
      for (const i of touched) { const x = (i % C) * cw, y = Math.floor(i / C) * ch; sx.fillStyle = DEAD.has(i) ? 'rgba(255,90,70,.4)' : 'rgba(52,199,89,.55)'; sx.fillRect(x + 2, y + 2, cw - 4, ch - 4);
        if (DEAD.has(i)) { sx.strokeStyle = '#ff6b5b'; sx.lineWidth = 4; sx.beginPath(); sx.moveTo(x + 14, y + 14); sx.lineTo(x + cw - 14, y + ch - 14); sx.moveTo(x + cw - 14, y + 14); sx.lineTo(x + 14, y + ch - 14); sx.stroke(); } }
      sx.strokeStyle = 'rgba(255,255,255,.22)'; sx.lineWidth = 2;
      for (let c = 1; c < C; c++) { sx.beginPath(); sx.moveTo(c * cw, 0); sx.lineTo(c * cw, H); sx.stroke(); }
      for (let r = 1; r < R; r++) { sx.beginPath(); sx.moveTo(0, r * ch); sx.lineTo(W, r * ch); sx.stroke(); }
    }
    scrTex.needsUpdate = true; request();
  }
  drawScreen('off');

  // ---- highlight ----
  const accents = { pick: [mod.pickAccent], plug: [mod.plugAccent], button: [mod.pusherAccent], touch: [mod.stylusAccent], camera: [mod.camAccent] };
  const baseMat = new Map(); Object.values(accents).flat().forEach(m => baseMat.set(m, m.material));
  function highlight(k, mat = M.accent) { for (const [m, b] of baseMat) m.material = b; for (const m of accents[k] || []) m.material = mat; request(); }
  const partOf = { tray: 'pick', plug: 'plug', pusher: 'button', stylus: 'touch', camera: 'camera', phone: 'camera', seat: 'pick' };
  const tagOf = { pick: 'tray', plug: 'plug', button: 'pusher', touch: 'stylus', camera: 'camera' };

  // ---- motions ----
  let busy = null, phoneIn = 'tray';
  const lock = fn => { if (busy) return busy; busy = fn().finally(() => { busy = null; }); return busy; };
  function placePhone(where) {
    phoneIn = where;
    if (where === 'tray') phone.position.set(TRAY_X + POCKET.B2[0], 8.8, POCKET.B2[1]); else phone.position.set(0, SEAT_Y, 0);
    request();
  }
  placePhone('tray');
  const PH_TOP = 8.8 + T; // phone top in the tray
  async function moveHead(x, ms) { const x0 = head.position.x; await tween(ms ?? Math.max(350, Math.abs(x - x0) * 1.6), k => headX(lerp(x0, x, k))); }
  async function cupTo(yTop, ms = 520) { const y0 = zrod.position.y; await tween(ms, k => rodY(lerp(y0, yTop, k))); }
  // zrod.position.y is the height of the cup bottom above the bench
  async function pick() {
    if (phoneIn === 'seat') return putBack();
    highlight('pick'); await parkStylus(); await retractPlug();
    const from = TRAY_X + POCKET.B2[0];
    await moveHead(from); await cupTo(PH_TOP, 600);
    await wait(160);
    const carry = () => { phone.position.x = head.position.x; phone.position.y = zrod.position.y - T; };
    const tick = () => carry(); S.tickers.add(tick);
    await cupTo(HEAD_UP + 40, 600);
    phone.position.z = POCKET.B2[1];
    const z0 = phone.position.z;
    await tween(1300, k => { headX(lerp(from, 0, k)); phone.position.z = lerp(z0, 0, k); });
    await cupTo(SEAT_Y + T, 700);
    S.tickers.delete(tick); placePhone('seat');
    await wait(160); await cupTo(HEAD_UP, 500);
    await moveHead(TRAY_X + POCKET.B2[0], 900);
  }
  async function putBack() {
    highlight('pick'); await parkStylus(); await retractPlug();
    await moveHead(0); await cupTo(SEAT_Y + T, 520); await wait(140);
    const tick = () => { phone.position.x = head.position.x; phone.position.y = zrod.position.y - T; }; S.tickers.add(tick);
    await cupTo(HEAD_UP + 40, 600);
    const to = TRAY_X + POCKET.B2[0];
    await tween(1300, k => { headX(lerp(0, to, k)); phone.position.z = lerp(0, POCKET.B2[1], k); });
    await cupTo(PH_TOP, 700); S.tickers.delete(tick); placePhone('tray'); drawScreen('off');
    await cupTo(HEAD_UP, 500);
  }
  async function ensureSeated() { if (phoneIn !== 'seat') { placePhone('seat'); head.position.x = TRAY_X + POCKET.B2[0]; zrod.position.y = HEAD_UP; } }
  async function insertPlug() {
    highlight('plug'); await ensureSeated();
    const x0 = carriage.position.x;
    await tween(600, k => { carriage.position.x = lerp(x0, PLUG_IN + 9, k); });
    await tween(700, k => { carriage.position.x = lerp(PLUG_IN + 9, PLUG_IN, k); }, easeOut);
  }
  async function retractPlug() { const x0 = carriage.position.x; if (x0 >= PLUG_OUT - 0.1) return; await tween(700, k => { carriage.position.x = lerp(x0, PLUG_OUT, k); }); }
  async function capture() {
    highlight('camera'); await ensureSeated();
    await tween(240, k => { fovLines.material.opacity = k * 0.9; portBox.material.opacity = k; });
    mod.lens.material.emissive.setRGB(1, 1, 1); request(); await wait(90); mod.lens.material.emissive.setRGB(0, 0, 0); request();
    await wait(900);
    await tween(400, k => { fovLines.material.opacity = (1 - k) * 0.9; portBox.material.opacity = 1 - k; });
  }
  async function press() {
    highlight('button'); await ensureSeated(); await retractPlug();
    drawScreen('off');
    await tween(300, k => { rod.position.z = lerp(ROD_OUT, ROD_IN, k); });
    await wait(900); drawScreen('logo');
    await wait(500);
    await tween(300, k => { rod.position.z = lerp(ROD_IN, ROD_OUT, k); });
    await wait(1100); drawScreen('home');
  }
  async function parkStylus() { if (gy.position.y < STY_UP - 0.1) await tween(250, k => { gy.position.y = lerp(STY_DOWN, STY_UP, k); }); if (Math.abs(gx.position.x - 118) > 1) { const x0 = gx.position.x, z0 = gz.position.z; await tween(600, k => { gx.position.x = lerp(x0, 118, k); gz.position.z = lerp(z0, -40, k); }); } }
  const cellWorld = i => { const c = i % 5, r = Math.floor(i / 5); const sl = L - 4.4, sw = Wd - 4.4; return [-sl / 2 + (r + 0.5) / 9 * sl, sw / 2 - (c + 0.5) / 5 * sw]; };
  async function touchRun() {
    highlight('touch'); await ensureSeated();
    touched.clear(); drawScreen('grid');
    const path = []; for (let r = 0; r < 9; r++) { const cs = [0, 1, 2, 3, 4]; if (r % 2) cs.reverse(); cs.forEach(c => path.push(r * 5 + c)); }
    const [x0, z0] = cellWorld(path[0]); const gx0 = gx.position.x, gz0 = gz.position.z;
    await tween(700, k => { gx.position.x = lerp(gx0, x0, k); gz.position.z = lerp(gz0, z0, k); });
    await tween(220, k => { gy.position.y = lerp(STY_UP, STY_DOWN, k); });
    for (let i = 0; i < path.length; i++) {
      touched.add(path[i]); drawScreen('grid');
      if (i + 1 < path.length) { const [ax, az] = cellWorld(path[i]), [bx, bz] = cellWorld(path[i + 1]); await tween(reduced ? 0 : 95, k => { gx.position.x = lerp(ax, bx, k); gz.position.z = lerp(az, bz, k); }, k => k); }
    }
    await tween(220, k => { gy.position.y = lerp(STY_DOWN, STY_UP, k); });
    await wait(300);
    const [ex, ez] = [gx.position.x, gz.position.z];
    await tween(800, k => { gx.position.x = lerp(ex, 118, k); gz.position.z = lerp(ez, -40, k); });
  }

  // ---- run L014: the hero story ----
  let ranOnce = false;
  function reset() {
    S.tickers.clear(); busy = null;
    placePhone('tray'); carriage.position.x = PLUG_OUT; rod.position.z = ROD_OUT; gy.position.y = STY_UP; gx.position.x = 118; gz.position.z = -40;
    head.position.x = TRAY_X + POCKET.B2[0]; zrod.position.y = HEAD_UP; fovLines.material.opacity = 0; portBox.material.opacity = 0; touched.clear();
    drawScreen('off'); highlight(null); tg.status.show(false); run?.reset();
  }
  async function runL014() {
    if (busy) return;
    reset(); ranOnce = true;
    await lock(async () => {
      await wait(500);
      await pick(); run?.step('pick');
      await capture(); run?.step('seat');
      await insertPlug(); run?.step('connect');
      screenT = 0; drawScreen('charge'); await tween(900, k => { screenT = k; drawScreen('charge'); }); run?.step('power');
      await wait(400); drawScreen('home'); await wait(500); drawScreen('trust');
      tg.status.set(`data BLOCKED · ${sc.trust}`).show(); run?.step('data'); highlight('plug', M.blocked);
      await wait(1500);
      highlight('touch', M.blocked); tg.status.set('touch BLOCKED'); run?.step('touch'); await wait(1300);
      highlight('plug'); await retractPlug(); run?.step('release');
      tg.status.set(sc.partial); highlight(null); run?.end();
    });
  }

  // ---- modes and camera poses ----
  const POSES = {
    hero: [[350, 590, 950], [-150, 40, -10]],
    overview: [[300, 720, 1080], [-215, 60, 0]],
    pick: [[-80, 700, 980], [-230, 70, 0]],
    plug: [[360, 240, 430], [70, 14, 0]],
    button: [[-280, 170, 360], [-30, 14, -40]],
    touch: [[110, 560, 470], [0, 40, -10]],
    camera: [[300, 520, 780], [-10, 120, -20]],
  };
  const narrow = () => S.camera.aspect < 0.9;
  let cur = null, autoDone = new Set();
  S.onResize = () => { if (cur) pose(cur, true); };
  function pose(m, instant) {
    let [p, t] = POSES[m] || POSES.overview;
    const wide = !narrow() && S.slot?.classList.contains('hero-slot') && S.slot.clientWidth > 900;
    if (m === 'hero' && !wide) [p, t] = POSES.overview;
    if (m === 'hero' && wide) { const w = S.slot.clientWidth, h = S.slot.clientHeight; S.camera.setViewOffset(w, h, w * 0.12, -h * 0.04, w, h); } else S.camera.clearViewOffset();
    { const a = S.camera.aspect, k = a < 1.25 ? (1.25 / a) ** 0.6 : 1; if (k !== 1) p = p.map((v, i) => t[i] + (v - t[i]) * k); }
    if (instant) { S.camera.position.set(...p); S.controls.target.set(...t); request(); } else S.fly(p, t);
  }
  pose('hero', true);
  const actions = { pick, plug: () => carriage.position.x < PLUG_OUT - 1 ? (highlight('plug'), retractPlug()) : insertPlug(), button: press, touch: touchRun, camera: capture };
  function mode(m) {
    if (m === cur) return; const prev = cur; cur = m;
    pose(m, prev == null);
    for (const k of Object.keys(tagOf)) tg[tagOf[k]].show(false);
    if (m === 'hero') { highlight(null); if (!ranOnce) setTimeout(() => { if (cur === 'hero' || cur === 'overview') runL014(); }, 700); return; }
    tg.status.show(false);
    if (tagOf[m]) { tg[tagOf[m]].show(true); highlight(m); } else highlight(null);
    if (actions[m] && !autoDone.has(m)) { autoDone.add(m); const go = () => { if (cur !== m) return; if (busy) busy.then(() => setTimeout(go, 300)); else lock(actions[m]); }; setTimeout(go, reduced ? 0 : 1150); }
  }
  S.onPick = k => { const a = partOf[k]; if (!a) return; const t = tagOf[a]; Object.values(tagOf).forEach(x => tg[x].show(x === t)); lock(actions[a]); };
  S.onHover = k => { const a = partOf[k]; for (const x of Object.values(tagOf)) tg[x].show(x === tagOf[a] || (tagOf[cur] === x && !k)); };

  return {
    attach: S.attach, detach: S.detach, mode, runL014,
    theme() { gr.theme(); request(); },
  };
}

// ================= SO-101 arm =================
export function createArm({ strings, base, v, reduced, names = {} }) {
  const S = makeStage({ reduced, fov: 30, near: 2 });
  const { scene, request, tween, tag } = S;
  const M = mats();
  const gr = ground(scene, [700, 600], [0, 0]);
  lights(scene, [-400, 400, 400, -400]);
  const root = new THREE.Group(); root.rotation.x = -Math.PI / 2; root.scale.setScalar(1000); scene.add(root);
  const plateRoot = new THREE.Group(); plateRoot.rotation.x = -Math.PI / 2; plateRoot.visible = false; scene.add(plateRoot);
  const joints = {}, links = {}, meshes = {}, allVis = [];
  let ready = false, cur = null, pendingMode = null, reach = 250, mass = 0.24, layer = 435, selected = null, selectCb = null;
  const phone = new THREE.Group(); // held at the gripper frame
  {
    const g = new THREE.ExtrudeGeometry(roundedShape(160.7 - 2.4, 77.6 - 2.4, 10.6), { depth: 5.4, bevelEnabled: true, bevelThickness: 1.2, bevelSize: 1.2, bevelSegments: 2, curveSegments: 10 });
    g.translate(0, 0, -3.9); const m = new THREE.Mesh(g, M.frame); m.castShadow = true; phone.add(m);
    const s = new THREE.Mesh(new THREE.ShapeGeometry(roundedShape(156, 73, 9.4), 10), new THREE.MeshStandardMaterial({ color: 0x07080a, roughness: 0.1 })); s.position.z = 3.95; phone.add(s);
  }
  phone.visible = false; scene.add(phone);
  // reach annotations
  const dimMat = new THREE.LineBasicMaterial({ color: 0xff4f1a });
  const dimGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
  const dim = new THREE.LineSegments(dimGeo, dimMat); dim.visible = false; dim.frustumCulled = false; scene.add(dim);
  const dimTag = tag('', { at: new THREE.Vector3() }), wTag = tag('', { at: new THREE.Vector3(), cls: 'w' });
  const partTag = tag('', { at: new THREE.Vector3() });
  // plate on the bed
  const bed = new THREE.Group(); bed.visible = false; scene.add(bed);
  { const b = box(256, 4, 256, M.anod, 2); b.position.y = -2; b.receiveShadow = true; bed.add(b);
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(256, 256)), new THREE.LineBasicMaterial({ color: 0xff4f1a, transparent: true, opacity: 0.8 })); edge.rotation.x = -Math.PI / 2; edge.position.y = 0.2; bed.add(edge); }
  const clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 87);
  const cutPlane = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(256, 256)), new THREE.LineBasicMaterial({ color: 0xff4f1a, transparent: true, opacity: 0.55 }));
  cutPlane.rotation.x = -Math.PI / 2; bed.add(cutPlane);

  const deq = (buf, m) => {
    const q = new Uint16Array(buf, m.v[0], m.v[1] * 3), pos = new Float32Array(m.v[1] * 3);
    for (let i = 0; i < q.length; i++) { const a = i % 3; pos[i] = m.min[a] + q[i] / 65535 * (m.max[a] - m.min[a]); }
    const idx = m.u32 ? new Uint32Array(buf, m.i[0], m.i[1]) : new Uint16Array(buf, m.i[0], m.i[1]);
    let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
    g = toCreasedNormals(g, 0.6); return g;
  };
  const euler = rpy => new THREE.Euler(rpy[0], rpy[1], rpy[2], 'ZYX');
  Promise.all([fetch(`${base}so101.json?${v}`).then(r => r.json()), fetch(`${base}so101.bin?${v}`).then(r => r.arrayBuffer())]).then(([J, buf]) => {
    const geo = Object.fromEntries(J.meshes.map(m => [m.name, deq(buf, m)]));
    for (const l of J.links) {
      const g = new THREE.Group(); g.name = l.name; links[l.name] = g;
      for (const vis of l.visuals) {
        let o;
        if (vis.kind === 'servo') { const [a, b] = vis.box; const size = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; o = new THREE.Mesh(new RoundedBoxGeometry(...size, 2, 0.0025), M.servo); o.geometry.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); }
        else { o = new THREE.Mesh(geo[vis.mesh], M.pla.clone()); o.userData.pick = vis.mesh; meshes[vis.mesh] = o; }
        o.castShadow = true; o.receiveShadow = true; allVis.push(o);
        const holder = new THREE.Group(); holder.position.set(...vis.xyz); holder.setRotationFromEuler(euler(vis.rpy)); holder.add(o); g.add(holder); o.userData.holder = holder;
      }
    }
    for (const j of J.joints) {
      const o = new THREE.Group(); o.position.set(...j.xyz); o.setRotationFromEuler(euler(j.rpy));
      const q = new THREE.Group(); o.add(q); q.add(links[j.child]); links[j.parent].add(o);
      joints[j.name] = { ...j, q, val: 0, axisV: new THREE.Vector3(...(j.axis.some(x => x) ? j.axis : [0, 0, 1])) };
    }
    root.add(links.base_link);
    // printed plate
    return Promise.all([fetch(`${base}plate.json?${v}`).then(r => r.json()), fetch(`${base}plate.bin?${v}`).then(r => r.arrayBuffer())]);
  }).then(([PJ, pbuf]) => {
    const g = deq(pbuf, PJ.meshes[0]);
    const front = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xf0eee8, roughness: 0.6, clippingPlanes: [clip], side: THREE.FrontSide }));
    const back = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xff4f1a, clippingPlanes: [clip], side: THREE.BackSide }));
    front.castShadow = true; front.receiveShadow = true; plateRoot.add(front, back);
    ready = true;
    S.setPickables(Object.values(meshes));
    const m = pendingMode || 'reach'; cur = null; mode(m);
  }).catch(e => console.error(e));

  function setJ(name, val) { const j = joints[name]; if (!j) return; const lim = j.limit; if (lim) val = Math.max(lim[0], Math.min(lim[1], val)); j.val = val; j.q.quaternion.setFromAxisAngle(j.axisV, val); }
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), ax = new THREE.Vector3(), jp = new THREE.Vector3(), q = new THREE.Quaternion();
  function endPos(out) { links.gripper_frame_link.getWorldPosition(out); return out; }
  function solve(target) {
    const chain = ['wrist_flex', 'elbow_flex', 'shoulder_lift'];
    for (let it = 0; it < 40; it++) {
      for (const n of chain) {
        const j = joints[n]; scene.updateMatrixWorld(true);
        j.q.getWorldPosition(jp); j.q.getWorldQuaternion(q); ax.copy(j.axisV).applyQuaternion(q).normalize();
        endPos(tmp).sub(jp); tmp2.copy(target).sub(jp);
        tmp.projectOnPlane(ax); tmp2.projectOnPlane(ax);
        if (tmp.lengthSq() < 1e-6 || tmp2.lengthSq() < 1e-6) continue;
        let a = tmp.angleTo(tmp2); const s = Math.sign(ax.dot(tmp.clone().cross(tmp2)));
        setJ(n, j.val + s * a * 0.9);
      }
    }
    scene.updateMatrixWorld(true);
    return endPos(tmp).distanceTo(target);
  }
  const shoulder = new THREE.Vector3();
  let factor = 1;
  function poseReach() {
    if (!ready) return;
    setJ('shoulder_pan', 0); setJ('wrist_roll', 0); setJ('gripper', 0.18);
    setJ('shoulder_lift', -0.6); setJ('elbow_flex', 0.9); setJ('wrist_flex', 0.6);
    scene.updateMatrixWorld(true);
    joints.shoulder_lift.q.getWorldPosition(shoulder);
    joints.shoulder_lift.q.getWorldQuaternion(q); const a = joints.shoulder_lift.axisV.clone().applyQuaternion(q); a.y = 0; a.normalize();
    const fwd = new THREE.Vector3(-a.z, 0, a.x);
    const e0 = endPos(new THREE.Vector3()).sub(shoulder); if (fwd.dot(e0) < 0) fwd.negate();
    const target = shoulder.clone().addScaledVector(fwd, reach * 10);
    solve(target);
    const end = endPos(new THREE.Vector3());
    phone.visible = true; phone.position.copy(end); phone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0));
    phone.rotateZ(Math.atan2(fwd.x, fwd.z)); phone.updateMatrixWorld();
    const y = Math.max(end.y, shoulder.y) + 60, A = shoulder.clone().setY(y), B = end.clone().setY(y);
    const P = dimGeo.attributes.position;
    [[A.x, y, A.z], [B.x, y, B.z], [A.x, y - 8, A.z], [A.x, y + 8, A.z], [B.x, y - 8, B.z], [B.x, y + 8, B.z], [B.x, y - 8, B.z], [end.x, end.y + 10, end.z]].forEach((p, i) => P.setXYZ(i, ...p));
    P.needsUpdate = true; dim.visible = true;
    const t = mass * reach * factor;
    dimTag.at.copy(A.clone().lerp(B, 0.5)); dimTag.at.y += 4; dimTag.set(`${reach} cm · ${t.toFixed(2)} kgf·cm`).show(true);
    wTag.at.copy(end).setY(end.y - 24); wTag.set(`${Math.round(mass * 1000)} g`).show(true);
    request();
  }
  function poseRest() {
    setJ('shoulder_pan', 0); setJ('shoulder_lift', -0.35); setJ('elbow_flex', 0.6); setJ('wrist_flex', 0.9); setJ('wrist_roll', 0); setJ('gripper', 0.35);
  }
  // exploded view: each printed part slides away from the centre of the arm
  const center = new THREE.Vector3(), explodeK = { v: 0 };
  function explode(k) {
    explodeK.v = k;
    for (const m of allVis) {
      const h = m.userData.holder;
      if (!m.userData.dir) { scene.updateMatrixWorld(true); const c = new THREE.Vector3(); m.geometry.computeBoundingBox(); m.geometry.boundingBox.getCenter(c); m.localToWorld(c); const d = c.clone().sub(center); d.y *= 0.5; m.userData.dirW = d.multiplyScalar(0.55); m.userData.dir = true; }
      const local = m.userData.dirW.clone();
      // convert world offset into the holder's parent frame
      const inv = new THREE.Matrix4().copy(h.parent.matrixWorld).invert(); const o = new THREE.Vector3(0, 0, 0).applyMatrix4(h.parent.matrixWorld);
      const target = o.clone().add(local.multiplyScalar(k)).applyMatrix4(inv);
      m.position.copy(target);
    }
    request();
  }
  function setSel(id) {
    selected = id;
    for (const [k, m] of Object.entries(meshes)) { m.material.color.set(k === id ? 0xff4f1a : 0xf0eee8); m.material.transparent = !!id && k !== id; m.material.opacity = id && k !== id ? 0.55 : 1; }
    if (id && meshes[id]) { const c = new THREE.Vector3(); meshes[id].geometry.boundingBox || meshes[id].geometry.computeBoundingBox(); meshes[id].geometry.boundingBox.getCenter(c); meshes[id].localToWorld(c); partTag.at.copy(c); partTag.at.y += 30; partTag.set(names[id] || id).show(true); } else partTag.show(false);
    request();
  }
  const DIRS = { reach: [0.35, 0.42, 1], explode: [0.75, 0.6, 1], plate: [0.55, 0.85, 1] };
  function frameView(m, instant) {
    const obj = m === 'plate' ? plateRoot : root, b = new THREE.Box3().setFromObject(obj);
    if (m === 'reach' && phone.visible) b.expandByObject(phone);
    const c = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length() / 2;
    const vf = THREE.MathUtils.degToRad(S.camera.fov) / 2, hf = Math.atan(Math.tan(vf) * S.camera.aspect);
    const dist = r / Math.sin(Math.min(vf, hf)) * ({ plate: 0.92, reach: 0.86, explode: 0.95 }[m]);
    const d = new THREE.Vector3(...DIRS[m]).normalize();
    const p = c.clone().addScaledVector(d, dist);
    if (instant) { S.camera.position.copy(p); S.controls.target.copy(c); request(); } else S.fly(p.toArray(), c.toArray());
  }
  function pose(m, instant) { frameView(m, instant); }
  S.onResize = () => { if (cur) frameView(cur, true); };
  async function mode(m) {
    if (!ready) { pendingMode = m; return; }
    if (m === cur) return; const prev = cur; cur = m;
    root.visible = m !== 'plate'; bed.visible = plateRoot.visible = m === 'plate'; gr && (gr.theme(), 0);
    dim.visible = false; dimTag.show(false); wTag.show(false); partTag.show(false); phone.visible = false;
    if (m === 'reach') { if (explodeK.v) explode(0); setSel(null); poseReach(); }
    if (m === 'explode') {
      poseRest(); explode(0); scene.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(root); b.getCenter(center);
      allVis.forEach(x => { x.userData.dir = false; });
    }
    if (m === 'plate') { setLayer(layer); }
    if (m !== 'explode') frameView(m, prev == null); else { explode(1); frameView(m, prev == null); explode(0); await tween(reduced ? 0 : 1100, k => explode(k)); setSel(selected); }
    request();
  }
  function setLayer(l) { layer = l; const h = Math.max(0.2, l * 0.2); clip.constant = h; cutPlane.position.y = h; cutPlane.visible = l < 435; request(); }
  S.onPick = id => { if (cur !== 'explode') return; setSel(id === selected ? null : id); selectCb?.(selected); };
  S.onHover = () => {};
  return {
    attach: S.attach, detach: S.detach, mode,
    setReach(r, m, k = 1) { reach = r; mass = m; factor = k; if (cur === 'reach') { poseReach(); frameView('reach', true); } },
    setLayer(l) { setLayer(l); },
    select(id) { if (cur === 'explode') setSel(id); else selected = id; },
    onSelect(cb) { selectCb = cb; },
    theme() { gr.theme(); request(); },
  };
}
