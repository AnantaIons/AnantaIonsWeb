import Masthead from './Masthead.jsx';
import SiteFooter from './SiteFooter.jsx';
import { companyOf } from '../content/divisions.js';

const PAGES = { '/about/': 'haldi', '/careers/': 'gulal', '/explore/': 'neel', '/journal/': 'tamba', '/start/': 'neel' };

/* Every page: skip link, masthead, one <main id="main">, footer. */
export default function Layout({ current, over = '', children }) {
  const co = companyOf(current);                     // a page of one of our companies wears its colour
  const tone = co?.tone || PAGES[current];
  return (
    <>
      <span id="top" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Masthead current={current} opens={over} />
      <main id="main" tabIndex={-1} data-tone={tone} data-co={co ? '' : undefined}>{children}</main>
      <SiteFooter current={current} />
    </>
  );
}
