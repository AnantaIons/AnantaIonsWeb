/* Scrolling comes first. While the page moves, nothing else is drawn: loops
   ask `moving()` before each frame, and `rested(fn)` runs fn once the page has
   been still for a moment. One listener for the whole site. */
let until = 0; let timer = 0; let waiting = new Set();
const HOLD = 180;
if (typeof window !== 'undefined') {
  const done = () => { const left = until - performance.now(); if (left > 4) { timer = setTimeout(done, left); return; } timer = 0; const run = waiting; waiting = new Set(); run.forEach((f) => f()); };
  window.addEventListener('scroll', () => { until = performance.now() + HOLD; if (!timer) timer = setTimeout(done, HOLD); }, { passive: true });
}
export const moving = () => performance.now() < until;
export const rested = (fn) => { if (moving()) waiting.add(fn); else fn(); return () => waiting.delete(fn); };
