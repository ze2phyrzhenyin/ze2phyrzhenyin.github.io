// One transparent picture per assembly step, taken from the 3D model of the tutorial page → assets/steps/<n>.webp
//   PLAYWRIGHT=… CHROMIUM=… node station/steps.mjs <empty work folder>   (needs cwebp)
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { open } from './browser.mjs';
import { STEPS } from './content.mjs';
import { pub } from './render.mjs';
const work = process.argv[2]; mkdirSync(join(pub, 'assets/steps'), { recursive: true });
const { browser, base, close } = await open(), p = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' });
await p.goto(`${base}/guides/phone-automation/zh/airpods-build/`); await p.waitForFunction(() => window.__station?.ready);
await p.addStyleTag({ content: 'html,body,body *{background:transparent!important}body>*{visibility:hidden}.b-gl{position:fixed!important;visibility:visible;inset:0 auto auto 0!important;width:640px!important;height:480px!important;z-index:99;flex:none!important}.b-gl canvas{visibility:visible}.b-gl img{display:none!important}' });
await p.evaluate(() => { const g = document.querySelector('.b-gl'); document.body.append(g); });
for (let n = 0; n < STEPS.length; n++) {
  await p.evaluate(i => document.querySelector(`[data-see="${i}"]`).click(), n); await p.waitForTimeout(300);
  await p.evaluate(i => { for (const m of Object.values(window.__station.M)) m.visible = m.material.opacity === 1; document.querySelector(`[data-see="${i}"]`).click(); }, n); await p.waitForTimeout(300);
  await p.evaluate(() => { for (const m of Object.values(window.__station.M)) m.visible = true; });
  const png = join(work, `step-${n + 1}.png`); await p.locator('.b-gl').screenshot({ path: png, omitBackground: true });
  execFileSync('cwebp', ['-quiet', '-q', '82', png, '-o', join(pub, 'assets/steps', `${n + 1}.webp`)]);
}
await close();
