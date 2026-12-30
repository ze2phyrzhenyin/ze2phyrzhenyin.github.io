// node resources/tous-les-jours/points.mjs <points.json of the 3D scene>   writes media/images/points.json in the page's terms (fractions of the picture)
import { readFileSync, writeFileSync } from 'node:fs';
const src = JSON.parse(readFileSync(process.argv[2])), out = {}, r = n => +n.toFixed(5), rect = b => b && { x: r(b[0]), y: r(b[1]), w: r(b[2] - b[0]), h: r(b[3] - b[1]) };
const NAMES = { tete_moi_guichet: 'moi-guichet', tete_moi_quai: 'moi-quai', tete_employee: 'employee', tete_employe: 'clerk', tete_agent: 'clerk', tete_moi: 'moi', tete_lea: 'lea' };
for (const [k, q] of Object.entries(src)) {
  const p = q.points ? q : { ...q, points: q };
  const heads = {}; for (const [n, v] of Object.entries(p.points)) if (NAMES[n]) heads[NAMES[n]] = { x: v[0], y: v[1] };
  const board = rect(p.points.tableau), calendar = rect(p.points.calendrier); if (board) heads.board = { x: r(board.x + board.w / 2), y: r(board.y + board.h), up: true };
  out[k] = { w: p.frame_px[0], h: p.frame_px[1], ...(board && { board }), ...(calendar && { calendar }), heads, ...(p.points.horloge && { clock: p.points.horloge.map(r) }), ...(p.train && { train: r((p.train.travel_left_with_shadow_m + .1) / p.width_m) }) };
}
writeFileSync(new URL('media/images/points.json', import.meta.url), JSON.stringify(out)); console.log(JSON.stringify(out, null, 1));
