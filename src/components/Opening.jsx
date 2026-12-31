import { path } from '../lib/paths.js';
import Universe from './Universe.jsx';

/* The top of the home page: one still picture, then the planets. The page
   scrolls by itself, at the speed of the visitor's finger. An earlier version
   flew a camera over the board while scrolling; it asked too much of ordinary
   office computers, so it is gone. Do not tie drawing to the scroll again. */
export default function Opening() {
  return (
    <div className="open">
      <section className="beat beat--hero" aria-label="Ananta Ions">
        <picture className="beat__still">
          <source media="(max-aspect-ratio: 9/10)" srcSet={path('/world/hm0.webp')} />
          <img src={path('/world/hd0.webp')} alt="A machined copper ring on a black circuit board. A glowing gold sphere sits in the gap of the ring." width="1920" height="1080" fetchpriority="high" />
        </picture>
        <div className="container beat__copy">
          <h1 className="d-1">Engineering the possibilities of tomorrow.</h1>
          <p className="lede">We design, develop and engineer technology across hardware, software and intelligent systems.</p>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href="#capabilities">Explore our capabilities</a>
            <a className="btn btn--line btn--lg" href={path('/start/')}>Start a project</a>
          </div>
        </div>
      </section>
      <section className="beat beat--universe" aria-label="Our six divisions"><Universe /></section>
    </div>
  );
}
