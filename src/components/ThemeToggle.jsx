import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

/* Black board or white board. Black is the first choice; the visitor's own
   choice is kept in this browser. The head of every page applies it before
   anything is drawn (scripts/pages.mjs). */
export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => { setLight(document.documentElement.dataset.theme === 'light'); }, []);
  const flip = () => {
    const next = !light; const root = document.documentElement;
    if (next) root.dataset.theme = 'light'; else delete root.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#F6F5F2' : '#080808');
    try { localStorage.setItem('theme', next ? 'light' : 'dark'); } catch (e) { /* private window: the choice lasts for this page */ }
    setLight(next); window.dispatchEvent(new CustomEvent('ai-theme'));
  };
  return (
    <button type="button" className="theme" onClick={flip}>
      <Icon name={light ? 'moon' : 'sun'} size={24} />
      <span className="visually-hidden">{light ? 'Switch to the dark theme' : 'Switch to the light theme'}</span>
    </button>
  );
}
