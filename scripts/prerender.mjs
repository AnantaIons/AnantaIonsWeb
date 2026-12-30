/* Prerender: renders every page to static HTML at build time.

   This is what makes the site legible to a crawler, an AI agent, or a visitor
   whose JavaScript never arrives — the content is in the document, not
   assembled after load. It also removes React from the critical rendering
   path, so the largest contentful paint is plain HTML and CSS.

   The client then hydrates the same markup. */

import { build } from 'vite';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { pages } from '../src/lib/pages.js';
import { PRICES, PRICE_LABEL, EARLIER, BATTERY, MAX_PANELS, readyMade } from '../src/content/pricing.js';
import { contact } from '../src/content/site.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SSR_OUT = resolve(ROOT, '.ssr-tmp');

console.log('prerender: building server bundle');
await build({
  root: ROOT,
  logLevel: 'warn',
  build: {
    ssr: resolve(ROOT, 'src/entry-server.jsx'),
    outDir: SSR_OUT,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'entry-server.js' } },
  },
});

const { render } = await import(pathToFileURL(resolve(SSR_OUT, 'entry-server.js')).href);

let injected = 0;
for (const page of pages) {
  const file = resolve(ROOT, 'dist', page.file);
  const shell = await readFile(file, 'utf8');
  if (!shell.includes('<!--app-->')) {
    throw new Error(`prerender: no <!--app--> marker in ${page.file}`);
  }
  const markup = render(page.component, page.props || {});
  /* A browser can keep a page from before an update, whose script no longer
     exists. Then nothing on the page would react, so load the new page, once. */
  const html = shell.replace('<!--app-->', markup).replace(/<script type="module" crossorigin src=/g,
    `<script type="module" crossorigin onerror="try{if(!sessionStorage.fresh){sessionStorage.fresh=1;location.reload()}}catch(e){}" src=`);
  await writeFile(file, html, 'utf8');
  injected += 1;
  console.log(`prerender: ${page.file}  ${(markup.length / 1024).toFixed(1)} kB of HTML`);
}

await rm(SSR_OUT, { recursive: true, force: true });
console.log(`prerender: ${injected} pages rendered`);

/* The board designer is a plain page: give it the site's real prices. */
const designer = resolve(ROOT, 'dist/display-designer.html');
const kind = (k) => ({ rate: PRICES[k].price, base: PRICES[k].base, smallest: PRICES[k].smallest, ready: readyMade(k).map((x) => ({ ...x, was: EARLIER[k][x.size] })) });
const rates = JSON.stringify({ single: kind('single'), rgb: kind('rgb'), battery: BATTERY, max: MAX_PANELS, wa: contact.whatsapp.value, label: PRICE_LABEL, till: EARLIER.till, show: EARLIER.show });
const before = await readFile(designer, 'utf8');
if (!/\/\*RATES\*\/.*\/\*END\*\//.test(before)) throw new Error('prerender: no RATES marker in display-designer.html');
await writeFile(designer, before.replace(/\/\*RATES\*\/.*\/\*END\*\//, () => rates), 'utf8');
console.log('prerender: designer prices written');
