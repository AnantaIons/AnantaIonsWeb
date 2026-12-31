import Layout from '../components/Layout.jsx';
import Opening from '../components/Opening.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import Shot from '../components/Shot.jsx';
import { Ink, Note, Story } from '../components/Hand.jsx';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { labProjects } from '../content/projects.js';
import { contact } from '../content/site.js';
import { stories } from '../content/notebook.js';
import { boardPrice, inr } from '../content/pricing.js';

/* The home page, off balance on purpose: tiles of different sizes that overlap,
   notes in the margin, true stories instead of claims. If another company
   could paste a sentence from this page onto its own site, take it out. */
const FROM = inr(boardPrice([3, 1]).price);

const GET = [
  ['The price, in writing, before we start.'],
  ['The design, before we build it.'],
  ['The code, the files and the passwords when we finish. Your domain is in your name, not ours.'],
  ['An honest no, if it is something we cannot do well.'],
];
const CHECK = [
  ['Open a website we built.', '50 lessons in English and Hindi, and a quantum computer you can play with.', 'Kota Quantum Valley', 'https://kotaquantumvalley.in'],
  ['Work out the price of any board.', 'Pick a size and a colour. The price is right there, no call needed.', 'Design a board', '/displays/#studio'],
  ['Send an SMS to a board.', 'It runs in your browser by the same rules as the one we built.', 'Try the notice board', '/displays/#gsm-sms-notice-board'],
  ['Read our code.', 'This whole website is public, with its notes and tests.', 'On GitHub', 'https://github.com/AnantaIons/AnantaIonsWeb'],
];
const out = (h) => /^https/.test(h);

export default function Home() {
  return (
    <Layout current="/">
      <Opening />

      <section className="make" id="capabilities" aria-labelledby="caps-title">
        <div className="container make__head"><h2 className="d-2" id="caps-title">What we make</h2></div>
        <div className="make__grid">
          <a className="tile-a" data-tone="sindoor" href={path('/displays/')}>
            <Shot name="s_dis" alt="A matte black LED panel with the Ananta Ions ring lit in amber" />
            <span className="make__copy"><span className="d-3" role="heading" aria-level="3">LED boards for shops and schools</span><span>From {FROM} + GST for a 3 × 0.5 ft board. Every other size has its price on the page too.</span></span>
          </a>
          <Note arrow="left" className="make__n1">324 LEDs in this one. <br />yes, we counted.</Note>
          <a className="tile-b" data-tone="neel" href={path('/digital/')}>
            <img src={path('/work/web-saree.webp')} alt="A saree shop we built, now on trial, on a laptop and a phone" width="1500" height="1000" loading="lazy" />
            <span className="make__copy"><span className="d-3" role="heading" aria-level="3">Websites</span><span>A saree shop we built, now on trial. The owner can add sarees, set prices and upload photos without calling us.</span></span>
          </a>
          <a className="tile-c" data-tone="haldi" href={path('/engineering/')}>
            <Ink name="bell" />
            <span className="make__copy"><span className="d-3" role="heading" aria-level="3">Firmware and circuits</span><span>This is on the bench now: a school bell that takes its time from GPS satellites, so nobody has to set the clock.</span></span>
          </a>
          <a className="tile-d" data-tone="gulal" href={path('/design-studio/')}>
            <Ink name="mark" />
            <span className="make__copy"><span className="d-3" role="heading" aria-level="3">Products, logos, 3D</span><span>The ring, the pictures and these pencil notes were all made here.</span></span>
          </a>
          <a className="tile-e" data-tone="tamba" href={path('/shop/')}>
            <Shot name="s_com" alt="A coil wound with copper wire, capacitors, resistors and a chip" />
            <span className="make__copy"><span className="d-3" role="heading" aria-level="3">Parts</span><span>ESP32, Arduino, GSM modules, LED panels. The ones we build with.</span></span>
          </a>
          <a className="tile-f" data-tone="neem" href={path('/research/')}>
            <span className="make__copy"><span className="d-3" role="heading" aria-level="3">And four ideas at the very start</span><span>A hand that can feel. A home assistant that keeps your secrets. A search for medicines. A bin that sorts. None of them works yet, and we say so.</span></span>
          </a>
        </div>
        <div className="container"><p className="make__else">Need something that is not here? <a className="text-link" href={path('/start/?service=new')}>Ask us</a>. If we cannot do it, we will tell you.</p></div>
      </section>

      <section className="section notebook" aria-labelledby="nb-title">
        <div className="container">
          <div className="notebook__head"><h2 className="d-2" id="nb-title">From the notebook</h2><p className="lede">Things that went wrong on our own bench, and what we did about them.</p></div>
          <div className="notebook__grid">
            <Story s={stories.ringing} /><Story s={stories.chip} /><Story s={stories.gate} />
          </div>
          <p className="notebook__more"><a className="link-more" href={path('/engineering/#notebook')}>More from the notebook</a></p>
        </div>
      </section>

      <section className="section section--soft bench" data-tone="haldi" id="labs" aria-labelledby="labs-title">
        <div className="container">
          <h2 className="d-2" id="labs-title">On the bench now</h2>
          <Note className="bench__note">the ring shows how far each one <em>really</em> is</Note>
          <ul className="prows">{labProjects.map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
        </div>
      </section>

      <section className="section deal" data-tone="neem" aria-labelledby="deal-title">
        <div className="container deal__grid">
          <div className="deal__get">
            <h2 className="d-2" id="deal-title">What you get from us</h2>
            <ul>{GET.map(([t]) => <li key={t}><Ink name="tick" />{t}</li>)}</ul>
          </div>
          <div className="deal__check">
            <h3 className="d-3">Do not take our word for it.</h3>
            <ul>
              {CHECK.map(([t, b, l, h]) => (
                <li key={t}><strong>{t}</strong> {b} <a className="link-more" href={out(h) ? h : path(h)} {...(out(h) ? { target: '_blank', rel: 'noopener' } : {})}>{l}{out(h) ? <span className="visually-hidden"> (opens in a new tab)</span> : null}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="last" data-tone="gulal" aria-labelledby="cta-title">
        <div className="container">
          <h2 className="d-1" id="cta-title">What do you need built?</h2>
          <Note className="last__note">an engineer reads these, not a call centre.</Note>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href={path('/start/')}>Tell us about it</a>
            <a className="btn btn--line btn--lg" href={waLink('Hello Ananta Ions, ')} target="_blank" rel="noopener noreferrer">WhatsApp {contact.phone.value}<span className="visually-hidden"> (opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
