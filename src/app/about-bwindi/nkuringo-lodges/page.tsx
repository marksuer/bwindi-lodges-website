import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { lodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Nkuringo Lodges — Bwindi Gorilla Trekking',
  description:
    'Explore lodges in Bwindi\'s Nkuringo sector, known for dramatic volcano views and challenging gorilla trekking terrain. Find luxury and midrange accommodation on the Nkuringo ridge.',
  keywords: [
    'Nkuringo lodges',
    'Nkuringo sector Bwindi',
    'Clouds Mountain Gorilla Lodge',
    'Nkuringo gorilla trekking',
    'Virunga views Bwindi',
  ],
  openGraph: {
    title: 'Nkuringo Lodges — Bwindi Gorilla Trekking',
    description: 'Explore lodges in Bwindi\'s Nkuringo sector, known for dramatic volcano views and challenging gorilla trekking terrain. Find luxury and midrange accommodation on the Nkuringo ridge.',
    url: `${siteConfig.url}/about-bwindi/nkuringo-lodges`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Nkuringo Lodges — Bwindi Gorilla Trekking' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nkuringo Lodges — Bwindi Gorilla Trekking',
    description: 'Explore lodges in Bwindi\'s Nkuringo sector, known for dramatic volcano views and challenging gorilla trekking terrain. Find luxury and midrange accommodation on the Nkuringo ridge.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/nkuringo-lodges` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Nkuringo Sector Lodges — Bwindi Impenetrable Forest',
      description: 'Explore lodges in Bwindi\'s Nkuringo sector, known for Virunga volcano views and adventurous gorilla treks.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/nkuringo-lodges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What makes Nkuringo different from other Bwindi sectors?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nkuringo is perched on a ridge at over 1,900 metres with panoramic views of the Virunga volcanoes and the Albertine Rift Valley. It offers the most physically demanding trekking terrain, but rewards visitors with spectacular scenery, dramatic sunsets, and a rugged sense of adventure.',
          },
        },
        {
          '@type': 'Question',
          name: 'How difficult is gorilla trekking from Nkuringo?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nkuringo is considered the most physically challenging sector for gorilla trekking. Treks involve steep descents into the valley and equally steep ascents on the return. Good fitness is recommended, and hiring a porter is strongly advised.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I see the Virunga volcanoes from Nkuringo lodges?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Several Nkuringo lodges, including Clouds Mountain Gorilla Lodge and Nkuringo Bwindi Gorilla Lodge, offer stunning views of the Virunga volcanoes across the Albertine Rift Valley. Clear mornings and evenings provide the best viewing conditions.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Nkuringo Lodges', item: 'https://www.bwindi-lodges.com/about-bwindi/nkuringo-lodges' },
      ],
    },
  ],
};

const nkuringoLodges = lodges.filter((l) => l.sector === 'Nkuringo');

export default function NkuringoLodgesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Nkuringo Sector Lodges" breadcrumb="Nkuringo Lodges">
        <p className="text-lg leading-relaxed">
          Nkuringo is Bwindi&apos;s most dramatic sector. Perched on a ridge at over 1,900 metres above sea level, it commands breathtaking panoramic views across the Albertine Rift Valley to the Virunga volcanoes of the Congo and Rwanda. The gorilla trekking here is the most physically demanding in Bwindi, but the landscape, the sense of remoteness, and the quality of the lodges make Nkuringo a favourite among seasoned adventurers and those seeking something beyond the ordinary.
        </p>

        <h2>About Nkuringo Sector</h2>
        <p>
          Nkuringo sits on the western edge of Bwindi, separated from the main forest block by a deep valley. The sector is named after the Nkuringo gorilla group, one of the first families habituated in this part of the park. The terrain is characterised by steep ridges, deep valleys, and sweeping grasslands that give way to dense forest — a landscape quite different from the flat, enclosed feel of Buhoma.
        </p>
        <p>
          Gorilla treks from Nkuringo typically begin with a steep descent from the ridge into the valley below, followed by an equally demanding climb back up after your hour with the gorillas. The total trek can take four to eight hours, and hikers should be prepared for a genuine physical challenge. That said, the views along the way — and the sense of achievement at the end — are unmatched.
        </p>
        <p>
          Nkuringo is also notable for its community-owned lodges. Both Clouds Mountain Gorilla Lodge and Nkuringo Bwindi Gorilla Lodge channel significant revenue back to local communities, funding schools, healthcare, and conservation initiatives.
        </p>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Key Facts: Nkuringo Sector</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Altitude: over 1,900 m on the ridge</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Panoramic Virunga volcano views</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Most physically demanding trekking</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Community-owned luxury lodges</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Trek duration: 4 – 8 hours typical</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Dramatic ridgetop setting</li>
          </ul>
        </div>

        <h2>Why Choose Nkuringo</h2>
        <ul>
          <li><strong>Unmatched views:</strong> Sunrise and sunset over the Virunga volcanoes from the Nkuringo ridge are among the most spectacular sights in East Africa.</li>
          <li><strong>Adventure trekking:</strong> If you enjoy a physical challenge and want a more adventurous gorilla trekking experience, Nkuringo delivers.</li>
          <li><strong>Community impact:</strong> Staying at community-owned lodges means your tourism dollars directly support local education, healthcare, and livelihoods.</li>
          <li><strong>Fewer crowds:</strong> Nkuringo receives fewer visitors than Buhoma, offering a quieter and more exclusive feel.</li>
          <li><strong>Cross-border potential:</strong> Nkuringo&apos;s proximity to the DRC and Rwanda borders makes it possible to combine your Bwindi visit with Virunga or Volcanoes National Park gorilla treks.</li>
        </ul>

        <h2>Lodges in Nkuringo Sector</h2>
        <div className="not-prose my-6 space-y-4">
          {nkuringoLodges.map((lodge) => (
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

        <h2>Getting to Nkuringo</h2>
        <ul>
          <li><strong>From Kampala:</strong> 9 to 11 hours by road via Kabale and Kisoro, then a turn-off to the Nkuringo ridge.</li>
          <li><strong>By air:</strong> Fly to Kisoro airstrip, then drive approximately 1 to 1.5 hours to the sector.</li>
          <li><strong>From Kigali:</strong> 3 to 4 hours via the Cyanika border.</li>
          <li><strong>From Rushaga:</strong> About 1.5 to 2 hours by road — combine both sectors on a longer trip.</li>
        </ul>
        <p>
          See our <Link href="/about-bwindi/how-to-get-to-bwindi">complete transport guide</Link> for more details.
        </p>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What makes Nkuringo different from other Bwindi sectors?
            </summary>
            <p className="mt-3 text-dark/80">
              Nkuringo sits on a ridge at over 1,900 metres with panoramic views of the Virunga volcanoes and the Albertine Rift Valley. It offers the most physically demanding trekking but rewards visitors with spectacular scenery and a rugged sense of adventure that sets it apart from more accessible sectors.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How difficult is gorilla trekking from Nkuringo?
            </summary>
            <p className="mt-3 text-dark/80">
              Nkuringo is the most physically challenging sector. Treks involve steep descents into the valley and equally steep ascents on the return. Good fitness is recommended, and hiring a porter ($15) is strongly advised. Treks typically last four to eight hours.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can I see the Virunga volcanoes from Nkuringo lodges?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. Clouds Mountain Gorilla Lodge and Nkuringo Bwindi Gorilla Lodge both offer stunning views of the Virunga volcanoes across the Albertine Rift Valley. Clear mornings and evenings provide the best viewing conditions.
            </p>
          </details>
        </div>
      </InfoPageLayout>
    </>
  );
}
