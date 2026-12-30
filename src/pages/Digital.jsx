import { useEffect, useRef, useState } from 'react';
import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import { Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { websiteIncludes } from '../content/capabilities.js';
import { divisionById } from '../content/divisions.js';

const DEMOS = [
  { id: 'commerce', name: 'Luxury commerce', brand: 'Kesar & Clay', note: 'A calm, premium online shop: filters, product cards and a working bag.', style: 'Serif · cream & forest green' },
  { id: 'business', name: 'Modern business', brand: 'Suryansh Solar', note: 'A service company site: clear services, a live savings calculator, FAQ and enquiry form.', style: 'Sans · white & electric blue' },
  { id: 'portfolio', name: 'Digital portfolio', brand: 'Studio Ira', note: 'An editorial portfolio: masonry gallery, filters and a full-screen viewer.', style: 'Editorial · black & vermilion' },
  { id: 'coaching', name: 'Coaching institute', brand: 'Lakshya Classes', note: 'A Kota-style coaching site: course filters, today’s timetable and a demo-class booking form.', style: 'Sans · navy & saffron' },
  { id: 'restaurant', name: 'Restaurant', brand: 'Haveli Rasoi', note: 'A warm restaurant site: menu tabs, opening hours and table reservations.', style: 'Serif · maroon & marigold' },
  { id: 'clinic', name: 'Clinic', brand: 'Arogya Dental', note: 'A calm clinic site: treatments, an appointment picker with live slots, and FAQs.', style: 'Rounded · white & teal' },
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

function Showcase() {
  const [active, setActive] = useState(DEMOS[0].id);
  const demo = DEMOS.find((d) => d.id === active);
  const url = path(`/demos/${demo.id}/`);
  const phoneRef = useRef(null);
  // Scale the 390px-wide phone page to fit the drawn phone.
  useEffect(() => {
    const el = phoneRef.current;
    if (!el || !('ResizeObserver' in window)) return undefined;
    const ro = new ResizeObserver(([e]) => el.style.setProperty('--phone-scale', (e.contentRect.width / 390).toFixed(4)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="showcase">
      <div className="showcase__tabs" role="tablist" aria-label="Demo websites">
        {DEMOS.map((d) => (
          <button key={d.id} role="tab" aria-selected={active === d.id} aria-controls="showcase-panel"
            className={`showcase__tab${active === d.id ? ' is-active' : ''}`} onClick={() => setActive(d.id)}>
            <span className="showcase__tab-name">{d.name}</span>
            <span className="showcase__tab-brand">{d.brand}</span>
          </button>
        ))}
      </div>
      <div className="showcase__panel" id="showcase-panel" role="tabpanel">
        <div className="devices">
          <div className="device device--desktop">
            <div className="device__bar"><i /><i /><i /><span>{demo.brand.toLowerCase().replace(/[^a-z]+/g, '')}.in</span></div>
            <div className="device__screen">
              <iframe key={`d-${demo.id}`} src={url} title={`${demo.name} demo, desktop preview`} loading="lazy" tabIndex={-1} />
            </div>
          </div>
          <div className="device device--phone">
            <div className="device__screen" ref={phoneRef}>
              <iframe key={`m-${demo.id}`} src={url} title={`${demo.name} demo, phone preview`} loading="lazy" tabIndex={-1} />
            </div>
          </div>
        </div>
        <div className="showcase__info">
          <h3 className="h-2">{demo.brand}</h3>
          <p>{demo.note}</p>
          <a className="btn btn--primary" href={url} target="_blank" rel="noopener">
            Open the live demo <Icon name="arrow" size={16} /><span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <p className="showcase__fine">Fictional brand, real working website.</p>
        </div>
      </div>
    </div>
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
        <SectionHead id="exp-title" title="Six working templates"
          lede="Pick a starting point and we make it yours, with your name, colours, photos and content. Try each one on a computer and a phone." />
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
