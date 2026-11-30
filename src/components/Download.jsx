import { APK_DOWNLOAD_URL, GITHUB_URL } from '../constants';
import { LogoMark } from './Logo';
import QrInstallCard from './QrInstallCard';
import StatusPill from './StatusPill';
import {
  ArrowUpRightIcon,
  CheckIcon,
  DownloadIcon,
  GithubIcon,
  ShieldIcon,
} from './icons';

const requirements = [
  'Android 8.0 or newer',
  'Latest signed APK from GitHub Releases',
  'Core reminders and safety checks work offline',
];

const steps = [
  {
    title: 'Download the APK',
    detail: 'Grab the latest release build directly from GitHub.',
  },
  {
    title: 'Allow the install',
    detail: 'Approve installs from your browser when Android asks.',
  },
  {
    title: 'Add a medication',
    detail: 'Scan a label or enter it manually, then confirm the schedule.',
  },
];

export default function Download() {
  return (
    <section id="download" className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[32px] bg-hero p-6 text-white shadow-phone ring-1 ring-white/10 sm:p-9 lg:p-12">
          <div
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-mint/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '42px 42px',
              maskImage:
                'radial-gradient(ellipse 70% 60% at 20% 20%, black, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 60% at 20% 20%, black, transparent 75%)',
            }}
            aria-hidden="true"
          />
          <LogoMark
            className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 opacity-[0.07]"
            decorative
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14">
            <div>
              <StatusPill
                onDark
                pulse
                icon={<DownloadIcon className="h-3.5 w-3.5" />}
              >
                Android APK · Latest release
              </StatusPill>

              <h2 className="mt-5 text-[clamp(2rem,3.4vw+0.7rem,3.15rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
                Put REMED on the phone
                <br />
                <span className="font-display text-[1.06em] font-normal italic tracking-[-0.02em]">
                  you already carry.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                REMED is distributed as a signed Android APK through GitHub
                Releases. Install the latest build, add your first medication,
                and the core reminder and safety experience works offline from
                there.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={APK_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-white btn-lg"
                >
                  <DownloadIcon className="h-[18px] w-[18px]" />
                  Download APK
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass btn-lg"
                >
                  <GithubIcon className="h-[18px] w-[18px]" />
                  View on GitHub
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {requirements.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-start gap-2 text-xs font-semibold text-white/75"
                  >
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 grid gap-2 sm:grid-cols-3">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-[16px] border border-white/15 bg-white/[0.07] p-3 backdrop-blur"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[9px] font-extrabold text-white">
                      {index + 1}
                    </span>
                    <p className="mt-2 text-[11px] font-bold leading-snug text-white">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-white/60">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="download-install-card relative mx-auto w-full max-w-[320px]">
              <div className="rounded-[28px] border border-white/20 bg-white/10 p-4 backdrop-blur">
                <div className="rounded-[22px] bg-white p-4 text-center">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#00668B]">
                    Scan to install
                  </p>
                  <div className="mt-3 flex justify-center">
                    <QrInstallCard size={168} caption={null} />
                  </div>
                  <p className="mt-3 text-[11px] font-semibold text-muted">
                    Points to the latest GitHub release
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2 border-t border-hairline pt-3">
                    <span className="pill pill-teal">Android 8.0+</span>
                    <span className="pill pill-neutral">APK</span>
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-[14px] border border-white/15 bg-white/[0.07] p-3">
                  <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  <p className="text-[10px] leading-relaxed text-white/70">
                    <strong className="font-bold text-white">
                      Verify before installing.
                    </strong>{' '}
                    Only install builds from the official repository.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
