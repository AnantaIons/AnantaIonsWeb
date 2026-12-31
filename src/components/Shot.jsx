import { path } from '../lib/paths.js';

/* A picture that exists twice: for the black theme and for the white one. Only
   the one that fits the theme is shown; the other is lazy and hidden, so
   browsers do not fetch it. `tall` names the upright version for phones, `small`
   says that a half-size version (name-small) exists. */
export default function Shot({ name, dir = '/world', tall, small, sizes, alt = '', w = 1400, h = 1050, className = '', first }) {
  const one = (theme) => {
    const at = (n) => path(`${dir}${theme === 'only-light' ? '/light' : ''}/${n}.webp`);
    const set = small ? { srcSet: `${at(`${name}-small`)} 1000w, ${at(name)} 2000w`, sizes } : {};
    const img = <img key={theme} className={`${tall ? '' : theme} ${className}`.trim()} src={at(name)} {...set} alt={alt} width={w} height={h} {...(first && theme === 'only-dark' ? { fetchpriority: 'high' } : { loading: 'lazy' })} />;
    return tall ? <picture className={theme} key={theme}><source media="(max-aspect-ratio: 9/10)" srcSet={at(tall)} />{img}</picture> : img;
  };
  return <>{one('only-dark')}{one('only-light')}</>;
}

/* Says plainly that a picture was drawn in 3D, so nobody takes it for a photo.
   Every scene with a board in it carries this. */
export const Drawn = ({ className = '' }) => <span className={`drawn ${className}`.trim()}>3D picture</span>;
