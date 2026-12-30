import Layout from '../components/Layout.jsx';
import Opening from '../components/Opening.jsx';
import ProjectDemo from '../components/ProjectDemo.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import StageRing from '../components/StageRing.jsx';
import { Trace } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { divisions } from '../content/divisions.js';
import { labProjects } from '../content/projects.js';
import { programmes } from '../content/research.js';
import { contact } from '../content/site.js';
import { APPROACH } from '../content/approach.js';

const WHY = [
  ['One team for the whole product', 'The people who design the board also write its firmware, its app and its website. Nothing gets lost between suppliers.'],
  ['You see the design before we build', 'You approve the design and the written price first. No surprises halfway through.'],
  ['We test like it will be abused', 'Power cuts, weak networks and wrong wiring are part of our testing.'],
  ['We build our own products too', 'What we learn on our own boards goes into yours.'],
];

const PARTNERS = [
  ['Businesses', 'Bring a product idea or a process that needs fixing. We design it, build it and hand it over.', 'Start a project', '/start/'],
  ['Startups', 'Get from idea to a working prototype you can show to customers and investors.', 'Talk about a prototype', '/start/?service=engineering'],
  ['Students and colleges', 'Study the projects on our bench, then build your own with an engineer as your mentor.', 'Go to Ananta Learning', '/learn/'],
  ['Researchers', 'Work with us on waste sorting, healthy ageing or a question of your own.', 'See our research', '/research/'],
];

export default function Home() {
  const lead = programmes[0];
  return (
    <Layout current="/">
      <Opening />

      <section className="caps" id="capabilities" aria-labelledby="caps-title">
        <div className="container"><h2 className="d-2" id="caps-title">What we can build for you</h2></div>
        <ul className="plates">
          {divisions.map((d) => (
            <li key={d.id} className={`plate plate--${d.id}`}>
              <a href={path(d.route)}>
                <img src={path(`/world/s_${d.img}.webp`)} alt={d.alt} width="1400" height="1050" loading="lazy" />
                <span className="plate__copy">
                  <span className="plate__name">{d.name}</span>
                  <span className="plate__line">{d.line}</span>
                  <span className="plate__items">{d.items.map((i) => <span key={i}>{i}</span>)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="container beyond">
          <img src={path('/world/p_next.webp')} alt="" width="360" height="360" loading="lazy" />
          <div>
            <h3 className="d-3">Not on this list? Ask us anyway.</h3>
            <p className="lede">These are the fields we work in today, not a limit. If your idea needs something new, we will study it and tell you honestly if we can build it.</p>
            <a className="btn btn--line" href={path('/start/?service=new')}>Bring us something new</a>
          </div>
        </div>
      </section>

      <section className="section labs" id="labs" aria-labelledby="labs-title">
        <div className="container">
          <div className="labs__head">
            <h2 className="d-2" id="labs-title">Inside Ananta Labs</h2>
            <p className="lede">What we have built and what is on the bench now. The ring shows how far each one has really got.</p>
          </div>
          <ul className="prows">{labProjects.map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
          <div className="labs__demo">
            <div>
              <h3 className="h-1">Send a text. Switch a pump.</h3>
              <p className="lede">This is the GSM Remote Switch, running here in your browser with the same rules as the real one.</p>
            </div>
            <ProjectDemo id="switch" />
          </div>
        </div>
      </section>

      <section className="section section--soft res" aria-labelledby="res-title">
        <div className="container res__grid">
          <figure className="res__fig">
            <img src={path(lead.img)} alt={lead.alt} width="1500" height="1000" loading="lazy" />
            <figcaption>Chakra Home. 3D concept image.</figcaption>
          </figure>
          <div>
            <h2 className="d-3" id="res-title">Research that may take years</h2>
            <ul className="res__list">
              {programmes.map((r) => (
                <li key={r.id}>
                  <StageRing level={r.level} status={r.status} size={44} showLabel={false} />
                  <div><h3 className="h-3">{r.title}</h3><p>{r.line}</p><span className="res__stage">{r.status}</span></div>
                </li>
              ))}
            </ul>
            <a className="btn btn--line" href={path('/research/')}>Go to Ananta Research</a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <h2 className="d-2" id="how-title">How we engineer</h2>
          <Trace steps={APPROACH} />
        </div>
      </section>

      <section className="section why" aria-labelledby="why-title">
        <div className="container why__grid">
          <h2 className="d-2" id="why-title">Why work with Ananta Ions</h2>
          <dl>{WHY.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section section--soft" id="partners" aria-labelledby="part-title">
        <div className="container">
          <h2 className="d-2" id="part-title">Build it with us</h2>
          <ul className="partners">
            {PARTNERS.map(([t, b, l, h]) => (
              <li key={t}><h3 className="h-2">{t}</h3><p>{b}</p><a className="link-more" href={path(h)}>{l}</a></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta cta--home" aria-labelledby="cta-title">
        <picture>
          <source media="(max-aspect-ratio: 9/10)" srcSet={path('/world/hm0.webp')} />
          <img className="cta__img" src={path('/world/hd0.webp')} alt="" width="1920" height="1080" loading="lazy" />
        </picture>
        <div className="container">
          <h2 className="d-1" id="cta-title">Tell us what you want to exist.</h2>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href={path('/start/')}>Start a project</a>
            <a className="btn btn--line btn--lg" href={waLink('Hello Ananta Ions, ')} target="_blank" rel="noopener noreferrer">WhatsApp {contact.phone.value}<span className="visually-hidden"> (opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
