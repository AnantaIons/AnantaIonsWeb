import Layout from '../components/Layout.jsx';
import Case from '../components/Case.jsx';
import { PageHero, CtaStrip } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { labProjects } from '../content/projects.js';

export default function Projects() {
  return (
    <Layout current="/projects/">
      <PageHero title="Inside Ananta Labs" lede="Real projects, with demonstrations you can try here. The ring beside each name shows its true stage: concept, in development, prototype or complete.">
        <p className="elsewhere">LED boards are in <a href={path('/displays/#projects')}>Ananta Displays</a>, and websites are in <a href={path('/digital/#work')}>Ananta Digital</a>.</p>
      </PageHero>
      {labProjects.map((p) => <Case key={p.id} p={p} />)}
      <CtaStrip title="Yours could be the next one." />
    </Layout>
  );
}
