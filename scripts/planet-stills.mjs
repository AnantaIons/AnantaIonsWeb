/* Renders one still of each planet (transparent WebP) for menus, page openings
   and browsers without WebGL. Run after changing components/planets.js:
   node scripts/planet-stills.mjs */
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const strip = (s) => s.replace(/^import .*$/gm, '').replace(/export (function|const)/g, '$1');
const planets = strip(await readFile('src/components/planets.js', 'utf8'));
const led = await readFile('src/components/LedMatrix.jsx', 'utf8');
const font = led.slice(led.indexOf('{', led.indexOf('export const FONT')), led.indexOf('};', led.indexOf('export const FONT')) + 1);
const { divisions } = await import('../src/content/divisions.js');
const sectors = Object.fromEntries(divisions.map((d) => [d.planet, d.sectors.length]));
const ids = ['engineering', 'digital', 'displays', 'design', 'components', 'research', 'next'];
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage();
await p.setContent(`<canvas id="c"></canvas><script>${planets}
const FONT=${font}; const SECTORS=${JSON.stringify(sectors)}; const c=document.getElementById('c'); const P=createPlanets(c,FONT,SECTORS,true);
const spins=[.4,.9,1.45,.2,.5,.4,0];
window.still=(i)=>{P.begin(720,720);P.draw({x:360,y:360,r:i===4?155:i===6?165:292,kind:i,light:[-.6,.45,.66],t:i===2?9.6:7,spin:spins[i]});const o=document.createElement('canvas');o.width=o.height=360;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,360,360);return o.toDataURL('image/webp',.86)}</script>`);
for (let i = 0; i < 7; i += 1) {
  const u = await p.evaluate((n) => window.still(n), i);
  await writeFile(`public/world/p_${ids[i]}.webp`, Buffer.from(u.split(',')[1], 'base64'));
}
await b.close();
console.log('planet stills written');
