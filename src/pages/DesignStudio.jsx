import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import MarkConstruction from '../components/MarkConstruction.jsx';
import { Section, SectionHead, PageHero, Services, Trace, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisionById } from '../content/divisions.js';

const STEPS = [
  ['Listen', 'Who will use it, where, and what they do today.'],
  ['Sketch', 'Several directions, drawn quickly, so the weak ones fail early.'],
  ['Refine', 'One direction, worked out in detail with you.'],
  ['Deliver', 'Files ready for the factory or the printer.'],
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
      <PageHero name={d.name} img="des" alt={d.alt} title="Designed by people who also build it."
        lede="We shape products, brands and pictures, knowing exactly how they will be made.">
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
        <SectionHead id="mark-title" title="A mark built from one measurement"
          lede="Every part of our logo comes from the radius of the ring. Move the sliders and see how little it takes to break it." />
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
