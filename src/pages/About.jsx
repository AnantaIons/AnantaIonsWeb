import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import Mark from '../components/Mark.jsx';
import { Section, PageHero } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisions } from '../content/divisions.js';

const IDEAS = [
  ['Our vision', 'A technology company from India that engineers its own products and is trusted anywhere in the world.'],
  ['Our mission', 'To take ideas all the way: from a sketch, through electronics, firmware and software, to something people can switch on and use.'],
];

const BELIEFS = [
  ['Own the whole product', 'A good board with poor software is a poor product. We work on every layer, so each one fits the next.'],
  ['Show the real stage', 'A concept is called a concept. We do not show a drawing and call it a product.'],
  ['Build for real conditions', 'Dust, heat, power cuts and weak networks are normal here. If it works in those, it will work elsewhere.'],
  ['Think in decades', 'We would rather build something slowly that lasts than launch something quickly that does not.'],
];

const GOLD = [
  ['It does not rust', 'So we build things to last, and stay with them after they are switched on.'],
  ['It carries current cleanly', 'The contacts that matter most on a circuit are plated with it. An idea should reach the finished product the same way, with nothing lost.'],
  ['It is proved by fire', 'We cut the power, drop the network and wire it wrongly, until what is left is sound.'],
];

/* Roles only. The owner does not want names on the site. */
const LEADS = [
  ['Founder', 'Decides what we take on, agrees every price, and gives the last yes on quality before work reaches you.'],
  ['Chief Technical Consultant', 'Guides the engineering: how the electronics, firmware and software are designed, built and tested.'],
];

export default function About() {
  return (
    <Layout current="/about/">
      <PageHero title="Engineering beyond the ordinary."
        lede="Ananta Ions is a technology and engineering company from India. We build products, systems and experiences for tomorrow." />

      <Section tight className="about-ideas" labelledBy="vm-title">
        <h2 className="visually-hidden" id="vm-title">Vision and mission</h2>
        {IDEAS.map(([t, b]) => <div key={t} className="idea"><h3 className="h-3">{t}</h3><p className="d-3">{b}</p></div>)}
      </Section>

      <figure className="campus">
        <img src={path('/work/campus.webp')} srcSet={`${path('/work/campus-small.webp')} 1000w, ${path('/work/campus.webp')} 2000w`} sizes="100vw"
          alt="A curved white and gold building with jali screens, arches, water and gardens. Our ring and the name Ananta Ions are on the front." width="2000" height="1125" loading="lazy" />
        <figcaption>Concept image: our future campus</figcaption>
      </figure>

      <Section labelledBy="bel-title">
        <div className="why__grid">
          <h2 className="d-2" id="bel-title">What we hold ourselves to</h2>
          <dl>{BELIEFS.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        </div>
      </Section>

      <section className="nm" id="gold" aria-labelledby="name-title">
        <div className="nm__pic">
          <img src={path('/world/hd0.webp')} alt="A gold ion resting in the gap of a copper ring, on a black circuit board" width="1920" height="1080" loading="lazy" />
        </div>
        <div className="container">
          <h2 className="d-2" id="name-title">Why gold</h2>
          <p className="lede nm__lede">Our ions are gold. They keep us charged, for infinite time.</p>
          <div className="nm__parts">
            <div>
              <p className="nm__sign" lang="sa">अन् + अन्त</p>
              <h3 className="h-2">Ananta: without an end</h3>
              <p>A Sanskrit word made of two. <i lang="sa-Latn">An</i> means without, and <i lang="sa-Latn">anta</i> means end.</p>
            </div>
            <div>
              <p className="nm__sign nm__sign--ion">Au<sup>3+</sup></p>
              <h3 className="h-2">Ion: gold with a charge</h3>
              <p>An ion is an atom that carries a charge, so it is always ready to move. Ours is gold, the metal that does not rust or fade.</p>
            </div>
            <div>
              <p className="nm__sign nm__sign--mark"><Mark size={150} /></p>
              <h3 className="h-2">Our mark: both together</h3>
              <p>A gold ion in a ring that never closes. It stays charged, it keeps moving, and there is always room for the next idea.</p>
            </div>
          </div>
          <h3 className="d-3 nm__teach">What gold teaches us</h3>
          <dl className="nm__gold">
            {GOLD.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}
          </dl>
        </div>
      </section>

      <Section labelledBy="div-title">
        <h2 className="d-2" id="div-title">Six divisions, so far</h2>
        <p className="lede div-lede">We add a new field when there is a problem worth solving in it.</p>
        <ul className="index-list">
          {divisions.map((d) => <li key={d.id}><a href={path(d.route)}><span>{d.name}</span><span>{d.line}</span></a></li>)}
        </ul>
        <div className="btn-row"><Button href={path('/projects/')} variant="line">See our projects</Button></div>
      </Section>

      <Section soft labelledBy="lead-title" id="people">
        <h2 className="d-2" id="lead-title">Who leads the work</h2>
        <dl className="leads">{LEADS.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
      </Section>

      <section className="join" id="careers" aria-labelledby="join-title">
        <img src={path('/work/careers.webp')} srcSet={`${path('/work/careers-small.webp')} 1000w, ${path('/work/careers.webp')} 2000w`} sizes="(max-width: 899px) 190vw, 100vw"
          alt="People working around a copper bench shaped like our ring, with one place open" width="2000" height="1000" loading="lazy" />
        <div className="container">
          <h2 className="d-2" id="join-title">There is a place in the ring</h2>
          <p className="lede">We are looking for interns in software and electronics, and for two subject matter experts.</p>
          <div className="btn-row"><Button href={path('/careers/')} size="lg">See careers</Button></div>
        </div>
      </section>
    </Layout>
  );
}
