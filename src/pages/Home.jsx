import Layout from '../components/Layout.jsx';
import Opening from '../components/Opening.jsx';
import Universe from '../components/Universe.jsx';
import { RealPhotos, RealVideo } from '../components/Real.jsx';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { main } from '../content/divisions.js';
import { contact } from '../content/site.js';

/* The home page builds the brand and does nothing else (owner, 31 Dec 2026):
   one door to each kind of work, what we stand by, what the name means and
   where we want to go. No products, prices, project lists, sketches or lines
   that explain a piece of work: all of that lives with the company it belongs
   to (content/divisions.js). Here we are a technology, research and services
   company that works on the hardest problems, not an LED company.

   Say little. Every statement here is something we have shown or refused. If
   another company could paste a sentence from this page onto its own site,
   take it out. */
const STAND = [
  ['The hard part comes first.', 'If that does not work, nothing else matters. So we start there.'],
  ['It has to work when nobody is watching.', 'That is what good work means to us.'],
  ['We say when something is not finished.', 'Every project here shows its real stage. A drawing is called a drawing.'],
  ['We would rather lose the job.', 'If it is not safe, or we cannot do it well, we say no.'],
];

export default function Home() {
  return (
    <Layout current="/">
      <Opening />
      <RealVideo name="video-home" label="A video from our bench" />

      <section className="sky" id="work" aria-label="One name, four kinds of work">
        <Universe items={main} title="One name, four kinds of work" hint="Each has its own place. Tap a planet." />
      </section>

      <section className="section stand" data-tone="neel" aria-labelledby="stand-title">
        <div className="container">
          <h2 className="stand__title" id="stand-title">What we stand by</h2>
          <ul>
            {STAND.map(([say, why]) => <li key={say}><h3 className="d-2">{say}</h3><p>{why}</p></li>)}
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
          <h2 className="d-1" id="cta-title">What do you need solved?</h2>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href={path('/start/')}>Tell us about it</a>
            <a className="btn btn--line btn--lg" href={waLink('Hello Ananta Ions, ')} target="_blank" rel="noopener noreferrer">WhatsApp {contact.phone.value}<span className="visually-hidden"> (opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
