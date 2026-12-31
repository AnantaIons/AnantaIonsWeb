/* Says that something on the page is a dummy for the team review
   (content/sample.js). */
export function Sample({ children = 'Sample' }) {
  return <span className="sample">{children}</span>;
}
