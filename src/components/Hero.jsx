import { QRCodeSVG } from 'qrcode.react';
import { APK_DOWNLOAD_URL } from '../constants';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 pt-28 pb-20 sm:pt-32 sm:pb-28 px-4 overflow-hidden">
      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-blue-200 text-xs sm:text-sm font-medium tracking-wide">
            Offline-First Medication Management
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
          Never Miss a Dose.
          <br />
          <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
            Even Offline.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-blue-200/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          REMED keeps your medications on track with smart alarms, drug safety checks,
          and AI-powered features&mdash;all working without an internet connection.
        </p>

        {/* Highlight pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {[
            { label: 'Offline-First', icon: '📡' },
            { label: 'Smart Alarms', icon: '🔔' },
            { label: 'Drug Safety', icon: '🛡️' },
          ].map(({ label, icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/15 text-blue-100 px-4 py-2 rounded-full text-sm font-medium"
            >
              <span>{icon}</span> {label}
            </span>
          ))}
        </div>

        {/* Download CTA + QR */}
        <div className="flex flex-col items-center gap-6">
          <a
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-200 hover:scale-[1.03] shadow-xl shadow-emerald-500/20"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" />
            </svg>
            Download APK
          </a>

          <div className="bg-white p-3 rounded-2xl shadow-lg shadow-black/10">
            <QRCodeSVG
              value={APK_DOWNLOAD_URL}
              size={112}
              bgColor="#ffffff"
              fgColor="#0f172a"
              level="M"
            />
          </div>
          <p className="text-blue-300/80 text-sm">
            Scan QR code to download on your Android device
          </p>
        </div>
      </div>
    </section>
  );
}
