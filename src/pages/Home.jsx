import Layout from '../components/Layout.jsx';
import Say from '../components/Say.jsx';
import Story from '../components/Story.jsx';
import { RealPhotos, RealVideo } from '../components/Real.jsx';
import { Melt } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { main } from '../content/divisions.js';
import { contact, site } from '../content/site.js';

/* The home page is the brand (owner, 31 Dec 2026): a serious technology,
   research and services company. It tells one story in five colours, opens one
   door to each kind of work and says what a customer can hold us to.

   Rules for every word here: no jokes, no slogans another company could paste
   onto its own site, no line that explains a project. The meaning of the name
   works for us: Ananta is limitless. Never write "without an end", which
   sounds like work that is never finished. */
const CHAPTERS = [
  { id: 'problem', nav: 'The problem', over: 'night', say: site.proposition, text: site.line, links: [['See what we do', '#work'], ['Contact us', '/start/']], alt: 'A rough iron ring with the name Ananta Ions in silver, standing in the dark. One piece of it is missing, and a thin line of light marks the place.' },
  { id: 'research', nav: 'Research', over: 'night', word: 'Research', say: 'We find out what is really missing.', text: 'Is it heat, weight, cost or time? We measure before we build.', links: [['Our research', '/research/']], alt: 'The same ring made of points of green light, while a white line scans it. The missing piece shows in gold.' },
  { id: 'technology', nav: 'Technology', over: 'night', word: 'Technology', say: 'We build it, crack it, and build it again.', text: 'The first one is there to show us where it breaks.', links: [['Our engineering', '/engineering/']], alt: 'The same ring glowing hot, with sparks flying where the missing piece belongs.' },
  { id: 'services', nav: 'Services', over: 'night', word: 'Services', say: 'We hand over everything.', text: 'The code, the drawings, the parts list, and a note on what it cannot do.', links: [['Work with us', '/start/']], alt: 'The finished ring with the name Ananta Ions in silver, in blue light, sending circles of light across the floor to small points around it.' },
  { id: 'answer', nav: 'The answer', over: 'daylight', say: 'There is your answer.', text: 'Ananta means limitless. The next problem can be harder.', alt: 'The ring in copper and full daylight, with the name Ananta Ions in silver, complete: a gold ball sits where the missing piece was.' },
];

/* One line for each door. The pictures come from scripts/world-3d/works.py: one
   object for each kind of work, in the light of its colour. */
const DOORS = {
  engineering: ['eng', 'Circuits and firmware for machines that stand alone.'],
  research: ['res', 'Exploring the possibilities of the future.'],
  digital: ['dig', 'Your business, open on every phone.'],
  displays: ['dis', 'Every size, with its price on the page.'],
};

const HOLD = [
  ['An idea is called an idea.', 'Concept, prototype or complete: every project carries its true stage.'],
  ['The price comes first.', 'In writing, before we start. Not after.'],
  ['You learn what it cannot do.', 'We write that down too, and hand it over with the code.'],
  ['Not safe means no.', 'Even when it costs us the job.'],
];

export default function Home() {
  return (
    <Layout current="/" over="night">
      <Story chapters={CHAPTERS} />
      <RealVideo name="video-home" label="A video from our bench" />

      <div className="dusk" aria-hidden="true" />
      <section className="section doors night" id="work" aria-labelledby="work-title">
        <div className="container">
          <Say className="d-1" id="work-title">What we do</Say>
          <ul>
            {main.map((d) => (
              <li key={d.id} data-tone={d.tone}>
                <a href={path(d.route)}>
                  <span className="doors__pic"><img src={path(`/world/door-${DOORS[d.id][0]}.webp`)} alt="" width="1200" height="900" loading="lazy" /></span>
                  <h3 className="d-3">{d.short}</h3>
                  <p>{DOORS[d.id][1]}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Melt />

      <section className="section hold" aria-labelledby="hold-title">
        <div className="container">
          <Say className="d-2" id="hold-title">What you can hold us to</Say>
          <ul>{HOLD.map(([say, how]) => <li key={say}><h3 className="h-2">{say}</h3><p>{how}</p></li>)}</ul>
        </div>
      </section>

      <RealPhotos />

      <section className="vision" aria-labelledby="vision-title">
        <div className="container">
          <p className="vision__name"><span lang="sa">अनन्त</span> <span>Ananta, limitless</span></p>
          <Say id="vision-title">Machines designed in India that people anywhere trust.</Say>
          <a className="link-more" href={path('/about/')}>About Ananta Ions</a>
        </div>
      </section>

      <section className="last" aria-labelledby="cta-title">
        <div className="container">
          <Say className="d-1" id="cta-title">Tell us the problem.</Say>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href={path('/start/')}>Contact us</a>
            <a className="btn btn--line btn--lg" href={waLink('Hello Ananta Ions, ')} target="_blank" rel="noopener noreferrer">WhatsApp {contact.phone.value}<span className="visually-hidden"> (opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
