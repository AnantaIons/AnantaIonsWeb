import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import Mark from '../components/Mark.jsx';
import { Section, PageHero, CtaStrip } from '../components/Ui.jsx';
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

export default function About() {
  return (
    <Layout current="/about/">
      <PageHero title="Engineering beyond the ordinary."
        lede="Ananta Ions is a technology and engineering company from India. We build products, systems and experiences for tomorrow." />

      <Section tight className="about-ideas" labelledBy="vm-title">
        <h2 className="visually-hidden" id="vm-title">Vision and mission</h2>
        {IDEAS.map(([t, b]) => <div key={t} className="idea"><h3 className="h-3">{t}</h3><p className="d-3">{b}</p></div>)}
      </Section>

      <figure className="wide-shot"><img src={path('/world/hd0.webp')} alt="The Ananta Ions ring in copper, on a black circuit board" width="1920" height="1080" loading="lazy" /></figure>

      <Section labelledBy="bel-title">
        <div className="why__grid">
          <h2 className="d-2" id="bel-title">What we hold ourselves to</h2>
          <dl>{BELIEFS.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        </div>
      </Section>

      <section className="nm" aria-labelledby="name-title">
        <div className="nm__pic">
          <img src={path('/world/name.webp')} alt="The word Ananta in Devanagari, cut from solid copper, standing on a black circuit board. A gold ion circles it on an open ring." width="2000" height="1000" loading="lazy" />
        </div>
        <div className="container">
          <h2 className="d-2" id="name-title">What the name means</h2>
          <div className="nm__parts">
            <div>
              <p className="nm__sign" lang="sa">अन् + अन्त</p>
              <h3 className="h-2">Ananta: without an end</h3>
              <p>A Sanskrit word made of two. <i lang="sa-Latn">An</i> means without, and <i lang="sa-Latn">anta</i> means end.</p>
            </div>
            <div>
              <p className="nm__sign nm__sign--ion">Cu<sup>2+</sup></p>
              <h3 className="h-2">Ion: ready to move</h3>
              <p>An atom that has lost or gained electrons, so it carries a charge. This one is copper, the metal in every circuit we make.</p>
            </div>
            <div>
              <p className="nm__sign nm__sign--mark"><Mark size={150} /></p>
              <h3 className="h-2">Together: our mark</h3>
              <p>A ring that is never closed, with an ion sitting in the gap. There is always room for the next idea.</p>
            </div>
          </div>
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

      <CtaStrip title="Come and build with us." />
    </Layout>
  );
}
