import type { Metadata } from 'next';
import Link from 'next/link';
import LodgesDirectory from '@/components/LodgesDirectory';
import { siteConfig } from '@/data/site-config';
import { fetchAllLodgeImages } from '@/lib/supabase-images';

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

export default async function LodgesPage() {
  const imageOverrides = await fetchAllLodgeImages();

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

      {/* Editorial intro */}
      <section className="mx-auto max-w-4xl px-4 pt-12 pb-4 sm:px-6 lg:px-8">
        <p className="text-lg leading-relaxed text-dark/80">
          Bwindi&apos;s 23 lodges span four distinct trekking sectors — Buhoma, Rushaga, Nkuringo, and Ruhija — and every budget tier from community guesthouses to world-class tented camps. The single most important factor when choosing a lodge is <strong>matching it to your gorilla permit sector</strong>: the trek briefing starts at 7:30 a.m., so an unnecessary cross-sector transfer means a very early start on your most important morning.
        </p>
        <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {[
            { sector: 'Buhoma', href: '/about-bwindi/buhoma-lodges', note: 'Most accessible · widest lodge range' },
            { sector: 'Rushaga', href: '/about-bwindi/rushaga-lodges', note: 'Most gorilla families · best availability' },
            { sector: 'Nkuringo', href: '/about-bwindi/nkuringo-lodges', note: 'Dramatic views · challenging terrain' },
            { sector: 'Ruhija', href: '/about-bwindi/ruhija-lodges', note: 'Highest altitude · world-class birding' },
          ].map(({ sector, href, note }) => (
            <Link
              key={sector}
              href={href}
              className="group rounded-lg border border-sand/60 bg-cream p-4 transition-all hover:border-safari/40 hover:shadow-sm"
            >
              <p className="font-serif font-semibold text-forest group-hover:text-safari">{sector}</p>
              <p className="mt-1 text-xs text-dark/55">{note}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Directory */}
      <LodgesDirectory imageOverrides={imageOverrides} />
    </>
  );
}
