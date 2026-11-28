import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Badge } from '@astryxdesign/core/Badge';
import { APK_DOWNLOAD_URL } from '../constants';

const highlights = [
  {
    label: 'Offline-First',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  {
    label: 'Smart Alarms',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
      </svg>
    ),
  },
  {
    label: 'Drug Safety',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
];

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
        <div className="inline-flex items-center gap-2 mb-8">
          <Badge variant="neutral" className="bg-white/10 backdrop-blur-sm border border-white/15 text-blue-200 px-4 py-1.5 rounded-full">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs sm:text-sm font-medium tracking-wide">
                Offline-First Medication Management
              </span>
            </span>
          </Badge>
        </div>

        {/* Headline */}
        <Heading level={1} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
          Never Miss a Dose.
          <br />
          <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
            Even Offline.
          </span>
        </Heading>

        {/* Subtitle */}
        <Text type="body" className="text-base sm:text-lg lg:text-xl text-blue-200/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          REMED keeps your medications on track with smart alarms, drug safety checks,
          and AI-powered features, all working without an internet connection.
        </Text>

        {/* Highlight pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {highlights.map(({ label, icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/15 text-blue-100 px-4 py-2 rounded-full text-sm font-medium"
            >
              {icon} {label}
            </span>
          ))}
        </div>

        {/* Download CTA + QR */}
        <div className="flex flex-col items-center gap-6">
          <Button
            variant="primary"
            as="a"
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-200 hover:scale-[1.03] shadow-xl shadow-emerald-500/20"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" />
            </svg>
            Download APK
          </Button>

          <div className="bg-white p-3 rounded-2xl shadow-lg shadow-black/10">
            <QRCodeSVG
              value={APK_DOWNLOAD_URL}
              size={112}
              bgColor="#ffffff"
              fgColor="#0f172a"
              level="M"
            />
          </div>
          <Text type="body" className="text-blue-300/80 text-sm">
            Scan QR code to download on your Android device
          </Text>
        </div>
      </div>
    </section>
  );
}
