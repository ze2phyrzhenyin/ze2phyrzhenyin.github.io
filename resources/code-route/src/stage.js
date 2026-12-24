import { ACESFilmicToneMapping, AmbientLight, BackSide, Color, DirectionalLight, HemisphereLight, Mesh, MathUtils, MeshBasicMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PMREMGenerator, Scene, ShaderMaterial, SphereGeometry, Vector3, WebGLRenderer, CanvasTexture, EquirectangularReflectionMapping, SRGBColorSpace } from 'three';
void ACESFilmicToneMapping; void AmbientLight; void MathUtils; void MeshBasicMaterial;

import { materials } from './kit/materials.js';

/** Sky for reflections and soft light: bright overhead, a warm horizon, light ground. */
function skyMap(renderer, night) {
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(50, 32, 16), new ShaderMaterial({
    side: BackSide, uniforms: { n: { value: night ? 1 : 0 } },
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform float n; void main(){ float h = d.y;
      vec3 day = h>0. ? mix(vec3(1.05,1.03,.98), vec3(.52,.68,.95), pow(h,.55)) : mix(vec3(.72,.71,.68), vec3(.5,.49,.47), pow(-h,.5));
      day += vec3(1.,.93,.8)*3.*pow(max(0.,dot(d,normalize(vec3(-.45,.62,.42)))),24.);
      vec3 nt = h>0. ? mix(vec3(.055,.07,.1), vec3(.012,.018,.035), pow(h,.5)) : vec3(.012);
      gl_FragColor = vec4(mix(day, nt, n), 1.); }` })));
  const p = new PMREMGenerator(renderer), t = p.fromScene(s, 0.02).texture; p.dispose(); return t;
}

/** What a mirror sees past the edge of the model: sky above the horizon, open country below. */
function country(sky, horizon, land) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, sky); g.addColorStop(0.55, sky); g.addColorStop(1, horizon); x.fillStyle = g; x.fillRect(0, 0, 4, 128);
  const e = x.createLinearGradient(0, 128, 0, 256); e.addColorStop(0, horizon); e.addColorStop(0.03, land); e.addColorStop(1, land); x.fillStyle = e; x.fillRect(0, 128, 4, 128); const t = new CanvasTexture(c); t.mapping = EquirectangularReflectionMapping; t.colorSpace = SRGBColorSpace; return t;
}
const COUNTRY = { day: ['#a9c3d8', '#dfe8ec', '#a7aca1'], dusk: ['#1c2733', '#7d6a62', '#23282a'], night: ['#0b0f16', '#161c26', '#0c0f10'] };

export class Stage {
  constructor(canvas) {
    const r = this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.localClippingEnabled = true; r.toneMapping = NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
    this.scene = new Scene(); this.camera = new PerspectiveCamera(26, 1, 1, 900);
    this.sun = new DirectionalLight(0xfff1dc, 3.1); this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096); this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.03; this.sun.shadow.radius = 3;
    this.fill = new HemisphereLight(0xdfe9f7, 0xcfc8ba, 0.25);
    this.scene.add(this.sun, this.sun.target, this.fill);
    this.env = [skyMap(r, false), skyMap(r, true)];
    this.mood('day');
  }
  /** day | dusk | night */
  mood(m) {
    const k = { day: [0, 0.62, 3.1, 0xfff1dc, 0.25, 1, 0.12], dusk: [0, 0.34, 1.35, 0xffe3cb, 0.85, 0.94, 0.3], night: [1, 1.3, 0.16, 0x9fb6e8, 0.05, 1.1, 0.05] }[m];
    this.now = m; materials().asphalt.normalScale.setScalar(m === 'night' ? 0.22 : 1); materials().grass.normalScale?.setScalar(m === 'night' ? 0.3 : 1); this.backdrop = (this.lands ??= {})[m] ??= country(...COUNTRY[m]); this.scene.environment = this.env[k[0]]; this.scene.environmentIntensity = k[1]; this.sun.intensity = k[2]; this.sun.color.set(k[3]); this.fill.intensity = k[4]; this.fill.color.set(m === 'dusk' ? 0x8fabdd : 0xdfe9f7); this.fill.groundColor.set(m === 'dusk' ? 0x5a6270 : 0xcfc8ba); this.renderer.toneMappingExposure = k[5];
    this.scene.traverse(o => { for (const x of Array.isArray(o.material) ? o.material : [o.material]) if (x?.userData?.sign) x.emissiveIntensity = k[6]; });
  }
  light(cx, cz, r) { this.sun.position.set(cx - 0.62 * r * 2, 0.86 * r * 2, cz + 0.5 * r * 2); this.sun.target.position.set(cx, 0, cz); const c = this.sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = r * 5; c.updateProjectionMatrix(); }
  size(w, h, dpr) { this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
  look(from, to) { this.camera.position.copy(from); this.camera.lookAt(to); }
  /** car: the one we sit in; its three mirrors are drawn first. */
  render(car) {
    const r = this.renderer;
    if (car?.mirrors) {
      const auto = r.shadowMap.autoUpdate; this.scene.background = this.backdrop; 
      this.back ??= new PerspectiveCamera(30, 1, 0.3, 400);
      for (const m of car.mirrors) {
        const d = m.userData, c = this.back; car.cabGlass(false, d.side); m.getWorldPosition(c.position); c.fov = d.fov; c.aspect = d.w / d.h; c.updateProjectionMatrix(); c.rotation.set(0, 0, 0); c.up.set(0, 1, 0); _v.set(...d.to).applyMatrix4(car.body.matrixWorld); c.lookAt(_v);
        r.setRenderTarget(d.target); r.clear(); r.render(this.scene, c); r.shadowMap.autoUpdate = false;
      }
      r.setRenderTarget(null); this.scene.background = null; r.shadowMap.autoUpdate = auto; car.cabGlass(true);
    }
    r.render(this.scene, this.camera);
  }
}
const _v = new Vector3();
export { Vector3, Color };
