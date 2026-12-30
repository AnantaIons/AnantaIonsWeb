/* Screenshots of the demo websites for the tiles on the Digital page.
   Run after changing anything in public/demos: node scripts/demo-shots.mjs */
import { mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';
import { launchOptions } from './browser.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const TYPE = { html: 'text/html', css: 'text/css', js: 'text/javascript', webp: 'image/webp', woff2: 'font/woff2' };
const srv = createServer(async (q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  try { const b = await readFile(`public${p}`); r.writeHead(200, { 'content-type': TYPE[p.split('.').pop()] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(8199);
await mkdir('public/demos/shots', { recursive: true });
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : launchOptions());
for (const id of ['commerce', 'coaching', 'restaurant', 'business', 'portfolio', 'clinic']) {
  for (const [name, w, h, out] of [['', 1440, 900, 1200], ['-phone', 390, 780, 360]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: name ? 2 : 1 });
    await p.goto(`http://localhost:8199/demos/${id}/?tile=1`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: `/tmp/shot-${id}${name}.png` });
    if (process.env.FULL) await p.screenshot({ path: `/tmp/s/t_${id}${name}.png`, fullPage: true });
    execFileSync('python3', ['-c', `from PIL import Image; im=Image.open('/tmp/shot-${id}${name}.png').convert('RGB'); im.resize((${out},${out}*im.size[1]//im.size[0]),Image.LANCZOS).save('public/demos/shots/${id}${name}.webp',quality=82,method=6)`]);
    await p.close();
  }
}
await b.close(); srv.close();
