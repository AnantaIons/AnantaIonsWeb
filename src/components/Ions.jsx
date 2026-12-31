/* A few ions drifting round an opening picture, in the colour of the page
   (motion.css). The places are fixed, so the server and the browser draw the
   same ones: [left %, top %, size px, seconds, wait, sideways px]. */
const AT = [[58, 78, 7, 11, 0, 40], [66, 40, 5, 13, -4, -30], [73, 88, 9, 12, -7, 24], [81, 58, 6, 14, -2, 36], [88, 80, 7, 10, -5, -22], [93, 46, 5, 13, -9, -34], [52, 60, 4, 15, -11, 26], [77, 30, 4, 12, -6, 18], [62, 92, 5, 14, -8, -20]];
export default function Ions({ colour, tall }) {
  return (
    <span className="ions" aria-hidden="true" style={colour ? { '--ion': colour } : undefined}>
      {AT.map(([x, y, s, t, w, dx], i) => <i key={i} style={{ '--x': `${x}%`, '--y': `${tall ? y * .8 : y}%`, '--s': `${s}px`, '--t': `${t}s`, '--w': `${w}s`, '--dx': `${dx}px` }} />)}
    </span>
  );
}
