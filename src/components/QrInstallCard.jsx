import { QRCodeSVG } from 'qrcode.react';
import { APK_DOWNLOAD_URL } from '../constants';

export default function QrInstallCard({
  size = 148,
  caption = 'Scan with your Android camera',
  onDark = false,
}) {
  return (
    <div className="inline-flex flex-col items-center gap-3">
      <div className="relative rounded-[20px] border border-white/50 bg-white p-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-[1.03]">
        <span
          className="pointer-events-none absolute left-1.5 top-1.5 h-4 w-4 rounded-tl-md border-l-2 border-t-2 border-[#00668B]/40"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-1.5 top-1.5 h-4 w-4 rounded-tr-md border-r-2 border-t-2 border-[#00668B]/40"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-1.5 left-1.5 h-4 w-4 rounded-bl-md border-b-2 border-l-2 border-[#00668B]/40"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-1.5 right-1.5 h-4 w-4 rounded-br-md border-b-2 border-r-2 border-[#00668B]/40"
          aria-hidden="true"
        />
        <QRCodeSVG
          value={APK_DOWNLOAD_URL}
          size={size}
          bgColor="#ffffff"
          fgColor="#003549"
          level="M"
          title="QR code to download the REMED APK"
        />
      </div>
      {caption ? (
        <p
          className={`text-center text-[11px] font-semibold ${
            onDark ? 'text-white/70' : 'text-muted'
          }`}
        >
          {caption}
        </p>
      ) : null}
    </div>
  );
}
