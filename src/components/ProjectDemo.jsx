import { useState } from 'react';
import LedBoard from './LedBoard.jsx';
import LedPicker, { useLed } from './LedPicker.jsx';
import { lay, wrap } from '../content/uses.js';
import RECT from '../content/scenes.json';
import { path } from '../lib/paths.js';
import { Drawn } from './Shot.jsx';

/* Working demonstrations of the real projects. Each one follows the rules the
   real system follows; every one is labelled as a simulation. */

const clean = (t, n) => t.toUpperCase().replace(/\s+/g, ' ').slice(0, n);

/* Type once, every board changes. The campus picture has three empty boards
   (scripts/world-3d/days.py); the notice is laid out to suit each of them. */
const SITES = [['main', 'Main building', [6, 4], 'WELCOME'], ['left', 'Library', [3, 3], 'LIBRARY OPEN'], ['right', 'Hostel', [3, 3], 'MESS 7:30 PM']];
const QUICK = ['Exam hall 3 opens at 10 AM', 'Bus 4 is late by 15 minutes', 'Exam forms, last date Friday', 'Tech fest today 5 PM', 'Holiday tomorrow'];
function Campus() {
  const [text, setText] = useState(QUICK[0]);
  const [urgent, setUrgent] = useState(false);
  const [on, setOn] = useState({ main: true, left: true, right: true });
  const [led, setLed] = useLed();
  const msg = urgent ? 'LEAVE NOW USE NEAREST EXIT' : (clean(text.trim(), 40) || 'TYPE A NOTICE');
  return (
    <div className="net">
      <div className="scene scene--quad" aria-hidden="true">
        <Drawn />
        <div className="scene__in">
          <img className="is-on" src={path('/work/day/quad.webp')} alt="" width="1600" height="800" loading="lazy" />
          {SITES.map(([k, , panels, idle]) => {
            const items = lay(wrap(urgent || on[k] ? msg : idle, panels), panels).map((i) => (urgent ? { ...i, effect: i.effect || 'blink' } : i));
            return <div key={k} className={`scene__board${urgent || on[k] ? '' : ' is-idle'}`} style={{ left: `${RECT[k][0]}%`, top: `${RECT[k][1]}%`, width: `${RECT[k][2]}%`, height: `${RECT[k][3]}%` }}><LedBoard id={`net-${k}`} panels={panels} items={items} colour={led || 'amber'} framed={false} /></div>;
          })}
        </div>
      </div>
      <div className="net__desk">
        <div className="net__write">
          <label htmlFor="campus-text">Type a notice</label>
          <input id="campus-text" value={text} maxLength={40} autoComplete="off" onInput={(e) => setText(e.target.value)} disabled={urgent} />
          <div className="chips" role="group" aria-label="Ready notices">{QUICK.map((q) => <button key={q} type="button" className="chip-btn" aria-pressed={q === text && !urgent} disabled={urgent} onClick={() => setText(q)}>{q}</button>)}</div>
        </div>
        <div className="net__set">
          <fieldset disabled={urgent}><legend>Show it on</legend>
            {SITES.map(([k, n]) => <label key={k}><input type="checkbox" checked={urgent || on[k]} onChange={(e) => setOn({ ...on, [k]: e.currentTarget.checked })} />{n}</label>)}
          </fieldset>
          <LedPicker value={led || 'amber'} onPick={setLed} />
          <button type="button" className="btn btn--line btn--sm" aria-pressed={urgent} onClick={() => setUrgent(!urgent)}>{urgent ? 'End the alert' : 'Send an emergency alert'}</button>
        </div>
        <p className="visually-hidden" aria-live="polite">{urgent ? 'All boards' : SITES.filter(([k]) => on[k]).map(([, n]) => n).join(', ') || 'No board'} now show: {msg}</p>
      </div>
    </div>
  );
}

function Climate() {
  const [t, setT] = useState(31);
  const [h, setH] = useState(58);
  const alarm = t > 40 || h > 80;
  return (
    <div className="pdemo">
      <LedBoard id="climate" panels={[2, 1]} colour={alarm ? 'red' : 'amber'} items={[{ text: `${t}C ${h}%`, size: 1, y: 5 }]} />
      <div className="pdemo__controls">
        <label htmlFor="cl-t">Temperature <output>{t} °C</output></label>
        <input id="cl-t" type="range" min="15" max="50" value={t} onInput={(e) => setT(+e.target.value)} />
        <label htmlFor="cl-h">Humidity <output>{h}%</output></label>
        <input id="cl-h" type="range" min="20" max="95" value={h} onInput={(e) => setH(+e.target.value)} />
        <p className={`pdemo__state${alarm ? ' is-alarm' : ''}`} role="status">{alarm ? 'Buzzer on. SMS alert sent.' : 'In range. Next reading goes to the server in a minute.'}</p>
      </div>
    </div>
  );
}

function Sms() {
  const [draft, setDraft] = useState('Water supply 6 to 8 PM today');
  const [sent, setSent] = useState('Library open till 9 PM');
  const [led, setLed] = useLed();
  return (
    <div className="pdemo">
      <LedBoard id="sms" panels={[4, 1]} colour={led || 'amber'} items={[{ text: `${clean(sent, 44)} · `, size: 2, y: 1, effect: 'scroll', speed: 26 }]} />
      <form className="pdemo__controls" onSubmit={(e) => { e.preventDefault(); if (draft.trim()) setSent(draft); }}>
        <label htmlFor="sms-text">SMS to the board</label>
        <input id="sms-text" value={draft} maxLength={44} autoComplete="off" onInput={(e) => setDraft(e.target.value)} />
        <button type="submit" className="btn btn--line btn--sm">Send SMS</button>
        <LedPicker value={led || 'amber'} onPick={setLed} />
        <p className="visually-hidden" aria-live="polite">Board now shows: {sent}</p>
      </form>
    </div>
  );
}

function Switch() {
  const [log, setLog] = useState([['in', 'SYSTEM OFF']]);
  const on = log[log.length - 1][1] === 'SYSTEM ON';
  const send = (cmd) => setLog((l) => [...l.slice(-3), ['out', cmd], ['in', cmd]]);
  return (
    <div className="pdemo pdemo--switch">
      <div className={`relay${on ? ' is-on' : ''}`} role="img" aria-label={on ? 'Pump running' : 'Pump stopped'}><i /><span>{on ? 'Pump running' : 'Pump stopped'}</span></div>
      <div className="pdemo__controls">
        <ul className="chat" aria-label="SMS conversation with the switch" aria-live="polite">
          {log.map(([who, m], i) => <li key={i} className={`chat--${who}`}><span className="visually-hidden">{who === 'in' ? 'Reply: ' : 'You: '}</span>{m}</li>)}
        </ul>
        <div className="btn-row">
          <button type="button" className="btn btn--line btn--sm" onClick={() => send('SYSTEM ON')}>Send “SYSTEM ON”</button>
          <button type="button" className="btn btn--line btn--sm" onClick={() => send('SYSTEM OFF')}>Send “SYSTEM OFF”</button>
        </div>
      </div>
    </div>
  );
}

const DEMOS = { campus: Campus, climate: Climate, sms: Sms, switch: Switch };
export default function ProjectDemo({ id }) {
  const D = DEMOS[id];
  if (!D) return null;
  return <div className="pdemo-wrap"><D /><p className="pdemo__fine">Simulation in your browser. It follows the same rules as the real system.</p></div>;
}
