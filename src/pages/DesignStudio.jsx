import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import MarkConstruction from '../components/MarkConstruction.jsx';
import { Melt, Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';

const STEPS = [
  ['We ask', 'Who will use it, where, and what they do today.'],
  ['We draw many', 'Several ideas, fast, so the weak ones fall out early.'],
  ['You choose', 'One idea, worked out in detail with you.'],
  ['You get the files', 'Ready for the factory or the printer. They are yours.'],
];

const WORK = [
  ['work/studio-hand', 'A hand with a feeling for flowers', 'Product concept for our research, from the joints to the light.'],
  ['work/studio-chakra', 'Ananta Chakra', 'Product concept: a bin that should look at home beside the front door.'],
  ['work/studio-chair', 'A seat kept free', 'Our ring as the back of a chair. It stands on our careers page.'],
  ['work/studio-part', 'Part portraits', 'Every part in our shop, modelled and lit in 3D as one family.'],
];

export default function DesignStudio() {
  const d = divisionById.design;
  return (
    <Layout current="/design-studio/" over="night">
      <PageHero big="des" alt="Our ring three times: as a line drawing, as a clay model, and finished in copper" title="Everything you see here was made here."
        lede="We can do the same for your product, your shop or your brand.">
        <div className="btn-row">
          <Button href={path('/start/?service=design')} size="lg">Start a design project</Button>
          <Button href="#work" variant="line" size="lg">See the work</Button>
        </div>
      </PageHero>

      <Section className="night" labelledBy="work-title" id="work">
        <SectionHead id="work-title" title="From the studio" />
        <ul className="works">
          {WORK.map(([img, t, b]) => (
            <li key={t}><img src={path(`/${img}.webp`)} alt="" width="1400" height="900" loading="lazy" /><h3 className="h-2">{t}</h3><p>{b}</p></li>
          ))}
        </ul>
        <div className="btn-row works__more">
          <Button href={path('/research/chakra/')} variant="line">See the Chakra concept</Button>
        </div>
      </Section>
      <Melt />

      <Section labelledBy="svc-title" id="what">
        <SectionHead id="svc-title" title="What the studio does" />
        <Services items={d.sectors} />
        <p className="elsewhere">Need a website, an app or its screens? <a href={path('/digital/')}>Ananta Digital</a> does that.</p>
      </Section>

      <Section soft labelledBy="mark-title" id="mark">
        <SectionHead id="mark-title" title="How our logo is built"
          lede="Every part comes from one measurement, the radius of the ring." />
        <MarkConstruction />
      </Section>

      <Section soft labelledBy="steps-title" id="how">
        <SectionHead id="steps-title" title="How a design comes together" />
        <Trace steps={STEPS} />
      </Section>

      <CtaStrip title="What should it look like?" cta={{ label: 'Start a design project', href: '/start/?service=design' }} />
    </Layout>
  );
}
