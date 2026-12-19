import { ClipboardCheck, Search, Truck } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '1',
    title: 'Free 20-Minute Roof Inspection',
    text: 'We walk the roof, drone-scan hard-to-reach slopes, and photograph every finding — at no cost and with zero obligation.',
  },
  {
    icon: ClipboardCheck,
    step: '2',
    title: 'Honest Written Estimate & Insurance Help',
    text: 'You get a plain-English written estimate. If it is a storm claim, we document the damage and meet your adjuster on-site.',
  },
  {
    icon: Truck,
    step: '3',
    title: 'Fast 1-Day Installation & Cleanup',
    text: 'Most roofs are installed in a single day. We magnet-sweep the entire property and haul off every nail and shingle.',
  },
];

export default function Process() {
  return (
    <section id="why-us" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">How It Works</span>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
            Roofing Made Simple in 3 Steps
          </h2>
          <p className="mt-4 text-slate-600">
            No runaround, no high-pressure sales pitches. Just a straightforward process that
            respects your time.
          </p>
        </div>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div
            className="absolute left-0 right-0 top-8 hidden h-0.5 bg-slate-200 md:block"
            aria-hidden="true"
          />
          {steps.map(({ icon: Icon, step, title, text }) => (
            <div key={step} className="relative text-center md:px-4">
              <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-white shadow-lg ring-8 ring-white">
                <Icon className="h-7 w-7 text-brand-light" />
              </div>
              <span className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-brand">
                Step {step}
              </span>
              <h3 className="mt-2 text-lg font-bold text-navy">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
