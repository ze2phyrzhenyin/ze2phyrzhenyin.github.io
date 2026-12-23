// A static server for public/ and a Chromium, for steps.mjs and pdf.mjs. PLAYWRIGHT = folder whose node_modules has playwright, CHROMIUM = headless shell binary.
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '../../../public');
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary' };
export async function open(extra = {}) {
  const server = createServer((q, a) => {
    const path = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    if (path in extra) { a.writeHead(200, { 'content-type': TYPE['.html'] }); return a.end(extra[path]); }
    let f = join(root, normalize(path)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!f.startsWith(root) || !existsSync(f)) { a.writeHead(404); return a.end(); }
    a.writeHead(200, { 'content-type': TYPE[extname(f)] || 'application/octet-stream' }); a.end(readFileSync(f));
  }).listen(0, '127.0.0.1');
  await new Promise(r => server.once('listening', r));
  const { chromium } = createRequire(join(process.env.PLAYWRIGHT, 'package.json'))('playwright');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  return { browser, base: `http://127.0.0.1:${server.address().port}`, close: async () => { await browser.close(); server.close(); } };
}
