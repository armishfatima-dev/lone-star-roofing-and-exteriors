import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Killeen, TX',
    text: "A hailstorm wrecked our roof on a Friday and Lone Star had it tarped by that evening. They handled the entire insurance claim, met our adjuster, and the new roof was done the next week. Couldn't ask for more.",
  },
  {
    name: 'David R.',
    location: 'Harker Heights, TX',
    text: 'The crew showed up at 7 AM and the whole replacement was finished before dinner. They magnet-swept the driveway twice — we never found a single nail. The most professional contractors we have ever hired.',
  },
  {
    name: 'Emily T.',
    location: 'Copperas Cove, TX',
    text: "After two other companies told us we needed a full replacement, Lone Star found it was just a flashing issue around the chimney and fixed it for a fraction of the price. That's honesty you can't buy.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">Reviews</span>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
            What Central Texas Homeowners Say
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="flex gap-0.5" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="text-sm font-semibold text-slate-600">
              5.0 on Google · 100+ local jobs completed
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
            >
              <Quote className="h-8 w-8 text-brand/20" />
              <div className="mt-3 flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-navy">{r.name}</p>
                <p className="text-xs text-slate-500">{r.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
