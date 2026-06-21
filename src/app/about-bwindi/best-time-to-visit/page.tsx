import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Best Time to Visit Bwindi — Month-by-Month Guide',
  description:
    'Plan your gorilla trekking trip with our month-by-month guide to Bwindi weather, seasons, and permit availability. Gorilla trekking runs year-round, but timing affects trail conditions and crowds.',
  keywords: [
    'best time to visit Bwindi',
    'Bwindi weather',
    'gorilla trekking season',
    'Bwindi dry season',
    'when to visit Bwindi',
  ],
  openGraph: {
    title: 'Best Time to Visit Bwindi — Month-by-Month Guide',
    description: 'Plan your gorilla trekking trip with our month-by-month guide to Bwindi weather, seasons, and permit availability. Gorilla trekking runs year-round, but timing affects trail conditions and crowds.',
    url: `${siteConfig.url}/about-bwindi/best-time-to-visit`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Best Time to Visit Bwindi — Month-by-Month Guide' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Time to Visit Bwindi — Month-by-Month Guide',
    description: 'Plan your gorilla trekking trip with our month-by-month guide to Bwindi weather, seasons, and permit availability. Gorilla trekking runs year-round, but timing affects trail conditions and crowds.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/best-time-to-visit` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Best Time to Visit Bwindi Impenetrable Forest',
      description: 'Month-by-month guide to Bwindi weather, seasons, and gorilla trekking conditions.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/best-time-to-visit',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the best month to visit Bwindi for gorilla trekking?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The best months for gorilla trekking are during the dry seasons: June to September and December to February. Trails are drier and less muddy, making the hike more comfortable. However, gorilla trekking is available every day of the year.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you trek gorillas in Bwindi during the rainy season?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Gorilla trekking operates year-round in Bwindi, including during the rainy seasons (March to May and October to November). Trails are muddier and more slippery, but the forest is lush, lodge rates are lower, and there are fewer other visitors.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the temperature in Bwindi Impenetrable Forest?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Temperatures in Bwindi range from 7 to 20 degrees Celsius depending on altitude and time of day. Lower sectors like Buhoma are warmer (12 to 20°C), while higher areas like Ruhija are cooler (7 to 15°C). Nights are always cool.',
          },
        },
        {
          '@type': 'Question',
          name: 'When is the cheapest time to visit Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The cheapest time is during the wet season months of March to May and October to November. Lodge rates are often 20 to 40 percent lower, and gorilla permits are easier to secure. The trade-off is muddier trails and more rain.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Best Time to Visit', item: 'https://www.bwindi-lodges.com/about-bwindi/best-time-to-visit' },
      ],
    },
  ],
};

