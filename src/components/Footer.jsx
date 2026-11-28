import { Text } from '@astryxdesign/core/Text';
import { GITHUB_URL, BYTEME_ORG_URL } from '../constants';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 00.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-2.47 2.47a2.25 2.25 0 01-1.591.659H9.061a2.25 2.25 0 01-1.591-.659L5 14.5m14 0V5.846a3 3 0 00-.879-2.121l-.22-.22A3 3 0 0015.846 3H8.154a3 3 0 00-2.121.879l-.22.22A3 3 0 005 5.846V14.5" />
            </svg>
            <Text type="body" className="text-lg font-bold text-white tracking-tight">REMED</Text>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#download" className="hover:text-white transition-colors">
              Download
            </a>
            <a
              href={BYTEME_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              ByteMe Team
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-slate-800 pt-6">
          <Text type="body" className="text-xs text-slate-500 text-center leading-relaxed max-w-2xl mx-auto mb-4">
            <strong className="text-slate-400">Medical Disclaimer:</strong> REMED is not a medical device
            and is not a substitute for professional medical advice, diagnosis, or treatment.
            Safety results are advisory warnings only.
          </Text>
          <Text type="body" className="text-xs text-slate-600 text-center">
            &copy; {currentYear}{' '}
            <a
              href={BYTEME_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors underline underline-offset-2"
            >
              ByteMe Team
            </a>
            . All rights reserved.
          </Text>
        </div>
      </div>
    </footer>
  );
}
