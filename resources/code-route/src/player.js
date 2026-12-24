// The stage on the page: one WebGL canvas that shows any scene, its controls, its time bar, its labels.
import { MathUtils, Plane, Raycaster, Spherical, Vector2, Vector3 } from 'three';
import { Stage } from './stage.js';
import { EYE, loadCars } from './kit/vehicles.js';
import { signsReady } from './kit/signs3d.js';
import { markup } from './kit/signs.js';
import { SCENES } from './scenes/index.js';

const $ = (tag, cls, attrs = {}) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const [k, v] of Object.entries(attrs)) k in e && k !== 'role' ? (e[k] = v) : e.setAttribute(k, v); return e; };
// Chinese and Latin letters keep a space between them after the names are filled in.
const FR = document.documentElement.lang.startsWith('fr'), fill = (s, o) => String(s ?? '').replace(/\{(\w+)\}/g, (_, k) => FR && /^\d+\.\d+$/.test(o?.[k] ?? '') ? String(o[k]).replace('.', ',') : o?.[k] ?? '').replace(/([\u4e00-\u9fff])([A-Za-z0-9])/g, '$1 $2').replace(/([A-Za-z0-9])([\u4e00-\u9fff])/g, '$1 $2');
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const GAP = 520, PHOTO = [0.12, 1.26, 0.5];

