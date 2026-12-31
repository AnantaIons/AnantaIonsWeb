/* A small, purpose-built stroke-icon family. Replaces the Font Awesome CDN
   (≈100 KB + a third-party connection) with ~2 KB of inline SVG in one
   consistent optical style: 24px grid, 1.5 stroke, square caps — drawing
   instruments, not app icons. Icons are decorative by default; pass a
   `title` only when the icon is the sole carrier of meaning. */

const P = {
  arrow:      'M3.5 12h15M12.5 5.5 19 12l-6.5 6.5',
  chevron:    'M9 5.5 15.5 12 9 18.5',
  chevronDown:'M5.5 9 12 15.5 18.5 9',
  menu:       'M3 6.5h18M3 12h18M3 17.5h18',
  close:      'M5.5 5.5l13 13M18.5 5.5l-13 13',
  check:      'M4 12.5l5 5L20 6.5',
  chip:       'M7.5 7.5h9v9h-9zM10 3.5v4M14 3.5v4M10 16.5v4M14 16.5v4M3.5 10h4M3.5 14h4M16.5 10h4M16.5 14h4',
  signal:     'M1.5 12h3.5l3-8 4.5 16 3-8h6.5',
  broadcast:  'M12 10.5v0M8.2 8.2a5.4 5.4 0 0 0 0 7.6M15.8 8.2a5.4 5.4 0 0 1 0 7.6M5.4 5.4a9.4 9.4 0 0 0 0 13.2M18.6 5.4a9.4 9.4 0 0 1 0 13.2',
  network:    'M12 3.5v5M12 15.5v5M6 12H3.5M20.5 12H18M12 8.5 6 12M12 8.5l6 3.5M6 12l6 3.5M18 12l-6 3.5',
  display:    'M3 4.5h18v11H3zM9 19.5h6M12 15.5v4',
  power:      'M13.5 2.5 5.5 13.5h5l-1 8 8-11h-5z',
  layers:     'M12 3 3 7.5l9 4.5 9-4.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5',
  gauge:      'M4 18a8.5 8.5 0 1 1 16 0M12 12.5l4-3.5',
  clip:       'M16.5 7.5 9 15a2.8 2.8 0 0 0 4 4l7-7a5 5 0 0 0-7-7L5 12.5a7.2 7.2 0 0 0 10 10l6-6',
  mail:       'M2.5 5.5h19v13h-19zM2.5 6l9.5 7 9.5-7',
  external:   'M14 4.5h5.5V10M19.5 4.5 11 13M17 13.5v6h-13v-13h6',
  alert:      'M12 3.5 2.5 20h19zM12 9.5v5M12 17v0',
  phone:      'M5 3.5h4l1.5 4.5-2.5 1.5a11 11 0 0 0 5.5 5.5l1.5-2.5 4.5 1.5v4a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z',
  camera:     'M4 7.5h3.2L8.8 5h6.4l1.6 2.5H20A1.5 1.5 0 0 1 21.500 9v9a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 18V9A1.500 1.500 0 0 1 4 7.500zM12 16.500a3.300 3.300 0 1 0 0-6.600 3.300 3.300 0 0 0 0 6.600z',
  pin:        'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  book:       'M4 4.5h6.5A2.5 2.5 0 0 1 13 7v13a2 2 0 0 0-2-2H4zM20 4.5h-4.5A2.5 2.5 0 0 0 13 7v13a2 2 0 0 1 2-2h5z',
  wrench:     'M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5zM14.5 6.5l3-3',
  search:     'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20',
  plus:       'M12 5v14M5 12h14',
  doc:        'M7 3.5h7l4 4V20.5H7zM14 3.5V8h4M9.5 12.5h5M9.5 16h5',
  cpu:        'M7 7h10v10H7zM10 10h4v4h-4zM9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5',
  globe:      'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM3.5 12h17M12 3.5c2.5 2.3 3.5 5.3 3.5 8.5s-1 6.2-3.5 8.5c-2.5-2.3-3.5-5.3-3.5-8.5s1-6.2 3.5-8.5z',
  pen:        'M4 20l4.5-1 10-10-3.5-3.5-10 10zM13.5 7l3.5 3.5',
  loader:     'M12 3.5a8.5 8.5 0 1 0 8.5 8.5',
  sun:        'M12 16.2a4.200 4.200 0 1 0 0-8.400 4.200 4.200 0 0 0 0 8.400zM12 2.500v2.300M12 19.200v2.300M2.500 12h2.300M19.200 12h2.300M5.300 5.300l1.600 1.600M17.100 17.100l1.600 1.600M18.700 5.300l-1.600 1.600M6.900 17.100l-1.600 1.600',
  moon:       'M20 14.200A8.300 8.300 0 0 1 9.800 4a8.300 8.300 0 1 0 10.200 10.200z',
};

/* The one filled glyph in the set: GitHub's own mark, used to link to the
   organisation. Drawn filled because that is the only form it is published
   in — a stroked redraw would be a different logo. */
const FILLED = {
  whatsapp: 'M12 .5A11.4 11.4 0 0 0 2.2 17.7L.6 23.5l6-1.6A11.4 11.4 0 1 0 12 .5zm0 20.8a9.4 9.4 0 0 1-4.8-1.3l-.3-.2-3.6.9 1-3.5-.2-.4A9.4 9.4 0 1 1 12 21.3zm5.2-7c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.1-.8.9-.9 1.1-.3.2-.6.1a7.7 7.7 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c1.9.8 2.7.9 3.7.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.2-.6-.4z',
  github: 'M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.39.6.1.83-.26.83-.58 '
        + 'l-.02-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 '
        + '1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 '
        + '0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0'
        + 'c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92'
        + '.43.37.82 1.1.82 2.22l-.01 3.29c0 .32.22.69.83.57C20.57 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z',
};

export default function Icon({ name, size = 20, title, className = '', strokeWidth = 1.5 }) {
  const filled = FILLED[name];
  const d = filled || P[name];
  if (!d) return null;
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size} height={size} viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={filled ? undefined : strokeWidth}
      strokeLinecap="square" strokeLinejoin="miter"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
      aria-label={title || undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path d={d} />
    </svg>
  );
}

/* The place that is still free: a dashed ring with a plus in it. */
export const Free = ({ className = '' }) => (
  <svg className={`free ${className}`.trim()} viewBox="0 0 64 64" fill="none" stroke="currentColor" aria-hidden="true" focusable="false">
    <circle cx="32" cy="32" r="29" strokeWidth="1.600" strokeDasharray="4.200 4.900" /><path d="M32 22v20M22 32h20" stroke="var(--pen)" strokeWidth="2.200" />
  </svg>
);
