import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import Say from './Say.jsx';
import Ions from './Ions.jsx';

/* The story at the top of the home page, told in colour (owner, 31 Dec 2026):
   black is the problem, green is research, fire is technology, blue is
   services, daylight is the answer. One ring, one camera, five pictures
   (scripts/world-3d/story.py); each fades over the one before it.

   How it moves: the stage stays put while the visitor scrolls past five marks.
   Only a mark that comes by changes anything, so nothing is drawn or counted
   while the page scrolls. Do not tie a picture to the scroll position: an
   earlier version did, and it stuttered on ordinary office computers.

   Without JavaScript, and on very low screens, the five simply follow each
   other down the page. */
const ION = ['#FFC98A', '#7FE0AE', '#FFB067', '#9CC4FF', '#C98B3C'];   // the light in each part
export default function Story({ chapters }) {
  const [on, setOn] = useState(0);
  const [far, setFar] = useState(0);                       // pictures up to here may load
  const root = useRef(null); const marks = useRef([]);

  useEffect(() => { setFar((f) => Math.max(f, on + 1)); }, [on]);
  useEffect(() => {                                        // once the page is there, fetch all of them: nobody should see one arrive
    const all = () => window.setTimeout(() => setFar(chapters.length), 600);
    if (document.readyState === 'complete') all(); else window.addEventListener('load', all, { once: true });
    return () => window.removeEventListener('load', all);
  }, []);
  useEffect(() => {
    const el = root.current; let under = true; let now = 0;
    const tell = () => window.dispatchEvent(new CustomEvent('ai-over', { detail: under ? chapters[now].over : '' }));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { now = Number(e.target.dataset.i); setOn(now); tell(); } }), { rootMargin: '-50% 0px -50% 0px' });
    marks.current.forEach((m) => io.observe(m));
    const top = new IntersectionObserver(([e]) => { under = e.isIntersecting; tell(); }, { rootMargin: '0px 0px -94% 0px' });
    top.observe(el);
    return () => { io.disconnect(); top.disconnect(); };
  }, []);

  const show = (i) => document.getElementById(chapters[i].id)?.scrollIntoView({ block: 'start' });
  return (
    <section className="tale" ref={root} aria-label="From the problem to the answer">
      {chapters.map((c, i) => <span key={c.id} className="tale__at" id={c.id} style={{ '--i': i }} />)}
      {chapters.map((c, i) => <span key={c.id} className="tale__mark" data-i={i} style={{ '--i': i }} ref={(n) => { marks.current[i] = n; }} />)}
      <div className="tale__stage">
        {chapters.map((c, i) => {
          const H = i ? 'h2' : 'h1';
          return (
            <article key={c.id} className={`chapter chapter--${c.id} ${c.over}${i === on ? ' is-on' : ''}${i < on ? ' is-past' : ''}${i <= far ? ' is-near' : ''}`} onFocusCapture={() => { if (i !== on) show(i); }}>
              <picture>
                <source media="(max-aspect-ratio: 9/10)" srcSet={path(`/world/story-${i + 1}-tall.webp`)} />
                <img src={path(`/world/story-${i + 1}.webp`)} alt={c.alt} width="1760" height="990" {...(i ? { loading: 'lazy', decoding: 'async' } : { fetchpriority: 'high' })} />
              </picture>
              <div className="chapter__say">
                <Say as={H} className={c.word ? 'chapter__word' : 'chapter__line'}>{c.word || c.say}</Say>
                {c.word ? <p className="chapter__line2">{c.say}</p> : null}
                <p className="chapter__text">{c.text}</p>
                {c.links ? <div className="btn-row">{c.links.map(([l, h], k) => <a key={h} className={`btn btn--lg ${k ? 'btn--line' : 'btn--primary'}`} href={h[0] === '#' ? h : path(h)}>{l}</a>)}</div> : null}
              </div>
            </article>
          );
        })}
        <Ions colour={ION[on]} />
        <ol className={`tale__nav ${chapters[on].over}`} aria-label="Parts of the tale">
          {chapters.map((c, i) => <li key={c.id}><a href={`#${c.id}`} aria-current={i === on ? 'step' : undefined} className={i <= on ? 'is-done' : undefined}>{c.nav}</a></li>)}
        </ol>
      </div>
    </section>
  );
}
