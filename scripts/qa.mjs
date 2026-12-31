/* ============================================================================
   QA — the audit that decides whether this build is launch-ready.

   Runs against the real production build in dist/, not the dev server:
     1. accessibility   axe-core (WCAG 2.2 A + AA) on every route, at desktop
                        and at 390px, plus keyboard-reachability checks
     2. responsive      horizontal overflow and tap-target size at 9 widths
     3. content         every unverified claim in the content model
     4. structure       one h1 per page, heading order, landmarks, alt text
     5. seo             title, description, canonical, OG, JSON-LD per page
     6. weight          transferred bytes against a budget
     7. no-js           the page is still readable with scripting disabled

   Exit code is non-zero if anything in 1, 2, 4, 5, 6 or 7 fails. Unverified
   CONTENT is reported but does not fail the run — it is the client's to
   resolve, and the report says so explicitly.
   ========================================================================= */

import { launchBrowser } from './browser.mjs';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { pages, ORIGIN } from '../src/lib/pages.js';
import { projects } from '../src/content/projects.js';
import { contact } from '../src/content/site.js';
import { owner } from '../src/content/owner.js';

const require = createRequire(import.meta.url);
const AXE = require.resolve('axe-core/axe.min.js');
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PREFIX = (process.env.BASE_PATH || '/').replace(/\/$/, '');
/* The server root, and the site root under it. Pathnames taken from emitted
   absolute URLs already carry PREFIX, so those are fetched against BASE_ROOT. */
