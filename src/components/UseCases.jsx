import { useEffect, useRef, useState } from 'react';
import LedBoard from './LedBoard.jsx';
import LedPicker from './LedPicker.jsx';
import { path } from '../lib/paths.js';
import { BOARDS, TIMES, SHOPS, CAMPUS, PLACES, COMPARE, lay, linesFor } from '../content/uses.js';
import { Ask } from './WhyDigital.jsx';
import RECT from '../content/scenes.json';

/* The pitch: what a digital board does through a working day.
   The pictures come from scripts/world-3d/days.py with empty boards; the
   messages are live LED drawings laid exactly over them (scenes.json says
   where). Both scenes run by themselves while they are on screen, stop as soon
   as the visitor picks something, and have a pause button. */

function useDay(count, ms) {
  const root = useRef(null);
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlay(false); }, []);
  useEffect(() => {
    if (!play) return undefined;
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(() => setI((k) => (k + 1) % count), ms);
    }, { threshold: 0.35 });
    io.observe(root.current);
    return () => { clearInterval(id); io.disconnect(); };
  }, [play, count, ms]);
  return { root, i: i % count, play, setPlay, start: () => setI(0), pick: (k) => { setI(k); setPlay(false); } };
}

const Board = ({ id, kind, lines, led }) => <LedBoard id={id} panels={BOARDS[kind]} items={lay(lines, BOARDS[kind])} framed={false} full={led === 'full'} colour={led === 'full' ? 'amber' : led} />;
const at = (k) => ({ left: `${RECT[k][0]}%`, top: `${RECT[k][1]}%`, width: `${RECT[k][2]}%`, height: `${RECT[k][3]}%` });

const Clock = ({ list, i, pick, play, setPlay, label }) => (
  <div className="day__bar">
    <div className="day__times" role="group" aria-label={label}>
      {list.map((t, k) => (
        <button key={t.time + t.title} type="button" aria-pressed={k === i} className={`day__time${t.urgent ? ' is-urgent' : ''}`} onClick={() => pick(k)}><span>{t.time}</span>{t.title}</button>
      ))}
    </div>
    <button type="button" className="day__play" onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play the day'}</button>
  </div>
);

export function ShopDay() {
  const [who, setWho] = useState(0);
  const [led, setLed] = useState('full');
  const d = useDay(TIMES.length, 3600);
  const s = SHOPS[who]; const t = TIMES[d.i];
  return (
    <div className="day" ref={d.root}>
      <div className="chips" role="group" aria-label="Type of shop">
        {SHOPS.map((x, k) => <button key={x.id} type="button" className="chip-btn" aria-pressed={k === who} onClick={() => { setWho(k); d.start(); }}>{x.name}</button>)}
      </div>
      <div className="scene scene--shop" aria-hidden="true">
        <div className="scene__in">
          {TIMES.map((x, k) => <img key={x.id} className={k === d.i ? 'is-on' : ''} src={path(`/work/day/${x.id}.webp`)} alt="" width="1800" height="900" loading="lazy" />)}
          <div className="scene__board" style={at('shop')}><Board id="day-shop" kind="shop" lines={s.day[t.id]} led={led} /></div>
        </div>
      </div>
      <Clock label="Time of day" list={TIMES.map((x) => ({ time: x.time, title: x.label }))} {...d} />
      <p className="day__say">{s.why}</p>
      <LedPicker full label="Board" value={led} onPick={setLed} />
      <Ask label="Get this for my shop" say={`Hello Ananta Ions, I run a ${s.name.toLowerCase()} business and I want an LED board like the one on your website. My shop is in: `} />
      <p className="visually-hidden">{TIMES.map((x) => `${x.time}: ${s.day[x.id].map((l) => l[0]).join(', ')}`).join('. ')}</p>
    </div>
  );
}

export function CampusDay() {
  const [who, setWho] = useState(0);
  const [led, setLed] = useState('full');
  const c = CAMPUS[who];
  const d = useDay(c.moments.length, 5200);
  const m = c.moments[d.i];
  const show = (id, place, kind) => <Board id={`cd-${id}`} kind={kind} lines={linesFor(m, place, kind)} led={led} />;
  return (
    <div className="day" ref={d.root}>
      <div className="chips" role="group" aria-label="School or college">
        {CAMPUS.map((x, k) => <button key={x.id} type="button" className="chip-btn" aria-pressed={k === who} onClick={() => { setWho(k); d.start(); }}>{x.name}</button>)}
      </div>
      <Clock label={`Moments in a ${c.name.toLowerCase()} day`} list={c.moments} {...d} />
      <p className="day__say">{m.say}</p>
      <div className="scene scene--hall" aria-hidden="true">
        <div className="scene__in">
          <img className="is-on" src={path('/work/day/corridor.webp')} alt="" width="1800" height="900" loading="lazy" />
          <div className="scene__board" style={at('notice')}>{show('notice', 'notice', 'notice')}</div>
          <div className="scene__board" style={at('a')}>{show('a', 'doorA', 'door')}</div>
          <div className="scene__board" style={at('b')}>{show('b', 'doorB', 'door')}</div>
        </div>
      </div>
      <LedPicker full label="Boards" value={led} onPick={setLed} />
      <ul className="spots" aria-hidden="true">
        {PLACES.map(([k, name, kind]) => <li key={k} className={`spot spot--${kind}`}>{show(k, k, kind)}<span>{name}</span></li>)}
      </ul>
      <Ask label={`Get this for my ${c.name.toLowerCase()}`} say={`Hello Ananta Ions, I want LED boards for my ${c.name.toLowerCase()}. Places: main gate, corridor, classrooms. Name and city: `} />
      <p className="visually-hidden">{m.urgent ? `Every board: ${m.all.join(', ')}` : [['notice', 'Notice board'], ...PLACES].map(([k, n]) => `${n}: ${m[k].map((l) => l[0].replace(/ +/g, ' ')).join(', ')}`).join('. ')}</p>
    </div>
  );
}

export function Compare() {
  return (
    <table className="versus">
      <thead><tr><td /><th scope="col">Painted or flex sign</th><th scope="col">Digital board</th></tr></thead>
      <tbody>{COMPARE.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td data-l="Painted or flex sign">{a}</td><td data-l="Digital board">{b}</td></tr>)}</tbody>
    </table>
  );
}
