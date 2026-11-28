const toneClass = {
  success: 'pill-success',
  warning: 'pill-warning',
  danger: 'pill-danger',
  info: 'pill-info',
  neutral: 'pill-neutral',
  teal: 'pill-teal',
  mint: 'pill-mint',
};

export function PulseDot({ className = '' }) {
  return (
    <span
      className={`relative inline-flex h-2 w-2 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-50" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
    </span>
  );
}

export default function StatusPill({
  tone = 'neutral',
  pulse = false,
  icon = null,
  onDark = false,
  className = '',
  children,
}) {
  if (onDark) {
    return (
      <span className={`glass-badge ${className}`}>
        {pulse ? <PulseDot className="text-mint" /> : null}
        {icon ? <span className="shrink-0">{icon}</span> : null}
        {children}
      </span>
    );
  }

  return (
    <span className={`pill ${toneClass[tone] || toneClass.neutral} ${className}`}>
      {pulse ? <PulseDot /> : null}
      {icon ? <span className="shrink-0">{icon}</span> : null}
      {children}
    </span>
  );
}
