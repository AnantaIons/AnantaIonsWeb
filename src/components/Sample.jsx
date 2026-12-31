/* Marks something that is only a sample in a private preview (content/owner.js).
   The live build has no samples, so it never shows this. */
export function Sample({ children = 'Sample' }) {
  return <span className="sample">{children}</span>;
}
