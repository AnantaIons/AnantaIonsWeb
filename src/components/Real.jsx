import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';

/* Real photos and videos of our own work: the best proof we can show.

   Every slot is empty until its file is in public/real/ (vite.config.js lists
   that folder when the site is built), and an empty slot leaves nothing on the
   page. scripts/real.py turns a phone video or photo into the right files:
     video-home.mp4      top of Home          each with video-…-small.mp4 for
     video-displays.mp4  top of Displays      phones and video-….webp, the poster
     bench.webp  wiring.webp  person.webp     the three photos on Home          */
const FILES = typeof __REAL__ === 'undefined' ? [] : __REAL__;
export const has = (f) => FILES.includes(f);

/* Muted, plays inside the page on phones, and loads nothing but its poster
   until it is on screen. It does not start by itself for somebody who saves
   data, is on a very slow line or asked for less motion: they get a button. */
export function RealVideo({ name, label, caption }) {
  const v = useRef(null);
  const [on, setOn] = useState(false);
  const [js, setJs] = useState(false);
  useEffect(() => {
    const el = v.current; if (!el) return undefined;
    setJs(true); el.muted = true;
    if (window.innerWidth < 760 && has(`${name}-small.mp4`)) el.src = path(`/real/${name}-small.mp4`);
    const net = navigator.connection || {};
    const quiet = net.saveData || /2g/.test(net.effectiveType || '') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let asked = !quiet;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) { if (!el.paused) { el.pause(); asked = true; } } else if (asked) { asked = false; el.play().catch(() => {}); } }, { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);
  if (!has(`${name}.mp4`) || !has(`${name}.webp`)) return null;
  return (
    <section className="real" aria-label={label}>
      <figure className="container">
        <div className="real__view">
          <video ref={v} src={path(`/real/${name}.mp4`)} poster={path(`/real/${name}.webp`)} width="1280" height="720" muted loop playsInline preload="none" controls={!js} aria-label={label} onPlay={() => setOn(true)} onPause={() => setOn(false)} />
          {js ? <button type="button" className="day__play" onClick={() => (on ? v.current.pause() : v.current.play())}>{on ? 'Pause' : 'Play'}</button> : null}
        </div>
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure>
    </section>
  );
}

const PHOTOS = [['bench', 'Our bench.', 'The bench where we build, with tools and parts on it'], ['wiring', 'Inside one of our boards.', 'The wiring at the back of an LED board'], ['person', 'At work.', 'One of us at work']];

export function RealPhotos() {
  const list = PHOTOS.filter(([n]) => has(`${n}.webp`));
  if (!list.length) return null;
  return (
    <section className="real real--photos" aria-label="Photos of our work">
      <div className="container">{list.map(([n, cap, alt]) => <figure key={n}><img src={path(`/real/${n}.webp`)} alt={alt} width="1200" height="900" loading="lazy" /><figcaption>{cap}</figcaption></figure>)}</div>
    </section>
  );
}
