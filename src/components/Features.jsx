import { useState } from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import StatusPill from './StatusPill';
import {
  AssistantIcon,
  BellIcon,
  CheckIcon,
  HeartPulseIcon,
  MicIcon,
  ScanIcon,
  ShieldIcon,
} from './icons';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'reminders', label: 'Reminders' },
  { value: 'safety', label: 'Safety' },
  { value: 'access', label: 'Access' },
];

const features = [
  {
    category: 'reminders',
    icon: BellIcon,
    tone: 'tone-coral',
    accent: 'var(--remed-coral)',
    label: 'Reminders',
    pillTone: 'warning',
    title: 'Alarms that cut through',
    description:
      'Android exact alarms fire on time, then open a full-screen lockscreen alert with loud audio, haptics, and LED flash. Taken and snooze actions are one tap away.',
    meta: 'Exact alarms · Full-screen intent',
  },
  {
    category: 'safety',
    icon: ShieldIcon,
    tone: 'tone-teal',
    accent: 'var(--remed-primary)',
    label: 'Safety',
    pillTone: 'teal',
    title: 'Offline drug safety checks',
    description:
      'Every medication is screened against 10,000+ Philippine FDA formulations, 130,000+ DDInter interaction pairs, and the allergy profile on your device.',
    meta: 'On-device · Advisory only',
  },
  {
    category: 'access',
    icon: ScanIcon,
    tone: 'tone-indigo',
    accent: 'var(--remed-indigo)',
    label: 'Scan',
    pillTone: 'info',
    title: 'Prescription label OCR',
    description:
      'Point the camera at a printed prescription. ML Kit reads the label on-device, and optional cloud help decodes doctor handwriting with FDA fuzzy matching.',
    meta: 'ML Kit OCR · CameraX',
  },
  {
    category: 'access',
    icon: MicIcon,
    tone: 'tone-emerald',
    accent: 'var(--remed-emerald)',
    label: 'Voice',
    pillTone: 'success',
    title: 'Bilingual voice input',
    description:
      'Speak medication names in English or Filipino instead of typing. Offline Whisper speech-to-text keeps the flow working when the signal does not.',
    meta: 'Whisper STT · English / Filipino',
  },
  {
    category: 'safety',
    icon: AssistantIcon,
    tone: 'tone-sky',
    accent: 'var(--remed-sky)',
    label: 'Assistant',
    pillTone: 'info',
    title: 'A calm medication assistant',
    description:
      'Ask about your next dose, missed-dose guidance, or side effects. Answers use your local medication context and fall back gracefully when cloud AI is unavailable.',
    meta: 'Cloud → on-device → rules',
  },
  {
    category: 'reminders',
    icon: HeartPulseIcon,
    tone: 'tone-amber',
    accent: 'var(--remed-warning)',
    label: 'Conditions',
    pillTone: 'warning',
    title: 'Condition-aware prompts',
    description:
      'TB DOTS streaks, diabetes glucose context, and pregnancy blood-pressure reminders appear directly on the Today screen — no digging through menus.',
    meta: 'TB · Diabetes · Pregnancy',
  },
];

const alsoIncluded = [
  'Dark mode',
  'High contrast',
  'Large touch targets',
  'Dose history',
  'Offline outbox sync',
  'No automatic dose changes',
];

export default function Features() {
  const [filter, setFilter] = useState('all');

  const visible =
    filter === 'all'
      ? features
      : features.filter((feature) => feature.category === filter);

  const countFor = (value) =>
    value === 'all'
      ? features.length
      : features.filter((feature) => feature.category === value).length;

  return (
    <section id="features" className="section relative">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.62fr] lg:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="The whole medication loop, designed for real life."
            lead="From the first reminder to the last log entry, every surface is built for intermittent connectivity, entry-level Android phones, and low-confidence users."
          />

          <div className="card-inset flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-primary-container text-primary">
              <ShieldIcon className="h-5 w-5" />
            </span>
            <p className="text-xs leading-relaxed text-muted">
              <strong className="font-bold text-ink">Safety stays advisory.</strong>{' '}
              Nothing is changed or scheduled without your confirmation.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter capabilities"
            className="flex flex-wrap gap-2"
          >
            {filters.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  aria-pressed={active}
                  className={`chip ${active ? 'chip-active' : ''}`}
                >
                  {item.label}
                  <span
                    className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                      active
                        ? 'bg-primary text-white'
                        : 'bg-surface-variant text-hint'
                    }`}
                  >
                    {countFor(item.value)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-hint">
            {visible.length} {visible.length === 1 ? 'capability' : 'capabilities'}
          </p>
        </div>

        <div
          key={filter}
          className="feature-grid mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {visible.map((feature, index) => {
            const FeatureIcon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index * 55}>
                <article
                  className="card card-hover feature-card group flex h-full flex-col p-6"
                  style={{ '--feature-accent': feature.accent }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`icon-badge ${feature.tone}`}>
                      <FeatureIcon className="h-5 w-5" />
                    </span>
                    <StatusPill tone={feature.pillTone}>
                      {feature.label}
                    </StatusPill>
                  </div>

                  <h3 className="mt-5 text-[1.05rem] font-bold leading-snug tracking-[-0.015em] text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>

                  <div className="mt-auto flex items-center gap-2 border-t border-hairline pt-4">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: feature.accent }}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-bold uppercase tracking-[0.11em] text-hint">
                      {feature.meta}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 rounded-[20px] border border-hairline bg-surface px-4 py-3.5">
          <span className="mr-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
            Also included
          </span>
          {alsoIncluded.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-variant/60 px-2.5 py-1 text-[11px] font-semibold text-muted"
            >
              <CheckIcon className="h-3 w-3 text-success" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
