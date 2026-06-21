import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { lodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Buhoma Lodges — Bwindi\'s Most Accessible Sector',
  description:
    'Explore lodges in Bwindi\'s Buhoma sector, the oldest and most accessible gorilla trekking area. Compare luxury, midrange, and budget accommodation near the Buhoma park gate.',
  keywords: [
    'Buhoma lodges',
    'Buhoma sector Bwindi',
    'accommodation Buhoma',
    'Buhoma gorilla trekking',
    'where to stay Buhoma',
  ],
  openGraph: {
    title: 'Buhoma Lodges — Bwindi\'s Most Accessible Sector',
    description: 'Explore lodges in Bwindi\'s Buhoma sector, the oldest and most accessible gorilla trekking area. Compare luxury, midrange, and budget accommodation near the Buhoma park gate.',
    url: `${siteConfig.url}/about-bwindi/buhoma-lodges`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Buhoma Lodges — Bwindi\'s Most Accessible Sector' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buhoma Lodges — Bwindi\'s Most Accessible Sector',
    description: 'Explore lodges in Bwindi\'s Buhoma sector, the oldest and most accessible gorilla trekking area. Compare luxury, midrange, and budget accommodation near the Buhoma park gate.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/buhoma-lodges` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Buhoma Sector Lodges — Bwindi Impenetrable Forest',
      description: 'Explore lodges in Bwindi\'s Buhoma sector, the oldest and most accessible gorilla trekking area.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/buhoma-lodges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Why is Buhoma the most popular sector in Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Buhoma was the first sector opened for gorilla trekking and has the most established infrastructure. It is the most accessible sector from the north, has the widest range of accommodation options, and generally offers shorter, less strenuous treks than other sectors.',
          },
        },
        {
          '@type': 'Question',
          name: 'How many gorilla families are habituated in Buhoma?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Buhoma has several habituated gorilla families including the well-known Mubare, Habinyanja, and Rushegura groups. Mubare was the first gorilla family habituated for tourism in Bwindi, back in 1993.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I get to Buhoma sector?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Buhoma is reached via Kabale and Kanungu from the north. The drive from Kampala takes 8 to 10 hours, or you can fly to Kihihi airstrip (about 1.5 hours\' drive from Buhoma). From Kigali, Rwanda, the drive is about 4 to 5 hours via Cyanika border.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Buhoma Lodges', item: 'https://www.bwindi-lodges.com/about-bwindi/buhoma-lodges' },
      ],
    },
  ],
};

const buhomaLodges = lodges.filter((l) => l.sector === 'Buhoma');

