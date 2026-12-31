import { path } from '../lib/paths.js';
import { Drawn } from './Shot.jsx';
import MARKS from '../content/anatomy.json';

/* What is inside an Ananta board: a 3D exploded view, three layers pulled
   apart. Generic parts only. Numbers match the list beside the picture, and
   their places come from scripts/world-3d/props.py. */
export const ANATOMY = [
  ['LED panels', 'P10 panels with bright LEDs, outdoor rated. Joined to make each size.'],
  ['Controller', 'Stores your messages. Update by Wi-Fi, internet, Bluetooth or USB.'],
  ['Power supply', '5 V supplies sized for the full board, with a fuse.'],
  ['Light sensor', 'Auto-brightness: full in sunlight, softer at night.'],
  ['Cables', 'Data and power cables, neatly tied and labelled.'],
  ['Frame and back', 'Aluminium frame and closed back, ready to mount.'],
  ['Battery (optional)', 'Lithium battery keeps it running in power cuts.'],
];

export default function BoardAnatomy() {
  return (
    <div className="anat-box"><svg className="anat" viewBox="0 0 1160 760" role="img" aria-label="Exploded view of an Ananta LED board: LED panels, controller and power, frame and back">
      <image href={path('/work/anatomy.webp')} width="1160" height="760" />
      {MARKS.map(([n, x, y]) => (
        <g className="anat__dot" key={n}><circle cx={x} cy={y} r="25" /><text x={x} y={y + 9} textAnchor="middle">{n}</text></g>
      ))}
    </svg><Drawn /></div>
  );
}
