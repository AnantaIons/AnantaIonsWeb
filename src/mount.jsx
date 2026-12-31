import { hydrate, render } from 'preact';
import './styles/index.css';

/* `js` switches on every progressive enhancement in the CSS. It is set from
   the bundle rather than inline, so a bundle that never arrives leaves the
   prerendered page in its fully readable no-JS state rather than a
   half-hidden one. */

/* Deep links and hydration.

   The server renders every stack panel — that is what makes the page readable
   without JavaScript — and hydration then hides all but the active one. The
   document gets shorter, and the browser's scroll anchoring compensates by
   moving the scroll position, which lands a fragment link several hundred
   pixels away from its target.

   So once the hydrated layout has settled, put the fragment back where the
   visitor asked for it. Runs only on the first two frames after mount, so it
   can never fight a visitor who has already started scrolling. */
function restoreFragment() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: 'instant', block: 'start' });
}

/* What rises a little when it comes by, and the rows whose line draws itself.
   Only what is still below the screen waits, and only after hydration, so
   nothing a visitor can already see ever blinks out; without JavaScript, or
   with reduced motion, everything is simply there. */
const RISE = '.section-head .lede, .prog, .sols > li, .pcard, .product-card, .story, .work, .lib__card, .doors li, .team__list li, .order__steps li, .kitbox > *, .trace li, .kit, .worlds .world, .case__plan, .namesake, .deal__grid > *, .shop-ask, .aside, .card, .pdemo-wrap, .day, .pcb, .ways-sec__pic, .sorter';
const HEAD = '.words';
const RULE = '.asks > li, .ways > div, .svc-list > div, .index-list a, .prow a, .hold li, .why__grid dl > div, .anat-list li';
function comeBy() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const wait = new Set();
  const show = (el) => { el.classList.add('is-in'); io.unobserve(el); wait.delete(el); };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) show(e.target); }), { rootMargin: '0px 0px -7% 0px' });
  window.addEventListener('scrollend', () => { wait.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) show(el); }); }, { passive: true });   // whoever jumps past something finds it there
  const fold = window.innerHeight; let row = -1; let k = 0;
  document.querySelectorAll(`${RISE}, ${RULE}, ${HEAD}`).forEach((el) => {
    const r = el.getBoundingClientRect(); const top = Math.round(r.top);
    if (top < fold || el.closest('.tale') || r.left >= window.innerWidth - 40 || el.parentElement.closest('.reveal, details:not([open])')) return;   // not what is folded away or beside the screen
    k = top === row ? k + 1 : 0; row = top;                    // side by side: one after the other
    el.classList.add(el.matches(HEAD) ? 'hush' : 'reveal'); if (el.matches(RULE)) el.classList.add('rule');
    el.style.setProperty('--d', `${Math.min(k, 5) * 90}ms`); wait.add(el); io.observe(el);
  });
}

/* The opening picture and its lights lean a little towards the pointer. Only on
   a computer, and only inside the opening. */
function lean() {
  if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  document.querySelectorAll('.phero--big, .tale__stage').forEach((el) => {
    let q = 0;
    el.addEventListener('pointermove', (e) => { if (!q) q = requestAnimationFrame(() => { q = 0; el.style.setProperty('--mx', (e.clientX / window.innerWidth).toFixed(2)); el.style.setProperty('--my', (e.clientY / window.innerHeight).toFixed(2)); }); }, { passive: true });
  });
}

/* The drifting lights stop as soon as their opening has left the screen. */
function restIons() {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('no-ions', !e.isIntersecting)));
  document.querySelectorAll('.ions').forEach((n) => io.observe(n.parentElement));
}

/* Pictures are there before the visitor is: once the page itself has loaded,
   the rest is fetched ahead, except on slow or metered lines. One that still
   comes late fades in. */
function picturesAhead() {
  document.querySelectorAll('main img').forEach((im) => {
    if (im.complete) return;
    const here = () => im.classList.replace('is-late', 'is-here');
    im.classList.add('is-late'); im.addEventListener('load', here, { once: true }); im.addEventListener('error', here, { once: true });
  });
  const net = navigator.connection || {};
  if (net.saveData || /2g|3g/.test(net.effectiveType || '')) return;
  const go = () => document.querySelectorAll('main img[loading="lazy"]').forEach((im) => { if (im.offsetParent !== null) im.loading = 'eager'; });
  const soon = () => (window.requestIdleCallback ? window.requestIdleCallback(go, { timeout: 2500 }) : window.setTimeout(go, 800));
  if (document.readyState === 'complete') soon(); else window.addEventListener('load', soon, { once: true });
}

export default function mount(Page) {
  try { delete window.sessionStorage.fresh; } catch { /* storage blocked */ }
  document.documentElement.classList.add('js');
  document.documentElement.classList.remove('no-js');
  const root = document.getElementById('root');
  if (!root) return;
  // Prerendered markup is hydrated; an empty root (dev server) is rendered.
  let props = {};
  try { props = JSON.parse(document.documentElement.dataset.props || '{}'); } catch { props = {}; }
  if (root.firstElementChild) hydrate(<Page {...props} />, root);
  else render(<Page {...props} />, root);

  if (window.location.hash) {
    requestAnimationFrame(() => requestAnimationFrame(restoreFragment));
  }
  requestAnimationFrame(() => requestAnimationFrame(() => { comeBy(); lean(); restIons(); picturesAhead(); }));
}
