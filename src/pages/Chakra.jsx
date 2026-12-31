import { useState } from 'preact/hooks';
import Layout from '../components/Layout.jsx';
import Say from '../components/Say.jsx';
import Button from '../components/Button.jsx';
import { Melt, Section, SectionHead, PageHero, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';

/* Ananta Chakra, a page of its own in our research. It is an idea: nothing is
   built, sold or collected, and the page says so at the top and under "What we
   have to prove". The picture comes from scripts/world-3d/works.py. */
const WAYS = [
  { id: 'food', name: 'Food', colour: '#4DB57C', next: 'Compost for a garden, or gas for a kitchen.' },
  { id: 'plastic', name: 'Plastic', colour: '#5B93EA', next: 'Washed, shredded, and made into a new thing. A plant pot, for one.' },
  { id: 'paper', name: 'Paper', colour: '#E6B95A', next: 'Back to pulp, then to new boxes.' },
  { id: 'metal', name: 'Metal', colour: '#D2854F', next: 'Melted and rolled into new sheet.' },
];
const THINGS = [
  ['Vegetable peels', 'food', 'They fall into the container that is washed every day, far from anything dry.'],
  ['An empty bottle', 'plastic', 'Kept away from the food, so a recycler can still use it.'],
  ['Cardboard', 'paper', 'Clean and dry, a small piece at a time. Large boxes wait beside the bin.'],
  ['A metal can', 'metal', 'The metal sensor notices it before the camera is sure.'],
  ['A used diaper', '', 'Wrapped and marked, it goes to the crew in its own bag. It never meets the rest.'],
  ['Old medicine', '', 'The opening stays shut. Medicine has its own collection.'],
  ['A phone or a battery', '', 'The opening stays shut. A damaged battery can burn, so it goes to an e-waste collector.'],
  ['A mixed bag', '', 'The opening stays shut. What is already mixed cannot be sorted safely.'],
];
const DECIDE = [
  ['It looks', 'A camera sees one thing at a time, and only what is held over the opening.'],
  ['It weighs', 'A full bottle is not an empty one.'],
  ['It feels for metal', 'A sensor tells a can from a carton.'],
  ['It turns', 'The right container comes under the opening.'],
  ['Or it stays shut', 'When it is not sure, it asks you instead of guessing.'],
];
const PROVE = [
  ['Does it sort correctly?', 'We have to count its mistakes on real kitchen waste, not on clean samples.'],
  ['Does it stay clean?', 'Smell, water and minutes for each daily wash.'],
  ['Does it last at the door?', 'Dust, heat, rain and a child who pulls the lid.'],
  ['Can a family afford it?', 'The bin, the crew and the washing, counted for one house and one month.'],
];

function Sorter() {
  const [on, setOn] = useState(1);
  const [thing, way, text] = THINGS[on];
  const i = WAYS.findIndex((w) => w.id === way);
  return (
    <div className="sorter" style={{ '--to': `${(i < 0 ? 1.5 : i) * 150 - 225}px`, '--way': i < 0 ? '#E2694A' : WAYS[i].colour }}>
      <div className="sorter__pick" role="group" aria-label="Choose a thing">
        {THINGS.map(([t], k) => <button type="button" key={t} aria-pressed={k === on} onClick={() => setOn(k)}>{t}</button>)}
      </div>
      <div className="sorter__view">
        <svg viewBox="0 0 640 400" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="1.5">{WAYS.map((w, k) => <path key={w.id} d={`M320 104 C320 190 ${95 + k * 150} 150 ${95 + k * 150} 236`} className={k === i ? 'is-way' : ''} />)}</g>
          {WAYS.map((w, k) => (
            <g key={w.id} className={`sorter__box${k === i ? ' is-on' : ''}`} style={{ '--c': w.colour }}>
              <path d={`M${34 + k * 150} 246h122l-10 112a10 10 0 0 1-10 9h-82a10 10 0 0 1-10-9z`} /><text x={95 + k * 150} y="314" textAnchor="middle">{w.name}</text>
            </g>
          ))}
          <g key={on} className={i < 0 ? 'sorter__no' : 'sorter__go'}><g><circle cx="320" cy="62" r="15" /></g></g>
          <ellipse className="sorter__ring" cx="320" cy="96" rx="92" ry="20" /><path className="sorter__gate" d="M228 96h184" style={{ opacity: i < 0 ? 1 : 0 }} />
        </svg>
        <div aria-live="polite"><h3 className="h-2">{i < 0 ? 'Not in the bin' : WAYS[i].name}</h3><p><span className="visually-hidden">{thing}: </span>{text}</p></div>
      </div>
    </div>
  );
}

export default function Chakra() {
  return (
    <Layout current="/research/" over="night">
      <PageHero big="chk" alt="A round, fluted ivory bin with a copper ring as its opening" title={['You drop it in.', 'Chakra sorts it.']}
        lede="A bin for your doorstep that sorts as you throw. Today it is an idea, and this is how it should work.">
        <div className="btn-row">
          <Button href="#sorter" size="lg">Try it</Button>
          <Button href={path('/start/?service=research')} variant="line" size="lg">Build it with us</Button>
        </div>
      </PageHero>

      <Section className="night law" labelledBy="law-title" id="law">
        <Say className="d-2" id="law-title">Sorting at home is now the law.</Say>
        <p className="lede">Since 1 April 2026, India asks every home to keep wet, dry, sanitary and special care waste apart. Most kitchens still have one bin.</p>
        <p className="asks__from"><a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2219676" target="_blank" rel="noopener">Solid Waste Management Rules, 2026<span className="visually-hidden"> (opens in a new tab)</span></a></p>
      </Section>

      <Section className="night" labelledBy="sorter-title" id="sorter">
        <SectionHead id="sorter-title" title="What are you throwing away?" />
        <Sorter />
      </Section>

      <Section className="night ways-sec" labelledBy="ways-title" id="after">
        <img className="ways-sec__pic" src={path('/work/chakra-boxes.webp')} alt="The containers of the bin: blue with bottles, yellow with paper, copper with cans, green with vegetables" width="668" height="585" loading="lazy" />
        <div>
          <SectionHead id="ways-title" title="Where it goes next" />
          <dl className="ways">{WAYS.map((w) => <div key={w.id} style={{ '--c': w.colour }}><dt>{w.name}</dt><dd>{w.next}</dd></div>)}</dl>
        </div>
      </Section>

      <Melt />
      <Section labelledBy="decide-title" id="decide">
        <SectionHead id="decide-title" title="How it decides" />
        <Trace steps={DECIDE} />
      </Section>

      <Section labelledBy="prove-title" id="prove">
        <SectionHead id="prove-title" title="What we have to prove" lede="No Chakra stands at any door yet, and there is nothing to book." />
        <dl className="svc-list">{PROVE.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
      </Section>

      <CtaStrip title="Help us build the first one." cta={{ label: 'Talk to us', href: '/start/?service=research' }} />
    </Layout>
  );
}
