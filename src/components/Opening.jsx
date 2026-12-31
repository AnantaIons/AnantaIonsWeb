import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import { divisions } from '../content/divisions.js';
import world from '../content/world.json';
import Universe from './Universe.jsx';
import { createFlight } from './flight.js';

/* The opening: one continuous camera move over a 3D circuit board, driven by
   scroll. It starts beside the copper ring (the Ananta Ions mark), rises, and
   ends directly above the board. There the board dissolves into space: the ring
   becomes the sun and the six divisions become its planets.

   flight.js draws the move on the graphics card and rebuilds the exact view
   between two rendered pictures. Without WebGL the pictures fade into each
   other on a plain canvas. While the page scrolls, nothing here may read the
   layout or change a style that the browser has to pass down the page.

   Three beats of text ride on the move: hero, philosophy, the six planets.

   Without JavaScript, or with reduced motion, there is no pinning and no
   canvas: the beats are three ordinary sections with still pictures. */

const SETS = {
  wide: { key: 'd', start: 'hd0', span: 18, axis: 'w', ...world.d },
  tall: { key: 'm', start: 'hm0', span: 14.76, axis: 'h', ...world.m },
};
const src = (name) => path(`/world/${name}.webp`);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const band = (p, a, b, c, d) => clamp((p - a) / (b - a || 1)) * (1 - clamp((p - c) / (d - c || 1)));

