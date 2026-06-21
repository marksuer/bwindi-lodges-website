import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { lodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Luxury Lodges in Bwindi — Premium Safari Stays',
  description:
    'Explore the finest luxury lodges near Bwindi Impenetrable National Park. Discover world-class tented camps, stone cottages with volcano views, and exclusive gorilla trekking experiences.',
  keywords: [
    'luxury lodges Bwindi',
    'Bwindi luxury accommodation',
    'premium gorilla trekking lodge',
    'Sanctuary Gorilla Forest Camp',
    'Clouds Mountain Gorilla Lodge',
  ],
  openGraph: {
    title: 'Luxury Lodges in Bwindi — Premium Safari Stays',
    description: 'Explore the finest luxury lodges near Bwindi Impenetrable National Park. Discover world-class tented camps, stone cottages with volcano views, and exclusive gorilla trekking experiences.',
    url: `${siteConfig.url}/about-bwindi/luxury-lodges`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Luxury Lodges in Bwindi — Premium Safari Stays' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxury Lodges in Bwindi — Premium Safari Stays',
    description: 'Explore the finest luxury lodges near Bwindi Impenetrable National Park. Discover world-class tented camps, stone cottages with volcano views, and exclusive gorilla trekking experiences.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/luxury-lodges` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Luxury Lodges in Bwindi Impenetrable Forest',
      description: 'Explore the finest luxury lodges near Bwindi Impenetrable National Park.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/luxury-lodges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the most luxurious lodge in Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sanctuary Gorilla Forest Camp is considered the most luxurious lodge in Bwindi. It is the only camp inside the national park, offering exclusive tented suites where gorillas regularly wander through the grounds.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do luxury lodges in Bwindi cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Luxury lodges in Bwindi typically range from $400 to $1,500+ per person per night on a full-board basis. Rates usually include accommodation, all meals, selected drinks, guided activities, and park transfers.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do luxury Bwindi lodges include gorilla trekking permits?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Some luxury lodges offer packages that include gorilla permits, but this varies. Always confirm with the lodge or your tour operator. The permit ($800 for foreign non-residents) is purchased separately through Uganda Wildlife Authority unless bundled in a package.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Luxury Lodges', item: 'https://www.bwindi-lodges.com/about-bwindi/luxury-lodges' },
      ],
    },
  ],
};

const luxuryLodges = lodges.filter((l) => l.budget === 'Luxury');

