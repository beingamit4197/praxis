import { useId, useState } from 'react';

export default function PraxisLogo({ size = 28, className = '', decorative = false, title = 'Praxis' }) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gradientId = `praxis-g-${rawId}`;
  const maskId = `praxis-c-${rawId}`;
  const [playing, setPlaying] = useState(false);

  const replay = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setPlaying(false);
    requestAnimationFrame(() => setPlaying(true));
  };

  return (
    <svg
      className={`praxis-logo${playing ? ' is-playing' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role={decorative ? 'presentation' : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : title}
      focusable="false"
      onPointerDown={replay}
      onAnimationEnd={(event) => {
        if (event.animationName === 'praxis-tick-pop') setPlaying(false);
      }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b3d2e" />
          <stop offset="1" stopColor="#2f9e6b" />
        </linearGradient>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" />
          <path
            className="tick"
            pathLength="100"
            d="M42 45l10 10L82 19"
            fill="none"
            stroke="#000"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <rect width="100" height="100" rx="26" fill={`url(#${gradientId})`} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M29 79V23H51C66 23 75 32 75 45S66 67 51 67H44" stroke="#fff" strokeWidth="10" mask={`url(#${maskId})`} />
        <g className="pop">
          <path className="tick" pathLength="100" d="M42 45l10 10L82 19" stroke="#a7f3c9" strokeWidth="8" />
        </g>
      </g>
    </svg>
  );
}
