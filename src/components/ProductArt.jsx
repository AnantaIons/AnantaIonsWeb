import { path } from '../lib/paths.js';

/* One 3D picture per part, rendered by scripts/world-3d/props.py. They stand
   in until real product photos are supplied. Decorative: the product name is
   always in text beside them. */
export default function ProductArt({ id }) {
  return <img className="product-art" src={path(`/parts/${id}.webp`)} alt="" width="900" height="562" loading="lazy" />;
}
