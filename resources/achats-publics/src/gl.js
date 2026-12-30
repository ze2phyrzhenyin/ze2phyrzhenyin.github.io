// Draws the three large exhibits. Their light is baked into textures (models/bake.py), so this only needs
// textured meshes, a blurred reflection on the floor and a few moving parts. World: x right, y away, z up.
import META from '../data/exhibits.json';
const NAMES = ['newsite', 'kitchen', 'oldsite'], rad = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => (t = clamp(t), t * t * (3 - 2 * t)), out3 = t => 1 - (1 - clamp(t)) ** 3;
const VS = `#version 300 es
in vec3 p; in vec2 t; uniform mat4 M, V; uniform float X, S; out vec2 u; out float h;
void main(){ vec4 w = M * vec4(p * 6.4, 1.); w.x += X; h = w.z; w.z *= S; u = vec2(t.x, 1. - t.y); gl_Position = V * w; }`;
const FS = `#version 300 es
precision highp float; in vec2 u; in float h; uniform sampler2D T; uniform float B, S; out vec4 o;
void main(){ vec3 c = texture(T, u).rgb * B; if (S < 0.) c *= exp(-max(h, 0.) * .32); o = vec4(c, 1.); }`;
const FV = `#version 300 es
in vec2 p; uniform mat4 V; out vec2 w; void main(){ w = p; gl_Position = V * vec4(p, 0., 1.); }`;
const FF = `#version 300 es
precision highp float; in vec2 w; uniform sampler2D T; uniform vec2 R; out vec4 o;
void main(){ float d = max(-w.y, 0.), l = 1.4 + min(d * .62, 4.4); vec2 u = gl_FragCoord.xy / R; vec3 c = vec3(0.); float s = 0.;
for (int i = -4; i <= 4; i++) { float f = float(i), g = exp(-f * f * .14); c += g * textureLod(T, u + vec2(f * .0012, f * (.003 + .0042 * d)), l).rgb; s += g; }
o = vec4(c / s * .34 * exp(-d * .2), 1.); }`;
const I4 = () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
const mul = (a, b) => { const r = new Float32Array(16); for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) r[c * 4 + i] = a[i] * b[c * 4] + a[4 + i] * b[c * 4 + 1] + a[8 + i] * b[c * 4 + 2] + a[12 + i] * b[c * 4 + 3]; return r; };
const move = (x, y, z) => { const m = I4(); m[12] = x; m[13] = y; m[14] = z; return m; };
const rotY = a => { const m = I4(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; };
const rotX = a => { const m = I4(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; };
const rotZ = a => { const m = I4(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[1] = s; m[4] = -s; m[5] = c; return m; };
const about = (x, y, z, ...m) => [move(x, y, z), ...m, move(-x, -y, -z)].reduce(mul);
const scaleZ = (z0, k) => { const m = I4(); m[10] = k; m[14] = z0 * (1 - k); return m; };
// the cup's way from the drawer to the worktop, as in models/things.py
const A = [-1.46, -.55, .86], C = [.84, -.12, .935], REST = .52;
const way = u => { const s = Math.sin(Math.PI * u), e = Math.abs(2 * u - 1) ** 6; return [mix(A[0], C[0], u), mix(A[1], C[1], u) - .12 * s, mix(A[2], C[2], u) + .62 * s + e * (u > .5 ? .08 : -.09)]; };
const P0 = way(REST);
const cupAt = t => { // seconds -> place on the way
  if (t < 1.5) return mix(REST, 1, ease(t / 1.5)); t = (t - 1.5) % 8.4;
  return t < 1.4 ? 1 : t < 4 ? 1 - ease((t - 1.4) / 2.6) : t < 5.4 ? 0 : t < 8 ? ease((t - 5.4) / 2.6) : 1; };

// what the exhibits do while nobody touches them, one after the other: the crane fits the module and takes it back, then the sun sets and rises
const LOOP = 17, craneAt = t => { t %= LOOP; return t < .5 ? 0 : t < 3.3 ? (t - .5) / 2.8 : t < 5.6 ? 1 : t < 8 ? 1 - (t - 5.6) / 2.4 : 0; };
const sunAt = t => { t = t % LOOP - 9.2; return t < 0 || t > 5 ? 1 : t < 1.7 ? 1 - ease(t / 1.7) : t < 2.1 ? 0 : out3((t - 2.1) / 2.6); };
async function load(base) {
  const bmp = async f => { const r = await fetch(base + f); if (!r.ok) throw Error(f); return createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); };
  return Promise.all(NAMES.map(async g => {
    const head = META[g], r = await fetch(`${base}${g}.${head.h}.bin`); if (!r.ok) throw Error(g);
    const [raw, ...imgs] = await Promise.all([new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), ...head.parts.map(p => bmp(`${g}.${p.n}.${p.h}.webp`))]);
    const b = new Uint8Array(raw); let o = 0;
    const plane = n => { const lo = b.subarray(o, o + n), hi = b.subarray(o + n, o + 2 * n); o += 2 * n; return i => lo[i] | hi[i] << 8; };
    return { x: head.x, parts: head.parts.map((p, k) => {
      const buf = new ArrayBuffer(p.v * 12), s = new Int16Array(buf), us = new Uint16Array(buf);
      for (let a = 0; a < 5; a++) { const at = plane(p.v); let q = 0; for (let i = 0; i < p.v; i++) { const z = at(i); q = q + ((z >>> 1) ^ -(z & 1)); if (a < 3) s[i * 6 + a] = q; else us[i * 6 + a + 1] = q; } }
      const at = plane(p.i), idx = new Uint32Array(p.i); let hw = 0; for (let i = 0; i < p.i; i++) { const c = at(i); idx[i] = hw - c; if (!c) hw++; }
      if (p.n === 'dots') { // sort the triangles along the way, so that a gap can follow the cup
        const n = p.i / 3, cx = i => s[idx[i * 3] * 6], order = [...Array(n).keys()].sort((i, j) => cx(i) - cx(j)), so = new Uint32Array(p.i); order.forEach((t, i) => so.set(idx.subarray(t * 3, t * 3 + 3), i * 3)); idx.set(so);
        p.xs = order.map((_, i) => s[idx[i * 3] * 6] / 32767 * 6.4); }
      return { n: p.n, buf, idx, img: imgs[k], xs: p.xs }; }) };
  }));
}
export async function createStage(canvas, base, { calm = false } = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' }); if (!gl) throw Error('no webgl2');
  const data = await load(base);
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.bindAttribLocation(p, 0, 'p'); gl.bindAttribLocation(p, 1, 't'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
  const mesh = prog(VS, FS), floor = prog(FV, FF), aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  for (const g of data) for (const p of g.parts) {
    p.vao = gl.createVertexArray(); gl.bindVertexArray(p.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, p.buf, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.SHORT, true, 12, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.UNSIGNED_SHORT, true, 12, 8);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, p.idx, gl.STATIC_DRAW); p.count = p.idx.length; gl.bindVertexArray(null);
    p.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, p.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p.img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4); p.img.close(); p.img = p.buf = p.idx = null;
  }
  const quad = gl.createVertexArray(); gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-16, -15, 16, -15, -16, 1.4, 16, 1.4]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  const rt = { f: gl.createFramebuffer(), t: gl.createTexture(), d: gl.createRenderbuffer(), w: 0, h: 0 };
  const size = () => { // canvas and reflection buffer follow the element
    const r = Math.min(s.cap, devicePixelRatio || 1), W = canvas.clientWidth, H = canvas.clientHeight, w = Math.round(W * r), h = Math.round(H * r); if (!w || !h) return false;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; rt.w = Math.ceil(w / 2); rt.h = Math.ceil(h / 2);
      gl.bindTexture(gl.TEXTURE_2D, rt.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, rt.w, rt.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindRenderbuffer(gl.RENDERBUFFER, rt.d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, rt.w, rt.h); gl.bindFramebuffer(gl.FRAMEBUFFER, rt.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, rt.t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rt.d); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
    return { W, H }; };
  // camera: the point (tx, ty, tz) appears at (sx, sy) css pixels, k pixels per metre there, seen from distance d
  const matrix = (c, W, H) => {
    const cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch), r = [cy, sy, 0], u = [-sy * sp, cy * sp, cp], b = [sy * cp, -cy * cp, sp], T = [c.tx, c.ty, c.tz], dot = v => v[0] * T[0] + v[1] * T[1] + v[2] * T[2];
    const n = Math.max(1, c.d - 14), f = c.d + 20, D = [-b[0], -b[1], -b[2], c.d + dot(b)], R = [...r, -dot(r)], U = [...u, -dot(u)], m = new Float32Array(16), a = 2 * c.sx / W - 1, e = 1 - 2 * c.sy / H, kx = 2 * c.k * c.d / W, ky = 2 * c.k * c.d / H;
    for (let i = 0; i < 4; i++) { m[i * 4] = a * D[i] + kx * R[i]; m[i * 4 + 1] = e * D[i] + ky * U[i]; m[i * 4 + 2] = D[i] * (f + n) / (f - n) - (i === 3 ? 2 * f * n / (f - n) : 0); m[i * 4 + 3] = D[i]; }
    return m; };
  const s = { focus: -1, last: 0, f: 0, fx: 0, yaw: 0, yawTo: 0, slide: 0, slideTo: 0, hover: -1, on: [1, 1, 1], fit: 0, since: 0, born: 0, touched: 0, shown: true, home: null, near: null, amb: 0, ambAt: 0, pop: -1e5, was: false, sun: 1, dead: false, cap: 2, still: calm, lx: 0, ly: 0, lxTo: 0, lyTo: 0, n: 0, sum: 0 }; let raf = 0, prev = 0;
  const HOME_YAW = [.3, -.34, .32], pose = {};
  function parts(now) { // where the moving parts are
    const t = calm ? 0 : (now - s.born) / 1000, a = s.focus >= 0 ? (now - s.since) / 1000 : 99, u = calm ? REST : cupAt(t), w = way(u), end = Math.abs(2 * u - 1) ** 6;
    pose.cup = mul(move(w[0] - P0[0], w[1] - P0[1], w[2] - P0[2]), about(P0[0], P0[1], P0[2] - .08, rotY(end * 10 * rad))); pose.u = u;
    const free = !calm && s.f < .02 && s.focus < 0, g = s.focus === 0 && !calm ? a : 99; if (free) { s.amb += Math.min(.05, (now - s.ambAt) / 1000); s.sun = sunAt(s.amb); s.fit = craneAt(s.amb); } else if (s.focus === 0) s.sun = calm ? 1 : g < .55 ? Math.min(s.sun, 1 - ease(g / .55)) : out3((g - .55) / 2.3); else s.sun += (1 - s.sun) * .08; s.ambAt = now; if (s.fit > .97 && !s.was) s.pop = now; s.was = s.fit > .97;
    pose.sun = move(0, 0, -.6 * (1 - s.sun)); pose.land = scaleZ(.931, mix(.05, 1, ease(s.sun * 1.15))); pose.shackle = move(0, 0, .11 * ease(g / .4) * (1 - ease((g - 2.2) / .35)));
    const sway = calm ? 0 : Math.sin(t * .9) * .022 * (1 - ease(s.fit * 3)), hang = about(.44, -.55, 3.86, rotY(sway)), q = ease(s.fit * 1.25), z = -.56 * ease((s.fit - .15) / .6), y = .55 * ease((s.fit - .5) / .5);
    pose.block = [hang, move(0, y, z), about(.44, -.55, 2.16, rotY(5 * rad * q), rotZ(8 * rad * q))].reduce(mul);
    pose.hook = mul(hang, move(0, y, z)); const len = .45 - z, long = I4(); long[10] = Math.hypot(len, y) / .45; pose.cable = mul(hang, about(.44, -.55, 3.86, rotX(Math.atan2(y, len)), long)); }
  function draw(V, S) {
    gl.useProgram(mesh.p); gl.uniformMatrix4fv(mesh.u.V, false, V); gl.uniform1f(mesh.u.S, S); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(mesh.u.T, 0);
    data.forEach((g, i) => { const b = s.on[i]; if (b < .012) return; gl.uniform1f(mesh.u.X, g.x); gl.uniform1f(mesh.u.B, i === 2 && !calm ? b * (1 + .2 * Math.exp((s.pop - prev) / 260)) : b);
      for (const p of g.parts) { const m = pose[p.n] || ID; gl.uniformMatrix4fv(mesh.u.M, false, m); gl.bindTexture(gl.TEXTURE_2D, p.tex); gl.bindVertexArray(p.vao);
        if (p.xs) { const x = way(pose.u)[0], lo = p.xs.findIndex(v => v > x - .15), hi = p.xs.findIndex(v => v > x + .19), L = lo < 0 ? p.xs.length : lo, H = hi < 0 ? p.xs.length : hi; if (L) gl.drawElements(gl.TRIANGLES, L * 3, gl.UNSIGNED_INT, 0); if (H < p.xs.length) gl.drawElements(gl.TRIANGLES, (p.xs.length - H) * 3, gl.UNSIGNED_INT, H * 12); }
        else gl.drawElements(gl.TRIANGLES, p.count, gl.UNSIGNED_INT, 0); } }); }
  const ID = I4();
  function frame(now) {
    raf = 0; const gap = now - prev, dt = Math.min(.05, gap / 1000 || .016); prev = now;
    if (gap > 0 && gap < 400 && !s.still) { s.sum += gap; if (++s.n === 45) { const a = s.sum / 45; s.n = s.sum = 0; if (a > 34) { if (s.cap > 1) s.cap = 1; else if (a > 60) s.still = true; } } } // slow machine: fewer pixels first, then no idle motion
    const z = size(); if (!z || s.dead) return;
    const to = (v, t, r) => Math.abs(t - v) < .0006 ? t : calm ? t : v + (t - v) * (1 - Math.exp(-dt * r)); let busy = false; const step = (k, t, r) => { const v = to(s[k], t, r); if (v !== s[k]) busy = true; s[k] = v; };
    const goal = s.focus >= 0 ? 1 : 0, sp = dt / (calm ? .001 : .95); if (s.f !== goal) { s.f = clamp(s.f + (goal ? sp : -sp)); busy = true; }
    step('yaw', s.focus >= 0 ? s.yawTo : 0, 7); step('slide', s.slideTo, 6); step('lx', s.lxTo, 3.5); step('ly', s.lyTo, 3.5); if (s.focus >= 0) step('fx', data[s.focus].x, s.f < .05 ? 1e3 : 6);
    const ft = s.focus === 2 && (now - s.since) > 700 ? 1 : 0; if (s.fit !== ft && (s.focus >= 0 || s.f > .02)) { s.fit = calm ? ft : clamp(s.fit + (ft ? dt / 2.6 : -dt / .7)); busy = true; } if (s.focus >= 0 && now - s.since < 3200) busy = true;
    s.on.forEach((v, i) => { const t = s.focus >= 0 ? (i === s.focus ? 1.04 : 0) : s.hover >= 0 && i !== s.hover ? .5 : 1; const n = to(v, t, 5); if (n !== v) busy = true; s.on[i] = n; });
    const e = ease(s.f), h = s.home(z.W, z.H, s.slide), n = s.near(z.W, z.H), c = {}; for (const k of ['ty', 'tz', 'pitch', 'd', 'sx', 'sy']) c[k] = mix(h[k], n[k], e); c.tx = mix(h.tx, s.fx, e); c.k = Math.exp(mix(Math.log(h.k), Math.log(n.k), e)); c.yaw = s.yaw * e + s.lx * (1 - .5 * e); c.pitch += s.ly * (1 - .5 * e);
    parts(now); const V = matrix(c, z.W, z.H); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, rt.f); gl.viewport(0, 0, rt.w, rt.h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); draw(V, -1); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, rt.t); gl.generateMipmap(gl.TEXTURE_2D);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); draw(V, 1);
    gl.useProgram(floor.p); gl.uniformMatrix4fv(floor.u.V, false, V); gl.uniform2f(floor.u.R, canvas.width, canvas.height); gl.bindTexture(gl.TEXTURE_2D, rt.t); gl.uniform1i(floor.u.T, 0); gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null);
    if (busy || (s.shown && !s.still && (now - s.touched < 45000 || s.amb % LOOP < 14.4))) wake(); }
  function wake() { if (!raf && s.shown && !s.dead && !document.hidden) raf = requestAnimationFrame(frame); }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); s.dead = true; canvas.dispatchEvent(new Event('lost')); });
  document.addEventListener('visibilitychange', () => { prev = performance.now(); wake(); });
  const touch = () => { s.touched = performance.now(); wake(); };
  return {
    names: NAMES, state: s, touch, wake,
    start(home, near) { s.home = home; s.near = near; s.born = s.touched = performance.now(); frame(s.born); wake(); },
    now() { if (raf) cancelAnimationFrame(raf); raf = 0; frame(performance.now()); },
    focus(i) { const n = performance.now(); if (i >= 0 && i !== s.focus) { s.since = n; s.yawTo = HOME_YAW[i]; if (s.focus < 0 && s.f < .05) { s.fx = data[i].x; s.yaw = 0; } } if (i < 0) s.amb = 16.2; s.focus = i; touch(); },
    turn(dx) { s.yawTo = clamp(s.yawTo + dx, -.56, .56); touch(); },
    look(x, y) { if (calm) return; s.lxTo = x * .085; s.lyTo = y * .03; touch(); },
    hover(i) { if (s.hover !== i) { s.hover = i; touch(); } }, slide(i) { s.slideTo = i; touch(); },
    show(v) { s.shown = v; prev = performance.now(); if (v) touch(); }, };
}
