import Layout from '../components/Layout.jsx';
import Opening from '../components/Opening.jsx';
import Universe from '../components/Universe.jsx';
import { RealPhotos, RealVideo } from '../components/Real.jsx';
import { Ink } from '../components/Hand.jsx';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { main } from '../content/divisions.js';
import { contact } from '../content/site.js';
import { stories } from '../content/notebook.js';

/* The home page builds the brand and does nothing else (owner, 31 Dec 2026):
   what we believe, one door to each kind of work, what we stand by, what the
   name means and where we want to go. No products, prices or project lists:
   they live with the company they belong to (content/divisions.js). Here we are
   a technology company, not an LED company.

   Say little. Every statement here is something we have shown or refused. If
   another company could paste a sentence from this page onto its own site,
   take it out. */
const STAND = [
  ['We say when something is not finished.', 'Every project here shows its real stage. A drawing is called a drawing.'],
  ['We would rather lose the job.', 'A caller’s number can be faked. So we will not put a missed-call switch on your gate, even if you ask.', 'gate'],
  ['You know the price first.', 'In writing, before we start. Not after.'],
  ['No invented customers.', 'There are no reviews on this site yet. When there are, they will be real.'],
];

export default function Home() {
  return (
    <Layout current="/">
      <Opening />
      <RealVideo name="video-home" label="A video from our bench" />

      <section className="belief" data-tone="haldi" aria-labelledby="belief-title">
        <div className="container">
          <h2 className="belief__say" id="belief-title">Nobody notices a machine that works.</h2>
          <p className="lede">You think of it only on the day it fails. We build for that day.</p>
          <figure>
            <Ink name="powercut" label={stories.powercut.alt} />
            <figcaption>One of our controllers keeps two copies of every message. We cut the power at each step of saving, in a simulator, to be sure.</figcaption>
          </figure>
        </div>
      </section>

      <section className="sky" id="work" aria-label="One name, three kinds of work">
        <Universe items={main} title="One name, three kinds of work" hint="Each has its own place. Tap a planet." />
      </section>

      <section className="section stand" data-tone="neel" aria-labelledby="stand-title">
        <div className="container">
          <h2 className="stand__title" id="stand-title">What we stand by</h2>
          <ul>
            {STAND.map(([say, why, ink]) => (
              <li key={say}><h3 className="d-2">{say}</h3><p>{why}</p>{ink ? <Ink name={ink} /> : null}</li>
            ))}
          </ul>
        </div>
      </section>

      <RealPhotos />

      <section className="origin" data-tone="tamba" aria-labelledby="origin-title">
        <div className="container">
          <p className="origin__word" lang="sa">अनन्त</p>
          <div className="origin__say">
            <h2 className="d-2" id="origin-title">No end to what we can work on.</h2>
            <p className="lede">Bring us the thing that feels too complex, or too hard. We like those best.</p>
          </div>
          <p className="origin__vision">Machines designed in India that people anywhere trust.</p>
          <p><a className="link-more" href={path('/about/')}>Who we are</a></p>
        </div>
      </section>

      <section className="last" data-tone="gulal" aria-labelledby="cta-title">
        <div className="container">
          <h2 className="d-1" id="cta-title">What do you need built?</h2>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href={path('/start/')}>Tell us about it</a>
            <a className="btn btn--line btn--lg" href={waLink('Hello Ananta Ions, ')} target="_blank" rel="noopener noreferrer">WhatsApp {contact.phone.value}<span className="visually-hidden"> (opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
