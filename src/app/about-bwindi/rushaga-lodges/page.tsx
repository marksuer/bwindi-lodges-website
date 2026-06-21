import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { lodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Rushaga Sector Lodges — Most Gorilla Families in Bwindi',
  description:
    'Discover lodges in Bwindi\'s Rushaga sector, home to the highest number of habituated gorilla families. Compare accommodation options near the Rushaga trekking gate.',
  keywords: [
    'Rushaga lodges',
    'Rushaga sector Bwindi',
    'accommodation Rushaga',
    'Rushaga gorilla trekking',
    'Rushaga gorilla families',
  ],
  openGraph: {
    title: 'Rushaga Sector Lodges — Most Gorilla Families in Bwindi',
    description: 'Discover lodges in Bwindi\'s Rushaga sector, home to the highest number of habituated gorilla families and best permit availability.',
    url: `${siteConfig.url}/about-bwindi/rushaga-lodges`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Rushaga Sector Lodges — Most Gorilla Families in Bwindi' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rushaga Sector Lodges — Most Gorilla Families in Bwindi',
    description: 'Discover lodges in Bwindi\'s Rushaga sector, home to the highest number of habituated gorilla families and best permit availability.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/rushaga-lodges` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Rushaga Sector Lodges — Bwindi Impenetrable Forest',
      description: 'Discover lodges in Bwindi\'s Rushaga sector, home to the highest number of habituated gorilla families.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/rushaga-lodges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Why does Rushaga have the most gorilla families?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rushaga sector has the highest concentration of habituated gorilla families in Bwindi because the southern part of the forest supports a large gorilla population. The Uganda Wildlife Authority has progressively habituated more families here, and the sector now has groups including Nshongi, Mishaya, Kahungye, Busingye, Bweza, and Mucunguzi.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Rushaga easier to get permits for than Buhoma?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Generally, yes. Because Rushaga has more habituated gorilla families, there are more permits available each day. This means Rushaga permits can be easier to secure during peak season when Buhoma permits are sold out.',
          },
        },
        {
          '@type': 'Question',
          name: 'How far is Rushaga from Lake Bunyonyi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rushaga sector is approximately 1.5 to 2 hours by road from Lake Bunyonyi, making it easy to combine gorilla trekking with a relaxing lakeside stay. Many travellers visit Lake Bunyonyi either before or after their trek.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Rushaga Lodges', item: 'https://www.bwindi-lodges.com/about-bwindi/rushaga-lodges' },
      ],
    },
  ],
};

const rushagaLodges = lodges.filter((l) => l.sector === 'Rushaga');

