import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import StatusPill from './StatusPill';
import {
  CalendarIcon,
  CheckIcon,
  FileTextIcon,
  HeartPulseIcon,
  ShieldIcon,
} from './icons';

const week = [
  { label: 'M', status: 'taken' },
  { label: 'T', status: 'taken' },
  { label: 'W', status: 'taken' },
  { label: 'T', status: 'partial' },
  { label: 'F', status: 'taken' },
  { label: 'S', status: 'taken' },
  { label: 'S', status: 'today' },
];

const adherenceDays = [
  'taken',
  'taken',
  'taken',
  'taken',
  'partial',
  'taken',
  'taken',
  'taken',
  'taken',
  'taken',
  'missed',
  'taken',
  'taken',
  'taken',
  'taken',
  'partial',
  'taken',
  'taken',
  'taken',
  'taken',
  'taken',
  'taken',
  'taken',
  'taken',
  'taken',
  'future',
  'future',
  'future',
];

const cellClass = {
  taken: 'bg-success-container',
  partial: 'bg-warning-container',
  missed: 'bg-danger-container',
  future: 'bg-surface-variant border border-hairline',
};

const points = [
  {
    icon: HeartPulseIcon,
    title: 'A ring you can read at a glance',
    detail:
      'Weekly adherence, current streak, and missed doses appear together on the Today screen.',
  },
  {
    icon: CalendarIcon,
    title: 'Dose-level history',
    detail:
      'Every taken, skipped, and missed entry is kept locally and shown on a simple calendar.',
  },
  {
    icon: FileTextIcon,
    title: 'Summaries for your clinician',
    detail:
      'Deterministic 14- and 30-day reports turn raw logs into talking points for a check-up.',
  },
  {
    icon: ShieldIcon,
    title: 'Patterns, never pressure',
    detail:
      'Missed-dose patterns are surfaced gently, with double-dosing guards before a catch-up dose.',
  },
];

function AdherenceRing({ value = 92, size = 156, stroke = 13 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${value} percent seven-day adherence`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#6EE7B7"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="ring-progress"
          style={{ '--ring-circumference': circumference }}
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="text-[2rem] font-extrabold leading-none tracking-[-0.05em]">
          {value}%
        </span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/65">
          7-day
        </span>
      </span>
    </div>
  );
}

function WeekDot({ day }) {
  const isToday = day.status === 'today';
  const color =
    day.status === 'taken' || isToday
      ? '#6EE7B7'
      : day.status === 'partial'
        ? '#FDE68A'
        : 'rgba(255,255,255,0.24)';

  return (
    <span className="flex flex-col items-center gap-1.5">
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full ${
          isToday ? 'border border-white/80' : ''
        }`}
      >
        <span
          className="block rounded-full"
          style={{ width: 7, height: 7, backgroundColor: color }}
        />
      </span>
      <span
        className={`text-[8px] font-bold ${
          isToday ? 'text-white' : 'text-white/65'
        }`}
      >
        {day.label}
      </span>
    </span>
  );
}

export default function Insights() {
  return (
    <section id="insights" className="section relative overflow-hidden">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Adherence & insights"
              title="Progress you can understand in five seconds."
              lead="No dashboards full of noise. REMED shows the week, the streak, and the next dose — then keeps the detail available when you need it."
            />

            <ul className="mt-7 space-y-4">
              {points.map((point) => {
                const PointIcon = point.icon;
                return (
                  <li key={point.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-primary-container text-primary">
                      <PointIcon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-ink">
                        {point.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        {point.detail}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 border-l-2 border-primary pl-4 text-sm font-semibold italic leading-relaxed text-muted">
              “Adherence is a pattern, not a perfect score.”
            </p>
          </div>

          <Reveal delay={80}>
            <div className="relative">
              <div
                className="decorative-glow pointer-events-none absolute -left-10 top-10 h-48 w-48 rounded-full opacity-50 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, color-mix(in srgb, var(--remed-mint) 20%, transparent) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[28px] bg-hero p-5 text-white shadow-phone sm:p-6">
                <div
                  className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-white/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-mint/10"
                  aria-hidden="true"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/60">
                      This week
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold tracking-[-0.02em]">
                      7-Day Adherence
                    </h3>
                  </div>
                  <StatusPill onDark pulse>
                    14-day streak
                  </StatusPill>
                </div>

                <div className="relative mt-5 flex items-center gap-5">
                  <AdherenceRing />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">13 of 14 doses taken</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/70">
                      One partial day. No missed doses this week.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="glass-badge">
                        <CheckIcon className="h-3 w-3 text-mint" />
                        26 logged
                      </span>
                      <span className="glass-badge">
                        <HeartPulseIcon className="h-3 w-3 text-mint" />
                        2 missed
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative my-4 h-px bg-white/15" />

                <div
                  className="relative flex items-center justify-between px-1"
                  aria-hidden="true"
                >
                  {week.map((day, index) => (
                    <WeekDot key={`${day.label}-${index}`} day={day} />
                  ))}
                </div>
              </div>

              <div className="card relative mt-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
                      Last 28 days
                    </p>
                    <p className="mt-1 text-sm font-bold text-ink">
                      92% adherence
                    </p>
                  </div>
                </div>

                <div
                  className="mt-4 grid grid-cols-7 gap-1.5"
                  role="img"
                  aria-label="A 28-day adherence grid showing mostly taken doses, two partial days, one missed day, and three upcoming days."
                >
                  {adherenceDays.map((status, index) => (
                    <span
                      key={`${status}-${index}`}
                      className={`aspect-square rounded-[6px] transition-transform duration-200 hover:scale-110 ${cellClass[status]}`}
                      title={`Day ${index + 1}: ${status}`}
                    />
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {[
                    ['Taken', 'bg-success'],
                    ['Partial', 'bg-warning'],
                    ['Missed', 'bg-danger'],
                    ['Upcoming', 'bg-surface-variant border border-hairline'],
                  ].map(([label, color]) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-muted"
                    >
                      <span className={`h-2 w-2 rounded-full ${color}`} />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-hairline pt-3">
                  <div>
                    <p className="text-lg font-extrabold tracking-[-0.03em] text-ink">
                      14
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-hint">
                      Day streak
                    </p>
                  </div>
                  <div>
                    <p className="text-lg font-extrabold tracking-[-0.03em] text-ink">
                      26
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-hint">
                      Doses logged
                    </p>
                  </div>
                  <div>
                    <p className="text-lg font-extrabold tracking-[-0.03em] text-ink">
                      2
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-hint">
                      Missed
                    </p>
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
