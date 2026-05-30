import type { Metadata } from 'next';
import Link from 'next/link';
import LodgesDirectory from '@/components/LodgesDirectory';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Our Lodges — Find Your Perfect Bwindi Accommodation',
  description:
    'Browse and compare handpicked lodges near Bwindi Impenetrable National Park. Filter by sector, budget and comfort level to find the ideal base for your gorilla trekking adventure.',
  keywords: [
    'Bwindi lodges',
    'Bwindi accommodation',
    'gorilla trekking lodges',
    'Buhoma lodges',
    'Rushaga lodges',
    'Nkuringo lodges',
    'Ruhija lodges',
    'Uganda safari lodges',
    'budget gorilla trekking',
    'luxury safari Uganda',
  ],
  openGraph: {
    title: 'Our Lodges — Find Your Perfect Bwindi Accommodation',
    description:
      'Browse and compare handpicked lodges near Bwindi Impenetrable National Park.',
    url: `${siteConfig.url}/lodges`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: '/images/og-lodges.jpg',
        width: 1200,
        height: 630,
        alt: 'Bwindi Lodges — Accommodation Directory',
      },
    ],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Bwindi Lodges — Accommodation Directory',
  description:
    'Browse and compare handpicked lodges near Bwindi Impenetrable National Park. Filter by sector, budget and comfort level.',
  url: `${siteConfig.url}/lodges`,
  isPartOf: {
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  provider: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
};

export default function LodgesPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative flex h-64 items-end bg-olive sm:h-72">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest/60 via-forest/40 to-olive" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-sm text-cream/60"
          >
            <Link
              href="/"
              className="transition-colors duration-200 hover:text-sand"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-cream">Lodges</span>
          </nav>

          <h1 className="font-serif text-3xl font-bold tracking-tight text-cream sm:text-4xl lg:text-5xl">
            Our Lodges
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
            Find your perfect Bwindi accommodation — from intimate forest camps
            to luxurious mountain retreats across all four trekking sectors.
          </p>
        </div>
      </section>

      {/* Directory */}
      <LodgesDirectory />
    </>
  );
}
