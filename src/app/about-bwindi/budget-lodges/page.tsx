import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { lodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Budget Lodges Bwindi — Affordable Gorilla Trekking',
  description:
    'Find affordable lodges and camps near Bwindi Impenetrable National Park. Budget-friendly accommodation for gorilla trekking without compromising on experience.',
  keywords: [
    'budget lodges Bwindi',
    'cheap accommodation Bwindi',
    'affordable gorilla trekking lodge',
    'Bwindi budget hotels',
    'backpacker accommodation Bwindi',
  ],
  openGraph: {
    title: 'Budget Lodges Bwindi — Affordable Gorilla Trekking',
    description: 'Find affordable lodges and camps near Bwindi Impenetrable National Park. Budget-friendly accommodation for gorilla trekking without compromising on experience.',
    url: `${siteConfig.url}/about-bwindi/budget-lodges`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Budget Lodges Bwindi — Affordable Gorilla Trekking' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Budget Lodges Bwindi — Affordable Gorilla Trekking',
    description: 'Find affordable lodges and camps near Bwindi Impenetrable National Park. Budget-friendly accommodation for gorilla trekking without compromising on experience.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/budget-lodges` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Budget Lodges in Bwindi Impenetrable Forest',
      description: 'Find affordable lodges and camps near Bwindi Impenetrable National Park for gorilla trekking.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/budget-lodges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the cheapest accommodation near Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Budget lodges and community campsites near Bwindi start from around $30 to $60 per person per night. Options include Broadbill Forest Camp in Ruhija and various community-run guesthouses near each sector gate.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I camp near Bwindi Impenetrable National Park?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, camping is available at several locations near Bwindi. Community campsites and eco-camps offer tent pitches from around $10 to $20 per night, while permanent tented camps with beds and basic amenities cost $30 to $80 per person.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are budget lodges in Bwindi safe and clean?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Budget lodges in Bwindi are generally well-maintained, safe, and clean. Many are community-owned and run with pride. Expect simple rooms with mosquito nets, shared or private bathrooms, and hearty home-cooked meals.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Budget Lodges', item: 'https://www.bwindi-lodges.com/about-bwindi/budget-lodges' },
      ],
    },
  ],
};

const budgetLodges = lodges.filter((l) => l.budget === 'Budget');
const midrangeLodges = lodges.filter((l) => l.budget === 'Mid-range');

