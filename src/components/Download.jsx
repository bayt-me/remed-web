import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { APK_DOWNLOAD_URL } from '../constants';

export default function Download() {
  return (
    <section
      id="download"
      className="relative py-20 sm:py-28 px-4 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto text-center">
        <Text type="body" className="text-sm font-semibold text-blue-300 uppercase tracking-widest mb-3">
          Get Started
        </Text>
        <Heading level={2} className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Download REMED for Android
        </Heading>
        <Text type="body" className="text-blue-200/80 text-lg mb-12 max-w-lg mx-auto">
          Built for the phones your patients actually carry.
          Works the moment you install it. No account required.
        </Text>

        {/* Download card */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-8 bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl p-8 sm:p-10">
          {/* QR */}
          <div className="flex flex-col items-center gap-3">
            <div className="bg-white p-3 rounded-2xl">
              <QRCodeSVG
                value={APK_DOWNLOAD_URL}
                size={140}
                bgColor="#ffffff"
                fgColor="#0f172a"
                level="M"
              />
            </div>
            <Text type="body" className="text-blue-300/70 text-xs font-medium">
              Scan with phone camera
            </Text>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-40 bg-white/15" />
          <div className="sm:hidden h-px w-40 bg-white/15" />

          {/* Button + info */}
          <div className="flex flex-col items-center sm:items-start gap-4">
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
            <ul className="text-sm text-blue-200/70 space-y-1 text-left">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Android 8.0+
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                No sign-up needed
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Works immediately offline
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
