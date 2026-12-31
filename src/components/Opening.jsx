import { useEffect, useState } from 'react';
import { path } from '../lib/paths.js';
import { moving } from '../lib/rest.js';
import { waLink } from '../lib/wa.js';
import Shot from './Shot.jsx';
import Universe from './Universe.jsx';
import { Note } from './Hand.jsx';
import { main } from '../content/divisions.js';
import { site } from '../content/site.js';

/* The top of the home page. The printed slogan is crossed out by hand and a
   real thing is written over it, one after another. Each line is something we
   have built or are building now (content/projects.js, templates on Digital).

   One still picture, then the planets. The page scrolls by itself, at the
   speed of the visitor's finger. An earlier version flew a camera over the
   board while scrolling; it asked too much of ordinary office computers, so it
   is gone. Do not tie drawing to the scroll again. */
const REAL = [
  'signboards you change from your phone.',
  'a chip that understands missed calls.',
  'a pump that stops when the well runs dry.',
  'a school bell that gets its time from space.',
];

function Slogan() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => { if (!document.hidden && !moving() && window.scrollY < 300) setI((k) => k + 1); }, 5400);
    return () => clearInterval(id);
  }, []);
  return (
    <h1 className="slogan">
      <span>Engineering</span>{' '}<del>the possibilities of tomorrow.</del>{' '}
      <ins key={i} data-first={i ? undefined : ''}>{REAL[i % REAL.length]}</ins>
    </h1>
  );
}

export default function Opening() {
  return (
    <>
      <section className="hero" aria-label="Ananta Ions">
        <Shot name="hd0" tall="hm0" first w={1920} h={1080} className="hero__pic" alt="A brushed copper ring on a matte circuit board, with a polished gold ball resting in its gap" />
        <div className="container hero__copy">
          <Slogan />
          <p className="hero__promise">{site.proposition}</p>
          <p className="lede">We build LED signboards for shops and schools, write firmware for small machines, and make websites. In India.</p>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href="#capabilities">See what we make</a>
            <a className="btn btn--line btn--lg" href={waLink('Hello Ananta Ions, ')} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp<span className="visually-hidden"> (opens in a new tab)</span></a>
          </div>
        </div>
        <Note arrow="up" className="hero__note">our logo, drawn in 3D. <br />not a photo!</Note>
      </section>
      <section className="sky" aria-label="Three main kinds of work"><Universe items={main} title="Three main kinds of work" /></section>
    </>
  );
}
