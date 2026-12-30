import Layout from '../components/Layout.jsx';
import Case from '../components/Case.jsx';
import { PageHero, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { labProjects, digitalProjects } from '../content/projects.js';

export default function Projects() {
  return (
    <Layout current="/projects/">
      <PageHero title="Inside Ananta Labs" lede="Real projects, with demonstrations you can try here. The ring beside each name shows its true stage: concept, in development, prototype or complete.">
        <p className="elsewhere">Looking for LED boards and display controllers? They are all in <a href={path('/displays/#projects')}>Ananta Displays</a>.</p>
      </PageHero>
      {[...labProjects, ...digitalProjects].map((p) => <Case key={p.id} p={p} />)}
      <CtaStrip title="Yours could be the next one." />
    </Layout>
  );
}
