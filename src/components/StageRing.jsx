import { LEVELS } from '../content/projects.js';

/* Development stage, drawn with the brand ring: four arcs, filled as far as
   the project has really got. The gap and the ion sit where they do in the
   mark. The stage is always written out beside it as well. */
const arc = (a0, a1, r = 38) => {
  const p = (a) => `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 - r * Math.sin(a)).toFixed(2)}`;
  return `M${p(a0)} A${r} ${r} 0 0 0 ${p(a1)}`;
};
const D = Math.PI / 180;
const START = 65; const SPAN = 320; const GAP = 7;
const ARCS = [0, 1, 2, 3].map((i) => {
  const w = SPAN / 4;
  return arc((START + i * w + (i ? GAP / 2 : 0)) * D, (START + (i + 1) * w - (i < 3 ? GAP / 2 : 0)) * D);
});

export default function StageRing({ level, status, size = 72, showLabel = true }) {
  return (
    <span className="stage-ring">
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        {ARCS.map((d, i) => <path key={i} d={d} fill="none" strokeWidth="11" className={i < level ? 'is-on' : ''} />)}
        <circle cx={50 + 38 * Math.cos(45 * D)} cy={50 - 38 * Math.sin(45 * D)} r="7" className={level === 4 ? 'is-on' : ''} />
      </svg>
      {showLabel ? <span className="stage-ring__text"><strong>{status}</strong><span>Stage {level} of {LEVELS.length}</span></span> : null}
    </span>
  );
}