export class Player {
  /** el: the stage element (holds a poster). t: strings { ui, scenes }. */
  constructor(el, { assets, strings, onState } = {}) {
    Object.assign(this, { el, assets, t: strings, onState, built: new Map(), time: 0, rate: 1, playing: false, view: 'oblique', orbit: new Spherical(0, 0, 1), goal: { theta: 0, phi: 0, zoom: 1 }, yaw: 0, pitch: 0 });
    this.canvas = $('canvas', 'stage-canvas', { tabIndex: 0 }); this.layer = $('div', 'stage-labels'); this.dock = $('div', 'stage-dock'); this.read = $('ol', 'stage-read');
    this.pic = el.querySelector('.stage-pic') ?? $('div', 'stage-pic'); this.pic.append(this.canvas, this.layer); el.append(this.pic, this.read, this.dock);
  }
  async start(id, put = '') {
    await loadCars(this.assets + '/models/petite.glb');
    this.stage = new Stage(this.canvas); this.theme();
    document.addEventListener('guide-theme-change', () => this.theme());
    new ResizeObserver(() => this.fit()).observe(this.pic);
    new IntersectionObserver(es => { this.onscreen = es[es.length - 1].isIntersecting; this.wake(); }, { rootMargin: '80px' }).observe(this.el);
    document.addEventListener('visibilitychange', () => this.wake());
    this.pointer(); this.controls(); this.fit();
    await this.go(id, { fly: false, put }); await signsReady(); this.draw(); this.el.classList.add('is-live');
  }
  theme() { this.dark = document.documentElement.dataset.theme === 'dark'; this.mood(); }
  mood() { if (!this.stage) return; this.stage.mood(this.sc?.night ? 'night' : this.dark ? 'dusk' : 'day'); this.el.classList.toggle('is-night', !!this.sc?.night); this.sc?.group.traverse(o => { if (typeof o.lights === 'function') o.lights(this.dark || this.sc.night ? 'on' : null); }); this.dirty = true; this.wake(); }
  fit() {
    const w = this.pic.clientWidth, h = this.pic.clientHeight; if (!w || !h || !this.stage) return;
    this.w = w; this.h = h; this.dpr = Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.75) * (this.quality ?? 1); this.stage.size(w, h, this.dpr); if (w !== this._tw) { this._tw = w; this.el.classList.toggle('is-compact', w <= 640 || (innerWidth < 960 && !!this.el.closest('.model'))); this.tight(); } this.dirty = true; this.wake();
  }
  build(id) {
    if (this.built.has(id)) return this.built.get(id);
    const sc = SCENES[id].make(), i = SCENES[id].order; sc.id = id; sc.group.position.x = i * GAP; this.stage.scene.add(sc.group); this.built.set(id, sc);
    sc.group.traverse(o => { if (o.guide || (o.material?.isMeshBasicMaterial && o.material.transparent && !o.material.map && !o.lamp)) o.layers.set(1); }); return sc;
  }
  /** Show a scene. The one before fades out, the camera settles on the new one. */
  async go(id, { fly = !calm.matches, put = '' } = {}) {
    const from = this.sc, seq = this.seq = (this.seq ?? 0) + 1, turn = fly && from && this.el.classList.contains('is-live');
    if (from?.id === id) { this.el.classList.remove('is-turning'); return this.lay(put); }
    if (turn) { this.el.classList.add('is-turning'); await new Promise(r => setTimeout(r, 150)); if (seq !== this.seq) return; }
    const sc = this.build(id); sc.group.visible = true; await signsReady(); if (seq !== this.seq) return;
    this.sc = sc; this.time = sc.begin ?? 0; this.playing = false; this.view = 'oblique'; this.resetOrbit(); this.photo = null; this.assign(put); this.el.classList.toggle('is-photo', !!this.photo); this.panel(); this.mood();
    const c = sc.group.position; this.stage.light(c.x, c.z, sc.radius);
    for (const s of this.built.values()) s.group.visible = s === sc; this.fly = null;
    sc.at(this.time); this.readout(); this.dirty = true;
    const settle = turn && !sc.views[this.view].of; if (settle) { const o = this.orbit; this.orbit = { theta: o.theta - 0.42, phi: o.phi - 0.16, zoom: o.zoom * 0.8 }; this.camera(); this.orbit = o; }
    this.move(settle ? 1.2 : 0, () => this.play()); this.draw(); this.el.classList.remove('is-turning'); this.wake();
  }
  /** Set several things at once from "sign=AB4&turn=l&view=driver&from=20&to=60". Returns true when something changed. */
  assign(put) {
    const q = new URLSearchParams(put), sc = this.sc, S = sc.state; let news = false; this.until = null;
    for (const [k, d] of Object.entries(sc.only ?? {})) if (!q.has(k) && S[k] !== d) { sc.set(k, d); news = true; } // set by a question only, never kept
    for (const [k, v] of q) { if (/^(view|t|from|to|photo|yaw|tilt|fov)$/.test(k)) continue; const w = typeof S[k] === 'number' ? +v : v; if (S[k] !== w) { sc.set(k, w); news = true; } }
    if (q.has('t')) { this.time = +q.get('t'); this.hold = true; news = true; } else this.hold = false;
    if (q.has('from') && sc.seek) { this.time = sc.seek(+q.get('from')); news = true; } if (q.has('to') && sc.seek) this.until = sc.seek(+q.get('to'));
    // photo=1: what an exam picture shows. A camera behind the windscreen, no drawings that give the answer away. photo=out: seen from outside, without the drawings.
    const photo = q.get('photo') === 'out' ? { out: true } : q.has('photo') ? { yaw: +(q.get('yaw') ?? 0) * Math.PI / 180, tilt: +(q.get('tilt') ?? 0) * Math.PI / 180, fov: +(q.get('fov') ?? 40) } : null;
    if (photo) q.set('view', photo.out ? 'oblique' : 'driver'); else if (this.photo && !q.has('view')) q.set('view', 'oblique'); if (JSON.stringify(photo) !== JSON.stringify(this.photo ?? null)) news = true; this.photo = photo;
    const v = q.get('view'); if (v && sc.views[v] && v !== this.view) { this.view = v; this.resetOrbit(); news = true; this.turned = true; } if (!sc.views[this.view]) this.view = 'oblique';
    return news;
  }
  /** The same scene, another situation: play it from the start, keep the reader's point of view. */
  lay(put) {
    const v = this.view, q = new URLSearchParams(put), shot = JSON.stringify(this.photo ?? null); if (!q.has('t') && !q.has('from') && !q.has('photo') && !this.photo) { const S = this.sc.state; if (![...q].some(([k, x]) => k === 'view' ? x !== v : String(S[k]) !== x) && !Object.entries(this.sc.only ?? {}).some(([k, d]) => !q.has(k) && S[k] !== d)) return; this.time = this.sc.begin ?? 0; }
    this.assign(put); this.seats(); for (const b of this.views.querySelectorAll('[data-view]')) b.setAttribute('aria-pressed', b.dataset.view === this.view); if (this.view !== v || shot !== JSON.stringify(this.photo)) this.move(calm.matches || shot !== JSON.stringify(this.photo) ? 0 : 1.1); this.el.classList.toggle('is-photo', !!this.photo);
    if (this.hold) this.playing = false; else this.play(); this.sync(); this.readout(); this.dirty = true; this.wake();
  }
  /** Animate the camera from where it is to the present view. */
  move(sec, done) {
    const cam = this.stage.camera; this.fly = sec ? { t: 0, sec, p: cam.position.clone(), q: cam.quaternion.clone(), f: cam.fov, done } : null; if (!sec) done?.(); this.dirty = true; this.wake();
  }
  setView(v) { if (!this.sc.views[v]) return; this.view = v; this.photo = null; this.el.classList.remove('is-photo'); this.resetOrbit(); this.move(calm.matches ? 0 : 0.8); for (const b of this.views.querySelectorAll('[data-view]')) b.setAttribute('aria-pressed', b.dataset.view === v); }
  resetOrbit() { const z = this.base && this.view === 'oblique' ? this.base(this.w, this.h) : 1; this.goal = { theta: 0, phi: 0, zoom: z }; this.orbit = { theta: 0, phi: 0, zoom: z }; this.yaw = this.pitch = 0; }
  set(k, v, { keep = false } = {}) {
    this.sc.set(k, v); this.dirty = true; if (!this.sc.views[this.view]) this.setView('oblique'); this.seats(); if (!keep) { this.time = this.sc.begin ?? 0; if (!calm.matches || this.playing) this.playing = true; } this.sync(); this.readout(); this.wake(); this.onState?.(this.sc.id, this.sc.state);
  }
  user(k, v) { this.until = null; this.hold = false; this.set(k, v); this.onUser?.(this.sc.id); }
  play() { if (this.hold) return this.sync(); if (calm.matches && !this.asked) { this.time = Math.min(this.sc.still ?? this.end * 0.4, this.end); this.dirty = true; } else if (this.sc.duration) this.playing = true; this.sync(); this.wake(); }
  wake() { if (this.raf || !this.stage) return; this.last = performance.now(); this.raf = requestAnimationFrame(n => this.tick(n)); }
  tick(now) {
    this.raf = 0; if (!this.onscreen || document.hidden) return;
    const dt = Math.min(0.05, (now - this.last) / 1000); this.pace(now - this.last); this.last = now; let again = false;
    if (this.playing && !this.fly) { this.time += dt * this.rate; if (this.until && this.time >= this.until) { this.time = this.until; this.until = null; this.playing = false; this.sync(); } else if (this.time >= this.end) { if (this.sc.loop || this.loop) this.time = this.sc.begin ?? 0; else { this.time = this.end; this.playing = false; this.sync(); } } again = true; }
    if (this.fly) { this.fly.t += dt / this.fly.sec; again = true; }
    for (const k of ['theta', 'phi', 'zoom']) { const d = this.goal[k] - this.orbit[k]; if (Math.abs(d) > 1e-4) { this.orbit[k] += d * Math.min(1, dt * 9); again = true; } }
    if (again || this.dirty || this.sc?.live) { this.dirty = false; this.draw(); }
    if (this.fly && this.fly.t >= 1) { const f = this.fly.done; this.fly = null; f?.(); this.dirty = true; }
    if (again || this.dirty || this.sc?.live) this.wake();
  }
  /** Lower the pixel count when frames come late, raise it again when there is room. */
  pace(ms) { this.slow = MathUtils.clamp((this.slow ?? 0) + (ms > 30 && ms < 400 ? 1 : -0.25), 0, 60); if (this.slow > 24 && (this.quality ?? 1) > 0.55) { this.quality = (this.quality ?? 1) * 0.82; this.slow = 0; this.fit(); } }
  camera() {
    if (this.grip) return; // the ground must not slide away under the finger
    const cam = this.stage.camera, v = this.sc.views[this.view], o = this.sc.group.position, A = _a, B = _b; let fov;
    if (v.of) {
      const car = v.of(), ph = this.photo; car.updateWorldMatrix(true, false); const eye = ph ? PHOTO : v.eye ?? EYE, yaw = ph ? -ph.yaw + this.yaw : (v.yaw ?? 0) + this.yaw, p = ph ? ph.tilt : this.pitch - (v.down ?? 0.01);
      const M = ph ? (car.body.updateWorldMatrix(true, false), car.body.matrixWorld) : car.matrixWorld; A.set(...eye).applyMatrix4(M); B.set(eye[0] + Math.sin(yaw) * Math.cos(p) * 10, eye[1] + Math.sin(p) * 10, eye[2] + Math.cos(yaw) * Math.cos(p) * 10).applyMatrix4(M); fov = (ph?.fov ?? v.fov ?? 58) / this.orbit.zoom; if (ph && cam.aspect < 1.5) fov = Math.min(80, 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.5 / cam.aspect) * 180 / Math.PI); else if (cam.aspect < 1) fov = Math.min(78, fov * 1.25); cam.near = 0.08;
      if (this.inside !== car) { this.inside?.cabin?.(false); car.cabin?.(true); this.inside = car; }
    } else {
      if (this.inside) { this.inside.cabin?.(false); this.inside = null; }
      const from = v.moving ? v.moving(this.time) : v; B.set(...from.to); A.set(...from.from).sub(B); const s = _s.setFromVector3(A), flat = this.view === 'plan';
      // Keep the width in the frame on narrow screens.
      const want = v.aspect ?? 1.5, k = cam.aspect < want ? Math.min((want / cam.aspect) ** (v.squeeze ?? 0.8), 2.1) : 1;
      s.theta += this.orbit.theta; s.phi = MathUtils.clamp(s.phi + (flat ? Math.max(0, this.orbit.phi) : this.orbit.phi), 0.02, 1.38); s.radius *= k / this.orbit.zoom; A.setFromSpherical(s).add(B); fov = from.fov ?? v.fov ?? 26; cam.near = 2; A.add(o); B.add(o);
    }
    this.photo ? cam.layers.disable(1) : cam.layers.enable(1); this.el.classList.toggle('is-driver', !!v.of);
    cam.position.copy(A); cam.up.set(0, 1, 0); cam.lookAt(B); cam.fov = fov;
    if (this.fly) { const f = this.fly, e = ease(Math.min(1, f.t)); cam.position.lerpVectors(f.p, A, e); const q = cam.quaternion.clone(); cam.quaternion.slerpQuaternions(f.q, q, e); cam.fov = MathUtils.lerp(f.f, fov, e); if (e < 0.9) cam.near = 0.3; }
    // cover: pixels on the left that text lies on; the scene is centred in what is left.
    const cover = this.cover?.(this.w) ?? 0; if (cover) cam.setViewOffset(this.w, this.h, -cover / 2, this.lift?.() ?? 0, this.w, this.h); else if (cam.view?.enabled) cam.clearViewOffset();
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  /** Vehicles are drawn only over the model: they come in and go out through its cut edge. From a seat there is no edge. */
  rim() {
    const g = this.sc.group; if (this._rim !== g) { this._rim = g; g.updateMatrixWorld(true); let b; g.traverse(o => { if (o.bin && o.w) b ??= o; if (o.blinkers) o.traverse(m => { for (const x of Array.isArray(m.material) ? m.material : [m.material]) if (x && x.clippingPlanes !== EDGE) { x.clippingPlanes = EDGE; x.clipShadows = true; x.needsUpdate = true; } }); }); this.slab = b && [new Vector3(b.cx - b.w / 2, 0, b.cz - b.d / 2), new Vector3(b.cx + b.w / 2, 0, b.cz + b.d / 2)].map(v => v.applyMatrix4(b.matrixWorld)); }
    const s = this.slab, far = !s || this.inside; EDGE[0].constant = far ? 1e5 : -Math.min(s[0].x, s[1].x); EDGE[1].constant = far ? 1e5 : Math.max(s[0].x, s[1].x); EDGE[2].constant = far ? 1e5 : -Math.min(s[0].z, s[1].z); EDGE[3].constant = far ? 1e5 : Math.max(s[0].z, s[1].z);
  }
  draw() { if (!this.sc) return; if (this.sc.duration && this.time > this.end) this.time = this.end; this.sc.at(this.time, this); if (this.sc.focus) { const [x, z] = this.sc.focus(), g = this.sc.radius / 8; this.stage.light(this.sc.group.position.x + Math.round(x / g) * g, z, this.sc.radius); } this.sc.group.updateMatrixWorld(true); this.camera(); this.rim(); this.stage.render(this.inside); this.pins(); if (this.bar) { this.bar.value = this.sc.duration ? Math.round(1000 * this.time / this.end) : 0; this.bar.style.setProperty('--p', this.bar.value / 10 + '%'); } if (this.sc.liveRead) this.readout(); }

  // ---- labels ----
  pins() {
    const list = this.sc.labels?.(this.time) ?? [], S = this.t.scenes[this.sc.id], seen = new Set(), cam = this.stage.camera;
    for (const l of list) {
      const key = l.kind === 'sign' ? 's' + l.key : l.id; seen.add(key); let e = this.pin?.get(key); this.pin ??= new Map();
      if (!e) {
        e = $(l.press || l.drag ? 'button' : 'span', 'pin pin-' + (l.kind ?? 'car')); if (l.press || l.drag) e.type = 'button'; this.pin.set(key, e); this.layer.append(e);
        if (l.press) e.addEventListener('click', () => this.user(...e._l.press)); if (l.drag) this.grab(e);
        e.dataset.id = l.id;
      }
      e._l = l; e.classList.toggle('is-up', !!l.up); const html = l.sign ? markup(l.sign) : l.text ?? fill(S.labels?.[l.key ?? l.id] ?? l.id, l.args); const full = l.sign ? html : `<span class="tag">${l.rank ? `<b>${l.rank}</b>` : ''}<i>${html}</i></span>`; if (e._h !== full) { e.innerHTML = full; e._h = full; } if (l.aria) e.setAttribute('aria-label', fill(S.labels?.[l.aria], l.args));
      const p = _a; if (l.at.isVector3) p.copy(l.at).applyMatrix4(this.sc.group.matrixWorld); else if (l.at.top) l.at.top(p); else p.set(0, (l.at.userData.top ?? 2) + 0.25, 0).applyMatrix4(l.at.matrixWorld);
      p.project(cam); let x = (p.x + 1) / 2 * this.w, y = (1 - p.y) / 2 * this.h; const off = this.photo || p.z > 1 || p.z < -1 || (this.view === 'driver' && (l.id === 'me' || l.kind === 'sign')) || l.hide || (l.at.blinkers && EDGE.some(e => e.distanceToPoint(l.at.getWorldPosition(_c)) < 0.4));
      const wide = (e._w ??= new Map()).get(e._h) ?? e.firstElementChild?.offsetWidth ?? 40; e._w.set(e._h, wide); if (!off && !l.sign) { const m = wide / 2 + 5; if (x > -20 && x < this.w + 20) x = MathUtils.clamp(x, Math.min(m, this.w / 2), Math.max(this.w - m, this.w / 2)); y = Math.max(y, l.kind ? 34 : 46); }
      e._x = x; e._y = y; e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; e.classList.toggle('is-off', !!off); e.classList.toggle('is-first', l.rank === 1);
    }
    this.apart(); if (this.pin) for (const [k, e] of this.pin) if (!seen.has(k)) { e.remove(); this.pin.delete(k); }
  }
  /** Road signs stay on their posts. Names of cars rise on a longer stalk until nothing overlaps. */
  apart() {
    if (!this.pin) return; const phone = this.w < 640, taken = [], sg = phone ? 18 : 23, sh = phone ? 34 : 44, on = k => [...this.pin.values()].filter(e => e.classList.contains(k) && !e.classList.contains('is-off')), wide = e => (e._w ??= new Map()).get(e._h) ?? 40;
    for (const e of on('pin-sign')) taken.push([e._x - sg, e._y - sh - 4, e._x + sg, e._y - 4]);
    for (const e of on('pin-handle')) taken.push([e._x - wide(e) / 2 - 3, e._y - (e._l.up ? 58 : 24), e._x + wide(e) / 2 + 3, e._y + (e._l.up ? 0 : 24)]);
    // The nearest car keeps its place, the ones behind get a longer stalk.
    for (const e of on('pin-car').sort((a, b) => b._y - a._y)) { const w = wide(e); let y = e._y - 12; const hit = () => taken.find(t => e._x - w / 2 - 3 < t[2] && e._x + w / 2 + 3 > t[0] && y - 30 < t[3] && y > t[1]); for (let i = 0, h; i < 6 && (h = hit()); i++) y = h[1] - 3; const s = Math.round(e._y - y); if (s !== e._s) { e._s = s; e.style.setProperty('--s', s + 'px'); } taken.push([e._x - w / 2 - 3, y - 30, e._x + w / 2 + 3, y]); }
    // A measure that would lie under a handle is left out.
    const hold = on('pin-handle').map(e => [e._x - wide(e) / 2 - 3, e._y - (e._l.up ? 56 : 22), e._x + wide(e) / 2 + 3, e._y + (e._l.up ? 0 : 22)]);
    for (const k of ['pin-dim', 'pin-note']) for (const e of on(k)) { const w = wide(e), box = [e._x - w / 2 - 3, e._y - 42, e._x + w / 2 + 3, e._y - 12]; if (hold.some(t => box[0] < t[2] && box[2] > t[0] && box[1] + 16 < t[3] && box[3] + 16 > t[1])) e.classList.add('is-off'); }
  }
  grab(e) {
    e.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); e.setPointerCapture(ev.pointerId); e.classList.add('is-held'); this.grip = true; const g0 = this.ground(ev), h0 = this.sc.held(e._l.drag), mv = m => { const g = this.ground(m); if (g && g0) { g.x += h0[0] - g0.x; g.z += h0[1] - g0.z; this.sc.drag(e._l.drag, g, this); this.onUser?.(this.sc.id); this.dirty = true; this.readout(); this.wake(); } }, up = () => { e.removeEventListener('pointermove', mv); e.classList.remove('is-held'); this.grip = false; this.move(calm.matches ? 0 : 0.5); }; e.addEventListener('pointermove', mv); e.addEventListener('pointerup', up, { once: true }); e.addEventListener('pointercancel', up, { once: true }); });
    e.addEventListener('keydown', k => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k.key]; if (!d) return; k.preventDefault(); this.sc.nudge?.(e._l.drag, d); this.dirty = true; this.readout(); this.wake(); });
  }
  /** Point on the road under the pointer, in the scene's own metres. */
  ground(ev) { const r = this.canvas.getBoundingClientRect(); _n.set((ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2); _r.setFromCamera(_n, this.stage.camera); const p = _r.ray.intersectPlane(_p, new Vector3()); return p && p.sub(this.sc.group.position); }

  // ---- drag, pinch, keys ----
  pointer() {
    const c = this.canvas, live = new Map(); let spread = 0; c.style.touchAction = 'pan-y';
    c.addEventListener('pointerdown', e => { live.set(e.pointerId, [e.clientX, e.clientY]); if (e.pointerType === 'mouse') c.setPointerCapture(e.pointerId); if (live.size === 2) { const [a, b] = [...live.values()]; spread = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    c.addEventListener('pointermove', e => {
      if (!live.has(e.pointerId)) return; const p = live.get(e.pointerId), dx = e.clientX - p[0], dy = e.clientY - p[1]; live.set(e.pointerId, [e.clientX, e.clientY]);
      if (live.size === 2) { const [a, b] = [...live.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); this.goal.zoom = MathUtils.clamp(this.goal.zoom * d / (spread || d), 0.8, 3); spread = d; }
      else if (this.view === 'driver') { this.yaw = MathUtils.clamp(this.yaw + dx * 0.004, -2.6, 2.6); if (e.pointerType === 'mouse') this.pitch = MathUtils.clamp(this.pitch + dy * 0.003, -0.5, 0.4); this.dirty = true; }
      else { this.goal.theta -= dx * 0.0055; if (e.pointerType === 'mouse') this.goal.phi = MathUtils.clamp(this.goal.phi - dy * 0.004, -0.9, 0.6); }
      this.wake();
    });
    const up = e => live.delete(e.pointerId); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); this.goal.zoom = MathUtils.clamp(this.goal.zoom * Math.exp(-e.deltaY * 0.004), 0.8, 3); this.wake(); }, { passive: false });
    c.addEventListener('dblclick', () => { this.resetOrbit(); this.dirty = true; this.wake(); });
    c.addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); this.toggle(); } else if (e.key === 'ArrowLeft') { this.goal.theta += 0.2; this.wake(); } else if (e.key === 'ArrowRight') { this.goal.theta -= 0.2; this.wake(); } });
  }
  /** Seconds this scene runs in the present view. */
  get end() { const d = this.loop ? this.sc.gone ?? this.sc.duration : this.sc.duration; return this.view === 'driver' && this.sc.seat ? Math.min(d, this.sc.seat()) : d; }
  toggle() { this.asked = true; this.until = null; if (this.playing) this.playing = false; else { if (this.time >= this.end - 0.05) this.time = this.sc.begin ?? 0; this.playing = true; } this.sync(); this.wake(); }

  // ---- controls ----
  controls() {
    const u = this.t.ui; this.playBtn = $('button', 'st-play', { type: 'button' }); this.playBtn.addEventListener('click', () => this.toggle());
    this.bar = $('input', 'st-bar', { type: 'range', min: 0, max: 1000, value: 0 }); this.bar.setAttribute('aria-label', u.timeline);
    this.bar.addEventListener('input', () => { this.asked = true; this.playing = false; this.until = null; this.time = this.bar.value / 1000 * this.end; this.dirty = true; this.sync(); this.wake(); });
    this.row = $('div', 'st-row'); this.row.append(this.playBtn, this.bar); this.chips = $('div', 'st-chips');
    this.views = $('div', 'st-views', { role: 'group' }); this.views.setAttribute('aria-label', u.view); this.row.append(this.views); this.dock.append(this.chips, this.row);
  }
  sync() {
    const u = this.t.ui; this.playBtn.textContent = this.playing ? u.pause : u.play; this.playBtn.dataset.on = this.playing; this.playBtn.hidden = this.bar.hidden = !this.sc.duration; this.el.classList.toggle('is-still', !this.sc.duration);
    for (const b of this.chips.querySelectorAll('[data-k]')) b.setAttribute('aria-pressed', String(this.sc.state[b.dataset.k]) === b.dataset.v);
    for (const s of this.chips.querySelectorAll('select')) s.value = String(this.sc.state[s.name]);
    for (const i of this.chips.querySelectorAll('input[type=range]')) { i.value = this.sc.state[i.name]; const p = this.sc.controls.find(c => c.key === i.name); i.style.setProperty('--p', (i.value - p.min) / (p.max - p.min) * 100 + '%'); i.nextElementSibling.textContent = `${i.value} ${p.unit ?? ''}`; }
  }
  panel() {
    const S = this.t.scenes[this.sc.id]; this.chips.replaceChildren(); this.pin?.forEach(e => e.remove()); this.pin = new Map();
    for (const c of this.sc.controls ?? []) {
      const s = S.controls[c.key], f = $('fieldset', 'st-field'), g = $('legend'); g.textContent = s.label; f.append(g); const box = $('div', 'st-options'); f.append(box);
      if (c.type === 'range') { const i = $('input', '', { type: 'range', name: c.key, min: c.min, max: c.max, step: c.step ?? 1 }), o = $('output'); i.setAttribute('aria-label', s.label); i.addEventListener('input', () => this.user(c.key, +i.value)); box.append(i, o); box.classList.add('is-range'); }
      else { const pick = $('select', 'st-pick'); pick.name = c.key; pick.setAttribute('aria-label', s.label); for (const v of c.options) pick.append(new Option(s.options[v], v)); pick.addEventListener('change', () => { this.asked = true; this.user(c.key, pick.value); }); box.append(pick); for (const v of c.options) { const b = $('button', c.signs ? 'st-sign' : 'st-opt', { type: 'button' }); b.dataset.k = c.key; b.dataset.v = v; const sign = c.signs?.[v]; if (sign) { b.innerHTML = markup(sign); b.setAttribute('aria-label', s.options[v]); b.title = s.options[v]; } else { b.className = 'st-opt'; b.textContent = s.options[v]; } b.addEventListener('click', () => { this.asked = true; this.user(c.key, v); }); box.append(b); } }
      this.chips.append(f);
    }
    this.seats(); this.tight(); this.sync();
  }
  /** On a narrow stage the choices stand in one row. When they do not fit, each group becomes a list to pick from. */
  tight() { const c = this.chips; if (!c) return; c.classList.remove('is-tight'); c.classList.toggle('is-tight', c.scrollWidth > c.clientWidth + 1); }
  seats() {
    const have = Object.keys(this.sc.views).filter(v => this.sc.views[v]).join(), S = this.t.scenes[this.sc.id]; if (this._seats === this.sc.id + have) return; this._seats = this.sc.id + have;
    this.views.replaceChildren(...have.split(',').map(v => { const b = $('button', '', { type: 'button' }); b.dataset.view = v; b.textContent = this.t.ui.views[v] ?? S.views?.[v]; b.setAttribute('aria-pressed', v === this.view); b.addEventListener('click', () => this.setView(v)); return b; }));
    
  }
  readout() {
    const S = this.t.scenes[this.sc.id], list = this.sc.read?.(this.time) ?? [];
    const html = list.map(r => `<li${r.tone ? ` data-tone="${r.tone}"` : ''}${r.main ? ' data-main' : ''}>${r.badge != null ? `<b>${r.badge}</b>` : ''}<span>${fill((r.names?.y && String(r.names.y) === 'me' && S.read[r.key + '_me']) || S.read[r.key], { ...r.args, s: r.names?.x === 'me' ? '' : 's', ...Object.fromEntries(Object.entries(r.names ?? {}).map(([k, v]) => [k, [v].flat().map(q => (k === 'x' ? null : S.mid?.[q]) ?? S.labels[q] ?? q).join(this.t.ui.and)])) })}</span></li>`).join('');
    if (html !== this._read) { this.read.innerHTML = html; this._read = html; }
  }
}
const EDGE = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z]) => new Plane(new Vector3(x, 0, z), 1e5));
const _a = new Vector3(), _b = new Vector3(), _c = new Vector3(), _s = new Spherical(), _n = new Vector2(), _r = new Raycaster(), _p = new Plane(new Vector3(0, 1, 0), 0);
