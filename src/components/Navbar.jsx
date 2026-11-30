import { useEffect, useState } from 'react';
import { APK_DOWNLOAD_URL, SUBSCRIBE_URL } from '../constants';
import Logo from './Logo';
import {
  AccessibilityIcon,
  ArrowRightIcon,
  BellIcon,
  CloseIcon,
  DownloadIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from './icons';

const links = [
  { href: '#why', label: 'Why REMED' },
  { href: '#safety', label: 'Safety' },
  { href: '#features', label: 'Capabilities' },
  { href: '#moments', label: 'App tour' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({
  hasPromo,
  theme,
  onToggleTheme,
  highContrast,
  onToggleHighContrast,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`remed-nav ${scrolled ? 'is-scrolled' : ''} ${
          hasPromo ? 'has-promo' : ''
        }`}
      >
        <div className="remed-nav-block remed-nav-left">
          <a href="#top" className="remed-nav-logo" aria-label="REMED home">
            <Logo markClassName="h-8 w-8" />
          </a>

          <nav aria-label="Primary navigation" className="remed-nav-links">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="remed-nav-link">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="remed-nav-block remed-nav-actions">
          <button
            type="button"
            onClick={onToggleTheme}
            className="remed-nav-icon"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <SunIcon className="h-[18px] w-[18px]" />
            ) : (
              <MoonIcon className="h-[18px] w-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleHighContrast}
            className={`remed-nav-icon remed-nav-contrast ${
              highContrast ? 'is-active' : ''
            }`}
            aria-label={
              highContrast
                ? 'Disable high contrast mode'
                : 'Enable high contrast mode'
            }
            aria-pressed={highContrast}
            title="High contrast"
          >
            <AccessibilityIcon className="h-[18px] w-[18px]" />
          </button>

          <a
            href={SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="remed-nav-login"
            aria-label="Subscribe to REMED release updates"
          >
            <BellIcon className="h-4 w-4" />
            Subscribe
          </a>

          <a
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="remed-nav-cta"
            aria-label="Sign up for REMED"
          >
            <ArrowRightIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Sign up</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="remed-nav-icon lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className={`remed-nav-mobile nav-shell lg:hidden ${
            hasPromo && !scrolled ? 'with-promo' : ''
          }`}
        >
          <div className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-muted transition-colors hover:bg-surface-variant hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="my-2 h-px bg-hairline" />

          <div className="grid gap-2 px-1 pb-1">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-muted hover:bg-surface-variant"
            >
              <span className="inline-flex items-center gap-2.5">
                {isDark ? (
                  <SunIcon className="h-4 w-4" />
                ) : (
                  <MoonIcon className="h-4 w-4" />
                )}
                Dark mode
              </span>
              <span className={`pill ${isDark ? 'pill-teal' : 'pill-neutral'}`}>
                {isDark ? 'On' : 'Off'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleHighContrast}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-muted hover:bg-surface-variant"
            >
              <span className="inline-flex items-center gap-2.5">
                <AccessibilityIcon className="h-4 w-4" />
                High contrast
              </span>
              <span
                className={`pill ${highContrast ? 'pill-teal' : 'pill-neutral'}`}
              >
                {highContrast ? 'On' : 'Off'}
              </span>
            </button>
          </div>

          <div className="mt-2 grid gap-2">
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="btn btn-primary w-full"
            >
              <DownloadIcon className="h-4 w-4" />
              Download APK
            </a>
            <a
              href={SUBSCRIBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="btn btn-secondary w-full"
              aria-label="Subscribe to REMED release updates"
            >
              <BellIcon className="h-4 w-4" />
              Subscribe
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
