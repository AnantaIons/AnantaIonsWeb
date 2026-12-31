import Button from './Button.jsx';
import Shot from './Shot.jsx';
import Ions from './Ions.jsx';
import { path } from '../lib/paths.js';

/* Small layout pieces shared by every page. */

export function Section({ soft, dark, gold, copper, tight, id, labelledBy, children, className = '' }) {
  const cls = ['section', soft && 'section--soft', gold && 'section--soft', copper && 'section--soft', dark && 'dark', tight && 'section--tight', className]
    .filter(Boolean).join(' ');
  return (
    <section className={cls} id={id} aria-labelledby={labelledBy}>
      <div className="container">{children}</div>
    </section>
  );
}

/* After a dark part in the light theme: the colour of the page fades up into
   daylight, so no picture ends at an edge. */
export const Melt = () => <div className="melt" aria-hidden="true" />;

export function SectionHead({ title, id, lede, children, row }) {
  return (
    <div className={`section-head${row ? ' section-head--row' : ''}`}>
      <div>
        <h2 className="h-1" id={id}>{title}</h2>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
      {children}
    </div>
  );
}

/* Page opening. `big` is the picture of the company, one object in a dark room
   (scripts/world-3d/works.py); `img` and `work` are older pictures; without any
   of them it is a quiet opening with words only. `name` is for a page that
   belongs to no company: the header already shows a company's name. */

export function PageHero({ name, title, lede, img, work, big, alt = '', children }) {
  return (
    <section className={`phero${img || work || big ? ' phero--img' : ''}${work ? ' phero--wide' : ''}${big ? ' phero--big' : ''}${img === 'learn' || big ? ' night' : ''}`} aria-labelledby="page-title">
      {big ? <picture><source media="(max-width: 899px)" srcSet={path(`/world/work-${big}-tall.webp`)} /><img className="phero__img" src={path(`/world/work-${big}.webp`)} alt={alt} width="2080" height="1170" fetchpriority="high" /></picture> : null}
      {big || img === 'learn' ? <Ions /> : null}
      {img === 'learn' ? <img className="phero__img" src={path('/world/s_learn.webp')} alt={alt} width="1400" height="1050" fetchpriority="high" /> : null}
      {img && img !== 'learn' ? <Shot name={`s_${img}`} className="phero__img" alt={alt} first /> : null}
      {work ? <Shot dir="/work" name={work} small sizes="(max-width: 899px) 190vw, 100vw" w={2000} h={1000} className="phero__img" alt={alt} first /> : null}
      <div className="container phero__copy">
        {name ? <p className="phero__name">{name}</p> : null}
        <h1 className="d-1 d-1--page" id="page-title">{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
        {children}
      </div>
    </section>
  );
}

/* What a division does: large names, plain explanations. */
export function Services({ items }) {
  return (
    <dl className="svc-list">
      {items.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}
    </dl>
  );
}

/* A real sequence, drawn as a gold trace with a via at each step. */
export function Trace({ steps }) {
  return (
    <ol className="trace">
      {steps.map(([t, b]) => <li key={t}><h3 className="h-3">{t}</h3><p>{b}</p></li>)}
    </ol>
  );
}

export function Stat({ value, caption }) {
  return (
    <div className="stat">
      <span className="stat__value">{value}</span>
      <p className="stat__caption">{caption}</p>
    </div>
  );
}

export function CtaStrip({ title = 'Have something in mind?', body, cta = { label: 'Tell us about it', href: '/start/' } }) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <h2 className="d-2" id="cta-title">{title}</h2>
        {body ? <p className="lede">{body}</p> : null}
        <div className="btn-row"><Button href={path(cta.href)} size="lg">{cta.label}</Button></div>
      </div>
    </section>
  );
}
