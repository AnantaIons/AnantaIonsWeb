import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import Mark from '../components/Mark.jsx';
import Shot from '../components/Shot.jsx';
import { Note } from '../components/Hand.jsx';
import { Section, PageHero } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisions } from '../content/divisions.js';

const IDEAS = [
  ['Where we want to get', 'Products designed in India that people anywhere choose because they are better.'],
  ['What we do until then', 'Small machines, signboards and websites. Each does one job, and does it when nobody is watching.'],
];

/* What we stand by. Opinions, not values: each one has cost or will cost us
   something. */
const BELIEFS = [
  ['We say when something is not finished.', 'Every project here shows its real stage. A drawing is called a drawing, and none of our research works yet.'],
  ['We would rather lose the job.', 'We do not put a missed-call switch on a gate, because a caller’s number can be faked. We will tell you that before you pay, not after.'],
  ['The price is on the page.', 'You can work out what any LED board costs without calling us. A program checks every price each time we publish.'],
  ['No made-up customers.', 'There are no reviews on this site yet. When there are, they will be real.'],
];

const GOLD = [
  ['It does not rust.', 'So we stay with a thing after it is switched on.'],
  ['It carries current cleanly.', 'The contacts that matter most on a circuit board are plated with it.'],
  ['It is proved by fire.', 'We cut the power, drop the network and wire it wrongly before you can.'],
];

/* Roles only. The owner does not want names on the site. */
const LEADS = [
  ['Founder', 'Decides what we take on, agrees every price, and has the last word before anything reaches you.'],
  ['Chief Technical Consultant', 'Decides how the electronics, firmware and software are designed, built and tested.'],
];

export default function About() {
  return (
    <Layout current="/about/">
      <PageHero title="We make things that have to work when nobody is watching."
        lede="A pump in a field. A signboard at two in the morning. A website on a bad connection. That is most of what we do at Ananta Ions, in India." />

      <Section tight className="about-ideas" labelledBy="vm-title">
        <h2 className="visually-hidden" id="vm-title">Vision and mission</h2>
        {IDEAS.map(([t, b]) => <div key={t} className="idea"><h3 className="h-3">{t}</h3><p className="d-3">{b}</p></div>)}
      </Section>

      <figure className="campus">
        <img src={path('/work/campus.webp')} srcSet={`${path('/work/campus-small.webp')} 1000w, ${path('/work/campus.webp')} 2000w`} sizes="100vw"
          alt="A curved white and gold building with jali screens, arches, water and gardens. Our ring and the name Ananta Ions are on the front." width="2000" height="1125" loading="lazy" />
        <figcaption><Note arrow="up">not built yet! this is a drawing of <br />where we want to be one day.</Note></figcaption>
      </figure>

      <Section labelledBy="bel-title">
        <div className="why__grid">
          <h2 className="d-2" id="bel-title">What we stand by</h2>
          <dl>{BELIEFS.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        </div>
      </Section>

      <section className="nm" id="gold" aria-labelledby="name-title">
        <div className="nm__pic">
          <Shot name="hd0" w={1920} h={1080} alt="A polished gold ball resting in the gap of a brushed copper ring" />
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
        <h2 className="d-2" id="div-title">Six kinds of work, so far</h2>
        <p className="lede div-lede">There will be a seventh when somebody brings us a problem that needs it.</p>
        <ul className="index-list">
          {divisions.map((d) => <li key={d.id} data-tone={d.tone}><a href={path(d.route)}><span>{d.name}</span><span>{d.line}</span></a></li>)}
        </ul>
        <div className="btn-row"><Button href={path('/projects/')} variant="line">See our projects</Button></div>
      </Section>

      <Section soft labelledBy="lead-title" id="people">
        <h2 className="d-2" id="lead-title">Who leads the work</h2>
        <dl className="leads">{LEADS.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
      </Section>

      <section className="join" id="careers" aria-labelledby="join-title">
        <Shot dir="/work" name="careers" small sizes="(max-width: 899px) 190vw, 100vw" w={2000} h={1000} alt="People working around a copper bench shaped like our ring, with one place open" />
        <div className="container">
          <h2 className="d-2" id="join-title">We are looking for people</h2>
          <p className="lede">Interns in software and electronics, and two experts who know one subject deeply.</p>
          <div className="btn-row"><Button href={path('/careers/')} size="lg">See careers</Button></div>
        </div>
      </section>
    </Layout>
  );
}
