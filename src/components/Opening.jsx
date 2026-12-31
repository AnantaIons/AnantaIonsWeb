import { waLink } from '../lib/wa.js';
import Shot, { Drawn } from './Shot.jsx';
import { site } from '../content/site.js';

/* The top of the home page: the brand, and nothing that explains our work.
   The printed slogan is crossed out by hand and the meaning of our name is
   written over it: Ananta, without an end. Under it, what we take on and what
   kind of company we are. Until 31 Dec 2026 four lines about
   our projects took turns here; the owner took them out, because the work is
   told on its own pages.

   One still picture. The page scrolls by itself, at the speed of the
   visitor's finger. An earlier version flew a camera over the board while
   scrolling; it asked too much of ordinary office computers, so it is gone.
   Do not tie drawing to the scroll again. */
export default function Opening() {
  return (
    <section className="hero" aria-label="Ananta Ions">
      <Shot name="hd0" tall="hm0" first w={1920} h={1080} className="hero__pic" alt="A brushed copper ring on a matte circuit board, with a polished gold ball resting in its gap" />
      <div className="container hero__copy">
        <h1 className="slogan"><span>Engineering</span>{' '}<del>the possibilities of tomorrow.</del>{' '}<ins>without an end.</ins></h1>
        <p className="hero__promise">{site.proposition}</p>
        <p className="lede">{site.kind} in India.</p>
        <div className="btn-row">
          <a className="btn btn--primary btn--lg" href="#work">See what we do</a>
          <a className="btn btn--line btn--lg" href={waLink('Hello Ananta Ions, ')} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp<span className="visually-hidden"> (opens in a new tab)</span></a>
        </div>
      </div>
      <Drawn />
    </section>
  );
}
