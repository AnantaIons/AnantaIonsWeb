import Masthead from './Masthead.jsx';
import SiteFooter from './SiteFooter.jsx';
import { divisions } from '../content/divisions.js';

const PAGES = { '/projects/': 'haldi', '/learn/': 'neem', '/about/': 'haldi', '/careers/': 'gulal', '/explore/': 'neel', '/journal/': 'tamba', '/start/': 'neel' };

/* Every page: skip link, masthead, one <main id="main">, footer. */
export default function Layout({ current, children }) {
  const tone = divisions.find((d) => current?.startsWith(d.route))?.tone || PAGES[current];   // the pigment of this page
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Masthead current={current} />
      <main id="main" tabIndex={-1} data-tone={tone}>{children}</main>
      <SiteFooter current={current} />
    </>
  );
}
