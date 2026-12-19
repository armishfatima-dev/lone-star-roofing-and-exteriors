import { useState } from 'react';
import { CheckCircle2, ChevronDown, ShieldCheck, Star } from 'lucide-react';

const services = [
  'Full Roof Replacement',
  'Storm/Hail Damage Repair',
  'Roof Leak Repair',
  'Gutters & Siding',
];

const badges = [
  { icon: Star, title: '5.0 Google Rating', sub: 'Dozens of local reviews' },
  { icon: ShieldCheck, title: '25-Year Warranty', sub: 'On full replacements' },
  { icon: CheckCircle2, title: '24/7 Emergency Tarping', sub: 'Storm crews on call' },
];

type FormState = {
  name: string;
  phone: string;
  address: string;
  service: string;
};

const emptyForm: FormState = { name: '', phone: '', address: '', service: '' };

export default function Hero() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormState) => (value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const reset = () => {
    setForm(emptyForm);
    setSubmitted(false);
  };

  const fieldClass =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-400 outline-none transition-all focus:border-brand focus:ring-2 focus:ring-brand/20';

  return (
    <section id="top" className="relative overflow-hidden bg-navy">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/7937293/pexels-photo-7937293.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/85 via-[#0F172A]/60 to-[#0F172A]/40"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/60 bg-navy/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-brand-light text-brand-light" />
            Serving Killeen &amp; Central Texas
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-[3.4rem]">
            Trusted Residential Roofing &amp; Storm Repair in{' '}
            <span className="text-brand-light">Central Texas</span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-white sm:text-lg">
            Family-Owned • Licensed &amp; Insured • Free Same-Day Roof Inspections &amp; Insurance
            Claim Help
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {badges.map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="rounded-xl border border-white/20 bg-navy/60 p-4 shadow-sm backdrop-blur-sm transition-colors hover:bg-navy/70"
              >
                <Icon className="h-5 w-5 fill-brand-light text-brand-light" />
                <p className="mt-2 text-sm font-bold text-white">{title}</p>
                <p className="mt-0.5 text-xs font-medium text-white/90">{sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="quote" className="scroll-mt-24">
          <div className="rounded-2xl bg-white p-6 shadow-2xl shadow-navy/40 sm:p-8">
            {submitted ? (
              <div className="flex min-h-[26rem] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
                <h2 className="mt-4 text-2xl font-extrabold text-navy">
                  Thanks, {form.name.split(' ')[0] || 'friend'}! You're on the schedule.
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
                  Your free inspection request for{' '}
                  <span className="font-semibold text-navy">
                    {form.service || 'your project'}
                  </span>{' '}
                  has been received. A local roofing specialist will call{' '}
                  <span className="font-semibold text-navy">{form.phone}</span> within the next 30
                  minutes during business hours.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-6 rounded-lg border-2 border-brand px-6 py-2.5 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold text-navy">Get Your Free Roof Estimate</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Takes 30 seconds. No obligation, no pressure.
                </p>
                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-navy">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={(e) => update('name')(e.target.value)}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="(254) 555-0000"
                      value={form.phone}
                      onChange={(e) => update('phone')(e.target.value)}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="address" className="mb-1.5 block text-sm font-semibold text-navy">
                      Street Address
                    </label>
                    <input
                      id="address"
                      type="text"
                      required
                      placeholder="1234 Main St, Killeen, TX"
                      value={form.address}
                      onChange={(e) => update('address')(e.target.value)}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-navy">
                      Service Needed
                    </label>
                    <div className="relative">
                      <select
                        id="service"
                        required
                        value={form.service}
                        onChange={(e) => update('service')(e.target.value)}
                        className={`${fieldClass} appearance-none pr-10 ${form.service ? '' : 'text-slate-400'}`}
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-brand px-6 py-3.5 text-base font-bold text-white shadow-md transition-all hover:bg-brand-dark hover:shadow-lg active:scale-[0.99]"
                  >
                    Request Free Quote
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    No spam, ever. We only call about your roof.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
