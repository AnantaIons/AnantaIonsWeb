import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import { divisions } from '../content/divisions.js';
import { FONT } from './LedMatrix.jsx';
import { createPlanets } from './planets.js';
import Icon from './Icon.jsx';
import { Ink } from './Hand.jsx';
import { moving, rested } from '../lib/rest.js';

/* The planets. The ring is the sun; each division is a planet on its own orbit,
   spiralling outward. The home page shows the four we lead with (`items`),
   Explore shows all six and the one that is not there yet. Choosing a planet brings it close: each
   continent is one kind of work. The planet turns to the one you pick and that
   land rises from the sea.

   Three layers: a 2D canvas (stars, orbits), the ring picture, and a WebGL
   canvas (planets). Names are real links to the division pages, so the map
   works without JavaScript, without WebGL and with a keyboard.

   Kept light on purpose: nothing is drawn while the page scrolls or while the
   map is out of sight, the planets run at 30 pictures a second and the sky at
   10, because it moves only a few pixels a second. */

const SIZE = [0.5, 0.47, 0.52, 0.62, 0.46, 0.55];   // by planet; with only four there is room for bigger ones
const LANES = { 6: [[1.62, 1.9, 2.18, 2.46, 2.74, 3.02], [1.85, 2.2, 2.55, 2.9, 3.25, 3.6]], 4: [[2.25, 2.53, 2.79, 3.02], [2.52, 2.88, 3.24, 3.6]] };
const PERIOD = 110;                       // seconds for one turn
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const clamp = (v) => Math.min(1, Math.max(0, v));
const wrapTo = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from));

/* Orbits as a hand draws them, and as planets really have them: each one a
   little off centre, a little tilted, and not quite closed. x and y are the
   offset in planet units, t the tilt, p the wobble. */
const ORBITS = [[0.06, -0.04, -0.05, 0.4], [-0.1, 0.05, 0.07, 2.1], [0.12, 0.08, -0.035, 3.9], [-0.06, -0.12, 0.06, 5.2], [0.16, 0.03, 0.03, 1.2], [-0.12, 0.1, -0.055, 4.5]];
const wob = (a, p) => 1 + 0.007 * Math.sin(2 * a + p) + 0.0035 * Math.sin(5 * a + p * 2);
const LOOP = 118;                          // steps in one drawn orbit; it runs a little past its start
const orbit = (i, a, rx, ry, U) => {
  const [ex, ey, t, p] = ORBITS[i]; const w = wob(a, p); const x = Math.cos(a) * rx * w; const y = Math.sin(a) * ry * w; const c = Math.cos(t); const q = Math.sin(t);
  return [ex * U + x * c - y * q, ey * U + x * q + y * c];
};
const INK = { dark: { star: ['#F0C987', '#EDE7DE', 1], line: ['227,190,121', '141,180,226', '240,135,106', '233,154,180', '224,160,120', '140,203,166', 0.42], grow: [217, 143, 99, 0.17] }, light: { star: ['#A9741D', '#8F8678', 0.75], line: ['148,99,15', '47,95,158', '178,62,37', '166,58,98', '147,73,42', '44,117,84', 0.55], grow: [150, 84, 50, 0.2] } };

const STARS = Array.from({ length: 190 }, (_, i) => {
  const h = (n) => { const x = Math.sin((i + 1) * n) * 43758.5453; return x - Math.floor(x); };
  return [h(12.9898) * 2 - 1, h(78.233) * 2 - 1, 0.35 + h(37.719) ** 3 * 1.5, h(93.989) * 6.28, h(11.13)];
});

