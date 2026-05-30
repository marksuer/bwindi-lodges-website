import Link from 'next/link';
import { lodges } from '@/data/lodges';
import LodgeCard from '@/components/LodgeCard';

export default function FeaturedLodges() {
  const featured = lodges.filter((l) => l.featured);

  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl lg:text-5xl">
            Featured Lodges
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-dark/60">
            Handpicked accommodations for every style and budget
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((lodge) => (
            <LodgeCard key={lodge.slug} lodge={lodge} />
          ))}
        </div>

        {/* View All */}
        <div className="mt-14 text-center">
          <Link
            href="/lodges"
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-8 py-3.5 text-sm font-semibold text-forest transition-all duration-300 hover:border-forest hover:bg-forest hover:text-cream"
          >
            View All Lodges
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
    </section>
  );
}
