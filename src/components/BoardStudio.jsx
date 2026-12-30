import { useEffect, useRef, useState } from 'react';
import LedBoard from './LedBoard.jsx';
import Reel from './Reel.jsx';
import BoardPrice from './BoardPrice.jsx';
import LedPicker, { useLed } from './LedPicker.jsx';
import { path } from '../lib/paths.js';
import { waLink } from '../lib/wa.js';
import { templates } from '../content/templates.js';
import { boardPrice, inr, sizeText } from '../content/pricing.js';

/* The board designer (public/display-designer.html) runs inside the page and
   reports its height, so it reads as part of the page. */
function StudioFrame() {
  const ref = useRef(null);
  const [h, setH] = useState(1200);
  useEffect(() => {
    const on = (e) => { if (e.data && e.data.ledEmbedH && e.source === ref.current?.contentWindow) setH(Math.ceil(e.data.ledEmbedH) + 4); };
    window.addEventListener('message', on);
    // The designer may have loaded, and reported, before this script was listening.
    const body = ref.current?.contentDocument?.body;
    if (body && body.querySelector('#grid')?.children.length) setH(Math.ceil(body.getBoundingClientRect().height) + 4);
    return () => window.removeEventListener('message', on);
  }, []);
  return (
    <iframe ref={ref} className="studio-frame" src={path('/display-designer.html?embed=1')} style={{ height: `${h}px` }}
      title="LED board designer" loading="lazy" />
  );
}


/* Designer first. The ready single-colour layouts open under it on request. */
export default function BoardStudio() {
  const [led, setLed] = useLed();
  return (
    <>
      <StudioFrame />
      <p className="studio-note">Prefer more room? <a href={path('/display-designer.html')}>Open the designer on its own page</a>. Not sure about the size? <a href={path('/journal/led-board-size-guide/')}>Read the size guide</a>.</p>
      <details className="more more--big" id="layouts">
        <summary>{templates.length} ready single-colour layouts, with prices</summary>
        <div className="layouts__head">
          <p>Drawn at true LED size. Swap in your own text, and pick any LED colour.</p>
          <LedPicker value={led} onPick={setLed} />
        </div>
        <Reel label="Ready single-colour layouts" items={templates} render={(t, copy) => {
          const { price } = boardPrice(t.panels, 'single');
          const size = sizeText(t.panels);
          return (
            <article className="layout" key={t.id}>
              <div className="layout__stage"><LedBoard id={`${copy ? 'l2' : 'l'}-${t.id}`} panels={t.panels} items={t.items} colour={led || t.colour} /></div>
              <div className="layout__body">
                <h3 className="pcard__name">{t.title}</h3>
                <p className="pcard__size">{size}, {t.panels[0] * t.panels[1]} panels</p>
                <BoardPrice panels={t.panels} />
                <a className="pcard__buy" target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined}
                  href={waLink(`Hello Ananta Ions, I like the "${t.title}" LED board (${size}, single colour, ${led || t.colour}, ${inr(price)} + GST). My text: `)}>
                  Order<span className="visually-hidden"> {t.title} on WhatsApp (opens in a new tab)</span>
                </a>
              </div>
            </article>
          );
        }} />
      </details>
    </>
  );
}
