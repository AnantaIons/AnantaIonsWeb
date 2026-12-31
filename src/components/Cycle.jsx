import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';

/* The strip at the foot of every page: one product from the first idea to
   people using it. The stages depend on what is being made, so a page about
   one kind of work shows that kind (Research shows how a question becomes
   something useful, Components how parts travel to you). A general page shows three,
   one after the other, each time the light reaches the end of the line.
   Pictures and positions: scripts/world-3d/cycle.py. */
const X = [10.22, 23.48, 36.74, 50.0, 63.26, 76.52, 89.78];
const KINDS = {
  circuit: { what: 'How we make electronics', stages: ['Idea', 'Drawing', 'Circuit', 'Prototype', 'Testing', 'Product', 'In people\u2019s hands'] },
  software: { what: 'How we make websites and apps', stages: ['Idea', 'Plan', 'Design', 'Code', 'Testing', 'Live', 'In people\u2019s hands'] },
  research: { what: 'How our research moves', stages: ['Question', 'Reading', 'Experiment', 'Results', 'Prototype', 'Field trial', 'Useful to people'] },
  parts: { what: 'How parts reach you', stages: ['Pick your parts', 'You confirm', 'We pack', 'Ready to ship', 'On the road', 'At your door', 'On your bench'] },
  display: { what: 'How we make LED displays', stages: ['Idea', 'Measure', 'Panels', 'Assembly', 'Testing', 'Finished board', 'Read in the street'] },
};
const ALL = ['circuit', 'software', 'display'];
const FOR = { '/engineering/': ['circuit'], '/shop/': ['parts'], '/research/': ['research'], '/digital/': ['software'], '/displays/': ['display'] };

export default function Cycle({ current = '' }) {
  const kinds = FOR[current] || ALL;
  const [k, setK] = useState(0);
  const [near, setNear] = useState(false);           // load the other pictures only once the strip has played
  const [seen, setSeen] = useState(false);           // it moves only while it is on screen
  const box = useRef(null);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting)); io.observe(box.current); return () => io.disconnect(); }, []);
  useEffect(() => { setK(0); }, [current]);
  const next = (e) => { if (e.animationName !== 'travel' || kinds.length < 2) return; setNear(true); setK((v) => (v + 1) % kinds.length); };
  const now = KINDS[kinds[k]];
  return (
    <div className={`cycle${seen ? ' is-seen' : ''}`} ref={box}>
      <p className="cycle__what">{now.what}</p>
      <div className="cycle__view">
        <div className="cycle__in" onAnimationIteration={next}>
          <div className="cycle__pics">
            {kinds.map((id, i) => (i === 0 || near ? <img key={id} className={i === k ? 'is-on' : undefined} src={path(`/world/cycle-${id}.webp`)} alt="" width="2400" height="420" loading="lazy" /> : null))}
          </div>
          <i className="cycle__light" aria-hidden="true" />
          <ol aria-label={now.what}>
            {now.stages.map((name, i) => <li key={i} data-t={name} style={{ left: `${X[i]}%`, '--i': i }}>{name}</li>)}
          </ol>
        </div>
      </div>
    </div>
  );
}
