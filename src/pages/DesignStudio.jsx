import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import MarkConstruction from '../components/MarkConstruction.jsx';
import { Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';

const STEPS = [
  ['We ask', 'Who will use it, where, and what they do today.'],
  ['We draw badly', 'Several ideas, fast, so the weak ones die early.'],
  ['You choose', 'One idea, worked out in detail with you.'],
  ['You get the files', 'Ready for the factory or the printer. They are yours.'],
];

const WORK = [
  ['world/s_des', 'The Ananta world', 'One circuit board, six divisions. Modelled and rendered for this site.'],
  ['work/chakra', 'Chakra Home', 'Product concept: a doorstep bin that should look at home beside the front door.'],
  ['world/hd0', 'The Ananta Ions identity', 'One ring and one ion, carried from a line drawing to copper and gold.'],
  ['parts/esp32-devkit', 'Part portraits', 'Every part in our shop, modelled and lit in 3D as one family.'],
];

export default function DesignStudio() {
  const d = divisionById.design;
  return (
    <Layout current="/design-studio/">
      <PageHero name={d.name} img="des" alt={d.alt} title="Everything you see here was made here."
        lede="The ring, the 3D pictures, even the pencil notes. We can do the same for your product, your shop or your brand." note={['one strip of copper, 2.15 turns', 'left']}>
        <div className="btn-row">
          <Button href={path('/start/?service=design')} size="lg">Start a design project</Button>
          <Button href="#work" variant="line" size="lg">See the work</Button>
        </div>
      </PageHero>

      <Section labelledBy="svc-title">
        <SectionHead id="svc-title" title="What the studio does" />
        <Services items={d.sectors} />
        <p className="elsewhere">Need a website, an app or its screens? <a href={path('/digital/')}>Ananta Digital</a> does that.</p>
      </Section>

      <Section soft labelledBy="mark-title" id="mark">
        <SectionHead id="mark-title" title="Go on, break our logo"
          lede="Every part of it comes from one measurement, the radius of the ring. Move a slider a little and see what happens." />
        <MarkConstruction />
      </Section>

      <Section labelledBy="work-title" id="work">
        <SectionHead id="work-title" title="From the studio" />
        <ul className="works">
          {WORK.map(([img, t, b]) => (
            <li key={t}><img src={path(`/${img}.webp`)} alt="" width="1400" height="900" loading="lazy" /><h3 className="h-2">{t}</h3><p>{b}</p></li>
          ))}
        </ul>
        <div className="btn-row works__more">
          <Button href={path('/research/#chakra')} variant="line">See the Chakra Home concept</Button>
        </div>
      </Section>

      <Section soft labelledBy="steps-title">
        <SectionHead id="steps-title" title="How a design comes together" />
        <Trace steps={STEPS} />
      </Section>

      <CtaStrip title="What should it look like?" cta={{ label: 'Start a design project', href: '/start/?service=design' }} />
    </Layout>
  );
}
