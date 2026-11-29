import { APK_DOWNLOAD_URL, BYTEME_ORG_URL, GITHUB_URL } from '../constants';
import Logo from './Logo';
import StatusPill from './StatusPill';
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  GithubIcon,
} from './icons';

const CURRENT_YEAR = new Date().getFullYear();

const productLinks = [
  { href: '#why', label: 'Why REMED' },
  { href: '#safety', label: 'Clinical safety' },
  { href: '#features', label: 'Capabilities' },
  { href: '#moments', label: 'App tour' },
  { href: '#insights', label: 'Adherence' },
];

const resourceLinks = [
  { href: APK_DOWNLOAD_URL, label: 'Download APK', external: true },
  { href: '#faq', label: 'FAQ' },
  { href: APK_DOWNLOAD_URL, label: 'Latest release', external: true },
  { href: GITHUB_URL, label: 'GitHub repository', external: true },
  { href: BYTEME_ORG_URL, label: 'ByteMe Team', external: true },
];

function FooterLink({ href, label, external = false }) {
  return (
    <a
      href={href}
      {...(external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : undefined)}
      className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-primary"
    >
      {label}
      {external ? (
        <ArrowUpRightIcon className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100" />
      ) : null}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-surface">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
        aria-hidden="true"
      />
      <div className="container-page py-12 sm:py-14">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <a href="#top" className="inline-flex" aria-label="REMED home">
              <Logo
                markClassName="h-10 w-10"
                showTagline
                className="items-start"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Offline-first medication management and drug-safety support for
              the phones patients actually carry.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusPill tone="neutral">Android 8.0+</StatusPill>
              <StatusPill tone="teal">Offline-first</StatusPill>
            </div>
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm mt-5"
            >
              <DownloadIcon className="h-4 w-4" />
              Download APK
            </a>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-hint">
              Product
            </p>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-hint">
              Resources
            </p>
            <ul className="mt-4 space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <div className="card-inset p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-primary-container text-primary">
                <GithubIcon className="h-4 w-4" />
              </span>
              <p className="mt-3 text-sm font-bold text-ink">
                Built by ByteMe Team
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                An offline-first thesis project focused on medication adherence
                in low-connectivity settings.
              </p>
              <a
                href={BYTEME_ORG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                Visit the organization
                <ArrowUpRightIcon className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-[18px] border border-hairline bg-surface-variant px-4 py-3.5">
          <p className="text-[11px] leading-relaxed text-muted">
            <strong className="font-bold text-ink">Medical disclaimer:</strong>{' '}
            REMED is not a medical device and is not a substitute for
            professional medical advice, diagnosis, or treatment. Safety results
            are advisory warnings only. Always consult a qualified healthcare
            professional about your medications.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-hint">
            &copy; {CURRENT_YEAR} ByteMe Team. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-primary"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-primary"
            >
              Back to top
              <ArrowDownIcon className="h-3.5 w-3.5 rotate-180" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