export default function LuxuryLodgesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Luxury Lodges in Bwindi" breadcrumb="Luxury Lodges">
        <p className="text-lg leading-relaxed">
          For travellers seeking the finest accommodation alongside their gorilla trekking experience, Bwindi Impenetrable National Park offers several world-class luxury lodges. These properties combine exceptional comfort with deep immersion in one of Africa&apos;s most ancient and biodiverse forests. Expect gourmet cuisine, attentive service, expert naturalist guides, and settings that place you as close to the mountain gorillas as any accommodation on Earth.
        </p>

        <h2>What Defines Luxury at Bwindi</h2>
        <p>
          Luxury at Bwindi is not about marble lobbies or infinity pools — though you will find swimming pools at some properties. It is about intimacy, exclusivity, and an unparalleled connection to the natural world. Luxury lodges in this region share several hallmarks:
        </p>
        <ul>
          <li><strong>Exclusive locations:</strong> Whether nestled inside the park itself or perched on a ridge with panoramic volcano views, these lodges occupy extraordinary positions that budget properties simply cannot access.</li>
          <li><strong>Personalised service:</strong> With typically fewer than 20 rooms, staff-to-guest ratios are high. Butlers, private guides, and tailored itineraries are standard.</li>
          <li><strong>Gourmet dining:</strong> Multi-course meals prepared by skilled chefs, often incorporating local ingredients and Ugandan culinary traditions.</li>
          <li><strong>Thoughtful design:</strong> Architecture that complements the landscape — stone cottages, tented suites with hardwood floors, and panoramic windows framing the forest canopy.</li>
          <li><strong>Conservation commitment:</strong> Many luxury lodges directly fund gorilla conservation, community projects, and anti-poaching patrols.</li>
        </ul>

        <h2>Top Luxury Lodges in Bwindi</h2>
        <div className="not-prose my-6 space-y-6">
          {luxuryLodges.map((lodge) => (
            <div key={lodge.slug} className="rounded-xl border border-sand/50 bg-cream/40 p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-forest">{lodge.name}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-safari">
                    {lodge.sector} Sector &middot; {lodge.priceRange}
                  </p>
                </div>
                <Link
                  href={`/lodges/${lodge.slug}`}
                  className="inline-flex items-center rounded-full bg-forest px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-olive"
                >
                  View Lodge
                </Link>
              </div>
              <p className="mt-4 text-dark/80">{lodge.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {lodge.amenities.slice(0, 4).map((h) => (
                  <span key={h} className="rounded-full bg-sand/40 px-2.5 py-0.5 text-xs text-forest">
                    {h}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {lodge.amenities.map((a) => (
                  <span key={a} className="text-xs text-dark/50">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2>The Luxury Experience Beyond the Lodge</h2>
        <p>
          Staying at a luxury lodge in Bwindi is about far more than a comfortable bed. These properties curate entire experiences around your gorilla trek:
        </p>
        <ul>
          <li><strong>Private briefings:</strong> Some lodges arrange private pre-trek briefings with expert guides who prepare you for the experience ahead.</li>
          <li><strong>Forest walks:</strong> Guided nature walks to spot birds, primates, and medicinal plants, often led by community members with generations of forest knowledge.</li>
          <li><strong>Community encounters:</strong> Visit local Batwa communities, learn about traditional forest life, and contribute directly to community development through tourism revenue.</li>
          <li><strong>Sundowners with a view:</strong> End the day with a drink overlooking the Virunga volcanoes or listening to the chorus of forest birds as dusk falls.</li>
          <li><strong>Spa and wellness:</strong> After a demanding trek, unwind with massage treatments using local botanical ingredients.</li>
        </ul>

        <h2>How to Book a Luxury Lodge</h2>
        <p>
          Luxury lodges in Bwindi should be booked well in advance, especially for the peak dry seasons of June to September and December to February. Many properties offer all-inclusive packages that bundle accommodation, meals, guided activities, and sometimes gorilla permits into a single rate. Working with a reputable tour operator who has relationships with these lodges can help secure the best availability and rates.
        </p>
        <p>
          Looking for a different price point? Explore our guides to <Link href="/about-bwindi/best-lodges">all recommended lodges</Link> or <Link href="/about-bwindi/budget-lodges">budget-friendly options</Link>.
        </p>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Key Facts: Luxury Lodges</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Price range: $400 – $1,500+ per person per night</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Typically full-board with selected drinks</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Fewer than 20 rooms per property</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Expert naturalist guides included</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Conservation and community contributions</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Book 3–6 months ahead for peak season</li>
          </ul>
        </div>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What is the most luxurious lodge in Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              Sanctuary Gorilla Forest Camp is considered the most luxurious lodge in Bwindi. It is the only camp located inside the national park, and gorillas regularly wander through the grounds. Clouds Mountain Gorilla Lodge in Nkuringo offers equally high standards with panoramic Virunga volcano views.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How much do luxury lodges in Bwindi cost?
            </summary>
            <p className="mt-3 text-dark/80">
              Luxury lodges typically range from $400 to $1,500+ per person per night on a full-board basis. Rates usually include accommodation, all meals, selected drinks, guided activities, and park transfers. Gorilla permits are sometimes included in package rates.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Do luxury Bwindi lodges include gorilla trekking permits?
            </summary>
            <p className="mt-3 text-dark/80">
              Some luxury lodges offer packages that include gorilla permits, but this varies by property and season. Always confirm with the lodge or your tour operator. The standard permit fee is $800 for foreign non-residents and is purchased through the <Link href="/about-bwindi/gorilla-permits" className="text-safari hover:underline">Uganda Wildlife Authority</Link>.
            </p>
          </details>
        </div>
      </InfoPageLayout>
    </>
  );
}
