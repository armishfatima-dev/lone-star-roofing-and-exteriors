import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Past Work', href: '#past-work' },
  { label: 'Reviews', href: '#reviews' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-lg shadow-navy/10' : 'shadow-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Lone Star Roofing & Exteriors home">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-brand font-black text-xl">
            LS
          </span>
          <span className="leading-tight">
            <span className="block font-extrabold text-navy text-sm sm:text-base">
              Lone Star Roofing
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              &amp; Exteriors
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+12545550194"
            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-navy transition-colors hover:text-brand md:flex"
          >
            <Phone className="h-4 w-4 text-brand" />
            (254) 555-0194
          </a>
          <a
            href="#quote"
            className="hidden rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-dark hover:shadow-md sm:block"
          >
            Free Inspection
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2 text-navy lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+12545550194"
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-bold text-navy"
          >
            <Phone className="h-4 w-4 text-brand" />
            (254) 555-0194
          </a>
          <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg bg-brand px-4 py-3 text-center text-sm font-bold text-white"
          >
            Free Inspection
          </a>
        </nav>
      )}
    </header>
  );
}
