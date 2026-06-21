import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { lodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Best Lodges in Bwindi — Top Picks 2026',
  description:
    'Discover the best lodges near Bwindi Impenetrable National Park. Compare luxury, midrange, and budget accommodation by sector, price, and gorilla trekking access.',
  keywords: [
    'best lodges Bwindi',
    'Bwindi accommodation',
    'where to stay Bwindi',
    'Bwindi hotels',
    'gorilla trekking lodges Uganda',
  ],
  openGraph: {
    title: 'Best Lodges in Bwindi — Top Picks 2026',
    description: 'Discover the best lodges near Bwindi Impenetrable National Park. Compare luxury, midrange, and budget accommodation by sector, price, and gorilla trekking access.',
    url: `${siteConfig.url}/about-bwindi/best-lodges`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Best Lodges in Bwindi — Top Picks 2026' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Lodges in Bwindi — Top Picks 2026',
    description: 'Discover the best lodges near Bwindi Impenetrable National Park. Compare luxury, midrange, and budget accommodation by sector, price, and gorilla trekking access.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/best-lodges` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Best Lodges in Bwindi Impenetrable Forest',
      description:
        'Discover the best lodges near Bwindi Impenetrable National Park. Compare by sector, price, and gorilla trekking access.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/best-lodges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the best lodge in Bwindi Impenetrable National Park?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sanctuary Gorilla Forest Camp is widely regarded as the best lodge in Bwindi. It is the only camp located inside the national park and gorillas regularly visit the camp grounds. Other top luxury options include Clouds Mountain Gorilla Lodge in Nkuringo and Mahogany Springs Lodge in Buhoma.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I choose the right Bwindi lodge?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Choose based on three factors: your trekking sector (stay close to your assigned sector gate), your budget (luxury, midrange, or budget), and the type of experience you want (wilderness immersion, volcano views, birding, or community interaction).',
          },
        },
        {
          '@type': 'Question',
          name: 'Should I stay near the park gate for gorilla trekking?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Staying close to your assigned trekking sector gate means less travel on the morning of your trek. The briefing starts at 7:30 a.m., so a short transfer gives you more rest and a more relaxed start.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Best Lodges', item: 'https://www.bwindi-lodges.com/about-bwindi/best-lodges' },
      ],
    },
  ],
};

const featuredLodges = lodges.filter((l) => l.featured);
const sectors = ['Buhoma', 'Rushaga', 'Nkuringo', 'Ruhija'];

