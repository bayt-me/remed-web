import { LogoMark } from './Logo';
import {
  AssistantIcon,
  BellIcon,
  CheckIcon,
  LogsIcon,
  MedsIcon,
  ProfileIcon,
  SunIcon,
} from './icons';
import { PulseDot } from './StatusPill';

const week = [
  { label: 'S', status: 'taken' },
  { label: 'M', status: 'taken' },
  { label: 'T', status: 'taken' },
  { label: 'W', status: 'taken' },
  { label: 'T', status: 'partial' },
  { label: 'F', status: 'taken' },
  { label: 'S', status: 'today' },
];

const doses = [
  {
    name: 'Metformin',
    dose: '500 mg',
    time: '8:00 AM',
    note: 'With breakfast',
    tone: 'bg-[#D8F0FA] text-[#00668B]',
    status: 'Taken',
    statusClass: 'pill-success',
    statusIcon: <CheckIcon className="h-2.5 w-2.5" />,
  },
  {
    name: 'Amoxicillin',
    dose: '500 mg',
    time: '8:00 PM',
    note: 'With food',
    tone: 'bg-[#DCFCE7] text-[#15803D]',
    status: 'Due now',
    statusClass: 'pill-warning',
    pulse: true,
  },
  {
    name: 'Atorvastatin',
    dose: '20 mg',
    time: '10:00 PM',
    note: 'Before bed',
    tone: 'bg-[#E0E7FF] text-[#4338CA]',
    status: 'Upcoming',
    statusClass: 'pill-neutral',
  },
];

const navItems = [
  { label: 'Today', icon: SunIcon, active: true },
  { label: 'Meds', icon: MedsIcon },
  { label: 'Logs', icon: LogsIcon },
  { label: 'Ask', icon: AssistantIcon },
  { label: 'Profile', icon: ProfileIcon },
];

