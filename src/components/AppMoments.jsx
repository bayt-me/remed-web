import { useState } from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import StatusPill, { PulseDot } from './StatusPill';
import fakePrescription from '../assets/fake-prescription.jpg';
import {
  ArrowRightIcon,
  AssistantIcon,
  BellIcon,
  CheckIcon,
  ClockIcon,
  MedsIcon,
  MicIcon,
  ScanIcon,
  ShieldIcon,
  SparklesIcon,
} from './icons';

const moments = [
  {
    id: 'alarm',
    tab: 'Alarm',
    icon: BellIcon,
    eyebrow: '8:00 PM · Evening dose',
    title: 'A reminder that refuses to be missed.',
    description:
      'REMED uses Android exact alarms, then opens a full-screen lockscreen alert over whatever is happening. Loud audio, haptics, and LED flash work together so a dose is hard to sleep through.',
    points: [
      'Full-screen alert on the lockscreen',
      'Taken, snooze, and skip actions in one tap',
      'A 60-minute missed-dose window with double-dose protection',
    ],
  },
  {
    id: 'scan',
    tab: 'Scan',
    icon: ScanIcon,
    eyebrow: 'Camera · Printed prescription',
    title: 'Scan the label instead of retyping it.',
    description:
      'ML Kit reads printed prescription text on-device. Optional cloud help handles doctor handwriting, then fuzzy-matches the result against the Philippine FDA formulary before you confirm.',
    points: [
      'On-device OCR for printed labels',
      'FDA fuzzy matching for brand and generic names',
      'Nothing enters your schedule until you approve it',
    ],
  },
  {
    id: 'assistant',
    tab: 'Assistant',
    icon: AssistantIcon,
    eyebrow: 'Ask · Bilingual support',
    title: 'A calm answer, even with no signal.',
    description:
      'The assistant blends cloud AI, an optional on-device model, and deterministic rules. It can see your local medication context, but every schedule change remains an uncommitted draft.',
    points: [
      'Cloud → on-device → rules fallback',
      'English and Filipino voice input',
      'Dose changes always require confirmation',
    ],
  },
];

