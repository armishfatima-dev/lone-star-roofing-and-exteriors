import { CloudHail, FileCheck, Home, Paintbrush } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Full Roof Replacement',
    text: 'Architectural shingles & metal roofs built for Texas storms.',
  },
  {
    icon: CloudHail,
    title: 'Hail & Storm Damage Repair',
    text: 'Fast storm restoration and emergency leak tarping.',
  },
  {
    icon: FileCheck,
    title: 'Insurance Claim Assistance',
    text: 'Free photo documentation & direct adjuster support.',
  },
  {
    icon: Paintbrush,
    title: 'Seamless Gutters & Siding',
    text: 'Complete exterior protection and drainage.',
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
            Everything Your Roof Needs, Under One Roof
          </h2>
          <p className="mt-4 text-slate-600">
            From a single missing shingle to a full storm-damaged replacement — one call handles it
            all.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-navy/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
