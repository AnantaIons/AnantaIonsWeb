import { useState } from 'react';
import LedBoard from './LedBoard.jsx';

/* Working demonstrations of the real projects. Each one follows the rules the
   real system follows; every one is labelled as a simulation. */

const clean = (t, n) => t.toUpperCase().replace(/\s+/g, ' ').slice(0, n);

/* Type once, every board changes. */
function Campus() {
  const [text, setText] = useState('Exam hall 3 opens at 10 AM');
  const [urgent, setUrgent] = useState(false);
  const msg = urgent ? 'EMERGENCY · LEAVE BY THE NEAREST EXIT' : (clean(text.trim(), 40) || 'TYPE A NOTICE');
  return (
    <div className="pdemo">
      <div className="pdemo__boards">
        {['Main gate', 'Library', 'Hostel'].map((n, i) => (
          <figure key={n}>
            <LedBoard id={`campus-${i}`} panels={[3, 1]} colour={urgent ? 'red' : 'amber'} items={[{ text: `${msg} · `, size: 2, y: 1, effect: 'scroll', speed: 22 }]} />
            <figcaption>{n}</figcaption>
          </figure>
        ))}
      </div>
      <div className="pdemo__controls">
        <label htmlFor="campus-text">Notice for every board</label>
        <input id="campus-text" value={text} maxLength={40} autoComplete="off" onInput={(e) => setText(e.target.value)} disabled={urgent} />
        <button type="button" className="btn btn--line btn--sm" aria-pressed={urgent} onClick={() => setUrgent(!urgent)}>{urgent ? 'End the alert' : 'Send an emergency alert'}</button>
        <p className="visually-hidden" aria-live="polite">All boards now show: {msg}</p>
      </div>
    </div>
  );
}

/* Real thresholds: above 40 °C or 80% humidity. */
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
  return (
    <div className="pdemo">
      <LedBoard id="sms" panels={[4, 1]} colour="amber" items={[{ text: `${clean(sent, 44)} · `, size: 2, y: 1, effect: 'scroll', speed: 26 }]} />
      <form className="pdemo__controls" onSubmit={(e) => { e.preventDefault(); if (draft.trim()) setSent(draft); }}>
        <label htmlFor="sms-text">SMS to the board</label>
        <input id="sms-text" value={draft} maxLength={44} autoComplete="off" onInput={(e) => setDraft(e.target.value)} />
        <button type="submit" className="btn btn--line btn--sm">Send SMS</button>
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
