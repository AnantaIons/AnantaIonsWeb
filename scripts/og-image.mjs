/* Builds public/og-image.jpg, the picture shown when the site is shared on
   WhatsApp, LinkedIn or Google. Run: node scripts/og-image.mjs */
import { readFile, writeFile } from 'node:fs/promises';
import { launchBrowser } from './browser.mjs';
import { site } from '../src/content/site.js';
const b64 = async (p) => (await readFile(p)).toString('base64');
const img = await b64('public/world/hd0.webp'); const font = await b64('public/fonts/jost-latin-var.woff2');
const b = await launchBrowser(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<style>@font-face{font-family:J;src:url(data:font/woff2;base64,${font});font-weight:100 900}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#080808;font-family:J;color:#fff;position:relative;overflow:hidden}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:60% 50%}
i{position:absolute;inset:0;background:linear-gradient(to right,#080808 8%,rgba(8,8,8,.72) 40%,transparent 68%),linear-gradient(to top,#080808,transparent 30%)}
div{position:absolute;left:64px;top:56px;display:flex;align-items:center;gap:14px;font-size:38px;font-weight:500}
h1{position:absolute;left:64px;bottom:118px;font-size:66px;line-height:1.02;font-weight:400;letter-spacing:-.02em;width:560px}
p{position:absolute;left:64px;bottom:58px;font-size:27px;color:#D8D0C6}</style>
<img src="data:image/webp;base64,${img}"><i></i>
<div><svg width="62" height="62" viewBox="18 18 64 64"><path d="M60.99 26.44 A26 26 0 1 0 73.56 39.01" fill="none" stroke="#B86B43" stroke-width="10"/><circle cx="68.38" cy="31.62" r="5.6" fill="#CFA250"/></svg>Ananta Ions</div>
<h1>${site.proposition}</h1><p>LED boards, websites and engineering. Made in India.</p>`);
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await writeFile('public/og-image.jpg', await p.screenshot({ type: 'jpeg', quality: 86 })); await b.close(); console.log('og-image written');
