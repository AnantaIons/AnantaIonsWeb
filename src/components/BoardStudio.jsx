import { useEffect, useRef, useState } from 'react';
import { path } from '../lib/paths.js';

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


export default function BoardStudio() {
  return (
    <>
      <StudioFrame />
      <p className="studio-note">Prefer more room? <a href={path('/display-designer.html')}>Open the designer on its own page</a>. Not sure about the size? <a href={path('/journal/led-board-size-guide/')}>Read the size guide</a>.</p>
    </>
  );
}
