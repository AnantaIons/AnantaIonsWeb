import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import { divisions } from '../content/divisions.js';
import world from '../content/world.json';
import Universe from './Universe.jsx';

/* The opening: one continuous camera move over a 3D circuit board, driven by
   scroll. It starts beside the copper ring (the Ananta Ions mark), rises, and
   ends directly above the board. There the board dissolves into space: the ring
   becomes the sun and the six divisions become its planets.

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
  const canvas = useRef(null);
  const beats = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setLive(true);
    return undefined;
  }, []);

  useEffect(() => {
    if (!live) return undefined;
    const el = root.current; const cv = canvas.current; const cx = cv.getContext('2d');
    let set; let frames = []; let first = null; let W = 0; let H = 0; let dpr = 1; let raf = 0; let cur = -1; let stop = false; let t0 = 0;

    /* The still first, then the sheets of the move, one after another. */
    const pick = () => {
      const next = window.innerWidth / window.innerHeight < 0.9 ? SETS.tall : SETS.wide;
      if (next === set) return;
      set = next; frames = []; first = null;
      const mine = set;
      const get = (name, done) => { const im = new Image(); im.decoding = 'async'; im.onload = () => { if (!stop && set === mine) { done(im); cur = -1; kick(); } }; im.src = src(name); };
      get(set.start, (im) => { first = im; });
      const sheet = (k) => {
        if (k >= mine.sheets.length) return;
        get(`move-${mine.key}${k}`, (im) => {
          mine.sheets[k].forEach((f, j) => { frames[f] = [im, (j % mine.cols) * mine.w, Math.floor(j / mine.cols) * mine.h, mine.w, mine.h]; });
          sheet(k + 1);
        });
      };
      setTimeout(() => sheet(0), 200);
    };
    const size = () => {
      pick();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const ar = set === SETS.tall ? 860 / 1600 : 16 / 9;
      const dw = W / H > ar ? W : H * ar; const dh = dw / ar;
      el.style.setProperty('--u', `${((set.axis === 'w' ? dw : dh) / set.span).toFixed(3)}px`);
      cur = -1; kick();
    };
    const cover = ([im, sx, sy, w, h], alpha) => {
      const s = Math.max(cv.width / w, cv.height / h);
      cx.globalAlpha = alpha;
      cx.drawImage(im, sx, sy, w, h, (cv.width - w * s) / 2, (cv.height - h * s) / 2, w * s, h * s);
      cx.globalAlpha = 1;
    };
    const near = (i, dir) => { for (let k = i; k >= 0 && k < set.n; k += dir) if (frames[k]) return [k, frames[k]]; return null; };

    const progress = () => {
      const r = el.getBoundingClientRect();
      return clamp(-r.top / (r.height - window.innerHeight));
    };
    let shown = progress();
    const paint = (now) => {
      raf = 0;
      const target = progress();
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.0006) shown = target;
      const p = shown;
      const u = clamp((p - 0.03) / 0.66);
      const flowing = p > 0.6 && p < 0.86 && !!frames[set.n - 1];
      if (u !== cur || flowing) {
        cur = u;
        const f = u * (set.n - 1);
        const lo = near(Math.floor(f), -1); const hi = near(Math.ceil(f), 1);
        cx.fillStyle = '#080808'; cx.fillRect(0, 0, cv.width, cv.height);
        if (lo) cover(lo[1], 1);
        if (hi && lo && hi[0] !== lo[0]) cover(hi[1], clamp((f - lo[0]) / (hi[0] - lo[0])));
        else if (hi && !lo) cover(hi[1], 1);
        // A sharper still while the page is at rest at the top.
        const sa = lo ? 1 - clamp(u / 0.012) : 1;
        if (first && sa > 0) cover([first, 0, 0, first.width, first.height], sa);
        if (first || lo) el.classList.add('is-painted');
        if (flowing) ions(now, clamp((p - 0.6) / 0.06));
      }
      const a = 1 - clamp((p - 0.09) / 0.08);
      const b = band(p, 0.22, 0.29, 0.45, 0.52);
      const c = clamp((p - 0.725) / 0.075);
      [a, b, c].forEach((v, i) => {
        const n = beats[i].current; if (!n) return;
        n.style.opacity = v.toFixed(3); n.style.visibility = v < 0.02 ? 'hidden' : 'visible';
      });
      el.style.setProperty('--veil', (0.62 * b).toFixed(3));
      const r = el.getBoundingClientRect();
      const inView = r.bottom > 0 && r.top < window.innerHeight;
      if (inView && !stop && (shown !== target || flowing)) kick();
    };
    /* Current running from the ring to each division. */
    const ions = (now, alpha) => {
      if (!t0) t0 = now;
      const t = (now - t0) / 1000;
      const unit = parseFloat(el.style.getPropertyValue('--u')) * dpr;
      TRACES.forEach((tr, i) => {
        const count = 3;
        for (let k = 0; k < count; k += 1) {
          const ph = (t / 2.6 + k / count + i * 0.17) % 1;
          const [x, y] = alongPath(tr, ph);
          const px = cv.width / 2 + x * unit; const py = cv.height / 2 - y * unit;
          const r = unit * 0.11;
          const g = cx.createRadialGradient(px, py, 0, px, py, r);
          const fade = alpha * Math.sin(ph * Math.PI);
          g.addColorStop(0, `rgba(255,236,178,${0.95 * fade})`); g.addColorStop(0.25, `rgba(207,162,80,${0.6 * fade})`); g.addColorStop(1, 'rgba(207,162,80,0)');
          cx.fillStyle = g; cx.fillRect(px - r, py - r, r * 2, r * 2);
        }
      });
    };
    function kick() { if (!raf && !stop) raf = requestAnimationFrame(paint); }
    size();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', size);
    return () => { stop = true; cancelAnimationFrame(raf); window.removeEventListener('scroll', kick); window.removeEventListener('resize', size); };
  }, [live]);

  return (
    <section className={`open${live ? ' is-live' : ''}`} ref={root} aria-label="Ananta Ions">
      <div className="open__pin">
        <canvas className="open__canvas" ref={canvas} aria-hidden="true" />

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
