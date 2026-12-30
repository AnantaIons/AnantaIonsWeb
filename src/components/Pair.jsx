import { path } from '../lib/paths.js';

/* The line at the foot of every page: a twisted pair, one gold strand and one
   copper, like the cable that carries a clean signal. A light travels through
   it: a small window slides along a brighter copy of the same picture.
   Picture: scripts/world-3d/wire.py. */
export default function Pair() {
  const pic = { src: path('/world/pair.webp'), alt: '', width: 2400, height: 140, loading: 'lazy' };
  return (
    <div className="pair" aria-hidden="true">
      <img {...pic} />
      <div className="pair__light"><img {...pic} /></div>
    </div>
  );
}
