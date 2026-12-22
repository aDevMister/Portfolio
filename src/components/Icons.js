import React from 'react';

/* AbdulQudus signature icons: a fine diagonal shaft, an offset corner and a
   single red-origin dot. Drawn as SVG so they stay crisp at every size and
   inherit the link colour instead of rendering as a generic emoji glyph. */
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export const ArrowUpRight = ({ className = '' }) => (
  <svg {...base} className={`aq-icon aq-icon--up-right ${className}`}>
    <path d="M6.5 17.5 17.5 6.5" />
    <path d="M9 6.5h8.5V15" />
    <circle cx="5" cy="19" r="1.15" fill="currentColor" stroke="none" />
  </svg>
);

export const ArrowDown = ({ className = '' }) => (
  <svg {...base} className={`aq-icon aq-icon--down ${className}`}>
    <path d="M12 4v15" />
    <path d="m6.5 13.5 5.5 5.5 5.5-5.5" />
    <circle cx="12" cy="3" r="1.15" fill="currentColor" stroke="none" />
  </svg>
);

export const ArrowRight = ({ className = '' }) => (
  <svg {...base} className={`aq-icon aq-icon--right ${className}`}>
    <path d="M4 12h15" />
    <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
    <circle cx="3" cy="12" r="1.15" fill="currentColor" stroke="none" />
  </svg>
);

export const ArrowUp = ({ className = '' }) => (
  <svg {...base} className={`aq-icon aq-icon--up ${className}`}>
    <path d="M12 20V5" />
    <path d="m6.5 10.5 5.5-5.5 5.5 5.5" />
    <circle cx="12" cy="21" r="1.15" fill="currentColor" stroke="none" />
  </svg>
);
