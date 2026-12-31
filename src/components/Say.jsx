import { Fragment } from 'preact';

/* A heading whose words rise one after the other (motion.css): at once in an
   opening, else when it comes by. Text only; an array gives several lines. For
   a screen reader it stays one sentence. */
export default function Say({ as: T = 'h2', className = '', children, ...rest }) {
  const lines = Array.isArray(children) ? children : [children]; let n = 0;
  if (lines.some((l) => typeof l !== 'string')) return <T {...rest} className={className}>{children}</T>;
  return (
    <T {...rest} className={`${className} words`.trim()} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <Fragment key={i}>{i ? <br /> : null}{line.split(' ').map((w, k) => <Fragment key={k}>{k ? ' ' : ''}<span className="w"><span style={{ '--n': n++ }}>{w}</span></span></Fragment>)}</Fragment>
      ))}
    </T>
  );
}
