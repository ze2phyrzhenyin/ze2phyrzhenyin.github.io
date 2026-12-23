import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = JSON.parse($('#page-data').textContent), root = document.documentElement;
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } } };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// theme, contents, progress
const themeBtn = $('.top-theme'), dark = () => root.dataset.theme === 'dark';
const themeLabel = () => { themeBtn.textContent = dark() ? themeBtn.dataset.light : themeBtn.dataset.dark; themeBtn.setAttribute('aria-label', themeBtn.textContent); };
themeBtn.onclick = () => window.GuideTheme?.toggle(); themeLabel();
const toc = $('#toc'), tocBtn = $('.top-toc'), links = new Map($$('a[href^="#"]', toc).map(a => [a.hash.slice(1), a])), chs = $$('.ch');
const openToc = o => { toc.classList.toggle('open', o); tocBtn.setAttribute('aria-expanded', String(o)); };
tocBtn.onclick = e => { e.stopPropagation(); openToc(!toc.classList.contains('open')); };
document.addEventListener('click', e => { if (!toc.contains(e.target) || e.target.closest('a')) openToc(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') openToc(false); });

// one or two boxes, ticks
const KEY = 'airpods-station', saved = store.get(KEY) ?? {}; saved.done ??= {};
const boxes = n => { root.dataset.boxes = n; saved.boxes = n; store.set(KEY, saved); $$('[data-boxes]').forEach(b => b !== root && b.setAttribute('aria-pressed', String(b.dataset.boxes === String(n)))); };
$$('button[data-boxes]').forEach(b => { b.onclick = () => { const y = b.getBoundingClientRect().top; boxes(b.dataset.boxes); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); }; });
boxes(saved.boxes === '2' ? '2' : '1');
$$('[data-ck]').forEach(c => { c.checked = !!saved.done[c.dataset.ck]; c.onchange = () => { if (c.checked) saved.done[c.dataset.ck] = 1; else delete saved.done[c.dataset.ck]; store.set(KEY, saved); }; });

// the model
const view = $('.b-view'), part = $('.b-part'), exIn = $('[data-ex]'), lidB = $('[data-lid]'), cutB = $('[data-cut]'), steps = $$('[data-step]');
const slots = { hero: $('[data-slot=hero]'), build: $('[data-slot=build]') };
let api = null, step = -1;
function place() {
  const b = slots.build.getBoundingClientRect(), to = b.top < innerHeight * .75 && b.bottom > 0 ? slots.build : scrollY < innerHeight ? slots.hero : view.parentNode;
  if (view.parentNode !== to) { to.append(view); if (to === slots.hero) { step = -1; api?.reset(); } }
}
function onScroll() {
  place();
  let cur = null; for (const c of chs) if (c.getBoundingClientRect().top <= innerHeight * .4) cur = c;
  let passed = !!cur; for (const [id, a] of links) { const me = cur?.id === id; if (me) passed = false; me ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); a.classList.toggle('done', passed); }
  if (cur) $('[data-current]').textContent = links.get(cur.id).lastChild.textContent;
  const h = root.scrollHeight - innerHeight; $('.top-progress i').style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h).toFixed(4) : 0);
  if (view.parentNode !== slots.build) return;
  const line = innerWidth >= 1000 ? innerHeight * .5 : slots.build.getBoundingClientRect().bottom + (innerHeight - slots.build.getBoundingClientRect().bottom) * .4;
  let n = 0; steps.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) n = i; });
  if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle('on', i === n)); api?.show(n); }
}
let queued = false; const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; onScroll(); }); } };
addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
$$('[data-see]').forEach(b => { b.onclick = () => { step = +b.dataset.see; steps.forEach((s, i) => s.classList.toggle('on', i === step)); api?.show(step); }; });

