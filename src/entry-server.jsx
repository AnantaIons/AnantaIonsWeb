import { renderToString } from 'preact-render-to-string';
import Home from './pages/Home.jsx';
import Displays from './pages/Displays.jsx';
import Digital from './pages/Digital.jsx';
import UniversePage from './pages/UniversePage.jsx';
import About from './pages/About.jsx';
import DesignStudio from './pages/DesignStudio.jsx';
import Research from './pages/Research.jsx';
import Projects from './pages/Projects.jsx';
import CollegeProjects from './pages/CollegeProjects.jsx';
import Shop from './pages/Shop.jsx';
import BoardGallery from './pages/BoardGallery.jsx';
import Engineering from './pages/Engineering.jsx';
import Journal from './pages/Journal.jsx';
import Article from './pages/Article.jsx';
import Product from './pages/Product.jsx';
import Start from './pages/Start.jsx';
import NotFound from './pages/NotFound.jsx';

const PAGES = { Home, Displays, BoardGallery, Engineering, Journal, Article, Product, Digital, UniversePage, About, DesignStudio, Research, Projects, CollegeProjects, Shop, Start, NotFound };

/** Render one page to static HTML for the prerender step. */
export function render(componentName, props = {}) {
  const Page = PAGES[componentName];
  if (!Page) throw new Error(`Unknown page component: ${componentName}`);
  return renderToString(<Page {...props} />);
}
