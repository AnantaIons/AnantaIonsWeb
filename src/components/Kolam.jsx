/* A kolam: the South Indian threshold drawing where one line loops around a
   grid of dots. Drawn here in gold hairline; it reads like a circuit too.
   Pure decoration, generated once from a fixed rule. */
const S = 40;
export default function Kolam({ cols = 36, rows = 3, className = '' }) {
  const loops = []; const dots = [];
  for (let y = 0; y < rows; y += 1) for (let x = 0; x < cols; x += 1) {
    const X = x * S; const Y = y * S; const m = S / 2;
    const flip = (x * 7 + y * 3 + ((x * y) % 5)) % 3 === 0 ? (x + y) % 2 === 0 : (x + y) % 2 === 1;
    loops.push(flip
      ? `M${X + m} ${Y}A${m} ${m} 0 0 1 ${X} ${Y + m}M${X + S} ${Y + m}A${m} ${m} 0 0 0 ${X + m} ${Y + S}`
      : `M${X + m} ${Y}A${m} ${m} 0 0 0 ${X + S} ${Y + m}M${X} ${Y + m}A${m} ${m} 0 0 1 ${X + m} ${Y + S}`);
    dots.push(<circle key={`${x}-${y}`} cx={X} cy={Y} r="2.4" />);
  }
  return (
    <svg className={`kolam ${className}`} viewBox={`0 0 ${cols * S} ${rows * S}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path d={loops.join('')} /><g>{dots}</g>
    </svg>
  );
}
