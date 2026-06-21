import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Gorilla Trekking in Bwindi — Complete Guide 2026',
  description:
    'Everything you need to know about gorilla trekking in Bwindi Impenetrable National Park, Uganda. Learn about permits, what to expect, fitness requirements, packing lists, and tips for the best gorilla encounter.',
  keywords: [
    'gorilla trekking Bwindi',
    'mountain gorilla trekking Uganda',
    'Bwindi gorilla experience',
    'gorilla trekking what to expect',
    'gorilla trekking tips',
  ],
  openGraph: {
    title: 'Gorilla Trekking in Bwindi — Complete Guide 2026',
    description: 'Everything you need to know about gorilla trekking in Bwindi Impenetrable National Park, Uganda. Learn about permits, what to expect, fitness requirements, packing lists, and tips for the best gorilla encounter.',
    url: `${siteConfig.url}/about-bwindi/gorilla-trekking`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Gorilla Trekking in Bwindi — Complete Guide 2026' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gorilla Trekking in Bwindi — Complete Guide 2026',
    description: 'Everything you need to know about gorilla trekking in Bwindi Impenetrable National Park, Uganda. Learn about permits, what to expect, fitness requirements, packing lists, and tips for the best gorilla encounter.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/gorilla-trekking` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Gorilla Trekking in Bwindi Impenetrable Forest — Complete Guide',
      description:
        'Everything you need to know about gorilla trekking in Bwindi Impenetrable National Park, Uganda.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/gorilla-trekking',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How long does gorilla trekking in Bwindi take?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Gorilla trekking typically takes between 2 and 8 hours depending on the location of the gorilla family. The actual time spent with the gorillas is strictly limited to one hour.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does a gorilla trekking permit cost in Uganda?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A gorilla trekking permit in Uganda costs $800 for foreign non-residents, $600 for foreign residents, and UGX 300,000 for East African citizens.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the minimum age for gorilla trekking?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The minimum age for gorilla trekking in Bwindi Impenetrable National Park is 15 years old. There is no maximum age limit, but a reasonable level of fitness is required.',
          },
        },
        {
          '@type': 'Question',
          name: 'What should I wear for gorilla trekking in Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Wear long trousers, a long-sleeved shirt, waterproof hiking boots with ankle support, gardening gloves for grabbing vegetation, a waterproof jacket, and gaiters. Colours should be neutral — greens, browns, or khaki.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I trek gorillas year-round in Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, gorilla trekking in Bwindi is available every day of the year. The dry seasons (June to September and December to February) offer easier trail conditions, but the wet season can mean fewer crowds and lush scenery.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Gorilla Trekking', item: 'https://www.bwindi-lodges.com/about-bwindi/gorilla-trekking' },
      ],
    },
  ],
};

