import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { lodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Ruhija Lodges — Gorilla Trekking & Birding',
  description:
    'Discover lodges in Bwindi\'s Ruhija sector, the highest-altitude and least-visited gorilla trekking area. Ideal for birders seeking the rare African Green Broadbill.',
  keywords: [
    'Ruhija lodges',
    'Ruhija sector Bwindi',
    'Ruhija birding',
    'African Green Broadbill',
    'Ruhija gorilla trekking',
  ],
  openGraph: {
    title: 'Ruhija Lodges — Gorilla Trekking & Birding',
    description: 'Discover lodges in Bwindi\'s Ruhija sector, the highest-altitude and least-visited gorilla trekking area. Ideal for birders seeking the rare African Green Broadbill.',
    url: `${siteConfig.url}/about-bwindi/ruhija-lodges`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Ruhija Lodges — Gorilla Trekking & Birding' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ruhija Lodges — Gorilla Trekking & Birding',
    description: 'Discover lodges in Bwindi\'s Ruhija sector, the highest-altitude and least-visited gorilla trekking area. Ideal for birders seeking the rare African Green Broadbill.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/ruhija-lodges` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Ruhija Sector Lodges — Bwindi Impenetrable Forest',
      description: 'Discover lodges in Bwindi\'s Ruhija sector, the highest-altitude and least-visited gorilla trekking area.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/ruhija-lodges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Why is Ruhija good for birdwatching?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ruhija sits at over 2,300 metres in a transitional forest zone that supports rare montane bird species. It is one of the best places in the world to see the African Green Broadbill, along with other Albertine Rift endemics like Shelley\'s Crimsonwing, Ruwenzori Turaco, and Handsome Francolin.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Ruhija sector quieter than other Bwindi sectors?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Ruhija is the least-visited sector in Bwindi, attracting fewer tourists than Buhoma or Rushaga. This means a quieter, more intimate trekking experience with fewer people at the briefing point and on the trails.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the altitude at Ruhija sector?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ruhija is the highest sector in Bwindi at over 2,300 metres above sea level. Temperatures are cooler than at lower sectors, and misty conditions are common. Warm layers and waterproof clothing are essential.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Ruhija Lodges', item: 'https://www.bwindi-lodges.com/about-bwindi/ruhija-lodges' },
      ],
    },
  ],
};

const ruhijaLodges = lodges.filter((l) => l.sector === 'Ruhija');