function AlarmMockup() {
  return (
    <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(155deg,#022B3B_0%,#004A69_58%,#00668B_100%)] p-5 text-white shadow-phone">
      <div
        className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full bg-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-mint/10"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between text-[9px] font-semibold text-white/65">
        <span>8:00 PM</span>
        <span className="inline-flex items-center gap-1">
          <PulseDot className="text-mint" />
          Full-screen alert
        </span>
      </div>

      <div className="relative mt-7 text-center">
        <span className="glass-badge">
          <BellIcon className="h-3 w-3" />
          REMED alarm
        </span>
        <p className="mt-4 text-[2.7rem] font-extrabold leading-none tracking-[-0.06em]">
          8:00 PM
        </p>
        <p className="mt-1.5 text-[10px] font-medium text-white/70">
          Evening dose
        </p>

        <div className="mt-5 rounded-[20px] border border-white/15 bg-white/10 p-3 text-left backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#D8F0FA] text-[#00668B]">
              <MedsIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-bold">
                Amoxicillin 500 mg
              </p>
              <p className="text-[10px] text-white/70">
                1 capsule · with food
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <span className="inline-flex items-center justify-center gap-1 rounded-full bg-mint py-2 text-[11px] font-extrabold text-[#003549]">
              <CheckIcon className="h-3 w-3" />
              Taken
            </span>
            <span className="inline-flex items-center justify-center gap-1 rounded-full border border-white/30 py-2 text-[11px] font-bold text-white">
              <ClockIcon className="h-3 w-3" />
              Snooze 10 min
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 text-[8px] font-semibold text-white/60">
          <span>Loud audio</span>
          <span aria-hidden="true">·</span>
          <span>Haptics</span>
          <span aria-hidden="true">·</span>
          <span>LED flash</span>
        </div>
      </div>
    </div>
  );
}

function ScanMockup() {
  return (
    <div className="rounded-[30px] border border-hairline bg-[#0B1418] p-2.5 shadow-phone">
      <div className="relative aspect-[5/4] overflow-hidden rounded-[22px] bg-[linear-gradient(160deg,#12313C_0%,#0B1418_100%)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
          aria-hidden="true"
        />

        <img
          src={fakePrescription}
          alt="A handwritten prescription"
          className="absolute left-1/2 top-5 h-[calc(100%-2.5rem)] -translate-x-1/2 -rotate-[4deg] rounded-[10px] object-contain shadow-[0_18px_30px_-18px_rgba(0,0,0,0.8)]"
        />

        <span
          className="pointer-events-none absolute left-4 top-4 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-mint"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-4 top-4 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-mint"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-mint"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-mint"
          aria-hidden="true"
        />

        <span className="scan-line pointer-events-none absolute inset-x-5 top-1/2 h-px bg-mint shadow-[0_0_18px_2px_rgba(110,231,183,0.8)]" />

        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-3 py-1 text-[8px] font-semibold text-white backdrop-blur">
          Reading label…
        </span>
      </div>

      <div className="mt-2.5 rounded-[18px] bg-surface p-3">
        <div className="flex items-center justify-between">
          <StatusPill tone="success">
            <CheckIcon className="h-2.5 w-2.5" />
            Recognized
          </StatusPill>
          <span className="text-[9px] font-semibold text-hint">On-device</span>
        </div>
        <p className="mt-2 text-sm font-bold text-ink">
          Amoxicillin <span className="font-medium text-muted">500 mg</span>
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-surface-variant p-2">
            <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-hint">
              Dose
            </p>
            <p className="mt-0.5 text-[10px] font-bold text-ink">1 capsule</p>
          </div>
          <div className="rounded-xl bg-surface-variant p-2">
            <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-hint">
              Frequency
            </p>
            <p className="mt-0.5 text-[10px] font-bold text-ink">Every 8 hours</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssistantMockup() {
  return (
    <div className="rounded-[30px] border border-hairline bg-surface p-4 shadow-phone">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[linear-gradient(135deg,#00587A,#0B8FAC)] text-white">
          <SparklesIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-bold text-ink">REMED Assistant</p>
          <p className="text-[9px] text-muted">Local context · English / Filipino</p>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-container text-primary">
            <SparklesIcon className="h-3 w-3" />
          </span>
          <div className="max-w-[82%] rounded-[14px] rounded-tl-[4px] border border-hairline bg-surface-variant px-3 py-2">
            <p className="text-[10px] leading-relaxed text-ink">
              You&apos;ve taken 2 of 4 doses today. Next up:{' '}
              <strong className="font-bold">Amoxicillin 500 mg at 8:00 PM</strong>
              .
            </p>
            <p className="mt-1 text-[8px] font-semibold text-hint">
              From your local schedule
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="max-w-[80%] rounded-[14px] rounded-tr-[4px] bg-[linear-gradient(135deg,#00587A,#0B8FAC)] px-3 py-2 text-white">
            <p className="text-[10px] leading-relaxed">
              What if I miss the 8 PM dose?
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-container text-primary">
            <SparklesIcon className="h-3 w-3" />
          </span>
          <div className="max-w-[84%] rounded-[14px] rounded-tl-[4px] border border-hairline bg-surface-variant px-3 py-2">
            <p className="text-[10px] leading-relaxed text-ink">
              Take it when you remember unless the next dose is close. REMED
              checks for double-dosing risk before anything is logged.
            </p>
            <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[8px] font-bold text-warning">
              <ShieldIcon className="h-2.5 w-2.5" />
              Safety gate checked
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="chip min-h-0 px-2.5 py-1 text-[9px]">Next dose</span>
        <span className="chip min-h-0 px-2.5 py-1 text-[9px]">
          Missed dose
        </span>
        <span className="chip min-h-0 px-2.5 py-1 text-[9px]">
          Side effects
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-full border border-hairline bg-surface-variant px-3 py-2">
        <MicIcon className="h-3.5 w-3.5 text-primary" />
        <span className="flex-1 text-[9px] text-hint">
          Ask about your medications…
        </span>
        <span className="flex items-center gap-[2px]" aria-hidden="true">
          {[8, 14, 20, 12, 16, 7].map((height, index) => (
            <span
              key={index}
              className="w-[2px] rounded-full bg-primary/60"
              style={{ height }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

const mockups = {
  alarm: AlarmMockup,
  scan: ScanMockup,
  assistant: AssistantMockup,
};

export default function AppMoments() {
  const [active, setActive] = useState('alarm');
  const activeMoment = moments.find((moment) => moment.id === active);
  const ActiveMockup = mockups[active];
  const ActiveIcon = activeMoment.icon;
  const activeIndex = moments.findIndex((moment) => moment.id === active);

  const handleTabKeyDown = (event, index) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % moments.length;
    if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + moments.length) % moments.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = moments.length - 1;

    setActive(moments[nextIndex].id);
    const tabs = event.currentTarget.parentElement?.querySelectorAll(
      '[role="tab"]',
    );
    tabs?.[nextIndex]?.focus();
  };

  const step = (delta) => {
    const nextIndex = (activeIndex + delta + moments.length) % moments.length;
    setActive(moments[nextIndex].id);
  };

  return (
    <section
      id="moments"
      className="section relative overflow-hidden border-y border-hairline bg-surface"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-35"
        aria-hidden="true"
      />
      <div
        className="decorative-glow pointer-events-none absolute -right-32 top-16 h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 16%, transparent) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Inside the app"
          title="Three moments that make REMED feel different."
          lead="A reminder that takes over the screen, a scanner that reads the label, and an assistant that keeps working when the network does not."
          align="center"
        />

        <Reveal delay={60}>
          <div
            role="tablist"
            aria-label="App moments"
            className="moment-tabs mx-auto mt-8 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-hairline bg-surface p-1 shadow-card"
          >
            {moments.map((moment, index) => {
              const MomentIcon = moment.icon;
              const selected = active === moment.id;
              return (
                <button
                  key={moment.id}
                  id={`moment-tab-${moment.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="moment-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(moment.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`moment-tab inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all duration-300 ${
                    selected
                      ? 'bg-hero text-white shadow-[0_8px_18px_-8px_rgba(0,102,139,0.7)]'
                      : 'text-muted hover:bg-surface-variant hover:text-ink'
                  }`}
                >
                  <MomentIcon className="h-4 w-4" />
                  {moment.tab}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          id="moment-panel"
          role="tabpanel"
          aria-labelledby={`moment-tab-${activeMoment.id}`}
          className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16"
        >
          <div key={`copy-${activeMoment.id}`} className="animate-fade-up">
            <StatusPill
              tone="teal"
              icon={<ActiveIcon className="h-3.5 w-3.5" />}
            >
              {activeMoment.eyebrow}
            </StatusPill>
            <h3 className="mt-4 text-[clamp(1.6rem,2.4vw+0.7rem,2.35rem)] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink">
              {activeMoment.title}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              {activeMoment.description}
            </p>

            <ul className="mt-6 space-y-3">
              {activeMoment.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-container text-success ring-1 ring-inset ring-success/15">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="btn btn-ghost btn-icon btn-sm"
                  aria-label="Previous app moment"
                >
                  <ArrowRightIcon className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="btn btn-ghost btn-icon btn-sm"
                  aria-label="Next app moment"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2" aria-hidden="true">
                {moments.map((moment, index) => (
                  <span
                    key={moment.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'w-7 bg-primary'
                        : 'w-1.5 bg-outline/70'
                    }`}
                  />
                ))}
              </div>

              <span className="text-xs font-semibold text-hint">
                Step {activeIndex + 1} of {moments.length}
              </span>
            </div>
          </div>

          <div
            key={`mockup-${activeMoment.id}`}
            className="moment-stage animate-fade-up relative mx-auto w-full max-w-[400px]"
            style={{ animationDelay: '60ms' }}
            aria-hidden="true"
          >
            <div
              className="decorative-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 18%, transparent) 0%, transparent 70%)',
              }}
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[21rem] w-[21rem] -translate-x-1/2 -translate-y-1/2 rounded-[3rem] border border-primary/10"
              aria-hidden="true"
            />
            <ActiveMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