export default function GorillaTrekkingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Gorilla Trekking in Bwindi" breadcrumb="Gorilla Trekking">
        <p className="text-lg leading-relaxed">
          Gorilla trekking in Bwindi Impenetrable National Park is one of the most extraordinary wildlife experiences on Earth. Uganda is home to roughly half of the world&apos;s remaining mountain gorillas, and Bwindi — a UNESCO World Heritage Site — shelters over 450 individuals across more than 20 habituated family groups. Encountering these gentle giants in their misty rainforest habitat is a profoundly moving, once-in-a-lifetime adventure.
        </p>

        <div className="not-prose my-8 overflow-hidden rounded-xl">
          <Image
            src="/images/babygorilla-wald.jpg"
            alt="Young mountain gorilla in Bwindi Impenetrable Forest, Uganda"
            width={1200}
            height={675}
            className="w-full object-cover"
            priority
          />
          <p className="mt-2 text-center text-xs text-dark/40">Mountain gorilla in Bwindi Impenetrable National Park, Uganda</p>
        </div>

        <h2>What Is Gorilla Trekking?</h2>
        <p>
          Gorilla trekking is a guided hike through dense tropical rainforest to find a habituated gorilla family. &ldquo;Habituated&rdquo; means the gorillas have been gradually accustomed to human presence over a period of two to three years, allowing small groups of visitors to observe them at close range without causing distress. The trek is led by experienced Uganda Wildlife Authority (UWA) rangers and trackers who know the forest intimately.
        </p>
        <p>
          Unlike a zoo visit, gorilla trekking places you in the gorillas&apos; natural environment. You walk through tangled vines, bamboo thickets, and ancient trees at altitudes between 1,160 and 2,607 metres above sea level. Every trek is different — the gorillas move freely through the forest, so the route and duration change daily.
        </p>

        <h2>How Gorilla Trekking Works</h2>
        <h3>The Morning Briefing</h3>
        <p>
          Your day begins early. Trekkers gather at one of four sector headquarters — Buhoma, Rushaga, Nkuringo, or Ruhija — at 7:30 a.m. for a briefing by UWA rangers. You will learn about the gorilla family you have been assigned, the trekking rules, and essential safety protocols. Groups are limited to eight visitors per gorilla family per day, ensuring a low-impact, intimate experience.
        </p>

        <h3>The Hike</h3>
        <p>
          After the briefing, your group sets off into the forest. Trackers who left at dawn radio the rangers with the gorillas&apos; approximate location. Depending on where the gorillas slept the previous night and how far they have moved, the hike can take anywhere from 30 minutes to six or seven hours. The terrain is steep, muddy, and densely vegetated, but porters are available to carry your daypack and lend a hand on difficult sections.
        </p>

        <h3>One Hour with the Gorillas</h3>
        <p>
          When you reach the gorilla family, you are permitted exactly one hour in their presence. This rule protects the gorillas from prolonged human exposure and the risk of disease transmission. During that hour, you will watch silverbacks drumming their chests, juveniles wrestling playfully, mothers nursing infants, and the entire family going about their daily routine of feeding and grooming. The encounter takes place at a minimum distance of seven metres, though gorillas sometimes approach more closely of their own accord.
        </p>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Key Facts: Gorilla Trekking</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Maximum 8 trekkers per gorilla family per day</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />One hour with the gorillas</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Trek duration: 30 minutes to 7 hours</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Minimum age: 15 years</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Altitude: 1,160 – 2,607 m</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Available 365 days a year</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Permit cost: $800 (foreign non-resident)</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Over 20 habituated gorilla families</li>
          </ul>
        </div>

        <h2>Gorilla Trekking Permit Costs and Booking</h2>
        <p>
          Every visitor needs a gorilla trekking permit issued by the Uganda Wildlife Authority. The current prices are $800 for foreign non-residents, $600 for foreign residents, and UGX 300,000 for East African citizens. Permits should be booked well in advance — ideally three to six months ahead for peak season (June to September and December to February). You can book directly through UWA or through a licensed tour operator. Read our dedicated <Link href="/about-bwindi/gorilla-permits">gorilla permits guide</Link> for full details.
        </p>

        <h2>Physical Requirements and Fitness Level</h2>
        <p>
          Gorilla trekking is physically demanding but achievable for most people with a reasonable fitness level. The trails are uneven, steep, and often slippery. There are no marked paths once you leave the main trail — rangers cut through the undergrowth with machetes. Altitude ranges from around 1,160 metres in Buhoma to over 2,600 metres in Ruhija, so acclimatisation can be a factor.
        </p>
        <p>
          If you have concerns about your fitness, let the UWA rangers know during the briefing. They can assign you to a gorilla family that is closer to the trailhead or on easier terrain. Porters cost around $15 and are highly recommended — they carry your bag, offer a steadying hand, and their fees support the local community directly.
        </p>

        <h2>What to Wear and Bring</h2>
        <p>
          Proper preparation makes a significant difference to your comfort and enjoyment. Here is a recommended packing list:
        </p>
        <ul>
          <li><strong>Footwear:</strong> Waterproof hiking boots with ankle support and good grip. The trails are muddy year-round.</li>
          <li><strong>Clothing:</strong> Long trousers (tucked into socks) and a long-sleeved shirt to protect against nettles, thorns, and insects. Neutral colours — greens, browns, khaki.</li>
          <li><strong>Rain gear:</strong> A lightweight waterproof jacket. Bwindi receives rain throughout the year.</li>
          <li><strong>Gloves:</strong> Gardening-style gloves for grabbing vegetation as you climb.</li>
          <li><strong>Gaiters:</strong> Optional but useful for keeping mud and ants out of your boots.</li>
          <li><strong>Daypack:</strong> Containing water (at least 2 litres), energy snacks, and a packed lunch.</li>
          <li><strong>Camera:</strong> No flash photography. A camera with a good low-light capability is ideal for the dim forest interior.</li>
          <li><strong>Sun protection:</strong> Hat, sunscreen, and sunglasses for open sections of the trail.</li>
          <li><strong>Insect repellent:</strong> DEET-based repellent is recommended.</li>
        </ul>

        <h2>The Four Trekking Sectors of Bwindi</h2>
        <p>
          Bwindi Impenetrable National Park is divided into four trekking sectors, each offering a distinct experience:
        </p>
        <h3>Buhoma Sector</h3>
        <p>
          The original and most established sector, Buhoma is the most accessible from the northern entrance. It has excellent infrastructure and a range of accommodation options from luxury to budget. The terrain is generally less steep than other sectors, making it a good choice for less experienced hikers. Explore <Link href="/about-bwindi/buhoma-lodges">Buhoma sector lodges</Link>.
        </p>
        <h3>Rushaga Sector</h3>
        <p>
          Rushaga in the south has the highest number of habituated gorilla families, which means more permit availability. The terrain is moderately challenging with beautiful scenery. It is closer to Lake Bunyonyi, making it easy to combine gorilla trekking with a lake visit. See <Link href="/about-bwindi/rushaga-lodges">Rushaga sector lodges</Link>.
        </p>
        <h3>Nkuringo Sector</h3>
        <p>
          Nkuringo offers dramatic ridgetop views of the Virunga volcanoes and Albertine Rift Valley. The terrain is the most physically demanding, with steep ascents and descents. It rewards trekkers with spectacular scenery and a more rugged, adventurous experience. Browse <Link href="/about-bwindi/nkuringo-lodges">Nkuringo sector lodges</Link>.
        </p>
        <h3>Ruhija Sector</h3>
        <p>
          Ruhija is the highest-altitude sector and the least visited, offering a quieter trekking experience. It is renowned for exceptional birding, including the rare African Green Broadbill. The cooler temperatures and misty atmosphere add to its mystique. View <Link href="/about-bwindi/ruhija-lodges">Ruhija sector lodges</Link>.
        </p>

        <h2>Tips for the Best Gorilla Trekking Experience</h2>
        <ol>
          <li><strong>Book permits early.</strong> Peak-season permits sell out months in advance. Plan at least six months ahead for the best availability.</li>
          <li><strong>Hire a porter.</strong> For $15, a porter carries your bag and helps you on steep sections. The money goes directly to the local community.</li>
          <li><strong>Stay close to the trailhead.</strong> Choose a lodge near your assigned trekking sector to minimise early-morning travel. Browse our <Link href="/about-bwindi/best-lodges">guide to the best lodges in Bwindi</Link>.</li>
          <li><strong>Train beforehand.</strong> Spend a few weeks walking hills, climbing stairs, or doing light cardio to prepare your legs and lungs.</li>
          <li><strong>Follow the rules.</strong> Maintain a seven-metre distance, do not use flash, and do not eat or drink near the gorillas. If you feel unwell on the day, inform the rangers — you may be asked to stay back to protect the gorillas from illness.</li>
          <li><strong>Be patient.</strong> The trek can be long and tiring, but the moment you sit with a gorilla family in their forest home, every step is worth it.</li>
        </ol>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How long does gorilla trekking in Bwindi take?
            </summary>
            <p className="mt-3 text-dark/80">
              Gorilla trekking typically takes between 2 and 8 hours depending on the location of the gorilla family that day. The actual time spent with the gorillas is strictly limited to one hour. Treks from Buhoma tend to be shorter on average, while Nkuringo and Ruhija treks can be longer and more strenuous.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How much does a gorilla trekking permit cost in Uganda?
            </summary>
            <p className="mt-3 text-dark/80">
              A gorilla trekking permit costs $800 for foreign non-residents, $600 for foreign residents, and UGX 300,000 for East African citizens. Permits are issued by the Uganda Wildlife Authority and can be booked directly or through a licensed tour operator.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What is the minimum age for gorilla trekking?
            </summary>
            <p className="mt-3 text-dark/80">
              The minimum age for gorilla trekking in Bwindi Impenetrable National Park is 15 years old. There is no maximum age limit, but all participants should be in reasonable physical health. Families with younger children can explore alternative activities such as nature walks and community visits.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What should I wear for gorilla trekking in Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              Wear long trousers tucked into socks, a long-sleeved shirt, waterproof hiking boots with ankle support, gardening gloves, a waterproof jacket, and optionally gaiters. Stick to neutral colours — greens, browns, or khaki. Avoid bright colours and strong perfumes.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can I trek gorillas year-round in Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes, gorilla trekking in Bwindi is available every day of the year. The dry seasons (June to September and December to February) offer easier trail conditions, but the wet season can mean fewer crowds and lush, vibrant scenery. Read our <Link href="/about-bwindi/best-time-to-visit" className="text-safari hover:underline">best time to visit guide</Link> for seasonal details.
            </p>
          </details>
        </div>

        <div className="not-prose mt-10 border-t border-sand/40 pt-8">
          <h2 className="font-serif text-xl font-semibold text-forest mb-5">Further Reading</h2>
          <div className="grid gap-3 sm:grid-cols-2">
                        <Link href="/guides/complete-guide-gorilla-trekking-bwindi" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Complete Guide to Gorilla Trekking in Bwindi</p>
                <p className="mt-0.5 text-xs text-dark/50">In-depth guide covering every aspect of the trek.</p>
              </div>
            </Link>
            <Link href="/guides/what-to-pack-gorilla-trekking" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">What to Pack for Gorilla Trekking</p>
                <p className="mt-0.5 text-xs text-dark/50">The definitive packing list — what you need, what to leave behind.</p>
              </div>
            </Link>
            <Link href="/guides/how-difficult-is-gorilla-trekking" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">How Difficult Is Gorilla Trekking?</p>
                <p className="mt-0.5 text-xs text-dark/50">Fitness requirements, terrain, and what to realistically expect.</p>
              </div>
            </Link>
          </div>
        </div>
      </InfoPageLayout>
    </>
  );
}
