import { path } from '../lib/paths.js';

/* The strip at the foot of every page: one product from the first idea to
   people using it. The same ring grows up from left to right, and a light runs
   along the line and wakes each stage as it passes.
   Picture and positions: scripts/world-3d/cycle.py. */
const STAGES = [['Idea', 10.22], ['Drawing', 23.48], ['Circuit', 36.74], ['Prototype', 50.0], ['Testing', 63.26], ['Product', 76.52], ['In people\u2019s hands', 89.78]];

export default function Cycle() {
  return (
    <div className="cycle">
      <div className="cycle__in">
        <img src={path('/world/cycle.webp')} alt="" width="2400" height="420" loading="lazy" />
        <i className="cycle__light" aria-hidden="true" />
        <ol aria-label="How a product is made">
          {STAGES.map(([name, x], i) => <li key={name} style={{ left: `${x}%`, '--i': i }}>{name}</li>)}
        </ol>
      </div>
    </div>
  );
}