export default function BestTimeToVisitPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Best Time to Visit Bwindi" breadcrumb="Best Time to Visit">
        <p className="text-lg leading-relaxed">
          Gorilla trekking in Bwindi Impenetrable National Park operates 365 days a year, so there is never a wrong time to visit. However, the time of year significantly affects trail conditions, crowds, lodge prices, and the overall character of your experience. This month-by-month guide helps you decide when to plan your trip based on your priorities — whether that is dry trails, lower prices, lush scenery, or the best chance of securing a gorilla permit.
        </p>

        <h2>Bwindi&apos;s Two Seasons</h2>
        <p>
          Bwindi lies near the equator at altitudes between 1,160 and 2,607 metres. Its climate is characterised by two main patterns:
        </p>
        <ul>
          <li><strong>Dry seasons:</strong> June to September (long dry) and December to February (short dry). Trails are drier, less muddy, and generally easier to navigate. These are the peak tourist months.</li>
          <li><strong>Wet seasons:</strong> March to May (long rains) and October to November (short rains). The forest receives heavier rainfall, trails become muddier and more slippery, but the vegetation is at its most lush and vibrant.</li>
        </ul>
        <p>
          It is important to note that Bwindi is a tropical rainforest — it can rain at any time of year. Even during the dry season, afternoon showers are common. Waterproof clothing is essential regardless of when you visit.
        </p>

        <h2>Month-by-Month Breakdown</h2>

        <div className="not-prose my-6 space-y-3">
          {[
            { month: 'January', season: 'Dry', desc: 'Warm and relatively dry. Good trekking conditions with moderate tourist numbers. A fine time to visit before the rains begin in March.' },
            { month: 'February', season: 'Dry', desc: 'Similar to January — dry and pleasant. Last month of the short dry season. Permits may be easier to find than in peak months.' },
            { month: 'March', season: 'Wet', desc: 'The long rains begin. Trails become muddy. Fewer visitors and lower lodge rates. The forest is green and alive with activity.' },
            { month: 'April', season: 'Wet', desc: 'Peak of the long rainy season. Heaviest rainfall. Challenging trekking conditions, but the fewest crowds and best rates of the year.' },
            { month: 'May', season: 'Wet', desc: 'Rains begin to ease towards the end of the month. Still good value for accommodation. Trails are wet but manageable.' },
            { month: 'June', season: 'Dry', desc: 'Start of the long dry season and peak tourist period. Excellent trekking conditions. Book permits and lodges well in advance.' },
            { month: 'July', season: 'Dry', desc: 'Peak dry season. The busiest month alongside August. Best trail conditions. Permits sell out early. Premium lodge rates.' },
            { month: 'August', season: 'Dry', desc: 'Peak season continues. Ideal weather for trekking. Very popular with European and North American travellers on summer holidays.' },
            { month: 'September', season: 'Dry', desc: 'Last month of the long dry season. Still excellent conditions. Slightly fewer visitors than July and August. Good balance of weather and availability.' },
            { month: 'October', season: 'Wet', desc: 'Short rains begin. Trails get muddier. Tourist numbers drop. Lodge rates decrease. A good shoulder-season choice.' },
            { month: 'November', season: 'Wet', desc: 'Short rains continue. Fewer visitors. Budget-friendly rates. The forest is lush and photogenic despite the rain.' },
            { month: 'December', season: 'Dry', desc: 'Short dry season begins. Popular with holiday travellers. Good conditions but book early as Christmas and New Year are in demand.' },
          ].map((m) => (
            <div key={m.month} className="flex gap-4 rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
              <div className="w-24 flex-shrink-0">
                <p className="font-serif text-lg font-semibold text-forest">{m.month}</p>
                <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${m.season === 'Dry' ? 'bg-sand/60 text-forest' : 'bg-soft-olive/30 text-olive'}`}>
                  {m.season}
                </span>
              </div>
              <p className="text-sm text-dark/80">{m.desc}</p>
            </div>
          ))}
        </div>

        <h2>Weather and Temperatures</h2>
        <p>
          Bwindi&apos;s altitude creates a pleasantly cool tropical climate that is quite different from the hot lowlands of Uganda:
        </p>
        <ul>
          <li><strong>Daytime temperatures:</strong> 15 to 25 degrees Celsius at lower altitudes (Buhoma, Rushaga); 10 to 20 degrees at higher altitudes (Ruhija).</li>
          <li><strong>Night-time temperatures:</strong> 7 to 14 degrees Celsius. It gets genuinely cold at night, especially in Ruhija. Warm layers are needed.</li>
          <li><strong>Rainfall:</strong> Bwindi receives 1,400 to 1,900 mm of rain annually. Rain can occur in any month, but is heaviest from March to May.</li>
          <li><strong>Humidity:</strong> High year-round (70 to 90 percent). The forest interior is humid and can feel close, even on cool days.</li>
        </ul>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Quick Comparison</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="font-medium text-forest">Dry Season (Jun–Sep, Dec–Feb)</h4>
              <ul className="mt-2 space-y-1 text-sm text-dark/80">
                <li>+ Drier trails, easier hiking</li>
                <li>+ Best overall trekking conditions</li>
                <li>- Higher lodge rates</li>
                <li>- Permits sell out faster</li>
                <li>- More visitors at briefing points</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-forest">Wet Season (Mar–May, Oct–Nov)</h4>
              <ul className="mt-2 space-y-1 text-sm text-dark/80">
                <li>+ Lower lodge rates (20–40% less)</li>
                <li>+ Easier permit availability</li>
                <li>+ Fewer crowds, more intimate</li>
                <li>+ Lush, green, photogenic forest</li>
                <li>- Muddier, more slippery trails</li>
              </ul>
            </div>
          </div>
        </div>

        <h2>Gorilla Trekking Is Year-Round</h2>
        <p>
          The most important thing to understand is that gorilla trekking runs every single day of the year, rain or shine. The gorillas do not migrate or hibernate — they move through the forest daily regardless of weather. A rainy day does not cancel your trek. Your ranger-led group will head into the forest as planned, and the experience of finding gorillas in the misty rain can be even more atmospheric and memorable than a dry-season encounter.
        </p>
        <p>
          The choice of season is really about your comfort preferences and budget, not about the quality of the gorilla encounter itself.
        </p>

        <h2>When to Book</h2>
        <p>
          Regardless of when you plan to visit, booking early is advisable:
        </p>
        <ul>
          <li><strong>Peak season (Jun–Sep, Dec–Feb):</strong> Book gorilla permits and accommodation at least 3 to 6 months in advance. Popular lodges and permit dates sell out quickly.</li>
          <li><strong>Wet season (Mar–May, Oct–Nov):</strong> Permits are more readily available, but booking 1 to 3 months ahead is still recommended to secure your preferred lodge and dates.</li>
        </ul>
        <p>
          Read our <Link href="/about-bwindi/gorilla-permits">gorilla permits guide</Link> for details on booking and availability, browse our <Link href="/about-bwindi/best-lodges">best lodges guide</Link> to find accommodation that matches your travel dates, or see our detailed <Link href="/guides/best-time-to-visit-uganda">month-by-month guide to the best time to visit Uganda</Link> for a complete seasonal breakdown.
        </p>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What is the best month to visit Bwindi for gorilla trekking?
            </summary>
            <p className="mt-3 text-dark/80">
              The best months are during the dry seasons: June to September and December to February. Trails are drier and more comfortable. However, gorilla trekking is available every day of the year, and wet-season visits have their own advantages including lower prices and fewer crowds.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can you trek gorillas during the rainy season?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. Gorilla trekking operates year-round including during the rainy seasons. Trails are muddier, but the forest is lush, lodge rates are lower, and there are fewer visitors. Waterproof clothing and good hiking boots are essential.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What is the temperature in Bwindi Impenetrable Forest?
            </summary>
            <p className="mt-3 text-dark/80">
              Temperatures range from 7 to 25 degrees Celsius depending on altitude and time of day. Lower sectors like Buhoma are warmer, while Ruhija at over 2,300 metres is noticeably cooler. Nights are always cool and warm layers are needed.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              When is the cheapest time to visit Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              The cheapest time is during the wet season months of March to May and October to November. Lodge rates are typically 20 to 40 percent lower, and gorilla permits are easier to secure. See our <Link href="/about-bwindi/budget-lodges" className="text-safari hover:underline">budget lodges guide</Link> for more money-saving tips.
            </p>
          </details>
        </div>

        <div className="not-prose mt-10 border-t border-sand/40 pt-8">
          <h2 className="font-serif text-xl font-semibold text-forest mb-5">Further Reading</h2>
          <div className="grid gap-3 sm:grid-cols-2">
                        <Link href="/guides/best-time-to-visit-uganda" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">When Is the Best Time to Visit Uganda for Gorilla Trekking?</p>
                <p className="mt-0.5 text-xs text-dark/50">Detailed month-by-month guide with seasonal tips.</p>
              </div>
            </Link>
            <Link href="/guides/gorilla-trekking-cost-uganda" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">How Much Does Gorilla Trekking Cost in Uganda?</p>
                <p className="mt-0.5 text-xs text-dark/50">Prices vary by season — see our full cost guide.</p>
              </div>
            </Link>
            <Link href="/guides/complete-guide-gorilla-trekking-bwindi" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Complete Guide to Gorilla Trekking in Bwindi</p>
                <p className="mt-0.5 text-xs text-dark/50">Start here for your full trek planning.</p>
              </div>
            </Link>
          </div>
        </div>
      </InfoPageLayout>
    </>
  );
}
