import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import { Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import Reel from '../components/Reel.jsx';
import { path } from '../lib/paths.js';
import { websiteIncludes } from '../content/capabilities.js';
import { divisionById } from '../content/divisions.js';

const DEMOS = [
  { id: 'commerce', brand: 'Kesar & Clay', kind: 'Online shop', note: 'Filters, a working bag and pictures that do the selling.' },
  { id: 'coaching', brand: 'Lakshya Classes', kind: 'Coaching institute', note: 'A batch finder, today’s timetable and free-class booking.' },
  { id: 'restaurant', brand: 'Haveli Rasoi', kind: 'Restaurant', note: 'Tap the thali to meet each dish, then book a table.' },
  { id: 'business', brand: 'Suryansh Solar', kind: 'Local business', note: 'A saving estimate that moves with your bill.' },
  { id: 'portfolio', brand: 'Studio Ira', kind: 'Portfolio', note: 'Big pictures, a project index and a full-screen viewer.' },
  { id: 'clinic', brand: 'Arogya Dental', kind: 'Clinic', note: 'Straight answers, clear prices and an appointment picker.' },
];

const KQV_FACTS = [
  ['English + हिन्दी', 'Every page has a Hindi version, one tap away.'],
  ['Four courses', 'Quantum basics, mathematics, programming and operating systems.'],
  ['Built-in tools', 'A quantum lab in the browser, site-wide search and a chat button.'],
  ['Live sky over Kota', 'The home page sky follows the real sun and moon in Kota, in light or dark theme.'],
];

function OurWork() {
  return (
    <div className="work">
      <img className="work__shot" src={path('/work/kqv-devices.webp')} alt="Kota Quantum Valley on a laptop and a phone: Think. Build. Explore." width="1500" height="1000" loading="lazy" />
      <div className="work__info">
        <h3 className="h-1">Kota Quantum Valley</h3>
        <p className="lede">A free quantum-computing learning website from Kota, for students from Class 8 upwards. Designed, written and built by us.</p>
        <dl className="work__facts">
          {KQV_FACTS.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}
        </dl>
        <div className="btn-row">
          <a className="btn btn--primary" href="https://kotaquantumvalley.in" target="_blank" rel="noopener">Visit the website<span className="visually-hidden"> (opens in a new tab)</span></a>
        </div>
      </div>
    </div>
  );
}

const VILASTA_FACTS = [
  ['Search first', 'City, type and budget on the first screen, for buying or renting.'],
  ['For sellers too', 'Owners can send in the property they want to sell.'],
  ['Every kind of property', 'Homes, plots, farmland, shops, offices and hotels.'],
  ['Corporate land', 'A separate section for companies looking for large sites.'],
];

function InProgress() {
  return (
    <div className="work work--flip">
      <img className="work__shot" src={path('/work/vilasta-devices.webp')} alt="The Vilasta Realty website design on a laptop and a phone: Find your next home in Rajasthan." width="1500" height="1000" loading="lazy" />
      <div className="work__info">
        <h3 className="h-1">The Vilasta Realty</h3>
        <p className="lede">A property website for The Vilasta. The design is chosen and we are building the full website.</p>
        <dl className="work__facts">
          {VILASTA_FACTS.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}
        </dl>
        <p className="work__note">Design preview with sample listings.</p>
      </div>
    </div>
  );
}

/* The demo websites as moving tiles. Each tile is a real screenshot of the
   site it opens (scripts/demo-shots.mjs). */
function Showcase() {
  return (
    <Reel label="Demo websites" items={DEMOS} speed={42} render={(d, copy) => (
      <a key={d.id} className="tile" href={path(`/demos/${d.id}/`)} tabIndex={copy ? -1 : undefined} draggable={false}>
        <span className="tile__pic">
          <img className="tile__wide" src={path(`/demos/shots/${d.id}.webp`)} alt="" width="1200" height="750" loading="lazy" draggable={false} />
          <img className="tile__phone" src={path(`/demos/shots/${d.id}-phone.webp`)} alt="" width="360" height="720" loading="lazy" draggable={false} />
        </span>
        <span className="tile__text">
          <span className="tile__kind">{d.kind}</span>
          <span className="tile__name">{d.brand}</span>
          <span className="tile__note">{d.note}</span>
          <span className="tile__open">Open the website</span>
        </span>
      </a>
    )} />
  );
}

const STEPS = [
  ['Talk', 'You tell us about the business and what the website must do.'],
  ['Design', 'You see the pages before we build them, and we refine them together.'],
  ['Build', 'We build it, fill in your content and photos, and test it on real phones.'],
  ['Launch', 'We put it live on your own domain and show you how to update it.'],
];

export default function Digital() {
  const d = divisionById.digital;
  return (
    <Layout current="/digital/">
      <PageHero name={d.name} img="dig" alt={d.alt} title="Software with the same care as hardware."
        lede="Websites, apps and automation, from the first screen we draw to the code that runs it.">
        <div className="btn-row">
          <Button href={path('/start/?service=website')} size="lg">Get a quote</Button>
          <Button href="#work" variant="line" size="lg">See our work</Button>
        </div>
      </PageHero>

      <Section labelledBy="svc-title">
        <SectionHead id="svc-title" title="What we make" />
        <Services items={d.sectors} />
        <p className="elsewhere">Need a logo, a product body or 3D pictures? <a href={path('/design-studio/')}>Ananta Design Studio</a> does that.</p>
      </Section>

      <Section soft labelledBy="work-title" id="work">
        <SectionHead id="work-title" title="Live and in use" />
        <OurWork />
        <h2 className="d-3 work__next">Being built now</h2>
        <InProgress />
      </Section>

      <Section labelledBy="exp-title" id="experience" className="section--showcase">
        <SectionHead id="exp-title" title="Six websites you can walk around in"
          lede="Six made-up businesses, six real websites. Open any of them and use it, then tell us which is closest to yours." />
        <Showcase />
      </Section>

      <Section soft labelledBy="inc-title">
        <SectionHead id="inc-title" title="Every website includes" />
        <ul className="checks checks--cols">{websiteIncludes.map((w) => <li key={w}>{w}</li>)}</ul>
      </Section>

      <Section labelledBy="steps-title">
        <SectionHead id="steps-title" title="Four steps to a live website" />
        <Trace steps={STEPS} />
      </Section>

      <CtaStrip title="What should your website do?" cta={{ label: 'Get a quote', href: '/start/?service=website' }} />
    </Layout>
  );
}
