import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import LedDemo from '../components/LedDemo.jsx';
import NightUses from '../components/NightUses.jsx';
import SizeCalculator from '../components/SizeCalculator.jsx';
import BoardSeries from '../components/BoardSeries.jsx';
import BoardAnatomy, { ANATOMY } from '../components/BoardAnatomy.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import { PriceCards } from '../components/DisplayPricing.jsx';
import { Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';
import { projects } from '../content/projects.js';

const ORDER_STEPS = [
  ['Tell us', 'Where the board goes, roughly how big, and what it should show.'],
  ['Get a quote', 'We suggest a size and send you a price.'],
  ['We build it', 'We build the board and test it before it leaves.'],
  ['You use it', 'We show you how to change the message, and stay available for help.'],
];

export default function Displays() {
  const d = divisionById.displays;
  const built = projects.filter((p) => p.id !== 'gsm-remote-controller');
  return (
    <Layout current="/displays/">
      <PageHero name={d.name} img="dis" alt={d.alt} title="Displays that say the right thing, right now."
        lede="LED boards made to the size you need. Change the message from your phone or by SMS.">
        <div className="btn-row">
          <Button href={path('/start/?service=display')} size="lg">Get a quote</Button>
          <Button href="#boards" variant="line" size="lg">See boards and prices</Button>
        </div>
      </PageHero>

      <Section labelledBy="svc-title">
        <SectionHead id="svc-title" title="What we build" />
        <Services items={d.sectors} />
      </Section>

      <Section soft labelledBy="try-title" id="demo">
        <div className="demo-grid">
          <div>
            <h2 className="h-1" id="try-title">Try your message</h2>
            <p className="lede">Type a notice, pick a colour and watch it run. For full layouts, open the board designer.</p>
            <div className="btn-row"><Button href={path('/displays/templates/')} variant="line">Open the board designer</Button></div>
          </div>
          <LedDemo />
        </div>
      </Section>

      <Section labelledBy="boards-title" id="boards">
        <SectionHead id="boards-title" title="Two series, three sizes"
          lede="Jyoti is single colour, made for clear text. Rangoli is full colour, made for logos and pictures." />
        <BoardSeries />
      </Section>

      <Section soft labelledBy="price-title" id="pricing">
        <SectionHead id="price-title" title="Made to your size"
          lede="Starting prices per square foot. The final price is confirmed in writing before we build." />
        <PriceCards calcHref="#size" />
      </Section>

      <Section labelledBy="calc-title" id="size">
        <div className="demo-grid">
          <div>
            <h2 className="h-1" id="calc-title">How big a board do you need?</h2>
            <p className="lede">Enter the space you have. We work out how many panels fit, and you can send us the size for a quote.</p>
          </div>
          <SizeCalculator />
        </div>
      </Section>

      <Section soft labelledBy="inside-title" id="inside">
        <div className="demo-grid">
          <div>
            <h2 className="h-1" id="inside-title">What comes in the box</h2>
            <ol className="anat-list">{ANATOMY.map(([t]) => <li key={t}>{t}</li>)}</ol>
          </div>
          <BoardAnatomy />
        </div>
      </Section>

      <Section labelledBy="uses-title">
        <SectionHead id="uses-title" title="Made for after dark"
          lede="LED boards do most of their work in the evening, when printed signs disappear." />
        <NightUses pre="dn-" />
      </Section>

      <Section soft labelledBy="built-title" id="built">
        <SectionHead id="built-title" title="Display systems we have built" />
        <ul className="prows">{built.map((p) => <ProjectRow key={p.id} p={p} />)}</ul>
      </Section>

      <Section labelledBy="order-title" id="order">
        <SectionHead id="order-title" title="From message to working board" />
        <Trace steps={ORDER_STEPS} />
      </Section>

      <CtaStrip title="Where will your board go?" cta={{ label: 'Get a quote', href: '/start/?service=display' }} />
    </Layout>
  );
}
