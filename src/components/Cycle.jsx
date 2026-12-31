import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import { Drawn } from './Shot.jsx';

/* How one kind of product is made, from the first idea to people using it.
   Each strip belongs to its own page and to no other: electronics on
   Engineering, websites on Digital, LED boards on Displays, the way a question
   becomes useful on Research, and how parts travel to you on Components.
   Pictures and positions: scripts/world-3d/cycle.py. */
const X = [10.22, 23.48, 36.74, 50.0, 63.26, 76.52, 89.78];
const KINDS = {
  '/engineering/': ['circuit', 'How we make electronics', ['Idea', 'Drawing', 'Circuit', 'Prototype', 'Testing', 'Product', 'In people\u2019s hands']],
  '/digital/': ['software', 'How we make websites and apps', ['Idea', 'Plan', 'Design', 'Code', 'Testing', 'Live', 'In people\u2019s hands']],
  '/displays/': ['display', 'How we make LED displays', ['Idea', 'Measure', 'Panels', 'Assembly', 'Testing', 'Finished board', 'Read in the street']],
  '/research/': ['research', 'How our research moves', ['Question', 'Reading', 'Experiment', 'Results', 'Prototype', 'Field trial', 'Useful to people']],
  '/shop/': ['parts', 'How parts reach you', ['Pick your parts', 'You confirm', 'We pack', 'Ready to ship', 'On the road', 'At your door', 'On your bench']],
};

export default function Cycle({ current = '' }) {
  const [seen, setSeen] = useState(false);           // it moves only while it is on screen
  const box = useRef(null);
  const kind = KINDS[current];
  useEffect(() => {
    if (!box.current) return undefined;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting)); io.observe(box.current); return () => io.disconnect();
  }, [current]);
  if (!kind) return null;
  const [id, what, stages] = kind;
  return (
    <div className={`cycle${seen ? ' is-seen' : ''}`} ref={box}>
      <p className="cycle__what">{what} <Drawn /></p>
      <div className="cycle__view">
        <div className="cycle__in">
          <div className="cycle__pics">
            {['dark', 'light'].map((t) => <img key={t} className={`only-${t}`} src={path(`/world/${t === 'light' ? 'light/' : ''}cycle-${id}.webp`)} alt="" width="2400" height="420" loading="lazy" />)}
          </div>
          <i className="cycle__light" aria-hidden="true" />
          <ol aria-label={what}>
            {stages.map((name, i) => <li key={i} data-t={name} style={{ left: `${X[i]}%`, '--i': i }}>{name}</li>)}
          </ol>
        </div>
      </div>
    </div>
  );
}
