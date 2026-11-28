import { useState } from 'react';
import { APK_DOWNLOAD_URL } from '../constants';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-2xl" role="img" aria-label="pill">💊</span>
            <span className="text-xl font-bold text-slate-900 tracking-tight">REMED</span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#download" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              Download
            </a>
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm"
            >
              Download APK
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <div className="md:hidden py-4 border-t border-slate-100 space-y-2">
            <a href="#features" onClick={() => setMenuOpen(false)} className="block py-2 text-slate-600 hover:text-slate-900 text-sm font-medium">
              Features
            </a>
            <a href="#download" onClick={() => setMenuOpen(false)} className="block py-2 text-slate-600 hover:text-slate-900 text-sm font-medium">
              Download
            </a>
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-2 bg-emerald-600 text-white text-center px-5 py-2.5 rounded-lg text-sm font-semibold"
            >
              Download APK
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
