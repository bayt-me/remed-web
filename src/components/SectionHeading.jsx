export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  className = '',
  titleClassName = '',
}) {
  const centered = align === 'center';

  return (
    <div
      className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow ? (
        <p className={`eyebrow mb-3 ${centered ? 'justify-center' : ''}`}>
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-balance text-[clamp(1.9rem,3.2vw+0.8rem,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink ${titleClassName}`}
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
