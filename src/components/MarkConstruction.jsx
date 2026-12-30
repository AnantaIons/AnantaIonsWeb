import { useState } from 'react';

/* The Ananta Ions mark as a working drawing. One unit, R, sets everything:
   band 0.385R, 40° gap centred on 45°, ion 0.215R on the ring centreline.
   The two sliders show what happens when a proportion changes. */
const D = Math.PI / 180;
export default function MarkConstruction() {
  const [gap, setGap] = useState(40);
  const [band, setBand] = useState(38);
  const R = 150; const C = 250; const w = (R * band) / 100;
  const pt = (a, r = R) => [C + r * Math.cos(a * D), C - r * Math.sin(a * D)];
  const f = (p) => p.map((v) => v.toFixed(2)).join(' ');
  const a0 = 45 + gap / 2; const a1 = 45 - gap / 2;
  const [ix, iy] = pt(45);
  const own = gap === 40 && band === 38;
  return (
    <div className="construct">
      <svg viewBox="0 0 500 500" role="img" aria-label={`The mark drawn with a ${gap} degree gap and a band of ${(band / 100).toFixed(2)} R`}>
        <g className="construct__guide">
          <circle cx={C} cy={C} r={R} />
          <circle cx={C} cy={C} r={R + w / 2} /><circle cx={C} cy={C} r={R - w / 2} />
          <path d={`M20 ${C}H480M${C} 20V480`} />
          <path d={`M${C} ${C}L${f(pt(a0, 228))}M${C} ${C}L${f(pt(a1, 228))}M${C} ${C}L${f(pt(45, 228))}`} />
        </g>
        <path d={`M${f(pt(a0))} A${R} ${R} 0 1 0 ${f(pt(a1))}`} fill="none" stroke="#B86B43" strokeWidth={w} />
        <circle cx={ix} cy={iy} r={R * 0.215} fill="#D4AF37" />
        <path className="construct__dim" d={`M${f(pt(a0, 214))} A214 214 0 0 1 ${f(pt(a1, 214))}`} />
        <text x={pt(45, 236)[0] - 6} y={pt(45, 236)[1]} className="construct__t">{gap}°</text>
        <path className="construct__dim" d={`M${C} ${C}H${C - R}`} /><text x={C - R / 2} y={C - 10} textAnchor="middle" className="construct__t">R</text>
      </svg>
      <div className="construct__side">
        <label htmlFor="mk-gap">Gap <output>{gap}°</output></label>
        <input id="mk-gap" type="range" min="16" max="96" value={gap} onInput={(e) => setGap(+e.target.value)} />
        <label htmlFor="mk-band">Band width <output>{(band / 100).toFixed(2)} R</output></label>
        <input id="mk-band" type="range" min="12" max="60" value={band} onInput={(e) => setBand(+e.target.value)} />
        <button type="button" className="btn btn--line btn--sm" disabled={own} onClick={() => { setGap(40); setBand(38); }}>Back to our proportions</button>
      </div>
    </div>
  );
}
