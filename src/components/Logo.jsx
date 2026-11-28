import { useId } from 'react';

export function LogoMark({
  className = 'h-9 w-9',
  title,
  decorative = true,
}) {
  const rawId = useId();
  const gradientId = `remed-mark-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 512 512"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : title || 'REMED logo'}
      focusable="false"
    >
      {title && !decorative ? <title>{title}</title> : null}
      <defs>
        <linearGradient
          id={gradientId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#004A69" />
          <stop offset="52%" stopColor="#00668B" />
          <stop offset="100%" stopColor="#0883A6" />
        </linearGradient>
      </defs>
      <rect
        x="32"
        y="32"
        width="448"
        height="448"
        rx="124"
        fill={`url(#${gradientId})`}
      />
      <rect
        x="32"
        y="32"
        width="448"
        height="448"
        rx="124"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
        strokeWidth="3"
      />
      <g fill="#FFFFFF">
        <rect x="216" y="112" width="80" height="288" rx="40" />
        <rect x="112" y="216" width="288" height="80" rx="40" />
      </g>
      <circle cx="256" cy="256" r="22" fill="#00668B" fillOpacity="0.88" />
      <circle
        cx="356"
        cy="156"
        r="35"
        fill="none"
        stroke="#6EE7B7"
        strokeOpacity="0.32"
        strokeWidth="3"
      />
      <circle cx="356" cy="156" r="28" fill="#6EE7B7" />
    </svg>
  );
}

export default function Logo({
  className = '',
  markClassName = 'h-9 w-9',
  showTagline = false,
  onDark = false,
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.05rem] font-extrabold tracking-[0.12em] ${
            onDark ? 'text-white' : 'text-ink'
          }`}
        >
          REMED
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[0.5rem] font-semibold tracking-[0.16em] ${
              onDark ? 'text-white/65' : 'text-muted'
            }`}
          >
            CLINICAL MEDICATION SAFETY
          </span>
        ) : null}
      </span>
    </span>
  );
}
