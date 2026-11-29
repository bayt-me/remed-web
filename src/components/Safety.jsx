import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import StatusPill from './StatusPill';
import {
  CheckIcon,
  LockIcon,
  MedsIcon,
  ShieldIcon,
} from './icons';

const checks = [
  {
    title: '10,000+ Philippine FDA formulations',
    detail:
      'Search by brand or generic name, with OTC vs. Rx status attached to every entry.',
  },
  {
    title: '130,000+ interaction pairs',
    detail:
      'DDInter safety data ranked by clinical severity, from minor to contraindicated.',
  },
  {
    title: 'Allergy cross-reactivity',
    detail:
      'Warns before a related ingredient reaches your schedule or dose log.',
  },
  {
    title: 'Missed-dose double-dosing guard',
    detail:
      'Catches risky catch-up doses after a late alarm or a schedule change.',
  },
];

const interactions = [
  {
    left: { name: 'Amoxicillin', tone: 'bg-[#D8F0FA] text-[#00668B]' },
    right: { name: 'Warfarin', tone: 'bg-[#FEF3C7] text-[#B45309]' },
    tone: 'warning',
    result: 'Moderate',
    detail: 'Monitor INR — bleeding risk may increase.',
  },
  {
    left: { name: 'Aspirin', tone: 'bg-[#FFEDD5] text-[#C2410C]' },
    right: { name: 'Ibuprofen', tone: 'bg-[#FEE2E2] text-[#B91C1C]' },
    tone: 'danger',
    result: 'Major',
    detail: 'Avoid combination — elevated GI bleeding risk.',
  },
  {
    left: { name: 'Metformin', tone: 'bg-[#D8F0FA] text-[#00668B]' },
    right: { name: 'Atorvastatin', tone: 'bg-[#E0E7FF] text-[#4338CA]' },
    tone: 'success',
    result: 'No interaction',
    detail: 'Routine monitoring only.',
  },
];

function MedChip({ med }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-2 py-1 text-[11px] font-semibold text-ink">
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-[7px] ${med.tone}`}
      >
        <MedsIcon className="h-3 w-3" />
      </span>
      {med.name}
    </span>
  );
}

export default function Safety() {
  return (
    <section
      id="safety"
      className="section relative overflow-hidden border-y border-hairline bg-surface"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-40"
        aria-hidden="true"
      />
      <div
        className="decorative-glow pointer-events-none absolute -left-24 top-1/2 -z-10 h-80 w-80 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 16%, transparent), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Clinical safety"
              title="Safety checks that never wait for a signal."
              lead="Before a dose is logged, REMED checks it against the medication, allergy, and interaction context already on your phone."
            />

            <div className="mt-8 flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-hint">
                What gets checked
              </span>
              <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
            </div>

            <ul className="mt-4 space-y-4">
              {checks.map((check, index) => (
                <li key={check.title} className="group flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success-container text-success ring-1 ring-inset ring-success/15">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-baseline gap-2">
                      <span className="text-[10px] font-extrabold tracking-[0.12em] text-hint">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="block text-sm font-bold text-ink">
                        {check.title}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">
                      {check.detail}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-info/20 bg-info-container/80 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-info shadow-sm">
                <ShieldIcon className="h-4 w-4" />
              </span>
              <p className="text-xs leading-relaxed text-info">
                <strong className="font-bold">Advisory, not a diagnosis.</strong>{' '}
                REMED never changes a dose or schedule without your explicit
                confirmation.
              </p>
            </div>
          </div>

          <Reveal delay={80}>
            <div className="relative">
              <div
                className="decorative-glow pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-60 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 18%, transparent) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />

              <div className="card relative overflow-hidden">
                <div className="h-1.5 bg-hero" aria-hidden="true" />
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-primary-container text-primary">
                        <ShieldIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold tracking-[-0.01em] text-ink">
                          Interaction check
                        </h3>
                        <p className="text-[11px] text-muted">
                          Amoxicillin + Warfarin
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-hairline bg-surface-variant p-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,#00587A,#0B8FAC)] text-[10px] font-bold text-white">
                      MS
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-ink">Maria S.</p>
                      <p className="truncate text-[10px] text-muted">
                        3 medications · Penicillin allergy
                      </p>
                    </div>
                    <span className="pill pill-neutral">Profile</span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {interactions.map((item) => (
                      <div
                        key={`${item.left.name}-${item.right.name}`}
                        className="card-inset p-3"
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <MedChip med={item.left} />
                          <span className="text-xs font-bold text-hint">+</span>
                          <MedChip med={item.right} />
                          <span className="ml-auto">
                            <StatusPill tone={item.tone}>
                              {item.result}
                            </StatusPill>
                          </span>
                        </div>
                        <p className="mt-2 text-[11px] leading-relaxed text-muted">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted">
                      <LockIcon className="h-3.5 w-3.5" />
                      Checked locally · 0 network requests
                    </span>
                    <span className="pill pill-teal">Clinical Safety Gate</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
