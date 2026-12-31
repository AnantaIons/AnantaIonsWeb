import { path } from '../lib/paths.js';

/* Everything that looks written or drawn by hand. The drawings are made by
   scripts/ink.py; they take their colours from the page, so they work in both
   themes. A drawing that carries meaning gets a `label`; a mark beside text
   that already says it does not. */
const SIZE = { chip: [660, 470], gate: [620, 300], ringing: [560, 330], powercut: [600, 330], clockwave: [620, 330], frames: [640, 300], bell: [620, 360], tank: [600, 420], mark: [420, 420], web: [600, 380],
  'arrow-down': [160, 120], 'arrow-left': [180, 90], 'arrow-right': [180, 90], 'arrow-loop': [170, 150], 'arrow-up': [150, 150], tick: [60, 60], cross: [60, 60], sun: [60, 60], moon: [60, 60], next: [200, 200] };

export function Ink({ name, label, className = '' }) {
  const [w, h] = SIZE[name];
  return (
    <svg className={`ink ${className}`.trim()} viewBox={`0 0 ${w} ${h}`} width={w} height={h} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'} focusable="false">
      <use href={path(`/ink/${name}.svg#i`)} />
    </svg>
  );
}

/* A remark in the margin, with an arrow to what it is about. */
export function Note({ children, arrow, className = '' }) {
  return <p className={`note${arrow ? ` note--${arrow}` : ''} ${className}`.trim()}>{arrow ? <Ink name={`arrow-${arrow}`} /> : null}<span>{children}</span></p>;
}

/* One story from the notebook: a drawing, what went wrong, what we did. */
export function Story({ s, level = 3, className = '' }) {
  const H = `h${level}`;
  return (
    <article className={`story ${className}`.trim()}>
      <Ink name={s.ink} label={s.alt} />
      <H className="d-3">{s.title}</H>
      <p>{s.text}</p>
      <p className="story__from">{s.from}</p>
    </article>
  );
}