/* The gold trace from the ring to a division, in ring-radius units. */
function tracePath([x, y]) {
  const len = Math.hypot(x, y);
  const p = [(1.25 * x) / len, (1.25 * y) / len];
  if (Math.abs(x) < 0.1) return [p, [0, y]];
  const dx = x - p[0]; const dy = y - p[1];
  const a = Math.min(Math.abs(dx), Math.abs(dy));
  const m = [p[0] + (dx - Math.sign(dx) * a) * 0.45, p[1]];
  const e = [m[0] + Math.sign(dx) * a, y];
  return [p, m, e, [x, y]];
}
function alongPath(pts, t) {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let d = t * seg.reduce((s, v) => s + v, 0);
  for (let i = 0; i < seg.length; i += 1) {
    if (d <= seg[i]) {
      const k = d / seg[i];
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
}
const TRACES = divisions.map((d) => tracePath(d.pos));

export default function Opening() {
  const [live, setLive] = useState(false);
  const root = useRef(null);
  const pin = useRef(null);
  const film = useRef(null);
  const veil = useRef(null);
  const beats = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setLive(true);
    return undefined;
  }, []);

  useEffect(() => {
    if (!live) return undefined;
    const el = root.current;
    let cv; let gl = null; let cx = null;                 // gl: flight.js, cx: plain canvas
    let set; let have = []; let first = null; let queue = [];
    let W = 0; let H = 0; let unit = 0; let top = 0; let range = 1;
    let q = 1; let seen = 0; let slow = 0; let plain = !window.createImageBitmap;     // a slow graphics card gets fewer pixels, then the plain canvas
    let raf = 0; let stop = false; let last = 0; let t0 = 0; let cur = -1;
    let shown = 0; let speed = 0;
    const said = {};

    const load = (name) => new Promise((done) => { const im = new Image(); im.decoding = 'async'; im.onload = () => (im.decode ? im.decode() : Promise.resolve()).then(() => done(im), () => done(im)); im.src = src(name); });

    /* Unpacked away from the scroll, not at the moment it is first drawn. */
    const flat = (im) => (window.createImageBitmap ? createImageBitmap(im) : im);

    /* The still first, then the heights, then the sheets of the move, one after
       another. Every sheet covers the whole move, so it gets finer as they come.
       Pictures go to the graphics card one per frame, so loading never shows. */
    const fetchAll = async (mine) => {
      const ours = () => !stop && set === mine;
      first = null; have = []; queue = [];
      const im = await load(mine.start); if (!ours()) return;
      if (gl) { gl.still(im); have[0] = true; } else first = await flat(im);
      cur = -1; kick();
      await new Promise((r) => { setTimeout(r, 200); });
      const cut = async (sheet, cols, w, h, list, put) => {
        for (let j = 0; j < list.length; j += 1) {
          const bit = await createImageBitmap(sheet, (j % cols) * w, Math.floor(j / cols) * h, w, h);   // eslint-disable-line no-await-in-loop
          if (!ours()) return;
          queue.push(() => { put(list[j], bit); bit.close(); }); kick();
        }
      };
      if (gl) { const [w, h, cols] = mine.height; await cut(await load(`move-${mine.key}h`), cols, w, h, Array.from({ length: mine.n }, (_, i) => i), (i, bit) => gl.top(i, bit)); }
      for (let k = 0; k < mine.sheets.length && ours(); k += 1) {
        const sheet = await load(`move-${mine.key}${k}`); if (!ours()) return;   // eslint-disable-line no-await-in-loop
        if (gl) await cut(sheet, mine.cols, mine.w, mine.h, mine.sheets[k], (i, bit) => { gl.pic(i, bit); have[i] = true; cur = -1; });   // eslint-disable-line no-await-in-loop
        else { const bit = await flat(sheet); if (!ours()) return; mine.sheets[k].forEach((f, j) => { have[f] = [bit,   // eslint-disable-line no-await-in-loop
          (j % mine.cols) * mine.w, Math.floor(j / mine.cols) * mine.h, mine.w, mine.h]; }); cur = -1; kick(); }
      }
    };

    const resolution = () => {
      const k = Math.min(window.devicePixelRatio || 1, 2, 2000 / Math.max(W, H)) * q;
      cv.width = Math.round(W * k); cv.height = Math.round(H * k); cur = -1;
    };
    const size = () => {
      const w = film.current.clientWidth; const h = film.current.clientHeight;
      const next = window.innerWidth / window.innerHeight < 0.9 ? SETS.tall : SETS.wide;
      top = el.getBoundingClientRect().top + window.scrollY; range = Math.max(1, el.offsetHeight - pin.current.offsetHeight);
      if (next !== set) {
        cv?.remove(); gl?.free(); cv = document.createElement('canvas');
        gl = plain ? null : createFlight(cv, next);
        if (!gl) { cv = document.createElement('canvas'); cx = cv.getContext('2d'); }
        cv.addEventListener('webglcontextlost', () => { el.classList.remove('is-painted'); });
        film.current.append(cv); set = next; W = 0; fetchAll(set);
      }
      if (w === W && h === H) { kick(); return; }         // a phone hiding its address bar changes nothing here
      W = w; H = h; resolution();
      const ar = set === SETS.tall ? 860 / 1600 : 16 / 9;
      const dw = W / H > ar ? W : H * ar;
      unit = (set.axis === 'w' ? dw : dw / ar) / set.span;
      el.style.setProperty('--u', `${unit.toFixed(3)}px`);
      kick();
    };
    const near = (i, dir) => { for (let k = i; k >= 0 && k < set.n; k += dir) if (have[k]) return k; return -1; };

    const cover = ([im, sx, sy, w, h], alpha) => {
      const s = Math.max(cv.width / w, cv.height / h);
      cx.globalAlpha = alpha;
      cx.drawImage(im, sx, sy, w, h, (cv.width - w * s) / 2, (cv.height - h * s) / 2, w * s, h * s);
      cx.globalAlpha = 1;
    };
    const fade = (u, lo, hi) => {
      const f = u * (set.n - 1);
      cx.fillStyle = '#080808'; cx.fillRect(0, 0, cv.width, cv.height);
      if (lo >= 0) cover(have[lo], 1);
      if (hi >= 0 && hi !== lo) cover(have[hi], lo < 0 ? 1 : clamp((f - lo) / (hi - lo)));
      // A sharper still while the page is at rest at the top.
      const sa = lo >= 0 ? 1 - clamp(u / 0.012) : 1;
      if (first && sa > 0) cover([first, 0, 0, first.width, first.height], sa);
    };

    /* Current running from the ring to each division: x, y and strength. */
    const ions = (now, alpha) => {
      if (!t0) t0 = now;
      const t = (now - t0) / 1000; const k = cv.width / W; const list = [];
      TRACES.forEach((tr, i) => {
        for (let j = 0; j < 3; j += 1) {
          const ph = (t / 2.6 + j / 3 + i * 0.17) % 1; const [x, y] = alongPath(tr, ph);
          list.push(cv.width / 2 + x * unit * k, cv.height / 2 - y * unit * k, alpha * Math.sin(ph * Math.PI), 0);
        }
      });
      const r = unit * k * 0.11;
      if (gl) { gl.ions(new Float32Array(list), r * 2); return; }
      for (let i = 0; i < list.length; i += 4) {
        const [px, py, a] = [list[i], list[i + 1], list[i + 2]]; const g = cx.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, `rgba(255,236,178,${0.95 * a})`); g.addColorStop(0.25, `rgba(207,162,80,${0.6 * a})`); g.addColorStop(1, 'rgba(207,162,80,0)');
        cx.fillStyle = g; cx.fillRect(px - r, py - r, r * 2, r * 2);
      }
    };

    const show = (key, node, v) => {
      const o = v.toFixed(3); if (!node || said[key] === o) return;
      said[key] = o; node.style.opacity = o; if (key !== 'veil') node.style.visibility = v < 0.02 ? 'hidden' : 'visible';
    };
    const progress = () => clamp((window.scrollY - top) / range);
    const paint = (now) => {
      raf = 0; if (stop) return;
      const target = progress();
      const gap = last ? now - last : 16.7; const dt = Math.min(gap, 50) / 1000; last = now;
      /* The camera follows the scroll like a heavy thing on a soft spring: it
         never starts or stops at once, at any refresh rate. */
      const w = 15; const d = shown - target; const c0 = speed + w * d; const e = Math.exp(-w * dt);
      shown = target + (d + c0 * dt) * e; speed = (speed - w * c0 * dt) * e;
      if (Math.abs(target - shown) < 0.0002 && Math.abs(speed) < 0.002) { shown = target; speed = 0; }
      const p = shown; const moving = shown !== target;
      queue.shift()?.();
      const u = clamp((p - 0.03) / 0.66);
      const flowing = p > 0.6 && p < 0.86 && !!have[set.n - 1];
      if (u !== cur || flowing) {
        cur = u;
        const f = u * (set.n - 1); let lo = near(Math.floor(f), -1); let hi = near(Math.ceil(f), 1);
        if (gl) { if (lo < 0) lo = hi; if (hi < 0) hi = lo; if (lo >= 0) gl.draw(u, lo, hi); } else fade(u, lo, hi);
        if (lo >= 0 || first) { if (!said.painted) { said.painted = true; el.classList.add('is-painted'); } }
        if (flowing) ions(now, clamp((p - 0.6) / 0.06));
        if (moving && gap < 250) { seen += 1; if (gap > 27) slow += 1; if (seen === 40) { if (slow > 20 && q > 0.5) { q *= 0.75; resolution(); } else if (slow > 20 && gl) { plain = true; q = 1; set = null; size(); } seen = 0; slow = 0; } }
      }
      show('a', beats[0].current, 1 - clamp((p - 0.09) / 0.08));
      const b = band(p, 0.22, 0.29, 0.45, 0.52); show('b', beats[1].current, b);
      show('c', beats[2].current, clamp((p - 0.725) / 0.075));
      show('veil', veil.current, 0.62 * b);
      const inView = window.scrollY < top + range + H && window.scrollY + H > top;
      if (moving || queue.length || (flowing && inView)) kick(); else last = 0;
    };
    function kick() { if (!raf && !stop) raf = requestAnimationFrame(paint); }
    size(); shown = progress();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', size);
    window.addEventListener('load', size);
    return () => { stop = true; cancelAnimationFrame(raf); cv?.remove(); gl?.free(); window.removeEventListener('scroll', kick); window.removeEventListener('resize', size); window.removeEventListener('load', size); };
  }, [live]);

  return (
    <section className={`open${live ? ' is-live' : ''}`} ref={root} aria-label="Ananta Ions">
      <div className="open__pin" ref={pin}>
        <div className="open__canvas" ref={film} aria-hidden="true" />
        <div className="open__veil" ref={veil} />

        <div className="beat beat--hero" ref={beats[0]}>
          <picture className="beat__still">
            <source media="(max-aspect-ratio: 9/10)" srcSet={src('hm0')} />
            <img src={src('hd0')} alt="A machined copper ring on a black circuit board. A glowing gold sphere sits in the gap of the ring." width="1920" height="1080" fetchpriority="high" />
          </picture>
          <div className="container beat__copy">
            <h1 className="d-1">Engineering the possibilities of tomorrow.</h1>
            <p className="lede">We design, develop and engineer technology across hardware, software and intelligent systems.</p>
            <div className="btn-row">
              <a className="btn btn--primary btn--lg" href="#capabilities">Explore our capabilities</a>
              <a className="btn btn--line btn--lg" href={path('/start/')}>Start a project</a>
            </div>
          </div>
        </div>

        <div className="beat beat--belief" ref={beats[1]}>
          <div className="container beat__copy">
            <h2 className="d-2">Technology isn’t just about building something that works. It’s about creating something that changes what’s possible.</h2>
          </div>
        </div>

        <div className="beat beat--universe" ref={beats[2]}>
          <Universe settle={live} key={live ? 'live' : 'still'} />
        </div>
      </div>
    </section>
  );
}
