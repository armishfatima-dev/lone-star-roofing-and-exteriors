import { useEffect, useState } from 'react';
import {
  Home,
  CloudHail,
  FileText,
  Layers,
  Phone,
  Menu,
  X,
  Star,
  ShieldCheck,
  Clock,
  Award,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

const PHONE_DISPLAY = '(254) 555-0194';
const PHONE_HREF = 'tel:+12545550194';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Past Work', href: '#past-work' },
  { label: 'Reviews', href: '#reviews' },
];

const SERVICE_OPTIONS = [
  'Full Roof Replacement',
  'Storm/Hail Damage Repair',
  'Roof Leak Repair',
  'Gutters & Siding',
];

const PROJECTS = [
  {
    img: 'https://images.pexels.com/photos/18098285/pexels-photo-18098285.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Architectural Shingle Replacement • Killeen, TX',
    summary:
      'Full tear-off and replacement with weathered-wood architectural shingles after hail damage. Completed in one day with full gutter and flashing upgrade.',
  },
  {
    img: 'https://images.pexels.com/photos/3935333/pexels-photo-3935333.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Standing Seam Metal Roof • Temple, TX',
    summary:
      'Upgraded this 1990s ranch home to a standing seam metal roof built to handle Central Texas hail seasons for decades to come.',
  },
  {
    img: 'https://images.pexels.com/photos/41399025/pexels-photo-41399025.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Storm Damage Restoration • Belton, TX',
    summary:
      'Emergency tarping after a spring storm, full insurance-approved restoration, and seamless gutter replacement — back to new in 48 hours.',
  },
];

const REVIEWS = [
  {
    name: 'Sarah M.',
    location: 'Killeen, TX',
    text: 'A hailstorm wrecked our roof in April and Lone Star had a crew out tarping it the same evening. They walked us through the whole insurance claim and our new roof was done in a day. The yard was spotless when they left.',
  },
  {
    name: 'James T.',
    location: 'Harker Heights, TX',
    text: 'Got three quotes and Lone Star was the only one that actually got on the roof and showed me photos of the damage. Honest, straightforward pricing and the install crew was in and out before dinner. Highly recommend.',
  },
  {
    name: 'Emily R.',
    location: 'Copperas Cove, TX',
    text: 'From the free inspection to the final cleanup, everything was professional. They handled the adjuster meeting for us and we barely paid our deductible out of pocket. Best experience we have had with any contractor.',
  },
];

const SERVICE_AREAS = [
  'Killeen',
  'Harker Heights',
  'Copperas Cove',
  'Temple',
  'Belton',
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
}

function LeadForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(SERVICE_OPTIONS[0]);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');
    const { error } = await supabase.from('quote_requests').insert({
      full_name: fullName,
      phone,
      street_address: streetAddress,
      service_needed: serviceNeeded,
    });
    if (error) {
      setErrorMessage('Something went wrong sending your request. Please call us instead.');
      setStatus('error');
      return;
    }
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <div className="text-center py-10 px-6">
        <CheckCircle2 className="h-14 w-14 text-green-600 mx-auto mb-4" />
        <h3 className="font-display text-2xl font-bold text-navy-950 uppercase tracking-wide">
          Request Received!
        </h3>
        <p className="mt-3 text-slate-600 leading-relaxed">
          Thanks, {fullName.split(' ')[0]}! A Lone Star roofing specialist will call you at{' '}
          <span className="font-semibold text-navy-950">{phone}</span> within the next few hours to
          schedule your free inspection.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fullName" className="block text-sm font-semibold text-navy-950 mb-1">
          Full Name
        </label>
        <input
          id="fullName"
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="John Smith"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 outline-none transition"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-navy-950 mb-1">
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="(254) 555-0000"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 outline-none transition"
        />
      </div>
      <div>
        <label htmlFor="streetAddress" className="block text-sm font-semibold text-navy-950 mb-1">
          Street Address
        </label>
        <input
          id="streetAddress"
          type="text"
          required
          value={streetAddress}
          onChange={(e) => setStreetAddress(e.target.value)}
          placeholder="123 Main St, Killeen, TX"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 outline-none transition"
        />
      </div>
      <div>
        <label htmlFor="serviceNeeded" className="block text-sm font-semibold text-navy-950 mb-1">
          Service Needed
        </label>
        <select
          id="serviceNeeded"
          value={serviceNeeded}
          onChange={(e) => setServiceNeeded(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 bg-white focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 outline-none transition"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {status === 'error' && (
        <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 focus:ring-4 focus:ring-brand-600/30 transition disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Sending...
          </>
        ) : (
          'Request Free Quote'
        )}
      </button>
      <p className="text-center text-xs text-slate-500">
        No obligation. No spam. Just an honest roof assessment.
      </p>
    </form>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-white">
      {/* ===== 1. Sticky Top Header ===== */}
      <header className="sticky top-0 z-50 bg-navy-950 text-white shadow-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-20 items-center justify-between gap-4">
            <a href="#" className="flex items-center gap-2.5 shrink-0" aria-label="Home">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600">
                <Home className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-lg md:text-xl font-bold uppercase tracking-wide leading-tight">
                Lone Star Roofing <span className="hidden sm:inline text-brand-400">& Exteriors</span>
                <span className="sm:hidden text-brand-400">& Ext.</span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold uppercase tracking-wide text-slate-300 hover:text-white transition"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3 md:gap-5">
              <a
                href={PHONE_HREF}
                className="hidden md:flex items-center gap-2 text-sm lg:text-base font-bold hover:text-brand-400 transition"
              >
                <Phone className="h-4 w-4 lg:h-5 lg:w-5" />
                {PHONE_DISPLAY}
              </a>
              <a
                href="#get-estimate"
                className="hidden sm:inline-flex items-center rounded-lg bg-brand-600 px-4 md:px-6 py-2.5 font-display text-sm md:text-base font-bold uppercase tracking-wider text-white hover:bg-brand-700 transition shadow-md shadow-brand-600/30"
              >
                Free Inspection
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 text-slate-300 hover:text-white transition"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-navy-900 bg-navy-950 px-4 pb-6 pt-4">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-wide text-slate-300 hover:bg-navy-900 hover:text-white transition"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-bold text-white hover:bg-navy-900 transition"
              >
                <Phone className="h-5 w-5" /> {PHONE_DISPLAY}
              </a>
              <a
                href="#get-estimate"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-3 font-display text-base font-bold uppercase tracking-wider text-white"
              >
                Free Inspection
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ===== 2. Hero Section ===== */}
      <section className="relative bg-navy-950">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.pexels.com/photos/37704240/pexels-photo-37704240.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Roofers installing a metal roof"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-950/80 to-navy-950/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left: copy */}
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-navy-900/80 border border-navy-700 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-400">
                <ShieldCheck className="h-4 w-4" /> Central Texas Storm Roofing Experts
              </div>
              <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[1.05] tracking-tight text-white">
                Trusted Residential Roofing &amp; Storm Repair in{' '}
                <span className="text-brand-500">Central Texas</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Family-Owned • Licensed &amp; Insured • Free Same-Day Roof Inspections &amp; Insurance
                Claim Help
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {['5.0 ★ Google Rating', '25-Year Warranty', '24/7 Emergency Tarping'].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-2 text-sm font-semibold text-white border border-white/15"
                  >
                    <Star className="h-4 w-4 text-brand-400 fill-current" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: lead card */}
            <div id="get-estimate" className="animate-fade-up delay-100">
              <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-2xl shadow-black/40">
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-navy-950">
                  Get Your Free Roof Estimate
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Fill out the form and we&apos;ll call you within a few hours.
                </p>
                <div className="mt-6">
                  <LeadForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. Core Services Grid ===== */}
      <section id="services" className="section-pad bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Our Services</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-navy-950">
              Complete Exterior Protection for Your Home
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Home,
                title: 'Full Roof Replacement',
                desc: 'Architectural shingles & metal roofs built for Texas storms.',
              },
              {
                icon: CloudHail,
                title: 'Hail & Storm Damage Repair',
                desc: 'Fast storm restoration and emergency leak tarping.',
              },
              {
                icon: FileText,
                title: 'Insurance Claim Assistance',
                desc: 'Free photo documentation & direct adjuster support.',
              },
              {
                icon: Layers,
                title: 'Seamless Gutters & Siding',
                desc: 'Complete exterior protection and drainage.',
              },
            ].map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <service.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-wide text-navy-950">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. Before & After / Recent Projects ===== */}
      <section id="past-work" className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Recent Projects</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-navy-950">
              Recent Roof Replacements Across Central Texas
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.tag}
                className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.img}
                    alt={project.tag}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block rounded-full bg-navy-950 px-3 py-1 text-xs font-semibold text-white">
                    {project.tag}
                  </span>
                  <p className="mt-3 text-slate-600 leading-relaxed">{project.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. 3-Step Process ===== */}
      <section id="why-us" className="section-pad bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/41285853/pexels-photo-41285853.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-500">Why Choose Us</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
              Simple, Honest, Done Right
            </h2>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Free 20-Minute Roof Inspection',
                desc: 'We get on the roof, document everything with photos, and give you a straight answer — no pressure, no gimmicks.',
              },
              {
                step: '2',
                title: 'Honest Written Estimate & Insurance Help',
                desc: 'Clear, itemized pricing. If you have storm damage, we handle the claim paperwork and meet your adjuster directly.',
              },
              {
                step: '3',
                title: 'Fast 1-Day Installation & Cleanup',
                desc: 'Most roofs are done in a single day. We protect your landscaping and leave your yard cleaner than we found it.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center px-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 font-display text-2xl font-bold text-white shadow-lg shadow-brand-600/40">
                  {item.step}
                </div>
                <h3 className="mt-6 font-display text-xl font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. Customer Reviews ===== */}
      <section id="reviews" className="section-pad bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Reviews</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-navy-950">
              What Central Texas Homeowners Say
            </h2>
            <div className="mt-4 flex items-center justify-center gap-2">
              <Stars />
              <span className="font-semibold text-navy-950">5.0 on Google</span>
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <figure
                key={review.name}
                className="flex flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200"
              >
                <Stars />
                <blockquote className="mt-4 flex-1 text-slate-600 leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 font-display font-bold text-white">
                    {review.name[0]}
                  </span>
                  <div>
                    <p className="font-semibold text-navy-950">{review.name}</p>
                    <p className="text-sm text-slate-500">{review.location}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 7. Bottom CTA Banner & Footer ===== */}
      <section className="bg-brand-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                Leaking Right Now? We&apos;re On Call 24/7.
              </h2>
              <p className="mt-2 text-lg text-brand-100">
                Emergency tarping and leak repair — day, night, weekends, holidays.
              </p>
            </div>
            <a
              href={PHONE_HREF}
              className="flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-display text-2xl font-bold text-brand-600 shadow-xl hover:bg-navy-950 hover:text-white transition-colors"
            >
              <Phone className="h-7 w-7" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-navy-950 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600">
                  <Home className="h-5 w-5 text-white" />
                </span>
                <span className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  Lone Star Roofing &amp; Exteriors
                </span>
              </div>
              <p className="mt-4 leading-relaxed">
                Family-owned and proud to protect Central Texas homes, one roof at a time.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
                Service Areas
              </h3>
              <ul className="mt-4 space-y-2">
                {SERVICE_AREAS.map((area) => (
                  <li key={area}>{area}, TX</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
                Hours &amp; Credentials
              </h3>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-500" /> Mon–Sat: 7am – 7pm
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-500" /> 24/7 Emergency Service
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-brand-500" /> Licensed &amp; Fully Insured
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-brand-500" /> TX Lic. #ROOF-2024-1187
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-navy-800 pt-8 text-center text-sm">
            &copy; {new Date().getFullYear()} Lone Star Roofing &amp; Exteriors. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
