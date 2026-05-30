import Link from 'next/link';

const facts = [
  { value: '459+', label: 'Mountain Gorillas' },
  { value: '331 km²', label: 'Protected Forest' },
  { value: 'UNESCO', label: 'World Heritage' },
  { value: '400+', label: 'Bird Species' },
];

export default function AboutBwindiSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-soft-olive">
              About Bwindi
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
              Home of Half the World&apos;s Mountain Gorillas
            </h2>

            <div className="mt-8 space-y-4 text-base leading-relaxed text-dark/70">
              <p>
                Bwindi Impenetrable National Park, a UNESCO World Heritage Site
                in southwestern Uganda, protects one of the most biologically
                diverse forests on the African continent. Spanning 331 square
                kilometres of steep, mist-covered ridges and lush valleys, the
                park is home to roughly half of the world&apos;s remaining mountain
                gorillas.
              </p>
              <p>
                Gorilla trekking in Bwindi is widely considered the most
                extraordinary wildlife encounter on Earth. Small groups venture
                into the ancient rainforest each morning, guided by expert
                trackers to spend a precious hour observing a habituated gorilla
                family in its natural habitat.
              </p>
              <p>
                Beyond gorillas, Bwindi shelters over 120 mammal species, 350
                bird species including 23 Albertine Rift endemics, and more than
                200 species of butterfly. The surrounding communities play a
                vital role in conservation, and visiting Bwindi means directly
                supporting the people who protect this irreplaceable ecosystem.
              </p>
            </div>

            {/* Facts grid */}
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg bg-cream p-4 text-center"
                >
                  <p className="font-serif text-2xl font-bold text-forest">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-dark/50">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10">
              <Link
                href="/about-bwindi"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-olive hover:shadow-lg"
              >
                Discover Bwindi
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-safari">
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <svg
                    className="mx-auto h-16 w-16 text-cream/20"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a1.5 1.5 0 001.5-1.5V5.25a1.5 1.5 0 00-1.5-1.5H3.75a1.5 1.5 0 00-1.5 1.5v14.25a1.5 1.5 0 001.5 1.5z"
                    />
                  </svg>
                  <p className="mt-4 font-serif text-sm text-cream/30">
                    Bwindi Impenetrable Forest
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-sand/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
