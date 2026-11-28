import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Text } from '@astryxdesign/core/Text';
import { APK_DOWNLOAD_URL } from '../constants';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 00.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-2.47 2.47a2.25 2.25 0 01-1.591.659H9.061a2.25 2.25 0 01-1.591-.659L5 14.5m14 0V5.846a3 3 0 00-.879-2.121l-.22-.22A3 3 0 0015.846 3H8.154a3 3 0 00-2.121.879l-.22.22A3 3 0 005 5.846V14.5" />
            </svg>
            <Text type="body" className="text-xl font-bold text-on-surface tracking-tight">REMED</Text>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-on-surface-secondary hover:text-on-surface transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#download" className="text-on-surface-secondary hover:text-on-surface transition-colors text-sm font-medium">
              Download
            </a>
            <Button
              variant="primary"
              as="a"
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg text-sm"
            >
              Download APK
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-surface-hover transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-on-surface" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-border space-y-2">
            <a href="#features" onClick={() => setMenuOpen(false)} className="block py-2 text-on-surface-secondary hover:text-on-surface text-sm font-medium">
              Features
            </a>
            <a href="#download" onClick={() => setMenuOpen(false)} className="block py-2 text-on-surface-secondary hover:text-on-surface text-sm font-medium">
              Download
            </a>
            <Button
              variant="primary"
              as="a"
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-2 w-full text-center rounded-lg text-sm"
            >
              Download APK
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