export default function BuhomaLodgesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Buhoma Sector Lodges" breadcrumb="Buhoma Lodges">
        <p className="text-lg leading-relaxed">
          Buhoma is the original gateway to gorilla trekking in Bwindi Impenetrable National Park. Located on the park&apos;s northern edge, it was the first sector opened for tourism in 1993 and remains the most popular and well-established trekking base. With the widest range of accommodation options in Bwindi — from premium tented camps inside the forest to comfortable midrange lodges — Buhoma is the natural choice for first-time visitors and seasoned trekkers alike.
        </p>

        <h2>About Buhoma Sector</h2>
        <p>
          Buhoma sits at an altitude of around 1,500 metres on the northern edge of Bwindi forest. The sector is the most accessible in the park, reachable by road from Kabale (approximately three hours) or from Kihihi airstrip (about 1.5 hours). The well-maintained access road and established community infrastructure make it particularly convenient for travellers with limited time or those who prefer not to endure the rougher roads leading to other sectors.
        </p>
        <p>
          The sector is home to several habituated gorilla families, including Mubare — the very first gorilla group habituated for tourism in Uganda. Treks from Buhoma tend to be shorter and less strenuous than those from Nkuringo or Ruhija, as the terrain is relatively gentler and the gorilla families often stay close to the trailhead. That said, every trek is different, and the gorillas move where they please.
        </p>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Key Facts: Buhoma Sector</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />First sector opened for gorilla trekking (1993)</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Altitude: approximately 1,500 m</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Home to Mubare, Habinyanja, and Rushegura groups</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Generally shorter, less strenuous treks</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Most developed tourism infrastructure</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Nearest airstrip: Kihihi (1.5 hours)</li>
          </ul>
        </div>

        <h2>Why Choose Buhoma</h2>
        <ul>
          <li><strong>Accessibility:</strong> Buhoma is the easiest sector to reach, with better roads and the closest airstrip connection. If you are short on time or do not want a very long transfer, Buhoma is ideal.</li>
          <li><strong>Range of accommodation:</strong> From the exclusive Sanctuary Gorilla Forest Camp inside the park to comfortable midrange options like Buhoma Lodge, the sector offers the widest choice of places to stay.</li>
          <li><strong>Moderate trekking difficulty:</strong> The terrain around Buhoma is generally less steep than Nkuringo or Ruhija, making it accessible to a wider range of fitness levels.</li>
          <li><strong>Cultural activities:</strong> The Buhoma community offers village walks, traditional dance performances, and visits to the local hospital and school.</li>
          <li><strong>Waterfall trail:</strong> A beautiful 3-hour guided waterfall hike is available for those wanting to explore the forest beyond gorilla trekking.</li>
        </ul>

        <h2>Lodges in Buhoma Sector</h2>
        <div className="not-prose my-6 space-y-4">
          {buhomaLodges.map((lodge) => (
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
              <div className="mt-2 flex flex-wrap gap-2">
                {lodge.amenities.map((a) => (
                  <span key={a} className="text-xs text-dark/50">{a}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2>Getting to Buhoma</h2>
        <p>
          Buhoma is reached from the north, via Kabale and Kanungu. The main routes include:
        </p>
        <ul>
          <li><strong>From Kampala by road:</strong> An 8 to 10-hour drive (approximately 450 km) through Mbarara and Kabale. The road is tarmacked for most of the way.</li>
          <li><strong>By air:</strong> Charter or scheduled flights land at Kihihi airstrip, about 1.5 hours&apos; drive from Buhoma. This is the fastest option. Read our <Link href="/about-bwindi/how-to-get-to-bwindi">complete transport guide</Link>.</li>
          <li><strong>From Kigali, Rwanda:</strong> A 4 to 5-hour drive via the Cyanika border crossing. Many visitors combine Rwanda and Uganda.</li>
        </ul>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Why is Buhoma the most popular sector in Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              Buhoma was the first sector opened for gorilla trekking in 1993 and has the most established infrastructure. It is the most accessible from the north, has the widest range of accommodation, and generally offers shorter treks than other sectors.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How many gorilla families are in Buhoma?
            </summary>
            <p className="mt-3 text-dark/80">
              Buhoma has several habituated gorilla families including the famous Mubare group (the first habituated family in Bwindi), Habinyanja, and Rushegura. The exact number can change as new families are habituated and groups split or merge.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How do I get to Buhoma sector?
            </summary>
            <p className="mt-3 text-dark/80">
              Buhoma is reached via Kabale and Kanungu from the north. The drive from Kampala takes 8 to 10 hours. You can also fly to Kihihi airstrip (about 1.5 hours&apos; drive) or drive from Kigali, Rwanda, in 4 to 5 hours via the Cyanika border.
            </p>
          </details>
        </div>

        <div className="not-prose mt-10 border-t border-sand/40 pt-8">
          <h2 className="font-serif text-xl font-semibold text-forest mb-5">Further Reading</h2>
          <div className="grid gap-3 sm:grid-cols-2">
                        <Link href="/guides/buhoma-complete-visitor-guide" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Buhoma: Complete Visitor Guide</p>
                <p className="mt-0.5 text-xs text-dark/50">Everything to see, do, and know in the Buhoma sector.</p>
              </div>
            </Link>
            <Link href="/guides/things-to-do-buhoma-besides-gorilla-trekking" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Things to Do Around Buhoma Besides Gorilla Trekking</p>
                <p className="mt-0.5 text-xs text-dark/50">Community trails, birding, waterfalls, and more.</p>
              </div>
            </Link>
            <Link href="/guides/complete-guide-gorilla-trekking-bwindi" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Complete Guide to Gorilla Trekking in Bwindi</p>
                <p className="mt-0.5 text-xs text-dark/50">Full trek guide from permits to the encounter.</p>
              </div>
            </Link>
          </div>
        </div>
      </InfoPageLayout>
    </>
  );
}
