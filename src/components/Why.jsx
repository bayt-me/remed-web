import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import {
  CpuIcon,
  LockIcon,
  UsersIcon,
  WifiOffIcon,
} from './icons';

const principles = [
  {
    icon: WifiOffIcon,
    tone: 'tone-teal',
    accent: 'var(--remed-primary)',
    title: 'Works offline',
    description:
      'Reminders, dose logs, safety checks, and summaries keep working without a network connection.',
  },
  {
    icon: CpuIcon,
    tone: 'tone-indigo',
    accent: 'var(--remed-indigo)',
    title: 'Runs on everyday phones',
    description:
      'The core experience stays lightweight. On-device AI is optional and gated by available memory.',
  },
  {
    icon: LockIcon,
    tone: 'tone-emerald',
    accent: 'var(--remed-emerald)',
    title: 'Privacy by default',
    description:
      'Health data stays on your device. Cloud calls carry de-identified context only.',
  },
  {
    icon: UsersIcon,
    tone: 'tone-coral',
    accent: 'var(--remed-coral)',
    title: 'Designed for clarity',
    description:
      'Plain language, large touch targets, and bilingual voice input for low-literacy or elderly users.',
  },
];

export default function Why() {
  return (
    <section id="why" className="section relative overflow-hidden">
      <div
        className="pointer-events-none absolute -left-24 top-32 -z-10 h-72 w-72 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--remed-mint) 14%, transparent), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.68fr] lg:items-end">
          <SectionHeading
            eyebrow="Why REMED"
            title="Built for the realities of daily medication."
            lead="Most adherence apps assume perfect connectivity and high-end phones. REMED starts from the opposite assumption."
          />

          <div className="card-inset relative overflow-hidden p-5 sm:p-6">
            <span
              className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-mint/20 blur-2xl"
              aria-hidden="true"
            />
            <span className="quote-mark block" aria-hidden="true">
              “
            </span>
            <p className="relative mt-2 text-base font-semibold leading-relaxed text-ink">
              Offline isn’t a fallback. It’s the foundation.
            </p>
            <p className="relative mt-3 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
              <span className="h-px w-5 bg-primary/50" aria-hidden="true" />
              REMED design principle
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {principles.map((principle, index) => {
            const PrincipleIcon = principle.icon;
            return (
              <Reveal key={principle.title} delay={index * 70}>
                <article
                  className="card card-hover feature-card relative h-full p-6"
                  style={{ '--feature-accent': principle.accent }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`icon-badge ${principle.tone}`}>
                      <PrincipleIcon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-hairline px-2 text-[10px] font-extrabold tracking-[0.12em] text-hint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 text-base font-bold tracking-[-0.01em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
