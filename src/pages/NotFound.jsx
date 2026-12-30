import Layout from '../components/Layout.jsx';
import Button from '../components/Button.jsx';
import { PageHero } from '../components/Ui.jsx';
import { path } from '../lib/paths.js';
import { divisions } from '../content/divisions.js';

export default function NotFound() {
  return (
    <Layout current="/404.html">
      <PageHero title="This page is not here." lede="The address may have changed when we rebuilt the site. These links work.">
        <div className="btn-row"><Button href={path('/')} size="lg">Go to the home page</Button></div>
        <ul className="index-list">{divisions.map((d) => <li key={d.id}><a href={path(d.route)}><span>{d.name}</span><span>{d.line}</span></a></li>)}</ul>
      </PageHero>
    </Layout>
  );
}