function AppAdherenceRing({ value = 92, size = 96, stroke = 9 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.22)"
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
      <span className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold text-white">
        {value}%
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
    <span className="flex flex-col items-center gap-1">
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full ${
          isToday ? 'border border-white/75' : ''
        }`}
      >
        <span
          className="block rounded-full"
          style={{
            width: day.status === 'empty' ? 5 : 7,
            height: day.status === 'empty' ? 5 : 7,
            backgroundColor: color,
          }}
        />
      </span>
      <span
        className={`text-[11px] font-semibold ${
          isToday ? 'text-white' : 'text-white/70'
        }`}
      >
        {day.label}
      </span>
    </span>
  );
}

function PhoneStatusBar() {
  return (
    <div className="relative flex h-10 items-center justify-between px-5 pt-1 text-[#0F172A]">
      <span className="text-xs font-bold">9:41</span>
      <span className="absolute left-1/2 top-1.5 h-[26px] w-[110px] -translate-x-1/2 rounded-full bg-[#0B1418]" />
      <span className="flex items-center gap-1" aria-hidden="true">
        <svg viewBox="0 0 16 12" className="h-3.5 w-4 fill-current">
          <rect x="0" y="7" width="2.5" height="5" rx="0.6" />
          <rect x="4" y="5" width="2.5" height="7" rx="0.6" />
          <rect x="8" y="2.5" width="2.5" height="9.5" rx="0.6" />
          <rect x="12" y="0" width="2.5" height="12" rx="0.6" opacity="0.35" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-3.5 w-4 fill-current">
          <path d="M8 10.8a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Zm3.2-3.5a4.6 4.6 0 0 0-6.4 0l-1.1-1.1a6.2 6.2 0 0 1 8.6 0l-1.1 1.1Zm2.3-2.3a7.9 7.9 0 0 0-11 0L1.4 4a9.5 9.5 0 0 1 13.2 0l-1.1 1.1Z" />
        </svg>
        <span className="ml-0.5 flex h-3.5 w-4 items-center rounded-[2px] border border-current p-[1px]">
          <span className="h-full w-2.5 rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  );
}

export default function PhonePreview() {
  return (
    <div
      className="relative mx-auto w-full max-w-[360px] sm:max-w-[380px] lg:max-w-[400px] [zoom:0.75]"
      style={{ zoom: 0.75 }}
      role="img"
      aria-label="Preview of the REMED Android app showing 7-day adherence, the next dose, and today's medication list."
    >
      <div className="relative rounded-[50px] bg-[#0B1418] p-[10px] shadow-phone ring-1 ring-black/25">
        <div className="relative overflow-hidden rounded-[38px] bg-[#F7F9FB]">
          <div aria-hidden="true">
            <PhoneStatusBar />

            <div className="px-3.5 pb-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <LogoMark className="h-10 w-10" />
                  <div>
                    <p className="text-sm font-extrabold tracking-[0.08em] text-[#0F172A]">
                      REMED
                    </p>
                    <p className="text-xs font-medium text-[#475569]">
                      Good evening, Maria
                    </p>
                  </div>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#00587A,#0B8FAC)] text-xs font-bold text-white ring-2 ring-white">
                  MS
                </span>
              </div>

              <div className="relative mt-3 overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#004A69_0%,#00668B_52%,#0883A6_100%)] p-3 text-white shadow-[0_8px_20px_-8px_rgba(0,53,73,0.55)]">
                <div
                  className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-12 -left-8 h-24 w-24 rounded-full bg-[#6EE7B7]/10"
                  aria-hidden="true"
                />

                <div className="relative flex items-center gap-3">
                  <AppAdherenceRing size={88} />
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-bold">7-Day Adherence</p>
                    <p className="mt-1 text-xs text-white/80">
                      13 of 14 doses taken
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="glass-badge px-2 py-1 text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#6EE7B7]" />
                        14d streak
                      </span>
                      <span className="glass-badge px-2 py-1 text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" />
                        0 missed
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative my-3 h-px bg-white/15" />

                <div className="relative flex items-center justify-between px-1">
                  {week.map((day, index) => (
                    <WeekDot key={`${day.label}-${index}`} day={day} />
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-[15px] border border-[#D8F0FA] bg-[#EAF7FC] p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#00668B] text-white">
                  <BellIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#00668B]">
                    Next dose · evening
                  </p>
                  <p className="truncate text-sm font-bold text-[#0F172A]">
                    Amoxicillin 500 mg
                  </p>
                </div>
                <span className="pill pill-info px-2 py-1 text-[11px]">
                  <PulseDot />
                  8:00 PM
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <p className="text-base font-extrabold text-[#0F172A]">
                  Today&apos;s Doses
                </p>
                <p className="text-xs font-bold text-[#00668B]">2/4 done</p>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#EEF3F7]">
                <div className="h-full w-1/2 rounded-full bg-[linear-gradient(90deg,#00668B,#15803D)]" />
              </div>

              <div className="mt-2 space-y-1.5">
                {doses.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 rounded-[13px] border border-[#E2E8F0] bg-white px-3 py-1.5"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] ${item.tone}`}
                    >
                      <MedsIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#0F172A]">
                        {item.name}{' '}
                        <span className="font-medium text-[#475569]">
                          {item.dose}
                        </span>
                      </p>
                      <p className="text-xs text-[#94A3B8]">
                        {item.time} · {item.note}
                      </p>
                    </div>
                    <span
                      className={`pill shrink-0 px-2 py-1 text-[11px] ${item.statusClass}`}
                    >
                      {item.pulse ? <PulseDot /> : item.statusIcon}
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 border-t border-[#E2E8F0] bg-white px-4 py-2">
              <div className="flex items-center justify-between gap-1 rounded-full border border-[#E2E8F0] bg-white p-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                {navItems.map((item) => {
                  const NavIcon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className={`flex flex-1 flex-col items-center gap-1 rounded-full py-1.5 ${
                        item.active
                          ? 'bg-[#D8F0FA] text-[#003549]'
                          : 'text-[#94A3B8]'
                      }`}
                    >
                      <NavIcon className="h-5 w-5" />
                      <span
                        className={`text-[11px] ${
                          item.active ? 'font-bold' : 'font-medium'
                        }`}
                      >
                        {item.label}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
