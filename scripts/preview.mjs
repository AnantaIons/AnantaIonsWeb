/* A copy of the site with relative links, for hosting it anywhere, at any path
   (a private preview, a USB stick). Usage:
     BASE_PATH=/__R__/ npm run build && node scripts/preview.mjs <out dir> */
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, relative, dirname } from 'node:path';
const out = process.argv[2];
await rm(out, { recursive: true, force: true });
await cp('dist', out, { recursive: true });
for (const x of ['design', 'llms.txt', 'llms-full.txt', 'sitemap.xml', 'robots.txt', 'og-image.jpg']) await rm(join(out, x), { recursive: true, force: true });
const walk = async (d) => (await Promise.all((await readdir(d, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)])))).flat();
for (const f of await walk(out)) {
  if (/\.(md|txt)$/.test(f)) { await rm(f); continue; }
  if (f.endsWith('.js')) { const s = await readFile(f, 'utf8'); if (s.includes('/__R__/')) await writeFile(f, s.replaceAll(/(["'`])\/__R__\/\1/g, '(window.__R__||"/")')); continue; }
  if (!f.endsWith('.html')) continue;
  let s = await readFile(f, 'utf8');
  if (!s.includes('/__R__/')) continue;
  const up = relative(dirname(f), out) ? `${relative(dirname(f), out)}/` : './';
  s = s.replace(/<link rel="alternate"[^>]*>\n?/g, '').replace(/<link rel="canonical"[^>]*>/, '')
    .replace(/(href|src|srcset|srcSet)="\/__R__\/([^"]*)"/g, (_, a, p) => `${a}="${up}${a === 'href' ? p.replace(/(^|\/)(?=$|[?#])/, '$1index.html') : p}"`)
    .replaceAll(/https?:\/\/[^"\s]*\/__R__\//g, 'https://anantaions.github.io/AnantaIonsWeb/').replaceAll('/__R__/', up);
  s = s.replace('<head>', `<head>\n<script>window.__R__="${up}";document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&a.origin===location.origin&&/\\/$/.test(a.pathname))a.href=a.href.replace(/\\/(?=$|[?#])/,"/index.html")},true)</script>`);
  if (f === join(out, 'index.html')) s = s.replace('</title>', '</title>\n<meta name="claude:search" content="Website preview for ANANTA IONS, a technology and engineering company from India. A copper ring on a circuit board opens into a universe of six planets, one for each division: engineering, digital, displays, design, components and research. Tap a planet to see its kinds of work. Dark, gold and copper.">');
  await writeFile(f, s);
}
console.log((await walk(out)).length, 'files');