export default function RuhijaLodgesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Ruhija Sector Lodges" breadcrumb="Ruhija Lodges">
        <p className="text-lg leading-relaxed">
          Ruhija is Bwindi&apos;s hidden gem — the highest, coolest, and least-visited of the park&apos;s four gorilla trekking sectors. Sitting at over 2,300 metres above sea level in the eastern part of the forest, Ruhija offers a distinctly different atmosphere: mist-shrouded bamboo groves, a quieter trekking experience, and some of the finest birdwatching in all of Africa. If you want mountain gorillas without the crowds — and perhaps a glimpse of the rare African Green Broadbill — Ruhija is the sector to choose.
        </p>

        <h2>About Ruhija Sector</h2>
        <p>
          Ruhija occupies the highest part of Bwindi Impenetrable National Park and sits along the edge of the Albertine Rift — the western branch of the Great Rift Valley that separates Uganda from the Democratic Republic of Congo. This geological boundary is one of the world&apos;s great biodiversity hotspots, and Ruhija&apos;s position at the rift escarpment is a key reason why the sector supports such a concentration of rare Albertine Rift endemic species. The Virunga volcano chain, shared between Uganda, Rwanda, and the DRC, is home to the other mountain gorilla population, the Virunga Massif, and on clear days Ruhija offers distant views toward this same volcanic landscape.
        </p>
        <p>
          The landscape is a mosaic of montane forest, bamboo zones, and open ridges that offer long views across the park canopy. Temperatures are noticeably cooler than in lower sectors — expect daytime highs of 15 to 20 degrees Celsius and chilly evenings that may dip to 5 to 10 degrees.
        </p>
        <p>
          The sector has two habituated gorilla families — Bitukura and Oruzogo — both named after features of their forest territory. Treks from Ruhija follow trails through dense bamboo and montane forest, and while the altitude adds a physical element, the terrain is not as steep as Nkuringo. Treks typically take three to six hours.
        </p>
        <p>
          Ruhija&apos;s real distinction lies in its birdlife. The sector sits in a transitional altitudinal zone that supports an exceptional concentration of Albertine Rift endemic species. Birders travel here specifically for the African Green Broadbill — a small, jewel-like bird found only in a few locations in the Albertine Rift. Other targets include Shelley&apos;s Crimsonwing, Ruwenzori Turaco, Handsome Francolin, and Short-tailed Warbler.
        </p>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Key Facts: Ruhija Sector</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Highest sector: over 2,300 m altitude</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Least-visited sector in Bwindi</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Home to Bitukura and Oruzogo gorilla groups</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Premier birding destination (African Green Broadbill)</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Cooler temperatures (5 – 20 °C)</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Trek duration: 3 – 6 hours typical</li>
          </ul>
        </div>

        <h2>Why Choose Ruhija</h2>
        <ul>
          <li><strong>Fewest visitors:</strong> Ruhija sees fewer tourists than any other sector, creating a quieter and more intimate gorilla encounter.</li>
          <li><strong>World-class birding:</strong> If birdwatching is a priority, Ruhija is unrivalled. The African Green Broadbill alone draws birders from around the world.</li>
          <li><strong>Unique atmosphere:</strong> The high-altitude mist, bamboo groves, and cool mountain air give Ruhija a distinctive character quite unlike the warmer, lower sectors.</li>
          <li><strong>Budget-friendly:</strong> Accommodation in Ruhija tends to be more affordable than in Buhoma, and permits may be more readily available due to lower demand.</li>
          <li><strong>Accessible from Queen Elizabeth NP:</strong> Ruhija is the closest Bwindi sector to Queen Elizabeth National Park, making it convenient for travellers combining gorilla trekking with a wider Uganda safari. See our <Link href="/about-bwindi/uganda-safari">Uganda safari guide</Link>.</li>
        </ul>

        <h2>Lodges in Ruhija Sector</h2>
        <div className="not-prose my-6 space-y-4">
          {ruhijaLodges.map((lodge) => (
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

        <h2>Getting to Ruhija</h2>
        <ul>
          <li><strong>From Kampala:</strong> 7 to 9 hours by road via Mbarara and Kabale. Ruhija is the closest sector to Kampala.</li>
          <li><strong>From Queen Elizabeth NP:</strong> About 3 to 4 hours by road through Ishasha sector — a scenic route where you may spot tree-climbing lions.</li>
          <li><strong>By air:</strong> Fly to Kihihi airstrip, then drive approximately 2 to 3 hours.</li>
        </ul>
        <p>
          See our <Link href="/about-bwindi/how-to-get-to-bwindi">transport guide</Link> for detailed route information.
        </p>

        <h2>Packing for Ruhija</h2>
        <p>
          Ruhija&apos;s high altitude means cooler temperatures and more frequent mist and rain. In addition to standard gorilla trekking gear, bring:
        </p>
        <ul>
          <li>A warm fleece or down jacket for evenings</li>
          <li>Thermal base layers if you feel the cold</li>
          <li>Waterproof outer layer (essential year-round)</li>
          <li>A warm hat and gloves for early morning</li>
          <li>Binoculars if you are interested in birdwatching</li>
        </ul>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Why is Ruhija good for birdwatching?
            </summary>
            <p className="mt-3 text-dark/80">
              Ruhija sits at over 2,300 metres in a transitional forest zone that supports rare montane bird species. It is one of the best places in the world to see the African Green Broadbill, along with other Albertine Rift endemics like Shelley&apos;s Crimsonwing, Ruwenzori Turaco, and Handsome Francolin.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Is Ruhija sector quieter than other Bwindi sectors?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. Ruhija is the least-visited sector in Bwindi, attracting fewer tourists than Buhoma or Rushaga. This means a quieter, more intimate trekking experience with fewer people on the trails. It is ideal for travellers who prefer solitude and exclusivity.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What is the altitude at Ruhija sector?
            </summary>
            <p className="mt-3 text-dark/80">
              Ruhija is the highest sector in Bwindi at over 2,300 metres above sea level. Temperatures are cooler, ranging from about 5 degrees at night to 20 degrees during the day. Warm clothing and waterproof layers are essential year-round.
            </p>
          </details>
        </div>
      </InfoPageLayout>
    </>
  );
}
