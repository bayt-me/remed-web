import { Suspense, lazy, useEffect, useState } from 'react';
import PromoBar from './components/PromoBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Why from './components/Why';
import Safety from './components/Safety';
import {
  DownloadSkeleton,
  FaqSkeleton,
  FeaturesSkeleton,
  FooterSkeleton,
  InsightsSkeleton,
  ShowcaseSkeleton,
} from './components/SectionSkeleton';

const Features = lazy(() => import('./components/Features'));
const AppMoments = lazy(() => import('./components/AppMoments'));
const Insights = lazy(() => import('./components/Insights'));
const Download = lazy(() => import('./components/Download'));
const Faq = lazy(() => import('./components/Faq'));
const Footer = lazy(() => import('./components/Footer'));

function getStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  const stored = getStoredValue('remed-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function getInitialHighContrast() {
  if (typeof window === 'undefined') return false;
  return getStoredValue('remed-contrast') === 'true';
}

function getInitialPromoVisibility() {
  if (typeof window === 'undefined') return true;
  return getStoredValue('remed-promo-dismissed') !== 'true';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [highContrast, setHighContrast] = useState(getInitialHighContrast);
  const [promoOpen, setPromoOpen] = useState(getInitialPromoVisibility);

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';

    root.classList.toggle('dark', isDark);
    root.classList.toggle('high-contrast', highContrast);
    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    try {
      window.localStorage.setItem('remed-theme', theme);
      window.localStorage.setItem('remed-contrast', String(highContrast));
    } catch {
      /* Storage can be unavailable in private modes. */
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        'content',
        isDark ? '#071116' : highContrast ? '#003F5C' : '#F7F9FB',
      );
    }
  }, [theme, highContrast]);

  const toggleTheme = () => {
    setTheme((previous) => (previous === 'dark' ? 'light' : 'dark'));
  };

  const toggleHighContrast = () => {
    setHighContrast((previous) => !previous);
  };

  const dismissPromo = () => {
    setPromoOpen(false);
    try {
      window.localStorage.setItem('remed-promo-dismissed', 'true');
    } catch {
      /* Storage can be unavailable in private modes. */
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary focus:shadow-dock"
      >
        Skip to content
      </a>

      {promoOpen ? <PromoBar onDismiss={dismissPromo} /> : null}

      <Navbar
        hasPromo={promoOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        highContrast={highContrast}
        onToggleHighContrast={toggleHighContrast}
      />

      <main id="main">
        <Hero />
        <Why />
        <Safety />

        <Suspense fallback={<FeaturesSkeleton />}>
          <Features />
        </Suspense>

        <Suspense fallback={<ShowcaseSkeleton />}>
          <AppMoments />
        </Suspense>

        <Suspense fallback={<InsightsSkeleton />}>
          <Insights />
        </Suspense>

        <Suspense fallback={<DownloadSkeleton />}>
          <Download />
        </Suspense>

        <Suspense fallback={<FaqSkeleton />}>
          <Faq />
        </Suspense>
      </main>

      <Suspense fallback={<FooterSkeleton />}>
        <Footer />
      </Suspense>
    </div>
  );
}