export default function Universe({ items = divisions, heading: H = 'h2', title: say = 'Six kinds of work', hint = 'Tap a planet.', next: more = items === divisions }) {
  const few = items.length < 5; const big = few ? 1.42 : 1;
  const [sel, setSel] = useState(null);
  const [sector, setSector] = useState(0);
  const [auto, setAuto] = useState(true);
  const [mode, setMode] = useState('');      // '' until script runs, then 'is-on' or 'is-on no-gl'
  const root = useRef(null); const sky = useRef(null); const glc = useRef(null); const sun = useRef(null);
  const nodes = useRef([]); const title = useRef(null);
  const st = useRef({ sel: null, sector: 0, z: 0, last: 0, spin: 0, born: 0, wake: () => {} });
  st.current.sel = sel; st.current.sector = sector;

  const open = (i) => { setSel(i); setSector(0); setAuto(true); st.current.last = i; st.current.spinReady = false; st.current.wake(); };
  const close = () => { const i = sel; setSel(null); st.current.wake(); requestAnimationFrame(() => nodes.current[i]?.focus({ preventScroll: true })); };
  const pick = (k) => { setSector(k); setAuto(false); st.current.wake(); };

  useEffect(() => { st.current.wake(); if (sel !== null) title.current?.focus({ preventScroll: true }); }, [sel]);
  useEffect(() => { st.current.wake(); }, [sector]);
  useEffect(() => {
    if (sel === null) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    let id = 0;
    if (auto && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      id = setInterval(() => setSector((k) => (k + 1) % items[sel].sectors.length), 5200);
    }
    return () => { document.removeEventListener('keydown', onKey); clearInterval(id); };
  }, [sel, auto]);

  useEffect(() => {
    const el = root.current; const s = st.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cx = sky.current.getContext('2d');
    let planets = null; let ready = 0; setMode(' is-on');
    let ink = INK[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'];
    let W = 0; let H = 0; let dpr = 1; let raf = 0; let on = false; let dead = false; let prev = 0; let skyAt = 0; let off = () => {};
    let q = 1; let slow = 0; let seen = 0;                 // drops planet resolution on slower phones

    const lean = []; let half = [];                                         // half the width of each name, so it can stay on the page
    let head = [0, 0];                                                      // where the heading ends, to the right and below, so no planet runs over it
    const size = () => {
      W = el.clientWidth; H = el.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, W < 900 ? 2 : 1.25);
      sky.current.width = Math.round(W * dpr); sky.current.height = Math.round(H * dpr);
      half = nodes.current.map((n) => (n?.querySelector('span')?.offsetWidth || 0) / 2);
      const o = el.getBoundingClientRect(); const text = document.createRange();
      const ends = [...el.querySelectorAll('.uni__head > *')].map((n) => { text.selectNodeContents(n); return text.getBoundingClientRect(); }).filter((b) => b.width);
      if (ends.length) head = [Math.max(...ends.map((b) => b.right)) - o.left, Math.max(...ends.map((b) => b.bottom)) - o.top];
      skyAt = 0; kick();
    };

    const frame = (now) => {
      raf = 0; if (dead) return;
      if (moving()) { prev = 0; off = rested(kick); return; }
      if (prev && now - prev < 30) { raf = requestAnimationFrame(frame); return; }
      if (!s.born) s.born = now - 1400;
      const gap = now - (prev || now); const dt = Math.min(0.05, gap / 1000); prev = now;
      if (gap && gap < 400) { seen += 1; slow += gap > 40 ? 1 : 0; if (seen === 40) { if (slow > 24 && q > 0.6) q = Math.max(0.6, q * 0.78); seen = 0; slow = 0; } }
      const gs = dpr * q;
      const t = still ? 6 : (now - s.born) / 1000;
      const k = 1;
      const tall = W / H < 0.9;
      const zTo = s.sel === null ? 0 : 1;
      s.z = still ? zTo : s.z + (zTo - s.z) * (1 - Math.exp(-dt * 4.6));
      if (Math.abs(zTo - s.z) < 0.002) s.z = zTo;
      const z = ease(clamp(s.z));

      const best = tall ? Math.min(W / 7.7, H / 11.6) : Math.min(W / (W < 1200 ? 13.8 : 12.4), (H - 60) / 8.7);
      const U = Math.max(1, best);
      const lanes = LANES[items.length][tall ? 0 : 1];
      let mx = W / 2 + (tall ? 0 : W * 0.075); let my = H / 2 + (tall ? 0.035 * H : 18);
      let sx = tall ? 1 : 1.28; let sy = tall ? Math.max(1, Math.min(1.3, (my - 142 - best * 0.5) / (3.02 * best))) : 0.98;
      if (few) {                                                // on the home page the orbits fill the room the heading leaves
        const rim = lanes[lanes.length - 1] * U; const r = 0.72 * U; const name = tall ? 58 : 46;
        const top = (tall ? head[1] + 8 : 22) + r + 0.12 * U; const end = H - 20 - name - r;
        my = (top + end) / 2; sy = Math.max(0.6, Math.min(tall ? 1.42 : 1, (end - top) / 2 / rim));
        if (!tall) { const l = head[0] + 34 + r; const e = W - 34 - r; mx = (l + e) / 2; sx = Math.max(0.6, Math.min(1.28, (e - l) / 2 / rim)); }
      }
      const cfx = tall ? W / 2 : W * 0.31; const cfy = tall ? H * 0.262 : H * 0.53;
      const R0 = tall ? Math.min(W * 0.36, H * 0.17) : Math.min(H * 0.34, W * 0.2);

      const spread = 1 + z * 1.9;
      /* sky */
      if (!skyAt || now - skyAt > 96 || s.z !== zTo || (z > 0 && z < 1)) {
      skyAt = now;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      STARS.forEach(([x, y, r, ph, warm], i) => {              // the sky drifts outward, so space keeps opening up
        const g = (i * 0.618 + t / 150) % 1; const p = (0.1 + 1.25 * g ** 0.75) * (1 + z * (0.12 + r * 0.1)); const tw = 0.55 + 0.45 * Math.sin(t * 0.9 + ph);
        cx.globalAlpha = (0.16 + 0.42 * tw) * Math.min(1, r) * Math.min(1, g * 6, (1 - g) * 8) * ink.star[2]; cx.fillStyle = ink.star[warm > 0.7 ? 0 : 1];
        cx.beginPath(); cx.arc(mx + (x * W * p) / 2, H / 2 + (y * H * p) / 2, r * 0.8, 0, 6.29); cx.fill();
      });
      cx.globalAlpha = 1;
      lanes.forEach((ln, i) => {                                // one pencil stroke each, pressed harder on one side
        const rr = ln * U * spread; const a0 = ORBITS[i][3];
        for (let part = 0; part < 3; part += 1) {
          cx.beginPath();
          for (let j = part * 41; j <= (part + 1) * 41; j += 1) { const a = a0 + (j / LOOP) * 6.283; const [x, y] = orbit(i, a, rr * sx * (1 + j * 0.00007), rr * sy * (1 + j * 0.00007), U * spread); if (j === part * 41) cx.moveTo(mx + x, my + y); else cx.lineTo(mx + x, my + y); }
          cx.strokeStyle = `rgba(${ink.line[items[i].planet]},${ink.line[6] * [1, 0.62, 0.82][part] * (1 - z)})`; cx.lineWidth = [1.5, 0.9, 1.2][part]; cx.lineCap = 'round'; cx.stroke();
        }
      });
      cx.lineWidth = 1;

      for (let i = 0; i < 3; i += 1) {                         // rings leave the last orbit and keep growing
        const g = (t / 26 + i / 3) % 1; const rr = (lanes[lanes.length - 1] + 0.1 + g * 3.2) * U * spread;
        cx.beginPath(); cx.ellipse(mx, my, rr * sx, rr * sy, 0, 0, 6.29);
        cx.strokeStyle = `rgba(${ink.grow[0]},${ink.grow[1]},${ink.grow[2]},${ink.grow[3] * Math.min(1, g * 7) * (1 - g) ** 1.3 * k * (1 - z)})`; cx.stroke();
      }
      }

      /* sun */
      const sw = 3.2 * (tall ? 0.7 : few ? 0.72 : 0.74) * U * (1 + z * 0.9);
      sun.current.style.transform = `translate3d(${(mx - sw / 2).toFixed(1)}px, ${(my - sw / 2).toFixed(1)}px, 0) scale(${(sw / 1000).toFixed(4)})`;
      sun.current.style.opacity = (1 - z).toFixed(3); if (!el.dataset.live) el.dataset.live = 'sky';

      /* planets */
      if (planets) planets.begin(Math.round(W * gs), Math.round(H * gs));
      items.forEach((d, i) => {
        const a = ((d.deg + (still ? 0 : (Math.max(0, t - 1.6) * 360) / PERIOD) * k) * Math.PI) / 180;
        const rr = lerp(3.05, lanes[i], k) * U;
        const [ox, oy] = orbit(i, -a, rr * sx, rr * sy, U);
        const isSel = s.last === i && (s.sel === i || z > 0);
        const f = isSel ? z : 0;
        let x = mx + ox * (isSel ? 1 : spread); let y = my + oy * (isSel ? 1 : spread);
        x = lerp(x, cfx, f); y = lerp(y, cfy, f);
        const r = lerp(SIZE[d.planet] * big * (tall && d.planet === 4 ? 0.84 : 1) * lerp(1, 0.92, k) * U, d.planet === 4 ? R0 * 0.66 : R0, f);
        const len = Math.hypot(ox, oy) || 1;
        const light = [lerp(-ox / len, -0.62, f), lerp(oy / len, 0.42, f), lerp(0.62, 0.68, f)];
        const n = d.sectors.length;
        let spin = t * 0.16 + i;
        if (isSel) {
          const want = (((s.sector + 0.5) / n) * 2 - 1) * Math.PI - 0.12;
          if (!s.spinReady) { s.spin = spin; s.spinReady = true; }
          s.spin = still ? want : s.spin + (wrapTo(s.spin, want) - s.spin) * (1 - Math.exp(-dt * 3.2));
          spin = lerp(wrapTo(s.spin, spin), s.spin, f);
        }
        const alpha = (isSel ? 1 : clamp(1 - z * 1.5)) * (still ? 1 : clamp((now - ready) / 400));
        if (planets) planets.draw({ x: x * gs, y: y * gs, r: r * gs, kind: d.planet, light, t, spin, alpha, focus: isSel ? f : 0, sector: s.sector });
        const node = nodes.current[i];
        if (node) {
          const hit = Math.max(26, r);
          node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
          const lx = Math.max(0, half[i] + 6 - x) - Math.max(0, x + half[i] + 6 - W); if (lx !== lean[i]) { lean[i] = lx; node.style.setProperty('--lx', `${lx.toFixed(1)}px`); }
          node.style.setProperty('--r', `${hit.toFixed(1)}px`); node.style.setProperty('--pr', `${r.toFixed(1)}px`);
          node.style.opacity = (clamp(1 - z * 3) * 1).toFixed(3);
          node.style.visibility = z > 0.4 ? 'hidden' : 'visible';
        }
      });
      /* the next world, still forming, outside the last orbit */
      const nx = Math.min(W - 104, mx + (tall ? -1.75 : 5) * U) + Math.sin(t * 0.11) * U * 0.08; const ny = (tall ? Math.min(H - 48, my + 4.95 * U) : my - 3.1 * U) + Math.cos(t * 0.13) * U * 0.06;
      const na = clamp(1 - z * 1.5) * k; const nr = 0.4 * U;
      const nn = more && nodes.current[items.length];
      if (nn) {
        nn.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
        nn.style.setProperty('--r', `${Math.max(30, nr * 1.5).toFixed(1)}px`); nn.style.setProperty('--pr', `${(nr * 1.35).toFixed(1)}px`);
        nn.style.opacity = na.toFixed(3); nn.style.visibility = z > 0.4 ? 'hidden' : 'visible';
      }
      if (on && !still) raf = requestAnimationFrame(frame);
    };
    function kick() { if (!raf && !dead && (on || !s.born)) { prev = 0; raf = requestAnimationFrame(frame); } }
    s.wake = kick;
    const born = (p) => {
      if (dead) return;
      const show = () => { planets = p; ready = performance.now(); el.dataset.live = 'all'; kick(); };
      if (!p) { setMode(' is-on no-gl'); show(); return; }
      /* Everything is made ready first, in small steps while the page is not
         being scrolled. Then all planets and names appear together. */
      const prepare = () => {
        if (dead) return;
        if (!moving()) { p.begin(Math.round(W * dpr * q), Math.round(H * dpr * q)); if (!p.warm()) { show(); return; } }
        setTimeout(prepare, on ? 20 : 160);
      };
      setTimeout(prepare, on ? 0 : 300);
    };
    const start = () => { if (!dead) createPlanets(glc.current, FONT, Object.fromEntries(items.map((d) => [d.planet, d.sectors.length])), still, born); };
    if (still || el.getBoundingClientRect().top < window.innerHeight) start(); else setTimeout(start, 1200);
    const late = setTimeout(() => { el.dataset.live = 'all'; }, 4000);   // a slow computer still gets the names
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) kick(); else if (s.sel !== null) setSel(null); }, { rootMargin: '40px' });
    io.observe(el);
    const ro = new ResizeObserver(size); ro.observe(el);
    const theme = () => { ink = INK[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark']; skyAt = 0; kick(); }; window.addEventListener('ai-theme', theme);
    size(); document.fonts?.ready.then(() => { if (!dead) size(); });
    const h = items.findIndex((d) => `#${d.id}` === window.location.hash);
    if (h >= 0) { setSel(h); s.last = h; }
    return () => { dead = true; clearTimeout(late); off(); window.removeEventListener('ai-theme', theme); cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  const d = sel === null ? null : items[sel];
  const next = sel === null ? 0 : (sel + 1) % items.length;
  const prevI = sel === null ? 0 : (sel + items.length - 1) % items.length;
  return (
    <div className={`uni${mode}${d ? ' has-planet' : ''}`} ref={root}>
      <canvas className="uni__layer" ref={sky} aria-hidden="true" />
      <div className="uni__sun" ref={sun}><img src={path('/world/sun.webp')} alt="" width="1000" height="1000" /><i /></div>
      <canvas className="uni__layer" ref={glc} aria-hidden="true" />
      <div className="uni__head" aria-hidden={d ? 'true' : undefined}>
        <H className="d-2">{say}</H>
        <p>{hint}</p>
      </div>
      <ul className="uni__map">
        {items.map((v, i) => (
          <li key={v.id}>
            <a ref={(n) => { nodes.current[i] = n; }} className="uni__node" data-tone={v.tone} href={path(v.route)} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); open(i); }}>
              <img className="uni__still" src={path(`/world/p_${v.id}.webp`)} alt="" width="360" height="360" loading="lazy" />
              <span>{more ? v.short : v.name}</span>
            </a>
          </li>
        ))}
        {more ? <li>
          <a ref={(n) => { nodes.current[items.length] = n; }} className="uni__node uni__node--next" href={path('/start/?service=new')}>
            <Ink name="next" className="uni__sketch" />
            <span>What comes next?</span>
          </a>
        </li> : null}
      </ul>
      {d ? (
        <section className="uni__panel" aria-labelledby="uni-title">
          <div className="uni__top">
            <h3 className="d-3" id="uni-title" tabIndex={-1} ref={title}>{d.name}</h3>
            <button type="button" className="uni__step uni__step--prev" onClick={() => open(prevI)}><Icon name="chevron" size={22} /><span className="visually-hidden">Previous planet: {items[prevI].short}</span></button>
            <button type="button" className="uni__step" onClick={() => open(next)}><Icon name="chevron" size={22} /><span className="visually-hidden">Next planet: {items[next].short}</span></button>
          </div>
          <p className="uni__line">{d.line}</p>
          <ul className="uni__sectors">
            {d.sectors.map(([n], k) => (
              <li key={n}><button type="button" aria-pressed={k === sector} onClick={() => pick(k)}>{n}</button></li>
            ))}
          </ul>
          <p className="uni__text">{d.sectors[sector][1]}</p>
          <div className="btn-row">
            <a className="btn btn--primary" href={path(d.route)}>Open {more ? d.short : d.name}</a>
            <button type="button" className="btn btn--line" onClick={close}>All planets</button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