export default function BestLodgesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Best Lodges in Bwindi" breadcrumb="Best Lodges">
        <p className="text-lg leading-relaxed">
          These are the lodges we recommend first — properties we would book for our own families. Our editorial picks are based on three criteria: <strong>location relative to the sector gate</strong>, <strong>the quality of the on-the-ground experience</strong>, and <strong>value for what you pay</strong>. We do not list every lodge in Bwindi here; for a complete directory, see our <Link href="/about-bwindi/lodges-in-bwindi">full accommodation guide</Link>.
        </p>
        <p>
          Our picks span all four trekking sectors and all three budget tiers. Each one has been assessed on its own terms: a budget pick earns its place by being clean, well-run, and fairly priced, not by comparison to a luxury camp. We update this list annually.
        </p>

        <h2>Our Top Picks</h2>
        <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">
          {featuredLodges.map((lodge) => (
            <div key={lodge.slug} className="rounded-xl border border-sand/50 bg-cream/40 p-5">
              <h3 className="font-serif text-lg font-semibold text-forest">{lodge.name}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-safari">
                {lodge.sector} &middot; {lodge.budget} &middot; {lodge.priceRange}
              </p>
              <p className="mt-3 text-sm text-dark/70">{lodge.shortDescription}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {lodge.amenities.slice(0, 4).map((h) => (
                  <span key={h} className="rounded-full bg-sand/40 px-2.5 py-0.5 text-xs text-forest">
                    {h}
                  </span>
                ))}
              </div>
              <Link
                href={`/lodges/${lodge.slug}`}
                className="mt-4 inline-block text-sm font-medium text-safari hover:underline"
              >
                View details &rarr;
              </Link>
            </div>
          ))}
        </div>

        <h2>The Accommodation Landscape</h2>
        <p>
          Bwindi&apos;s lodges range from world-class luxury retreats to simple, community-run guesthouses. The park is divided into four trekking sectors — Buhoma, Rushaga, Nkuringo, and Ruhija — and accommodation clusters around each sector gate. Where you stay should ideally match the sector on your gorilla permit, because transfers between sectors can take two to four hours on rough roads.
        </p>
        <p>
          Broadly, accommodation falls into three tiers:
        </p>
        <ul>
          <li><strong>Luxury ($$$):</strong> Full-service lodges and tented camps with gourmet dining, spa treatments, and personalised guiding. Expect to pay $400 to $1,500+ per person per night. Explore <Link href="/about-bwindi/luxury-lodges">luxury lodges</Link>.</li>
          <li><strong>Midrange ($$):</strong> Comfortable lodges with private rooms, en-suite bathrooms, and home-cooked meals. Typically $100 to $350 per person per night.</li>
          <li><strong>Budget ($):</strong> Basic but clean rooms or tented camps, often community-owned. Rates from $30 to $100 per person per night. See <Link href="/about-bwindi/budget-lodges">budget lodges</Link>.</li>
        </ul>

        <h2>How to Choose the Right Lodge</h2>
        <p>
          Selecting the ideal lodge comes down to three factors:
        </p>
        <h3>1. Your Trekking Sector</h3>
        <p>
          Your gorilla permit is tied to a specific sector. Staying nearby means a short transfer on trekking morning (the briefing is at 7:30 a.m.) and more time to rest. Check which sector your permit covers and choose accordingly:
        </p>
        <ul>
          <li><Link href="/about-bwindi/buhoma-lodges">Buhoma sector lodges</Link> — the most accessible sector with the widest range of accommodation.</li>
          <li><Link href="/about-bwindi/rushaga-lodges">Rushaga sector lodges</Link> — the most gorilla families and a scenic southern location.</li>
          <li><Link href="/about-bwindi/nkuringo-lodges">Nkuringo sector lodges</Link> — dramatic ridgetop views and challenging terrain.</li>
          <li><Link href="/about-bwindi/ruhija-lodges">Ruhija sector lodges</Link> — high-altitude birding and fewer crowds.</li>
        </ul>

        <h3>2. Your Budget</h3>
        <p>
          Bwindi offers genuine quality across all price brackets. Luxury lodges provide a polished, all-inclusive experience with expert naturalist guides. Midrange lodges offer excellent comfort and warm hospitality without the premium. Budget options are ideal for travellers who prefer to invest in the experience rather than the room.
        </p>

        <h3>3. Your Priorities</h3>
        <p>
          Do you want gorillas wandering through your camp? Choose Sanctuary Gorilla Forest Camp. Dreaming of volcano views at sunset? Clouds Mountain Gorilla Lodge delivers. Travelling with a family? Consider lodges with flexible room configurations and alternative activities for under-15s who cannot trek. See our <Link href="/about-bwindi/family-lodges">family lodges guide</Link>.
        </p>

        <h2>Lodges by Sector — At a Glance</h2>
        <div className="not-prose my-6 space-y-4">
          {sectors.map((sector) => {
            const sectorLodges = lodges.filter((l) => l.sector === sector);
            return (
              <div key={sector} className="rounded-xl border border-sand/50 bg-cream/40 p-5">
                <h3 className="font-serif text-lg font-semibold text-forest">{sector} Sector</h3>
                <ul className="mt-3 space-y-2">
                  {sectorLodges.map((lodge) => (
                    <li key={lodge.slug} className="flex items-center justify-between text-sm">
                      <Link href={`/lodges/${lodge.slug}`} className="font-medium text-safari hover:underline">
                        {lodge.name}
                      </Link>
                      <span className="ml-2 rounded-full bg-sand/40 px-2.5 py-0.5 text-xs capitalize text-forest">
                        {lodge.budget} {lodge.priceRange}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/about-bwindi/${sector.toLowerCase()}-lodges`}
                  className="mt-3 inline-block text-sm font-medium text-safari hover:underline"
                >
                  View all {sector} lodges &rarr;
                </Link>
              </div>
            );
          })}
        </div>

        <h2>Booking Tips</h2>
        <ul>
          <li><strong>Book early for peak season.</strong> June to September and December to February are the busiest months. Popular lodges sell out three to six months ahead.</li>
          <li><strong>Match your lodge to your permit.</strong> Confirm your trekking sector before booking accommodation to avoid long transfers.</li>
          <li><strong>Consider a package.</strong> Many lodges offer combined gorilla trekking and accommodation packages that include transfers, meals, and guided activities.</li>
          <li><strong>Ask about community visits.</strong> Several lodges, particularly those in Nkuringo and Rushaga, offer cultural community walks that are a highlight in themselves.</li>
        </ul>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What is the best lodge in Bwindi Impenetrable National Park?
            </summary>
            <p className="mt-3 text-dark/80">
              Sanctuary Gorilla Forest Camp is widely regarded as the finest lodge in Bwindi. It is the only camp located inside the national park, and gorillas regularly visit the camp grounds. Other excellent luxury options include Clouds Mountain Gorilla Lodge in Nkuringo and Mahogany Springs Lodge in Buhoma.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How do I choose the right Bwindi lodge?
            </summary>
            <p className="mt-3 text-dark/80">
              Choose based on three factors: your trekking sector (stay close to your assigned sector gate), your budget (luxury, midrange, or budget), and the type of experience you seek — wilderness immersion, volcano views, birding, or community interaction.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Should I stay near the park gate for gorilla trekking?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. Staying close to your assigned trekking sector gate means less travel on the morning of your trek. The briefing starts at 7:30 a.m., so a short transfer gives you more rest and a more relaxed start to the day.
            </p>
          </details>
        </div>

        <div className="not-prose mt-10 border-t border-sand/40 pt-8">
          <h2 className="font-serif text-xl font-semibold text-forest mb-5">Further Reading</h2>
          <div className="grid gap-3 sm:grid-cols-2">
                        <Link href="/guides/which-bwindi-lodge-is-right-for-you" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Which Bwindi Lodge Is Right for You?</p>
                <p className="mt-0.5 text-xs text-dark/50">A decision guide to help you choose by sector and style.</p>
              </div>
            </Link>
            <Link href="/guides/rushaga-vs-buhoma-vs-ruhija-vs-nkuringo" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Rushaga vs Buhoma vs Ruhija vs Nkuringo</p>
                <p className="mt-0.5 text-xs text-dark/50">Sector-by-sector comparison to pick the right area.</p>
              </div>
            </Link>
            <Link href="/guides/how-many-days-do-you-need-in-bwindi" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">How Many Days Do You Need in Bwindi?</p>
                <p className="mt-0.5 text-xs text-dark/50">Plan your itinerary with the right amount of time.</p>
              </div>
            </Link>
          </div>
        </div>
      </InfoPageLayout>
    </>
  );
}