export default function BudgetLodgesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Budget Lodges in Bwindi" breadcrumb="Budget Lodges">
        <p className="text-lg leading-relaxed">
          Gorilla trekking in Bwindi does not have to break the bank. While the permit itself is a significant investment at $800, your accommodation costs can be kept remarkably low without sacrificing comfort, safety, or proximity to the park. Budget lodges and eco-camps near Bwindi offer clean rooms, filling meals, and warm hospitality — often run by local communities who benefit directly from your stay.
        </p>

        <h2>What to Expect at Budget Lodges</h2>
        <p>
          Budget accommodation near Bwindi typically offers the following:
        </p>
        <ul>
          <li><strong>Simple but clean rooms:</strong> Expect private or shared rooms with comfortable beds, mosquito nets, and basic furnishings. Rooms may be in permanent structures (bandas) or semi-permanent tented units.</li>
          <li><strong>Bathrooms:</strong> Some budget lodges offer en-suite bathrooms with hot-water showers (heated by solar or wood-burning systems). Others have shared facilities that are well-maintained.</li>
          <li><strong>Home-cooked meals:</strong> Hearty Ugandan cuisine — matoke (cooked plantain), beans, rice, vegetables, and grilled meat or fish. Meals are included in the room rate at most properties.</li>
          <li><strong>No frills:</strong> Do not expect WiFi, air conditioning, or room service. But you will find a warm welcome, stunning natural surroundings, and everything you need for a comfortable night before and after your trek.</li>
          <li><strong>Community ownership:</strong> Many budget lodges are community-owned, meaning your money flows directly into local livelihoods, schools, and healthcare.</li>
        </ul>

        <h2>Budget-Friendly Lodges</h2>
        <div className="not-prose my-6 space-y-4">
          {budgetLodges.map((lodge) => (
            <div key={lodge.slug} className="rounded-xl border border-sand/50 bg-cream/40 p-5">
              <h3 className="font-serif text-lg font-semibold text-forest">{lodge.name}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-safari">
                {lodge.sector} Sector &middot; {lodge.priceRange}
              </p>
              <p className="mt-3 text-sm text-dark/80">{lodge.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {lodge.amenities.slice(0, 4).map((h) => (
                  <span key={h} className="rounded-full bg-sand/40 px-2.5 py-0.5 text-xs text-forest">
                    {h}
                  </span>
                ))}
              </div>
              <Link
                href={`/lodges/${lodge.slug}`}
                className="mt-3 inline-block text-sm font-medium text-safari hover:underline"
              >
                View details &rarr;
              </Link>
            </div>
          ))}
        </div>

        <h2>Affordable Midrange Alternatives</h2>
        <p>
          If your budget allows a little more, Bwindi&apos;s midrange lodges offer a significant step up in comfort at moderate prices. These properties typically cost $100 to $350 per person per night and include private en-suite rooms, reliable hot water, and more varied dining.
        </p>
        <div className="not-prose my-6 space-y-4">
          {midrangeLodges.map((lodge) => (
            <div key={lodge.slug} className="rounded-xl border border-sand/50 bg-cream/40 p-5">
              <h3 className="font-serif text-lg font-semibold text-forest">{lodge.name}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-safari">
                {lodge.sector} Sector &middot; {lodge.budget} &middot; {lodge.priceRange}
              </p>
              <p className="mt-3 text-sm text-dark/80">{lodge.shortDescription}</p>
              <Link
                href={`/lodges/${lodge.slug}`}
                className="mt-3 inline-block text-sm font-medium text-safari hover:underline"
              >
                View details &rarr;
              </Link>
            </div>
          ))}
        </div>

        <h2>Tips for Saving Money on a Bwindi Trip</h2>
        <ol>
          <li><strong>Travel in the wet season.</strong> Lodge rates are often lower from March to May and October to November. Gorilla trekking still runs daily, and the forest is lush and beautiful. Check our <Link href="/about-bwindi/best-time-to-visit">best time to visit guide</Link>.</li>
          <li><strong>Book directly.</strong> Contact lodges directly rather than through intermediaries to sometimes negotiate better rates, especially for longer stays.</li>
          <li><strong>Share transport.</strong> If you are travelling independently, ask your lodge about shared transfers from Kampala or Kigali. This can cut costs significantly.</li>
          <li><strong>Cook or self-cater.</strong> A few budget camps allow self-catering. Buying local food at nearby markets is very affordable.</li>
          <li><strong>Consider Ruhija sector.</strong> As the least-visited sector, Ruhija often has the most permit availability and some of the most affordable lodges. See <Link href="/about-bwindi/ruhija-lodges">Ruhija sector lodges</Link>.</li>
          <li><strong>Combine with Lake Bunyonyi.</strong> After your trek, Lake Bunyonyi (about 1.5 hours from Rushaga) has budget-friendly lakeside accommodation where you can relax and recover.</li>
        </ol>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Key Facts: Budget Accommodation</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Budget lodges: $30 – $100 per person per night</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Camping pitches from $10 – $20 per night</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Meals typically included</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Many are community-owned</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Wet season offers lowest rates</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Porters available for $15 per trek</li>
          </ul>
        </div>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What is the cheapest accommodation near Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              Budget lodges and community campsites near Bwindi start from around $30 to $60 per person per night. Broadbill Forest Camp in Ruhija is one of the most affordable established options. Community-run guesthouses near each sector gate offer even lower rates.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can I camp near Bwindi Impenetrable National Park?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes, camping is available at several locations. Community campsites offer tent pitches from around $10 to $20 per night, while permanent tented camps with beds and basic amenities cost $30 to $80 per person. Bring a warm sleeping bag — nights at altitude can be cool.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Are budget lodges in Bwindi safe and clean?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. Budget lodges in Bwindi are generally well-maintained, safe, and clean. Many are community-owned and operated with genuine pride. Expect simple rooms with mosquito nets, clean bathrooms, and hearty home-cooked Ugandan meals.
            </p>
          </details>
        </div>
      </InfoPageLayout>
    </>
  );
}
