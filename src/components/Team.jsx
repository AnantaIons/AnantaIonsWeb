import { path } from '../lib/paths.js';
import { isSample, owner } from '../content/owner.js';
import { Sample } from './Sample.jsx';

/* The people, with names and photos. Nothing at all while owner.js has no
   names. The first one, the founder, stands in the center, the
   others by turns on the left and on the right. A person without a photo gets their initials in our ring, never a drawn face.
   Dummy people (sample.js) carry the words "Sample profiles". */
const initials = (n) => n.replace(/^(Mr|Mrs|Ms|Miss|Dr|Agent)\.? /i, '').split(/\s+/).map((w) => w[0]).slice(0, 2).join('');

export default function Team() {
  if (!owner.team.length) return null;
  const sample = isSample('team') ? { 'data-nosnippet': '', 'data-agent-skip': '' } : {};   // stays out of search results and AI copies
  return (
    <section className="section section--soft team" id="people" aria-labelledby="team-title" {...sample}>
      <div className="container">
        <h2 className="d-2" id="team-title">Who does the work{isSample('team') ? <Sample>Sample profiles</Sample> : null}</h2>
        <ul className="team__list">
          {owner.team.map((p) => (
            <li key={p.name}>
              {p.photo ? <img src={path(`/real/${p.photo}`)} alt={`${p.name}, ${p.role}`} width="800" height="1000" loading="lazy" /> : (
                <svg className="team__ring" viewBox="0 0 100 100" aria-hidden="true"><path d="M60.99 26.44 A26 26 0 1 0 73.56 39.01" fill="none" strokeWidth="3.4" /><circle cx="68.38" cy="31.62" r="3.4" /><text x="50" y="56.5" textAnchor="middle">{initials(p.name)}</text></svg>
              )}
              <div>
                <h3>{p.name}</h3>
                <p className="team__role">{p.role}</p>
                {p.line ? <p>{p.line}</p> : null}
                {p.study ? <p>{p.study}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