const BASE_ROOT = process.env.QA_BASE || 'http://localhost:8125';
const BASE = BASE_ROOT + PREFIX;
const WIDTHS = [360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const JS_BUDGET_KB = 120;   // gzip-equivalent raw budget for first-load JS
const CSS_BUDGET_KB = 104; // raised 2026-12-31 for the white theme and the pencil layer (gzipped it is ~22 kB)

const out = [];
const fail = [];
const warn = [];
const say = (s = '') => { out.push(s); console.log(s); };
const check = (ok, label, detail = '') => {
  if (!ok) fail.push(`${label}${detail ? ` — ${detail}` : ''}`);
  say(`  ${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  ${detail}` : ''}`);
  return ok;
};

const axeSource = await readFile(AXE, 'utf8');
const browser = await launchBrowser();

/* ---- 1 + 4 + 5: per-route audit ---------------------------------------- */
say('ACCESSIBILITY, STRUCTURE & SEO');
for (const page of pages) {
  say(`\n ${page.route}`);
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const consoleErrors = [];
  p.on('pageerror', (e) => consoleErrors.push(String(e).slice(0, 120)));
  p.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 120)); });
  await p.goto(BASE + page.route, { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);

  await p.addScriptTag({ content: axeSource });
  const results = await p.evaluate(async () => window.axe.run(document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
  }));
  const violations = results.violations.filter((v) => v.impact !== 'minor' || v.id !== 'region');
  check(violations.length === 0, 'axe (desktop)',
    violations.map((v) => `${v.id}×${v.nodes.length}`).join(', '));

  // Same audit at the narrowest supported width — layout changes can introduce
  // contrast and target-size failures that only exist on mobile.
  await p.setViewportSize({ width: 390, height: 844 });
  await p.waitForTimeout(400);
  const mobileRes = await p.evaluate(async () => window.axe.run(document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
  }));
  check(mobileRes.violations.length === 0, 'axe (390px)',
    mobileRes.violations.map((v) => `${v.id}×${v.nodes.length}`).join(', '));
  await p.setViewportSize({ width: 1440, height: 900 });

  // The same words on the white theme.
  const white = await p.evaluate(async () => {
    document.documentElement.dataset.theme = 'light'; await new Promise((r) => { setTimeout(r, 450); });
    const r = await window.axe.run(document, { runOnly: { type: 'rule', values: ['color-contrast'] } });
    delete document.documentElement.dataset.theme; return r.violations.flatMap((v) => v.nodes.map((n) => n.target.join(' ')));
  });
  check(white.length === 0, 'contrast (light theme)', white.slice(0, 3).join(', '));

  const meta = await p.evaluate(() => {
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')]
      .map((h) => Number(h.tagName[1]));
    let ordered = true;
    for (let i = 1; i < headings.length; i += 1) {
      if (headings[i] - headings[i - 1] > 1) ordered = false;
    }
    return {
      h1: document.querySelectorAll('h1').length,
      ordered,
      main: document.querySelectorAll('main').length,
      nav: document.querySelectorAll('nav').length,
      imagesMissingAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      title: document.title,
      desc: document.querySelector('meta[name=description]')?.content || '',
      canonical: document.querySelector('link[rel=canonical]')?.href || '',
      og: ['og:title', 'og:description', 'og:image', 'og:url']
        .every((k) => !!document.querySelector(`meta[property="${k}"]`)?.content),
      ogImage: document.querySelector('meta[property="og:image"]')?.content || '',
      ogUrl: document.querySelector('meta[property="og:url"]')?.content || '',
      ldUrls: (() => {
        const el = document.querySelector('script[type="application/ld+json"]');
        if (!el) return [];
        const out = [];
        const walk = (v) => {
          if (typeof v === 'string') { if (/^https?:\/\//.test(v)) out.push(v); return; }
          if (Array.isArray(v)) return v.forEach(walk);
          if (v && typeof v === 'object') return Object.values(v).forEach(walk);
        };
        try { walk(JSON.parse(el.textContent)); } catch { /* reported elsewhere */ }
        return [...new Set(out)];
      })(),
      ld: (() => {
        const el = document.querySelector('script[type="application/ld+json"]');
        if (!el) return null;
        try { return JSON.parse(el.textContent); } catch { return null; }
      })(),
      skip: !!document.querySelector('.skip-link'),
      lang: document.documentElement.lang,
    };
  });

  check(meta.h1 === 1, 'exactly one h1', `found ${meta.h1}`);
  check(meta.ordered, 'heading levels never skip');
  check(meta.main === 1 && meta.nav >= 1, 'landmarks present');
  check(meta.imagesMissingAlt === 0, 'every image has alt', `${meta.imagesMissingAlt} missing`);
  check(meta.skip, 'skip link present');
  check(meta.lang === 'en', 'html lang set');
  check(!!meta.title && meta.title.length <= 70, 'title present and <= 70 chars', `${meta.title.length}`);
  check(meta.desc.length >= 70 && meta.desc.length <= 200, 'meta description 70–200 chars', `${meta.desc.length}`);
  check(meta.canonical === `${ORIGIN}${PREFIX}${page.route}`, 'canonical correct', meta.canonical);
  check(meta.og, 'open graph complete');
  /* Presence is not correctness. A shipped og:image that 404s looks fine in the
     markup and is invisible until someone shares a link, so the referenced
     asset is actually fetched — and every absolute internal URL the page
     advertises (og:url, and the URLs inside the JSON-LD graph) is resolved back
     against the server under test. This is what caught og:image and the
     structured-data URLs losing the deploy prefix. */
  const advertised = [meta.ogImage, meta.ogUrl, ...meta.ldUrls]
    .filter((u) => u.startsWith(ORIGIN));
  const broken = [];
  for (const u of advertised) {
    const local = BASE_ROOT + new URL(u).pathname;
    try {
      const r = await fetch(local, { redirect: 'follow' });
      if (!r.ok) broken.push(`${r.status} ${u}`);
    } catch (e) { broken.push(`unreachable ${u}`); }
  }
  check(advertised.length > 0, 'page advertises absolute URLs to verify', `${advertised.length}`);
  check(broken.length === 0, 'every advertised URL resolves', broken.join(' | '));
  check(!!meta.ld && Array.isArray(meta.ld['@graph']) && meta.ld['@graph'].length >= 3,
    'JSON-LD graph present');
  check(consoleErrors.length === 0, 'no console errors', consoleErrors.join(' | '));

  // Duplicate ids break `url(#…)` references and label associations. SVG
  // <defs> in a component rendered twice on one page is the usual source.
  const dupes = await p.evaluate(() => {
    const seen = new Map();
    for (const el of document.querySelectorAll('[id]')) seen.set(el.id, (seen.get(el.id) || 0) + 1);
    return [...seen].filter(([, n]) => n > 1).map(([id, n]) => `#${id}×${n}`);
  });
  check(dupes.length === 0, 'no duplicate ids', dupes.join(', '));

  // SVG type that renders under 9px on screen is decoration pretending to be
  // a label. Either scale it or hide it and let the HTML carry the meaning.
  const tiny = await p.evaluate(() => {
    const out = [];
    for (const t of document.querySelectorAll('svg text')) {
      if (getComputedStyle(t).display === 'none' || !t.ownerSVGElement) continue;
      const svg = t.ownerSVGElement;
      const scale = svg.getBoundingClientRect().width / (svg.viewBox.baseVal.width || 1);
      const px = parseFloat(getComputedStyle(t).fontSize) * scale;
      if (px < 9) out.push(`"${t.textContent.slice(0, 10)}" ${px.toFixed(1)}px`);
    }
    return [...new Set(out)];
  });
  check(tiny.length === 0, 'no illegible SVG type', tiny.slice(0, 3).join(', '));

  // Keyboard: the primary CTA must be reachable, and focus must be visible.
  const kb = await p.evaluate(() => {
    const el = document.querySelector('.skip-link');
    el?.focus();
    const style = getComputedStyle(el, ':focus-visible');
    return { focused: document.activeElement === el, outline: style.outlineWidth };
  });
  check(kb.focused, 'skip link is focusable');

  await p.close();
}

/* ---- 1b: deep links --------------------------------------------------- */
/* Hydration changes the stack's height, and the browser's scroll anchoring
   moves the page in response — which used to land fragment links hundreds of
   pixels from their target. */
say('\nDEEP LINKS');
for (const [route, frag] of [['/displays/', 'studio'], ['/displays/', 'layouts'], ['/displays/', 'solutions'], ['/displays/', 'why'], ['/displays/', 'uses'], ['/displays/', 'boards'], ['/displays/', 'questions'], ['/displays/', 'p10-display-controller'], ['/careers/', 'apply'], ...(owner.team.length ? [['/about/', 'people']] : []), ['/about/', 'name'], ['/about/', 'careers'], ['/displays/', 'campus'], ['/displays/', 'size'], ['/displays/', 'order'], ['/displays/', 'pricing'],
                             ['/learn/', 'projects'], ['/shop/', 'catalogue'],
                             ['/start/', 'contact'], ['/learn/', 'gsm-remote-controller'],
                             ['/', 'work'], ['/engineering/', 'work'], ['/engineering/', 'how'], ['/digital/', 'get'], ['/shop/', 'how'], ['/learn/', 'mentorship'], ['/projects/', 'gsm-water-guard'], ['/displays/', 'gsm-sms-notice-board'], ['/displays/', 'parts'], ['/displays/', 'projects'], ['/research/', 'body-parts'], ['/research/', 'medicine'], ['/digital/', 'experience']]) {
  const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto(`${BASE}${route}#${frag}`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1400);
  const r = await p.evaluate(() => {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return { ok: false, why: 'no such element' };
    const box = el.getBoundingClientRect();
    // Scrolled down, the header is out of the way and covers no height.
    const bar = document.querySelector('.masthead');
    const header = bar.classList.contains('is-away') ? 0 : bar.getBoundingClientRect().height;
    return { ok: box.top >= header - 4 && box.top < window.innerHeight, top: Math.round(box.top) };
  });
  check(r.ok, `${route}#${frag} lands on target`, `top ${r.top ?? r.why}`);
  await p.close();
}

/* ---- 1c: privacy ------------------------------------------------------ */
/* What content/policies.js promises: no cookies, and nothing is loaded from
   another company's server. */
say('\nPRIVACY');
{
  const cx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await cx.newPage(); const away = new Set(); const home = new URL(BASE).origin;
  p.on('request', (r) => { if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== home) away.add(new URL(r.url()).origin); });
  for (const page of pages) { await p.goto(BASE + page.route, { waitUntil: 'load' }); await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(150); }
  const cookies = await cx.cookies();
  check(cookies.length === 0, 'no cookies on any page', cookies.map((c) => c.name).join(', '));
  check(away.size === 0, 'nothing loaded from other companies', [...away].join(', '));
  await cx.close();
}

/* ---- 2: responsive ------------------------------------------------------ */
say('\nRESPONSIVE');
for (const width of WIDTHS) {
  const p = await browser.newPage({ viewport: { width, height: 900 } });
  const problems = [];
  for (const page of pages) {
    await p.goto(BASE + page.route, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(250);
    const r = await p.evaluate(() => {
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      const small = [...document.querySelectorAll('a,button,input,select,textarea')]
        .filter((el) => {
          if (el.closest('[hidden]') || el.offsetParent === null) return false;
          // WCAG 2.2 2.5.8 exempts a target that is inline inside a sentence.
          const inline = getComputedStyle(el).display === 'inline';
          const inProse = !!el.closest('p, .prose, dd');
          if (inline && inProse) return false;
          const b = el.getBoundingClientRect();
          return b.width > 0 && b.height > 0 && (b.height < 24 || b.width < 24);
        }).length;
      return { overflow, small };
    });
    if (r.overflow) problems.push(`${page.route} overflows`);
    if (r.small) problems.push(`${page.route} ${r.small} target(s) < 24px`);
  }
  check(problems.length === 0, `${width}px`, problems.join('; '));
  await p.close();
}

/* ---- 7: no-JavaScript --------------------------------------------------- */
say('\nWITHOUT JAVASCRIPT');
const noJsCtx = await browser.newContext({ javaScriptEnabled: false });
for (const page of pages) {
  const p = await noJsCtx.newPage();
  await p.goto(BASE + page.route, { waitUntil: 'domcontentloaded' });
  const r = await p.evaluate(() => ({
    text: document.getElementById('main')?.innerText.trim().length ?? 0,
    // Decorative nodes are not content: an aria-hidden SVG overlay at zero
    // opacity is a missing flourish, not an unreadable page.
    hidden: [...document.querySelectorAll('#main *')]
      .filter((el) => getComputedStyle(el).opacity === '0')
      .filter((el) => !el.closest('[aria-hidden="true"], [role="presentation"]')).length,
  }));
  /* A 404 is deliberately short, so the bar is "the page is really there",
     not "the page is long". Nothing hidden is the part that matters on both. */
  const floor = page.indexable === false ? 200 : 500;
  check(r.text > floor && r.hidden === 0, `${page.route} readable without JS`,
    `${r.text} chars (min ${floor}), ${r.hidden} hidden`);
  await p.close();
}
await noJsCtx.close();
await browser.close();

/* ---- 6: weight ---------------------------------------------------------- */
say('\nWEIGHT');
const distIndex = await readFile(resolve(ROOT, 'dist/index.html'), 'utf8');
/* The asset URLs carry the deploy prefix, so this has to match on it rather
   than on a bare /assets/. It used to be hardcoded, which meant that under
   BASE_PATH it matched nothing, measured nothing, and reported 0.0 kB as a
   pass — a budget check that silently stops checking is worse than one that
   fails, so the count is asserted below before the budgets are read. */
const assetRe = new RegExp(`(?:src|href)="(${PREFIX}/assets/[^"]+)"`, 'g');
const assets = [...distIndex.matchAll(assetRe)].map((m) => m[1]);
let js = 0; let css = 0;
for (const a of assets) {
  const onDisk = a.slice(PREFIX.length).replace(/^\//, '');
  const size = (await stat(resolve(ROOT, 'dist', onDisk))).size;
  if (a.endsWith('.js')) js += size; else if (a.endsWith('.css')) css += size;
}
check(assets.length > 0, 'weight budget found assets to measure', `${assets.length} files`);
check(js > 0 && css > 0, 'both JS and CSS were measured', `js ${js} B, css ${css} B`);
check(js / 1024 < JS_BUDGET_KB, `first-load JS under ${JS_BUDGET_KB} kB`, `${(js / 1024).toFixed(1)} kB`);
check(css / 1024 < CSS_BUDGET_KB, `CSS under ${CSS_BUDGET_KB} kB`, `${(css / 1024).toFixed(1)} kB`);

/* ---- 3: content integrity ---------------------------------------------- */
say('\nCONTENT INTEGRITY  (reported, does not fail the build)');
const unverified = projects.filter((p) => !p.verified);
for (const p of unverified) warn.push(`project "${p.title}" is unverified placeholder content`);
if (!contact.email.verified) warn.push('contact email is unconfirmed');
if (!contact.github?.verified) warn.push('GitHub organisation link is unconfirmed');
if (!contact.phone.value) warn.push('no phone number supplied');
if (!contact.location.value) warn.push('no location supplied');
if (!contact.formEndpoint && !contact.whatsapp?.value) warn.push('intake form has no endpoint — submission is disabled and says so');
for (const w of warn) say(`  TODO  ${w}`);

/* ---- verdict ------------------------------------------------------------ */
say('\n' + '='.repeat(72));
say(fail.length ? `FAILED — ${fail.length} issue(s)` : 'All technical checks passed.');
for (const f of fail) say(`  FAIL  ${f}`);
say(warn.length
  ? `NOT LAUNCH-READY: ${warn.length} content item(s) still unverified. See docs/CONTENT-TODO.md.`
  : 'Content: every item verified.');
say('='.repeat(72));

await writeFile(resolve(ROOT, 'docs/QA-REPORT.md'),
  ['# Ananta Ions — QA report', '',
   `Generated ${new Date().toISOString()} by \`npm run qa\` against the production build in \`dist/\`.`,
   '', '```', ...out, '```', ''].join('\n'), 'utf8');
process.exit(fail.length ? 1 : 0);
