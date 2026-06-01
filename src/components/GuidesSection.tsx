import Link from 'next/link';
import { guides } from '@/data/guides';
import GuideCard from '@/components/GuideCard';

export default function GuidesSection() {
  const featuredGuides = guides.slice(0, 6);

  return (
    <section className="bg-cream px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
            Bwindi Travel Guides
          </h2>
          <p className="mt-4 text-base leading-relaxed text-olive/70 sm:text-lg">
            Planning a trip to Bwindi? Our travel guides answer the most common questions about
            gorilla trekking, lodges, transportation, safety, costs and travel planning.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredGuides.map((guide) => (
            <GuideCard
              key={guide.slug}
              slug={guide.slug}
              title={guide.title}
              shortDescription={guide.shortDescription}
              category={guide.category}
              image={guide.image}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/guides"
            className="inline-block rounded-full bg-forest px-8 py-3 text-sm font-medium text-cream transition-colors duration-200 hover:bg-olive"
          >
            Explore All Bwindi Guides
          </Link>
        </div>
      </div>
    </section>
  );
}
