import { Stage, Vector3 } from './stage.js';
import { loadCars } from './kit/vehicles.js';
import { signsReady } from './kit/signs3d.js';
const q = new URLSearchParams(location.search), c = document.querySelector('canvas');
await loadCars('/models/petite.glb');
const st = new Stage(c); st.size(innerWidth, innerHeight, +(q.get('dpr') ?? 1.5));
const mods = { prio: () => import('./scenes/prio.js') };
const make = (await mods[q.get('s')]()).default, sc = make();
for (const [k, v] of q) if (k.startsWith('_')) sc.set(k.slice(1), v);
st.scene.add(sc.group); await signsReady(); st.light(0, 0, sc.radius);
if (q.get('n')) st.night(true);
sc.at(+(q.get('t') ?? 3)); console.log(JSON.stringify(sc.info()), sc.duration.toFixed(1));
const V = sc.views[q.get('v') ?? 'oblique']; st.scene.updateMatrixWorld(true);
if (V.of) { const car = V.of(); car.updateMatrixWorld(true); st.camera.fov = 62; st.camera.near = 0.08; st.camera.updateProjectionMatrix(); st.look(new Vector3(0.36, 1.22, 0.0).applyMatrix4(car.matrixWorld), new Vector3(0.3, 1.05, 10).applyMatrix4(car.matrixWorld)); }
else { st.camera.fov = V.fov; st.camera.updateProjectionMatrix(); st.look(new Vector3(...V.from), new Vector3(...V.to)); }
st.render(); requestAnimationFrame(() => { st.render(); document.title = 'ready ' + JSON.stringify(st.renderer.info.render); });
