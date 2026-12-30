import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';
import Icon from './Icon.jsx';
import Mark from './Mark.jsx';
import Button from './Button.jsx';
import QuoteBasket from './QuoteBasket.jsx';
import { nav, primaryCta } from '../content/site.js';
import { divisions } from '../content/divisions.js';

/* One menu for every width. On a wide screen the header also shows the main
   links; "Divisions" opens a picture menu of the six. Once the visitor scrolls,
   the same header leaves the top and settles on the left wall: the links
   run along the top edge and down the wall. Phones keep the top bar. */
const WIDE = '(min-width: 1000px) and (min-height: 540px)';
export default function Masthead({ current = '' }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [rail, setRail] = useState(false);
  const bar = useRef(null);
  const before = useRef(null);
  const btn = useRef(null);
  const from = useRef(null);

  const parts = () => [...bar.current.querySelectorAll('.wordmark, .masthead__link, .masthead__tools > *')];

  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    let on = false;
    const check = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const want = wide.matches && y > (on ? 40 : 140);
      if (want === on) return;
      on = want;
      before.current = parts().map((el) => el.getBoundingClientRect());
      setRail(want);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    wide.addEventListener('change', check);
    return () => { window.removeEventListener('scroll', check); wide.removeEventListener('change', check); };
  }, []);

  useLayoutEffect(() => {
    const was = before.current;
    before.current = null;
    if (!was || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    parts().forEach((el, i) => {
      el.getAnimations().forEach((a) => a.cancel());
      const now = el.getBoundingClientRect();
      if (!was[i] || !now.width || !was[i].width) return;
      const x = was[i].left - now.left; const y = was[i].top - now.top;
// Along the top edge and down the wall (or back), never across the page.
      const corner = rail ? `translate(0, ${y}px)` : `translate(${x}px, 0)`;
      el.animate([
        { transform: `translate(${x}px, ${y}px)`, easing: 'cubic-bezier(.5, 0, .7, 1)' },
        { transform: corner, offset: rail ? 0.46 : 0.42, easing: 'cubic-bezier(.2, .3, .2, 1)' },
        { transform: 'none' },
      ], { duration: 820, delay: (rail ? parts().length - 1 - i : i) * 16, fill: 'backwards' });
    });
  }, [rail]);

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('has-menu');
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); from.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => { document.documentElement.classList.remove('has-menu'); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const toggle = (e) => { from.current = e.currentTarget; setOpen((v) => !v); };
  const inDivision = divisions.some((d) => current.startsWith(d.route) && !nav.some((n) => n.href === d.route));
  const shop = current.startsWith('/shop/') || current === '/displays/';

  return (
    <header ref={bar} className={`masthead${scrolled ? ' is-scrolled' : ''}${rail ? ' is-rail' : ''}${open ? ' is-open' : ''}`}>
      <div className="masthead__inner">
        <a className="wordmark" href={path('/')} aria-label="Ananta Ions, home">
          <Mark size={34} />
          <span>Ananta Ions</span>
        </a>
        <nav className="masthead__nav" aria-label="Main">
          <button type="button" className={`masthead__link${inDivision ? ' is-active' : ''}`} aria-expanded={open} aria-controls="site-menu" onClick={toggle}>
            Divisions
          </button>
          {nav.map((n) => (
            <a key={n.href} className={`masthead__link${current.startsWith(n.href) ? ' is-active' : ''}`} href={path(n.href)} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a>
          ))}
        </nav>
        <div className="masthead__tools">
          {shop ? <QuoteBasket /> : null}
          <Button href={path(primaryCta.href)} size="sm" className="masthead__cta">{primaryCta.label}</Button>
          <button type="button" ref={btn} className="masthead__toggle" aria-expanded={open} aria-controls="site-menu" onClick={toggle}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
            <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      <div className="menu" id="site-menu" hidden={!open}>
        <div className="menu__inner">
          <ul className="menu__divisions">
            {divisions.map((d) => (
              <li key={d.id}>
                <a href={path(d.route)} aria-current={current.startsWith(d.route) ? 'page' : undefined}>
                  {open ? <img src={path(`/world/p_${d.id}.webp`)} alt="" width="360" height="360" /> : null}
                  <span>{d.short}</span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="menu__more">
            {[...nav, { label: 'Careers', href: '/careers/' }, { label: 'Journal', href: '/journal/' }, { label: 'Contact', href: '/start/' }].map((n) => (
              <li key={n.href} className={nav.includes(n) ? 'menu__same' : undefined}><a href={path(n.href)} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
