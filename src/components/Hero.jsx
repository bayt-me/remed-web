import { APK_DOWNLOAD_URL } from '../constants';
import PhonePreview from './PhonePreview';
import StatusPill from './StatusPill';
import {
  ArrowDownIcon,
  CheckIcon,
  CpuIcon,
  DownloadIcon,
  ShieldIcon,
} from './icons';

const trustItems = [
  'Android 8.0+',
  'Offline-first core',
  'Advisory safety only',
];

const stats = [
  {
    value: '10k+',
    label: 'PH FDA formulations',
    detail: 'Searchable on-device',
  },
  {
    value: '130k+',
    label: 'Interaction pairs',
    detail: 'DDInter safety data',
  },
  {
    value: '100%',
    label: 'Offline core',
    detail: 'No signal required',
  },
  {
    value: '3-tier',
    label: 'AI fallback',
    detail: 'Cloud → device → rules',
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-36"
    >
      <div className="absolute inset-0 -z-20 bg-hero-wash" aria-hidden="true" />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[46rem] bg-grid-lines opacity-70"
        aria-hidden="true"
      />
      <div
        className="decorative-glow animate-drift pointer-events-none absolute -right-40 -top-36 -z-10 h-[38rem] w-[38rem] rounded-full opacity-70 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 22%, transparent) 0%, transparent 68%)',
        }}
        aria-hidden="true"
      />
      <div
        className="decorative-glow pointer-events-none absolute -left-32 top-[26rem] -z-10 h-[26rem] w-[26rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--remed-mint) 18%, transparent) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-6 xl:gap-12">
          <div className="relative z-10">
            <div className="hero-enter" style={{ animationDelay: '0ms' }}>
              <StatusPill
                tone="teal"
                pulse
                icon={<CpuIcon className="h-3.5 w-3.5" />}
              >
                100% offline · On-device clinical engine
              </StatusPill>
            </div>

            <h1
              className="hero-enter mt-6 text-[clamp(2.85rem,4.5vw+0.5rem,4.6rem)] font-extrabold leading-[0.94] tracking-[-0.055em] text-ink"
              style={{ animationDelay: '70ms' }}
            >
              Never miss a dose.
              <br />
              <span className="text-gradient font-display text-[1.07em] font-normal italic tracking-[-0.025em]">
                Even offline.
              </span>
            </h1>

            <p
              className="hero-enter mt-6 max-w-xl text-[1.02rem] leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: '140ms' }}
            >
              REMED is a calm, offline-first medication companion for Android.
              Exact alarms, Philippine FDA drug checks, prescription scanning,
              and an on-device assistant — even when the signal drops.
            </p>

            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '210ms' }}
            >
              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                <DownloadIcon className="h-[18px] w-[18px]" />
                Download for Android
              </a>
              <a href="#moments" className="btn btn-secondary btn-lg">
                See the app tour
                <ArrowDownIcon className="h-4 w-4" />
              </a>
            </div>

            <ul
              className="hero-enter mt-6 flex flex-wrap gap-x-5 gap-y-2"
              style={{ animationDelay: '280ms' }}
            >
              {trustItems.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted"
                >
                  <CheckIcon className="h-3.5 w-3.5 text-success" />
                  {item}
                </li>
              ))}
            </ul>

            <div
              className="hero-enter mt-8 flex max-w-lg items-start gap-3 rounded-2xl border border-hairline bg-surface/85 p-3.5 shadow-card backdrop-blur"
              style={{ animationDelay: '340ms' }}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-container text-primary">
                <ShieldIcon className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-xs font-bold text-ink">
                  Advisory safety, never automatic changes.
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                  Every dose change and schedule edit needs your explicit
                  confirmation.
                </p>
              </div>
            </div>
          </div>

          <div
            className="hero-enter relative mx-auto w-full max-w-[26rem] lg:max-w-none"
            style={{ animationDelay: '180ms' }}
          >
            <div
              className="decorative-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 26%, transparent) 0%, transparent 68%)',
              }}
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 sm:h-[28rem] sm:w-[28rem]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/20 sm:h-[22rem] sm:w-[22rem]"
              aria-hidden="true"
            />

            <PhonePreview />

            <div className="animate-float pointer-events-none absolute -left-3 top-24 hidden items-center gap-2.5 rounded-2xl border border-hairline bg-surface/95 px-3 py-2.5 shadow-card backdrop-blur sm:flex lg:-left-7">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success-container text-success">
                <CheckIcon className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[11px] font-bold text-ink">
                  Dose logged
                </span>
                <span className="block text-[10px] text-muted">
                  +1 to a 14-day streak
                </span>
              </span>
            </div>

            <div
              className="animate-float-slow pointer-events-none absolute -right-3 bottom-28 hidden items-center gap-2.5 rounded-2xl border border-hairline bg-surface/95 px-3 py-2.5 shadow-card backdrop-blur sm:flex lg:-right-6"
              style={{ animationDelay: '1.2s' }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-primary">
                <ShieldIcon className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[11px] font-bold text-ink">
                  No interactions
                </span>
                <span className="block text-[10px] text-muted">
                  Checked on-device
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[26px] border border-hairline bg-hairline shadow-card lg:mt-16 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-cell bg-surface p-5 sm:p-6">
              <p className="text-[1.5rem] font-extrabold tracking-[-0.04em] text-ink">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
