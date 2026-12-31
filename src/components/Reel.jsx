import { useEffect, useRef, useState } from 'react';
import { moving } from '../lib/rest.js';

/* Tiles that move slowly by themselves in an endless loop.
   - drag with a mouse, swipe on a phone, or tab through with a keyboard
   - rests while the pointer is over it, while it is touched and while a tile
     has focus; a button stops it for good
   - does not move by itself when the visitor asks for less motion
   `render(item, copy)` draws a tile. So that the loop has no seam, the browser
   adds a second copy of the row. That copy is not in the page's own code, so
   search engines, AI agents and visitors without a script see every item once.
   It is hidden from screen readers and the Tab key (`copy` sets tabIndex -1),
   but a tap on it still works. Without a script it is an ordinary
   sideways-scrolling row. */
export default function Reel({ items, render, label, speed = 34 }) {
  const view = useRef(null);
  const s = useRef({ x: 0, over: false, focus: false, until: 0, drag: null, moved: 0 }).current;
  const [on, setOn] = useState(true);
  const [twice, setTwice] = useState(false);
  const second = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setOn(false);
    setTwice(true);
  }, []);

  useEffect(() => {
    const el = view.current;
    let raf = 0; let last = 0; let seen = false;
    const half = () => (second.current ? second.current.offsetLeft - el.querySelector('.reel__set').offsetLeft : 1e9);
    const step = (t) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(50, t - last); last = t;
      if (moving()) return;
      if (!on || s.over || s.focus || s.drag || t < s.until) { s.x = el.scrollLeft; return; }
      if (Math.abs(el.scrollLeft - s.x) > 2) s.x = el.scrollLeft;
      s.x += (speed * dt) / 1000;
      if (s.x >= half()) s.x -= half();
      el.scrollLeft = s.x;
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting;
      if (seen) { last = performance.now(); raf = requestAnimationFrame(step); } else cancelAnimationFrame(raf);
    });
    io.observe(el);

    const rest = () => { s.until = performance.now() + 2600; };
    const over = (e) => { if (e.pointerType === 'mouse') s.over = true; };
    const out = () => { s.over = false; };
    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button) { rest(); return; }
      s.drag = { x: e.clientX, from: el.scrollLeft }; s.moved = 0;
    };
    const move = (e) => {
      if (!s.drag) return;
      const dx = e.clientX - s.drag.x;
      s.moved = Math.max(s.moved, Math.abs(dx));
      if (s.moved > 5) el.classList.add('is-drag');
      let x = s.drag.from - dx;
      if (x < 0) { x += half(); s.drag.from += half(); } else if (x >= half()) { x -= half(); s.drag.from -= half(); }
      el.scrollLeft = x;
    };
    const up = () => { if (s.drag) { s.drag = null; el.classList.remove('is-drag'); } };
    const click = (e) => { if (s.moved > 5) { e.preventDefault(); e.stopPropagation(); s.moved = 0; } };
    const still = (e) => e.preventDefault();
    const fin = (e) => { s.focus = e.target.matches(':focus-visible'); };
    const fout = () => { s.focus = false; };
    const list = [['pointerenter', over], ['pointerleave', out], ['pointerdown', down], ['touchmove', rest], ['touchend', rest], ['dragstart', still], ['focusin', fin], ['focusout', fout]];
    list.forEach(([n, f]) => el.addEventListener(n, f, n.startsWith('touch') ? { passive: true } : undefined));
    el.addEventListener('click', click, true);
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      list.forEach(([n, f]) => el.removeEventListener(n, f)); el.removeEventListener('click', click, true);
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
    };
  }, [on, speed]);

  return (
    <div className="reel">
      <div className="reel__view" ref={view} role="region" aria-label={label} tabIndex={0}>
        <div className="reel__track">
          <div className="reel__set">{items.map((it) => render(it, false))}</div>
          {twice ? <div className="reel__set" ref={second} aria-hidden="true">{items.map((it) => render(it, true))}</div> : null}
        </div>
      </div>
      <div className="reel__tools">
        <button type="button" className="demo__chip" aria-pressed={!on} onClick={() => setOn(!on)}>{on ? 'Pause' : 'Play'}</button>
        <span>Drag or swipe to look around.</span>
      </div>
    </div>
  );
}
