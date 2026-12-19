import { MapPin } from 'lucide-react';

const projects = [
  {
    image:
      'https://images.pexels.com/photos/33404080/pexels-photo-33404080.jpeg?auto=compress&cs=tinysrgb&w=940',
    tag: 'Architectural Shingle Replacement • Killeen, TX',
    title: 'Hail-damaged roof fully rebuilt in 1 day',
    text: 'After the May hailstorm, we documented over 40 impact marks, worked directly with the adjuster, and replaced the entire roof — yard left spotless.',
  },
  {
    image:
      'https://images.pexels.com/photos/38028508/pexels-photo-38028508.jpeg?auto=compress&cs=tinysrgb&w=940',
    tag: 'Storm Damage Restoration • Temple, TX',
    title: 'Emergency tarp to full replacement in 72 hours',
    text: 'Wind-lifted shingles were leaking into the attic. We tarped it the same night and completed a full architectural shingle replacement three days later.',
  },
  {
    image:
      'https://images.pexels.com/photos/37677476/pexels-photo-37677476.jpeg?auto=compress&cs=tinysrgb&w=940',
    tag: 'Full Roof Replacement • Belton, TX',
    title: 'Aging 20-year roof upgraded to impact-resistant',
    text: 'The original builder-grade shingles were curling and brittle. We installed a Class 4 impact-resistant system with new flashing and ridge vents.',
  },
];

export default function PastWork() {
  return (
    <section id="past-work" className="scroll-mt-20 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            Before &amp; After
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
            Recent Projects Across Central Texas
          </h2>
          <p className="mt-4 text-slate-600">
            Real replacements, real neighbors. Every job photographed, documented, and warrantied.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.tag}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.tag}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/70 to-transparent p-4 pt-12">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <MapPin className="h-3.5 w-3.5 text-brand-light" />
                    {p.tag}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
