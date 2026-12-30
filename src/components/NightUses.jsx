import { path } from '../lib/paths.js';

/* The same places, after dark — where an LED board earns its money.
   3D pictures from scripts/world-3d/props.py, not customer photos. */
const TITLES = { billboard: 'Highway billboard', shoes: 'Footwear store', medical: 'Medical store', hospital: 'Hospital', school: 'School gate', restaurant: 'Restaurant' };
const USES = {
  billboard: 'Big, bright offers that drivers read from far away. Change the ad from your phone.',
  shoes: 'The shop stays visible after the shutters are half down. Sale and new-arrival messages.',
  medical: 'Open now, 24-hour service and offers: the first thing people look for at night.',
  hospital: 'Emergency and OPD signs that are clear from the road, even in a power cut with battery backup.',
  school: 'Admissions open, events and timings at the gate, read by parents on the evening drive.',
  restaurant: 'Today’s special and home delivery number, changed in seconds when the menu changes.',
};

export default function NightUses() {
  return (
    <div className="night-uses" role="region" aria-label="Night use cases" tabIndex={0}>
      {Object.keys(TITLES).map((id) => (
        <figure className="night-use" key={id}>
          <div className="night-use__art">
            <img src={path(`/work/night/${id}.webp`)} alt="" width="900" height="562" loading="lazy" />
          </div>
          <figcaption><strong>{TITLES[id]}</strong><span>{USES[id]}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}
