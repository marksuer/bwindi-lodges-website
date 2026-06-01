import { Metadata } from 'next';
import Link from 'next/link';
import { guides, guideCategories } from '@/data/guides';
import { siteConfig } from '@/data/site-config';
import GuideCard from '@/components/GuideCard';

export const metadata: Metadata = {
  title: 'Bwindi Travel Guides — Everything You Need to Know',
  description:
    'Comprehensive travel guides covering gorilla trekking, lodge selection, transportation, costs, safety and planning for Bwindi Impenetrable National Park, Uganda.',
  openGraph: {
    title: 'Bwindi Travel Guides | Bwindi Lodges',
    description:
      'Comprehensive travel guides covering gorilla trekking, lodge selection, transportation, costs, safety and planning for Bwindi Impenetrable National Park.',
    url: `${siteConfig.url}/guides`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bwindi Travel Guides | Bwindi Lodges',
    description:
      'Comprehensive travel guides covering gorilla trekking, lodge selection, transportation, costs, safety and planning for Bwindi.',
  },
  alternates: { canonical: `${siteConfig.url}/guides` },
};

export default function GuidesPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteConfig.url}/guides` },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Bwindi Travel Guides',
    description:
      'Comprehensive travel guides for Bwindi Impenetrable National Park covering gorilla trekking, lodges, transportation, costs and planning.',
    url: `${siteConfig.url}/guides`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: guides.map((guide, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: guide.title,
        url: `${siteConfig.url}/guides/${guide.slug}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      {/* Hero */}
      <section className="bg-forest pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-cream/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-sand transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-cream/80">Guides</span>
          </nav>

          <h1 className="font-serif text-4xl font-bold text-cream sm:text-5xl lg:text-6xl">
            Bwindi Travel Guides
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/70">
            Planning a trip to Bwindi Impenetrable National Park? Our comprehensive travel guides
            answer the most common questions about gorilla trekking, lodge selection,
            transportation, safety, costs and trip planning. Written by experts with first-hand
            experience, each guide is designed to help you prepare for the adventure of a lifetime.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-cream/70">
            Whether you are a first-time visitor wondering what to pack, a photographer looking for
            the best camera settings, or a seasoned traveller comparing trekking sectors, you will
            find practical, up-to-date information here. Browse by category or dive straight into
            the guide that answers your question.
          </p>
        </div>
      </section>

      {/* Guide Categories */}
      {guideCategories.map((cat) => {
        const categoryGuides = guides.filter((g) => g.category === cat.id);
        if (categoryGuides.length === 0) return null;

        return (
          <section key={cat.id} className="border-b border-sand/30 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10">
                <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
                  {cat.label}
                </h2>
                <p className="mt-3 max-w-2xl text-lg text-olive/70">{cat.description}</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryGuides.map((guide) => (
                  <GuideCard
                    key={guide.slug}
                    slug={guide.slug}
                    title={guide.title}
                    shortDescription={guide.shortDescription}
                    category={cat.label}
                    image={guide.image}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="bg-forest py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-serif text-3xl font-bold text-cream sm:text-4xl">
            Ready to Plan Your Trip?
          </h2>
          <p className="mt-4 text-lg text-cream/70">
            Browse our handpicked lodges or get in touch for personalised recommendations.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/lodges"
              className="rounded-full bg-sand px-8 py-3 text-sm font-semibold tracking-wider text-forest transition-all duration-300 hover:bg-cream hover:shadow-lg"
            >
              Explore Lodges
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-cream/30 px-8 py-3 text-sm font-semibold tracking-wider text-cream transition-all duration-300 hover:border-cream hover:bg-cream/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
