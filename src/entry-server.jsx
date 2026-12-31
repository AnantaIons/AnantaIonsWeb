import { renderToString } from 'preact-render-to-string';
import Home from './pages/Home.jsx';
import Displays from './pages/Displays.jsx';
import Digital from './pages/Digital.jsx';
import UniversePage from './pages/UniversePage.jsx';
import About from './pages/About.jsx';
import Careers from './pages/Careers.jsx';
import DesignStudio from './pages/DesignStudio.jsx';
import Research from './pages/Research.jsx';
import Chakra from './pages/Chakra.jsx';
import Projects from './pages/Projects.jsx';
import Learn from './pages/Learn.jsx';
import Shop from './pages/Shop.jsx';
import Engineering from './pages/Engineering.jsx';
import Journal from './pages/Journal.jsx';
import Article from './pages/Article.jsx';
import Policy from './pages/Policy.jsx';
import Product from './pages/Product.jsx';
import Start from './pages/Start.jsx';
import NotFound from './pages/NotFound.jsx';

const PAGES = { Home, Displays, Engineering, Journal, Article, Policy, Product, Digital, UniversePage, About, Careers, DesignStudio, Research, Chakra, Projects, Learn, Shop, Start, NotFound };

/** Render one page to static HTML for the prerender step. */
export function render(componentName, props = {}) {
  const Page = PAGES[componentName];
  if (!Page) throw new Error(`Unknown page component: ${componentName}`);
  return renderToString(<Page {...props} />);
}
