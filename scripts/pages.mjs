/* Generates the per-page HTML entries from src/lib/pages.js, so <head>
   metadata, canonicals, Open Graph and JSON-LD cannot drift between pages.
   Runs before `vite build`. */

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, ORIGIN } from '../src/lib/pages.js';
import { graphFor } from '../src/lib/schema.js';
import { capabilities } from '../src/content/capabilities.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
/* Must match vite.config.js — these <head> links are written by hand, so Vite
   does not get a chance to prefix them. */
const BASE = process.env.BASE_PATH || '/';
/* A preview deployment is reachable by anyone with the link — GitHub Pages on
   a public repo cannot be otherwise — but it should not be discoverable.
   Until INDEXABLE=true, every page asks search engines to stay away and
   robots.txt disallows everything. Flip it for the real launch, once the
   placeholder projects are replaced and the intake form submits. */
const INDEXABLE = process.env.INDEXABLE === 'true';
const asset = (p) => `${BASE.replace(/\/$/, '')}${p}`;
/* The opening picture of a page is fetched together with the page. */
const FIRST = { home: 'story-1', engineering: 'work-eng', research: 'work-res', digital: 'work-dig', chakra: 'work-chk', careers: 'work-job', about: 'work-abt', shop: 'work-com', 'design-studio': 'work-des' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const html = (page) => {
  const url = `${ORIGIN}${asset(page.route)}`;
  const graph = JSON.stringify(graphFor(page, { capabilities }), null, 2)
    .replace(/</g, '\\u003c');
  /* Depth of the emitted file, not of the route: 404.html sits at the root
     even though its route has a segment. */
  const depth = '../'.repeat(page.file.split('/').length - 1);
  return `<!doctype html>
<html lang="en" class="no-js" data-page="${page.key}"${page.props ? ` data-props='${JSON.stringify(page.props).replace(/'/g, "&#39;")}'` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">${!INDEXABLE || page.indexable === false ? '\n<meta name="robots" content="noindex, nofollow">' : ''}
<meta name="theme-color" content="#080808">
<meta name="color-scheme" content="dark light">
<script>document.documentElement.classList.add("js");try{if(localStorage.getItem("theme")==="light"){document.documentElement.dataset.theme="light";document.querySelector('meta[name="theme-color"]').content="#F6F5F2"}}catch(e){}</script>

<meta property="og:type" content="website">
<meta property="og:site_name" content="Ananta Ions">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ORIGIN}${asset('/og-image.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Ananta Ions copper ring, complete with its gold ball.">
<meta property="og:locale" content="en">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ORIGIN}${asset('/og-image.jpg')}">

${page.indexable === false ? '' : `<link rel="alternate" type="text/markdown" href="${asset(page.route)}index.md" title="This page as Markdown">\n`}<link rel="alternate" type="text/plain" href="${asset('/llms.txt')}" title="Ananta Ions for AI agents">

<link rel="icon" href="${asset('/favicon-96.png')}?v=2" type="image/png" sizes="96x96">
<link rel="icon" href="${asset('/favicon.svg')}?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="${asset('/icon-180.png')}?v=2">

<link rel="preload" href="${asset('/fonts/jost-latin-var.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('/fonts/manrope-latin-var.woff2')}" as="font" type="font/woff2" crossorigin>${FIRST[page.key] ? `
<link rel="preload" as="image" fetchpriority="high" href="${asset(`/world/${FIRST[page.key]}.webp`)}" media="${page.key === 'home' ? '(min-aspect-ratio: 9001/10000)' : '(min-width: 900px)'}">
<link rel="preload" as="image" fetchpriority="high" href="${asset(`/world/${FIRST[page.key]}-tall.webp`)}" media="${page.key === 'home' ? '(max-aspect-ratio: 9/10)' : '(max-width: 899px)'}">` : ''}

<script type="application/ld+json">
${graph}
</script>
</head>
<body>
<div id="root"><!--app--></div>
<script type="module" src="${depth}src/entries/${page.entry || page.key}.jsx"></script>
</body>
</html>
`;
};

for (const page of pages) {
  const out = resolve(ROOT, page.file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html(page), 'utf8');
  console.log(`page  ${page.file}`);
}
