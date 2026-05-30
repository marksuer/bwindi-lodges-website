import Link from 'next/link';
import { experiences } from '@/data/experiences';

const bgColors: Record<number, string> = {
  0: 'bg-forest',
  1: 'bg-olive',
  2: 'bg-safari',
  3: 'bg-forest',
  4: 'bg-olive',
  5: 'bg-safari',
  6: 'bg-forest',
  7: 'bg-olive',
};

export default function ExperiencesSection() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl lg:text-5xl">
            Unforgettable Experiences
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-dark/60">
            From gorilla trekking to cultural encounters, Bwindi offers
            experiences that stay with you for a lifetime
          </p>
        </div>

        {/* Scrollable on mobile, grid on desktop */}
        <div className="mt-14">
          {/* Mobile: horizontal scroll */}
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory lg:hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {experiences.map((exp, i) => (
              <Link
                key={exp.slug}
                href={`/experiences#${exp.slug}`}
                className="group flex-none w-72 snap-start"
              >
                <article className="overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:shadow-md">
                  <div
                    className={`relative h-44 ${bgColors[i % Object.keys(bgColors).length]}`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-serif text-sm text-cream/25">
                        {exp.name}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-semibold text-forest">
                      {exp.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-dark/60">
                      {exp.shortDescription}
                    </p>
                    <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-soft-olive">
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {exp.duration}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Desktop: 4-column grid */}
          <div className="hidden gap-8 lg:grid lg:grid-cols-4">
            {experiences.map((exp, i) => (
              <Link
                key={exp.slug}
                href={`/experiences#${exp.slug}`}
                className="group"
              >
                <article className="overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:shadow-md">
                  <div
                    className={`relative h-44 ${bgColors[i % Object.keys(bgColors).length]}`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-serif text-sm text-cream/25">
                        {exp.name}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-semibold text-forest transition-colors duration-300 group-hover:text-safari">
                      {exp.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-dark/60">
                      {exp.shortDescription}
                    </p>
                    <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-soft-olive">
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {exp.duration}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
