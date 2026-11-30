import { useEffect, useState } from 'react';
import { APK_DOWNLOAD_URL, SUBSCRIBE_URL } from '../constants';
import Logo from './Logo';
import {
  AccessibilityIcon,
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

const sectionIds = links.map((link) => link.href.slice(1));

export default function Navbar({
  hasPromo,
  theme,
  onToggleTheme,
  highContrast,
  onToggleHighContrast,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const isDark = theme === 'dark';

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const threshold = hasPromo ? 44 : 8;
      setScrolled(window.scrollY > threshold);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [hasPromo]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: [0, 0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`remed-nav ${scrolled ? 'is-scrolled' : ''} ${
          hasPromo ? 'has-promo' : ''
        }`}
      >
        <div className="remed-nav-block remed-nav-left">
          <a
            href="#top"
            className="remed-nav-logo group rounded-full p-0.5 transition-transform duration-300 hover:scale-[1.02]"
            aria-label="REMED home"
          >
            <Logo markClassName="h-8 w-8" />
          </a>

          <nav aria-label="Primary navigation" className="remed-nav-links">
            {links.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`remed-nav-link ${
                    isActive ? 'bg-surface-variant font-semibold text-ink' : ''
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-primary'
                        : 'w-0 bg-transparent group-hover:w-1.5 group-hover:bg-outline'
                    }`}
                    aria-hidden="true"
                  />
                  {link.label}
                </a>
              );
            })}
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
            aria-label="Download REMED APK"
          >
            <DownloadIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Download APK</span>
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
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="fixed inset-0 z-40 cursor-default bg-ink/25 backdrop-blur-[2px] lg:hidden"
          />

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
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    active === link.href
                      ? 'bg-surface-variant text-ink'
                      : 'text-muted hover:bg-surface-variant hover:text-ink'
                  }`}
                >
                  {link.label}
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active === link.href ? 'bg-primary' : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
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
        </>
      ) : null}
    </>
  );
}
