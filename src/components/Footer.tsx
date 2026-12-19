import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';

const serviceAreas = ['Killeen', 'Harker Heights', 'Copperas Cove', 'Temple', 'Belton'];

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -top-8 rounded-2xl bg-brand px-6 py-8 shadow-2xl shadow-brand/30 sm:px-10 sm:py-10">
          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Leaking roof right now?
              </h2>
              <p className="mt-2 text-sm text-orange-100 sm:text-base">
                Our 24/7 emergency crews are on call around the clock for tarping and leak
                protection.
              </p>
            </div>
            <a
              href="tel:+12545550194"
              className="flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-lg font-extrabold text-brand shadow-md transition-all hover:scale-[1.02] hover:shadow-lg"
            >
              <Phone className="h-6 w-6" />
              (254) 555-0194
            </a>
          </div>
        </div>

        <div className="grid gap-10 pb-10 pt-4 sm:grid-cols-2 lg:grid-cols-4 lg:pt-0">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-brand font-black text-xl">
                LS
              </span>
              <span className="font-extrabold text-white">Lone Star Roofing &amp; Exteriors</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Family-owned and operated. Proudly protecting Central Texas homes, one roof at a
              time.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300">
              <ShieldCheck className="h-4 w-4 text-brand-light" />
              Licensed &amp; Fully Insured · TX Lic. #ROOF-2024-1187
            </span>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Service Areas</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {serviceAreas.map((area) => (
                <li key={area} className="flex items-center gap-2 text-slate-400">
                  <MapPin className="h-4 w-4 text-brand-light" />
                  {area}, TX
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <a href="tel:+12545550194" className="transition-colors hover:text-brand-light">
                  (254) 555-0194
                </a>
              </li>
              <li>hello@lonestarroofingtx.com</li>
              <li>Mon–Sat · 7 AM – 7 PM</li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand-light" />
                24/7 Emergency Storm Line
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { label: 'Services', href: '#services' },
                { label: 'Why Us', href: '#why-us' },
                { label: 'Past Work', href: '#past-work' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'Free Inspection', href: '#quote' },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-slate-400 transition-colors hover:text-brand-light">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Lone Star Roofing &amp; Exteriors. All rights reserved. This
          is a demonstration website.
        </div>
      </div>
    </footer>
  );
}