export default function RushagaLodgesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Rushaga Sector Lodges" breadcrumb="Rushaga Lodges">
        <p className="text-lg leading-relaxed">
          Rushaga is the busiest gorilla trekking sector in Bwindi Impenetrable National Park in terms of permit availability — and for good reason. Located in the park&apos;s southern reaches, Rushaga is home to the highest number of habituated gorilla families in Bwindi, with groups including Nshongi, Mishaya, Kahungye, Busingye, Bweza, and Mucunguzi. This abundance of gorilla families means more daily permits and a better chance of securing your preferred dates, especially during peak season.
        </p>

        <h2>About Rushaga Sector</h2>
        <p>
          Rushaga sits in the southern part of Bwindi at altitudes ranging from around 1,700 to 2,000 metres. The terrain is characterised by rolling hills, terraced farmland, and dense forest. Treks from Rushaga are moderately challenging — less steep than Nkuringo but with enough variety in terrain to keep things interesting.
        </p>
        <p>
          The sector&apos;s biggest draw is its exceptional gorilla family diversity. With six or more habituated groups, Rushaga offers the best permit availability in Bwindi. This makes it a smart choice for travellers booking during the popular dry seasons or those who want more flexibility with dates.
        </p>
        <p>
          Rushaga is also well positioned for combining gorilla trekking with other experiences. Lake Bunyonyi — one of Uganda&apos;s most beautiful lakes — is just 1.5 to 2 hours away, and the scenic drive through terraced hills is an experience in itself.
        </p>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Key Facts: Rushaga Sector</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Most habituated gorilla families in Bwindi</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Altitude: 1,700 – 2,000 m</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Best permit availability</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />1.5 – 2 hours from Lake Bunyonyi</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Moderate trekking difficulty</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Scenic terraced hillside setting</li>
          </ul>
        </div>

        <h2>Why Choose Rushaga</h2>
        <ul>
          <li><strong>Best permit availability:</strong> More gorilla families mean more daily permits. If your dates are inflexible, Rushaga gives you the best odds of getting a permit.</li>
          <li><strong>Moderate terrain:</strong> Treks are moderately challenging — physically manageable for most visitors with average fitness.</li>
          <li><strong>Proximity to Lake Bunyonyi:</strong> Easily combine gorilla trekking with a relaxing lake stay. Canoe rides, island visits, and swimming make Lake Bunyonyi a wonderful addition to any Bwindi itinerary.</li>
          <li><strong>Community experiences:</strong> The Rushaga community offers village walks, traditional music performances, and visits to local banana beer brewing cooperatives.</li>
          <li><strong>Growing accommodation range:</strong> From comfortable midrange lodges to simpler guesthouses, Rushaga&apos;s accommodation options are expanding steadily.</li>
        </ul>

        <h2>Lodges in Rushaga Sector</h2>
        <div className="not-prose my-6 space-y-4">
          {rushagaLodges.map((lodge) => (
            <div key={lodge.slug} className="rounded-xl border border-sand/50 bg-cream/40 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-forest">{lodge.name}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-safari">
                    {lodge.budget} &middot; {lodge.priceRange}
                  </p>
                </div>
                <Link
                  href={`/lodges/${lodge.slug}`}
                  className="inline-flex items-center rounded-full bg-forest px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-olive"
                >
                  View Lodge
                </Link>
              </div>
              <p className="mt-3 text-dark/80">{lodge.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {lodge.amenities.slice(0, 4).map((h) => (
                  <span key={h} className="rounded-full bg-sand/40 px-2.5 py-0.5 text-xs text-forest">{h}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2>Getting to Rushaga</h2>
        <p>
          Rushaga is accessed from the south, primarily via Kisoro town:
        </p>
        <ul>
          <li><strong>From Kampala:</strong> A 9 to 11-hour drive (approximately 500 km) via Kabale and Kisoro.</li>
          <li><strong>By air:</strong> Fly to Kisoro airstrip, then drive approximately 1 hour to Rushaga.</li>
          <li><strong>From Kigali, Rwanda:</strong> About 3 to 4 hours via the Cyanika border crossing — the closest international entry point.</li>
          <li><strong>From Lake Bunyonyi:</strong> 1.5 to 2 hours by road.</li>
        </ul>
        <p>
          For detailed transport options, see our <Link href="/about-bwindi/how-to-get-to-bwindi">guide to getting to Bwindi</Link>.
        </p>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Why does Rushaga have the most gorilla families?
            </summary>
            <p className="mt-3 text-dark/80">
              The southern part of Bwindi supports a large gorilla population. The Uganda Wildlife Authority has progressively habituated more families here over the years. Rushaga now has groups including Nshongi, Mishaya, Kahungye, Busingye, Bweza, and Mucunguzi.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Is Rushaga easier to get permits for than Buhoma?
            </summary>
            <p className="mt-3 text-dark/80">
              Generally, yes. Because Rushaga has more habituated gorilla families, more permits are available each day. This can make it easier to secure permits during peak season when other sectors are sold out. See our <Link href="/about-bwindi/gorilla-permits" className="text-safari hover:underline">permits guide</Link> for booking advice.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How far is Rushaga from Lake Bunyonyi?
            </summary>
            <p className="mt-3 text-dark/80">
              Rushaga is approximately 1.5 to 2 hours by road from Lake Bunyonyi. Many travellers combine gorilla trekking with a lakeside stay — it is one of the most beautiful and relaxing spots in south-western Uganda.
            </p>
          </details>
        </div>

        <div className="not-prose mt-10 border-t border-sand/40 pt-8">
          <h2 className="font-serif text-xl font-semibold text-forest mb-5">Further Reading</h2>
          <div className="grid gap-3 sm:grid-cols-2">
                        <Link href="/guides/rushaga-vs-buhoma-vs-ruhija-vs-nkuringo" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Rushaga vs Buhoma vs Ruhija vs Nkuringo</p>
                <p className="mt-0.5 text-xs text-dark/50">Why Rushaga has the most gorilla families — sector comparison.</p>
              </div>
            </Link>
            <Link href="/guides/gorilla-trekking-cost-uganda" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">How Much Does Gorilla Trekking Cost in Uganda?</p>
                <p className="mt-0.5 text-xs text-dark/50">Full cost breakdown including Rushaga-specific options.</p>
              </div>
            </Link>
            <Link href="/guides/complete-guide-gorilla-trekking-bwindi" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Complete Guide to Gorilla Trekking in Bwindi</p>
                <p className="mt-0.5 text-xs text-dark/50">Everything you need to know before your trek.</p>
              </div>
            </Link>
          </div>
        </div>
      </InfoPageLayout>
    </>
  );
}
