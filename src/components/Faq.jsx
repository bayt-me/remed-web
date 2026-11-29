import { GITHUB_URL } from '../constants';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import StatusPill from './StatusPill';
import { PlusIcon } from './icons';

const faqs = [
  {
    question: 'Does REMED work without an internet connection?',
    answer:
      'Yes. Reminders, dose logging, the offline drug reference, safety checks, adherence summaries, and the on-device assistant fallback are designed to work without a network. Features that need cloud AI, such as handwriting parsing, fail gracefully when connectivity is unavailable.',
  },
  {
    question: 'Is my health data sent to the cloud?',
    answer:
      'Health data stays on your device by default. Optional cloud AI requests carry de-identified clinical context only — names, emails, and phone numbers are scrubbed before dispatch. On-device OCR and the optional on-device language model keep processing local.',
  },
  {
    question: 'Where do the drug safety warnings come from?',
    answer:
      'REMED ships an offline reference built from Philippine FDA registered formulations and DDInter interaction pairs — 10,000+ formulations and 130,000+ interaction pairs. Warnings are ranked by clinical severity and are always advisory, never a diagnosis or prescription.',
  },
  {
    question: 'Can REMED change my dose or schedule automatically?',
    answer:
      'No. AI output is an uncommitted draft. Every dose change, schedule edit, and catch-up action requires your explicit confirmation. Missed-dose and double-dosing checks run before anything is logged.',
  },
  {
    question: 'Which Android phones are supported?',
    answer:
      'REMED targets Android 8.0 and newer and is built to stay usable on entry-level hardware. The optional on-device language model is gated by available memory, so the core experience never depends on a high-end phone.',
  },
  {
    question: 'Is REMED a medical device?',
    answer:
      'No. REMED is not a medical device and is not a substitute for professional medical advice, diagnosis, or treatment. It helps you remember doses and surfaces safety information, but your clinician remains the decision-maker.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section border-t border-hairline bg-surface">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title="Clear answers before you install."
              lead="What REMED does, what stays on your phone, and where the safety data comes from."
            />

            <div className="mt-6 flex flex-wrap gap-2">
              <StatusPill tone="teal">Offline-first</StatusPill>
              <StatusPill tone="success">Advisory only</StatusPill>
              <StatusPill tone="info">No auto-changes</StatusPill>
            </div>

            <div className="card-inset mt-7 p-4">
              <p className="text-xs leading-relaxed text-muted">
                Still unsure? Read the{' '}
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary"
                >
                  project documentation
                </a>{' '}
                for the full architecture, safety rules, and privacy notes.
              </p>
            </div>
          </div>

          <Reveal delay={80}>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="faq-item card group overflow-hidden"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left">
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span className="hidden text-[10px] font-extrabold tracking-[0.12em] text-hint sm:inline">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-bold leading-snug text-ink">
                        {faq.question}
                      </span>
                    </span>
                    <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-variant text-primary transition-colors group-hover:bg-primary-container">
                      <PlusIcon className="faq-icon h-4 w-4 transition-transform duration-200" />
                    </span>
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="border-t border-hairline pt-4 text-sm leading-relaxed text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
