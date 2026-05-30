import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient simulating dark forest atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-forest to-olive" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(17,21,17,0.4)_100%)]" />

      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_80%,_rgba(74,90,59,0.5)_0%,_transparent_50%),radial-gradient(circle_at_80%_20%,_rgba(46,59,46,0.4)_0%,_transparent_50%),radial-gradient(circle_at_50%_50%,_rgba(139,154,109,0.15)_0%,_transparent_70%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-sand/70 sm:text-sm">
          Bwindi Impenetrable National Park
        </p>

        <h1 className="font-serif text-5xl font-bold leading-tight text-cream md:text-7xl md:leading-tight">
          Stay Closer.
          <br />
          Experience Deeper.
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-cream/80 sm:text-xl">
          Discover handpicked lodges in and around Bwindi Impenetrable National
          Park. Compare locations, comfort levels and gorilla trekking access.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <Link
            href="/lodges"
            className="inline-flex items-center rounded-full bg-sand px-8 py-3.5 text-sm font-semibold tracking-wide text-forest transition-all duration-300 hover:bg-cream hover:shadow-lg sm:px-10 sm:py-4 sm:text-base"
          >
            Explore Lodges
          </Link>
          <Link
            href="/travel-info"
            className="inline-flex items-center rounded-full border border-sand/60 px-8 py-3.5 text-sm font-semibold tracking-wide text-sand transition-all duration-300 hover:border-cream hover:text-cream sm:px-10 sm:py-4 sm:text-base"
          >
            Travel Guide
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-cream/40">
            Scroll
          </span>
          <div className="animate-bounce">
            <svg
              className="h-5 w-5 text-cream/50"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
