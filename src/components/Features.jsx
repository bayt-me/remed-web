import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';

const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 12l-2 2m0 0l-2-2m2 2V8" />
      </svg>
    ),
    title: 'Works Offline',
    description:
      'Reminders, dose logging, drug safety checks, and your AI assistant all run without internet. Your health data stays on your device.',
    color: 'blue',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
      </svg>
    ),
    title: 'Multi-Sensory Alarms',
    description:
      'Full-screen lockscreen alerts with loud audio, haptic vibration, and LED flash that cut through sleep and noise. Powered by Android exact alarms.',
    color: 'amber',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Drug Safety Checker',
    description:
      'Checks against 10,000+ Philippine FDA formulations and 130,000+ drug interaction pairs. Get instant warnings before you take a dose.',
    color: 'emerald',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
      </svg>
    ),
    title: 'Camera OCR',
    description:
      'Point your phone camera at any prescription label. ML Kit reads printed text instantly; cloud AI decodes doctor handwriting with FDA fuzzy matching.',
    color: 'violet',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
      </svg>
    ),
    title: 'Voice Fallback',
    description:
      'Speak your medications instead of typing. Bilingual speech-to-text works offline using on-device Whisper, perfect for low-literacy or elderly users.',
    color: 'rose',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V19.5a2.625 2.625 0 002.625 2.625h6.75a2.625 2.625 0 002.625-2.625V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.8 0c-.065.21-.1.433-.1.664" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5h.008v.008H6.75V7.5zm0 3h.008v.008H6.75V10.5zm0 3h.008v.008H6.75V13.5zm3 0h.008v.008H9.75V13.5zm3 0h.008v.008h-.008V13.5z" />
      </svg>
    ),
    title: 'Condition Specialization',
    description:
      'Tailored monitoring for TB (DOTS streak tracking), Diabetes (glucose context), and Pregnancy (BP alerts). Clinical tags sync to your care team.',
    color: 'cyan',
  },
];

const colorMap = {
  blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100',
  amber: 'bg-amber-50 text-amber-600 group-hover:bg-amber-100',
  emerald: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100',
  violet: 'bg-violet-50 text-violet-600 group-hover:bg-violet-100',
  rose: 'bg-rose-50 text-rose-600 group-hover:bg-rose-100',
  cyan: 'bg-cyan-50 text-cyan-600 group-hover:bg-cyan-100',
};

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 px-4 bg-surface-secondary">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <Text type="body" className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Feature Walkthrough
          </Text>
          <Heading level={2} className="text-3xl sm:text-4xl font-bold text-on-surface mb-4">
            Built for Real-World Healthcare
          </Heading>
          <Text type="body" color="secondary" className="max-w-xl mx-auto text-lg">
            Every feature is designed around poor connectivity, cheap hardware, and patients
            who need simplicity above all else.
          </Text>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group bg-surface rounded-2xl p-6 shadow-sm border border-border hover:shadow-md hover:border-border-hover transition-all duration-200"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-colors ${colorMap[feature.color]}`}
              >
                {feature.icon}
              </div>
              <Heading level={3} className="text-lg font-semibold text-on-surface mb-2">
                {feature.title}
              </Heading>
              <Text type="body" color="secondary" className="text-sm leading-relaxed">
                {feature.description}
              </Text>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
