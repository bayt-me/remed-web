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
    title: 'Works offline',
    description:
      'Reminders, dose logs, safety checks, and summaries keep working without a network connection.',
  },
  {
    icon: CpuIcon,
    tone: 'tone-indigo',
    title: 'Runs on everyday phones',
    description:
      'The core experience stays lightweight. On-device AI is optional and gated by available memory.',
  },
  {
    icon: LockIcon,
    tone: 'tone-emerald',
    title: 'Privacy by default',
    description:
      'Health data stays on your device. Cloud calls carry de-identified context only.',
  },
  {
    icon: UsersIcon,
    tone: 'tone-coral',
    title: 'Designed for clarity',
    description:
      'Plain language, large touch targets, and bilingual voice input for low-literacy or elderly users.',
  },
];

export default function Why() {
  return (
    <section id="why" className="section">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <SectionHeading
            eyebrow="Why REMED"
            title="Built for the realities of daily medication."
            lead="Most adherence apps assume perfect connectivity and high-end phones. REMED starts from the opposite assumption."
          />

          <div className="card-inset relative overflow-hidden p-5 sm:p-6">
            <span
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-mint/15 blur-2xl"
              aria-hidden="true"
            />
            <p className="relative text-sm font-semibold leading-relaxed text-ink">
              “Offline isn’t a fallback. It’s the foundation.”
            </p>
            <p className="relative mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              REMED design principle
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {principles.map((principle, index) => {
            const PrincipleIcon = principle.icon;
            return (
              <Reveal key={principle.title} delay={index * 70}>
                <article className="card card-hover relative h-full overflow-hidden p-6">
                  <span className="absolute right-5 top-5 text-[10px] font-extrabold tracking-[0.16em] text-hint">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={`icon-badge ${principle.tone}`}>
                    <PrincipleIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold tracking-[-0.01em] text-ink">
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
