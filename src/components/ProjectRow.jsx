import { stageOf } from '../content/projects.js';
import StageRing from './StageRing.jsx';
import { path } from '../lib/paths.js';

/* One line of the list of projects on Engineering. */
export default function ProjectRow({ p }) {
  return (
    <li className="prow">
      <a href={path(p.home === 'displays' ? `/displays/#${p.id}` : `/projects/#${p.id}`)}>
        <StageRing level={p.level} status={p.status} size={64} showLabel={false} />
        <span className="prow__main"><span className="prow__title">{p.title}</span><span className="prow__sum">{p.summary}</span></span>
        <span className="prow__stage" data-stage={stageOf(p.status)}>{p.status}</span>
      </a>
    </li>
  );
}