async function model() {
  const canvas = document.createElement('canvas'), r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.localClippingEnabled = true;
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 10, 6000), G = new THREE.Group(); G.rotation.x = -Math.PI / 2; S.add(G);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8a857c, 1.7), k1 = new THREE.DirectionalLight(0xffffff, 2.3), k2 = new THREE.DirectionalLight(0xffffff, .8); k1.position.set(-300, 500, 350); k2.position.set(400, 200, -300); S.add(hemi, k1, k2);
  const o = new OrbitControls(cam, canvas); o.enablePan = o.enableZoom = false; o.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE }; canvas.style.touchAction = 'pan-y';
  const C = { shell: 0xcfcbc1, lid: 0xcfcbc1, lid_cover: 0xbdb8ad, base: 0x5b6167, bottom: 0x484d52, divider: 0x8c9196, coupler: 0xff5a26, seat: 0xf2efe8, arm_post: 0x557b93, arm: 0x557b93, plate: 0x858a90, pod: 0x5b6167, rest: 0x5b6167, mic: 0x2b2e32, driver: 0x34373b, bud: 0xffffff };
  const key = n => n.replace(/_[LR]$/, ''), M = {}, cutP = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 1e4), lidG = new THREE.Group(); lidG.position.set(0, ...D.model.hinge); G.add(lidG);
  const g = await new GLTFLoader().loadAsync(D.model.url); g.scene.updateMatrixWorld(true); const ms = []; g.scene.traverse(m => m.isMesh && ms.push(m));
  for (const m of ms) {
    const n = key(m.name) in C ? m.name : m.parent.name, geo = m.geometry.clone().applyMatrix4(m.matrixWorld).toNonIndexed(); geo.computeVertexNormals();
    const q = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: C[key(n)], roughness: .72, side: THREE.DoubleSide, clippingPlanes: /^(mic|bud|driver)/.test(n) ? [] : [cutP] })); q.name = n;
    if (/^lid/.test(n)) { geo.translate(0, -D.model.hinge[0], -D.model.hinge[1]); lidG.add(q); } else G.add(q); M[n] = q;
  }
  const st = { ex: 0, lid: 0, c: new THREE.Vector3(), d: 900 }; let focus = null, raf = 0, dirty = 0;
  const on = n => !focus || focus.includes(key(n));
  const paint = () => {
    dirty = 0;
    for (const n in M) { const v = D.model.x[key(n)]; M[n].position.set(0, v[1] * st.ex, v[2] * st.ex); const m = M[n].material, y = on(n); if (m.transparent === y) { m.transparent = !y; m.needsUpdate = true; } m.opacity = y ? 1 : .06; m.depthWrite = y; }
    lidG.rotation.x = -st.lid * Math.PI / 180; r.render(S, cam);
  };
  const draw = () => { dirty ||= requestAnimationFrame(paint); };
  const goal = (ex, lid) => { // the sphere around the visible parts at the end position
    const keep = [st.ex, st.lid]; [st.ex, st.lid] = [ex, lid]; paint(); G.updateMatrixWorld(true);
    const b = new THREE.Box3(); for (const n in M) if (on(n)) b.expandByObject(M[n]); [st.ex, st.lid] = keep;
    const s = b.getBoundingSphere(new THREE.Sphere()), t = Math.tan(cam.fov * Math.PI / 360) * Math.min(1, cam.aspect); return { c: s.center, d: s.radius * 1.05 / Math.sin(Math.atan(t)) };
  };
  const aim = () => { const dir = cam.position.clone().sub(o.target).normalize(); o.target.copy(st.c); cam.position.copy(st.c).addScaledVector(dir, st.d); o.update(); draw(); };
  const go = (ex, lid, ms = 520) => {
    cancelAnimationFrame(raf); const a = { ex: st.ex, lid: st.lid, c: st.c.clone(), d: st.d }, z = goal(ex, lid), t0 = performance.now();
    const f = now => { const p = calm || !ms ? 1 : Math.min(1, (now - t0) / ms), q = 1 - (1 - p) ** 3; st.ex = a.ex + (ex - a.ex) * q; st.lid = a.lid + (lid - a.lid) * q; st.c.lerpVectors(a.c, z.c, q); st.d = a.d + (z.d - a.d) * q; aim(); if (p < 1) raf = requestAnimationFrame(f); }; f(t0);
    exIn.value = ex * 100; exIn.style.setProperty('--v', `${ex * 100}%`); lidB.setAttribute('aria-pressed', String(lid > 50)); lidB.textContent = D.ui.lid[+(lid > 50)];
  };
  const cut = v => { cutP.normal.set(v ? 1 : -1, 0, 0); cutP.constant = v ? 50 : 1e4; cutB.setAttribute('aria-pressed', String(v)); draw(); };
  const fit = () => { const { clientWidth: w, clientHeight: h } = canvas.parentNode; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); Object.assign(st, goal(st.ex, st.lid)); aim(); };
  const start = () => { focus = null; cam.position.copy(o.target).add(new THREE.Vector3(-.62, .5, .7)); part.textContent = D.ui.how; cut(false); };
  exIn.oninput = () => go(exIn.value / 100, st.lid, 0);
  lidB.onclick = () => go(st.ex, st.lid > 50 ? 0 : 100); cutB.onclick = () => cut(cutB.getAttribute('aria-pressed') !== 'true');
  $('[data-reset]').onclick = () => { start(); go(0, 0); };
  o.addEventListener('change', draw);
  let down; canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return; const b = canvas.getBoundingClientRect(), ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    const hit = ray.intersectObjects(Object.values(M).filter(m => on(m.name))).find(h => !h.object.material.clippingPlanes.length || cutP.distanceToPoint(h.point) > 0); part.textContent = hit ? D.parts[key(hit.object.name)] : D.ui.how;
  });
  $('.b-gl').append(canvas); start(); fit(); new ResizeObserver(fit).observe(canvas.parentNode); view.classList.add('live');
  api = { show(n) { const s = D.steps[n]; focus = s.p; cut(false); part.textContent = `${n + 1}. ${s.t}`; go(s.e, 0); }, reset() { start(); go(0, 0); } };
  go(0, 100, 0); paint(); if (step >= 0) api.show(step);
  window.__station = { ready: true, state: st, M, r };
}
document.addEventListener('guide-theme-change', themeLabel);
onScroll();
model().catch(e => { console.warn(e); part.textContent = D.ui.nogl; $('.b-ctl').hidden = true; $$('[data-see]').forEach(b => { b.hidden = true; }); });
