import React from 'react';

export type Mood = 'idle' | 'happy' | 'surprised' | 'thinking' | 'love' | 'wink' | 'sleepy' | 'charts' | 'blink';

// The LED face drawn on Primo's screen. viewBox 300 x 190.
// Shapes are lit through a dot grid, with a soft glow underneath, like a real LED panel.
function shapes(mood: Mood) {
  const L = 95, R = 205, Y = 84;
  const eye = (cx: number) => <ellipse cx={cx} cy={Y} rx="20" ry="27" />;
  const arc = (cx: number) => <path d={`M ${cx - 25} ${Y + 10} Q ${cx} ${Y - 26} ${cx + 25} ${Y + 10}`} fill="none" strokeWidth="13" strokeLinecap="round" />;
  const smile = <path d="M 125 132 Q 150 152 175 132" fill="none" strokeWidth="10" strokeLinecap="round" />;
  const heart = (cx: number) => <path transform={`translate(${cx - 24} ${Y - 22})`} d="M24 44 C 6 31 0 22 0 13 C 0 5 6 0 13 0 C 18 0 22 3 24 7 C 26 3 30 0 35 0 C 42 0 48 5 48 13 C 48 22 42 31 24 44 Z" />;
  switch (mood) {
    case 'happy': return <>{arc(L)}{arc(R)}{smile}</>;
    case 'blink': return <><rect x={L - 22} y={Y - 4} width="44" height="9" rx="4.5" /><rect x={R - 22} y={Y - 4} width="44" height="9" rx="4.5" />{smile}</>;
    case 'surprised': return <><circle cx={L} cy={Y} r="22" fill="none" strokeWidth="11" /><circle cx={R} cy={Y} r="22" fill="none" strokeWidth="11" /><ellipse cx="150" cy="140" rx="11" ry="13" /></>;
    case 'thinking': return <><ellipse cx={L + 6} cy={Y - 12} rx="16" ry="20" /><ellipse cx={R + 6} cy={Y - 12} rx="16" ry="20" /><g className="pf-dots"><circle cx="126" cy="140" r="7" /><circle cx="150" cy="140" r="7" /><circle cx="174" cy="140" r="7" /></g></>;
    case 'love': return <>{heart(L)}{heart(R)}<path d="M 128 130 Q 150 156 172 130 Z" /></>;
    case 'wink': return <>{arc(L)}{eye(R)}<path d="M 125 132 Q 155 150 178 128" fill="none" strokeWidth="10" strokeLinecap="round" /></>;
    case 'sleepy': return <><rect x={L - 24} y={Y + 2} width="48" height="9" rx="4.5" /><rect x={R - 24} y={Y + 2} width="48" height="9" rx="4.5" /><ellipse cx="150" cy="138" rx="9" ry="6" /><text x="236" y="52" fontSize="30" fontWeight="900" className="pf-z">z</text></>;
    case 'charts': return <>{[0, 1, 2].map((i) => <rect key={'l' + i} className="pf-bar" style={{ animationDelay: `${i * 0.15}s` }} x={L - 22 + i * 16} y={Y - 6 - i * 10} width="11" height={22 + i * 10} rx="3" />)}{[0, 1, 2].map((i) => <rect key={'r' + i} className="pf-bar" style={{ animationDelay: `${0.2 + i * 0.15}s` }} x={R - 22 + i * 16} y={Y - 6 - i * 10} width="11" height={22 + i * 10} rx="3" />)}{smile}</>;
    default: return <>{eye(L)}{eye(R)}{smile}</>;
  }
}

export default function PrimoFace({ mood, look = { x: 0, y: 0 }, id }: { mood: Mood; look?: { x: number; y: number }; id: string }) {
  const s = shapes(mood);
  const tx = mood === 'idle' || mood === 'blink' || mood === 'surprised' ? look.x : look.x * 0.4;
  const ty = mood === 'idle' || mood === 'blink' || mood === 'surprised' ? look.y : look.y * 0.4;
  return (
    <svg viewBox="0 0 300 190" className="pf" aria-hidden>
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="2.4" fill="#fff" /></pattern>
        <mask id={`${id}-m`}><rect width="300" height="190" fill={`url(#${id}-dots)`} /></mask>
        <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      <g transform={`translate(${tx} ${ty})`} key={mood} className="pf-in">
        <g fill="#ff7a1a" stroke="#ff7a1a" opacity=".55" filter={`url(#${id}-glow)`}>{s}</g>
        <g fill="#ffb066" stroke="#ffb066" mask={`url(#${id}-m)`}>{s}</g>
      </g>
    </svg>
  );
}
