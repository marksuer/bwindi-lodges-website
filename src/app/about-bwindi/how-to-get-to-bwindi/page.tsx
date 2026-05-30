import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';

export const metadata: Metadata = {
  title: 'How to Get to Bwindi Impenetrable Forest — Transport Guide',
  description:
    'Complete transport guide to Bwindi Impenetrable National Park. How to travel from Kampala, Entebbe, and Kigali by road, charter flight, or scheduled air service.',
  keywords: [
    'how to get to Bwindi',
    'Bwindi transport',
    'flights to Bwindi',
    'Kampala to Bwindi',
    'Kigali to Bwindi',
    'Bwindi road conditions',
  ],
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'How to Get to Bwindi Impenetrable Forest',
      description: 'Complete transport guide covering road, air, and cross-border options for reaching Bwindi.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/how-to-get-to-bwindi',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How long does it take to drive from Kampala to Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The drive from Kampala to Bwindi takes 8 to 10 hours (approximately 450 to 500 km depending on sector). The road is tarmacked most of the way, with the last section on murram (gravel) roads. Most visitors break the journey in Kabale or Lake Bunyonyi.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I fly to Bwindi Impenetrable National Park?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Scheduled and charter flights operate from Entebbe International Airport to Kihihi and Kisoro airstrips, both within 1 to 2 hours\' drive of Bwindi. Flight time is approximately 1 hour. Airlines include Aerolink Uganda and charter operators.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I reach Bwindi from Kigali, Rwanda?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Kigali is only 3 to 5 hours from Bwindi by road, making it the shortest international route. You cross at the Cyanika border post. This route is popular with travellers combining Rwanda and Uganda gorilla experiences.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need a 4x4 vehicle to reach Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A 4x4 vehicle is strongly recommended, especially during the rainy season. The last stretches of road to all sectors are unpaved and can become very muddy and rutted. During the dry season, a sturdy 2WD vehicle may manage on some routes, but 4x4 is always safer.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'How to Get There', item: 'https://www.bwindi-lodges.com/about-bwindi/how-to-get-to-bwindi' },
      ],
    },
  ],
};

export default function HowToGetToBwindiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="How to Get to Bwindi" breadcrumb="How to Get There">
        <p className="text-lg leading-relaxed">
          Bwindi Impenetrable National Park is located in south-western Uganda, close to the borders of the Democratic Republic of the Congo and Rwanda. Getting there requires some planning, but multiple transport options — by road, by air, or from neighbouring Rwanda — make the park accessible to all travellers. This guide covers every route, including driving times, flight options, road conditions, and practical tips.
        </p>

        <h2>From Kampala by Road</h2>
        <p>
          The most common approach is by road from Kampala, Uganda&apos;s capital. The journey covers approximately 450 to 500 kilometres depending on which sector of Bwindi you are heading to, and takes 8 to 10 hours including stops.
        </p>
        <h3>The Route</h3>
        <ul>
          <li><strong>Kampala to Mbarara:</strong> Approximately 4 hours on a well-maintained tarmac highway (about 270 km). The road passes through Masaka and crosses the equator.</li>
          <li><strong>Mbarara to Kabale:</strong> Approximately 2 to 3 hours on tarmac, passing through rolling green hills and terraced farmland.</li>
          <li><strong>Kabale to Bwindi:</strong> The final stretch depends on your sector:
            <ul>
              <li><strong>To Buhoma:</strong> 2 to 3 hours from Kabale via Kanungu on mixed tarmac and murram roads.</li>
              <li><strong>To Ruhija:</strong> 1.5 to 2 hours from Kabale on murram roads.</li>
              <li><strong>To Rushaga/Nkuringo:</strong> 2 to 3 hours from Kabale via Kisoro.</li>
            </ul>
          </li>
        </ul>
        <p>
          Many travellers choose to break the journey with an overnight stop in Kabale town or at Lake Bunyonyi, a beautiful crater lake about 30 minutes from Kabale. This turns the long drive into a more relaxed two-day journey and lets you arrive at Bwindi rested for your trek.
        </p>

        <h2>From Entebbe by Air</h2>
        <p>
          Flying is the fastest way to reach Bwindi and avoids the long overland drive entirely. Scheduled light-aircraft flights operate from Entebbe International Airport (or Kajjansi airfield near Kampala) to two airstrips near Bwindi:
        </p>
        <ul>
          <li><strong>Kihihi Airstrip:</strong> Closest to Buhoma sector (about 1.5 hours&apos; drive). Also reachable for Ruhija sector (2 to 3 hours).</li>
          <li><strong>Kisoro Airstrip:</strong> Closest to Rushaga and Nkuringo sectors (1 to 1.5 hours&apos; drive).</li>
        </ul>
        <p>
          Flight time is approximately 1 hour. Airlines operating this route include Aerolink Uganda and various charter operators. Flights typically depart early morning and return in the late afternoon. Your lodge can arrange ground transfers from the airstrip.
        </p>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Flight Quick Facts</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Flight time: approximately 1 hour</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Departure: Entebbe or Kajjansi</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Arrival: Kihihi or Kisoro airstrip</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Luggage limit: typically 15 kg soft bag</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Ground transfer: 1 – 3 hours to lodge</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Book well in advance for peak season</li>
          </ul>
        </div>

        <h2>Charter Flights</h2>
        <p>
          Private charter flights offer maximum flexibility. You can depart from Entebbe, Kajjansi, or even from airstrips near other national parks (such as Queen Elizabeth or Murchison Falls) and fly directly to Kihihi or Kisoro. Charter flights are more expensive than scheduled services but save significant time, especially if you are combining Bwindi with other safari destinations.
        </p>

        <h2>From Kigali, Rwanda</h2>
        <p>
          For travellers already in Rwanda — or those flying into Kigali&apos;s international airport — the cross-border route to Bwindi is surprisingly quick and straightforward:
        </p>
        <ul>
          <li><strong>Kigali to Cyanika Border:</strong> Approximately 2.5 to 3 hours on good tarmac roads through the Rwandan countryside.</li>
          <li><strong>Border crossing:</strong> The Cyanika border post between Rwanda and Uganda is relatively efficient. You will need a valid Uganda visa (available on arrival or as an e-visa) and a yellow fever vaccination certificate.</li>
          <li><strong>Cyanika to Bwindi:</strong> 1 to 2 hours depending on sector. Kisoro town is just 15 minutes from the border.</li>
        </ul>
        <p>
          Total journey time from Kigali to Bwindi is 3 to 5 hours, making this the shortest international route. Many visitors combine gorilla trekking in both Rwanda (Volcanoes National Park) and Uganda (Bwindi) on a single trip.
        </p>

        <h2>Road Conditions</h2>
        <p>
          Understanding road conditions is essential for planning your journey:
        </p>
        <ul>
          <li><strong>Main highways (Kampala–Mbarara–Kabale):</strong> Well-maintained tarmac. Comfortable driving at reasonable speeds.</li>
          <li><strong>Kabale to Bwindi sectors:</strong> Mixed conditions. Some sections are tarmacked, others are murram (compacted gravel). During the wet season, these roads can become muddy and rutted.</li>
          <li><strong>Within sectors:</strong> The last few kilometres to lodges are often steep, narrow, and unpaved. A 4x4 vehicle is strongly recommended year-round and essential during the rainy season.</li>
          <li><strong>From Kigali:</strong> Rwandan roads are generally excellent. The Uganda side after Cyanika border is rougher but manageable.</li>
        </ul>
        <p>
          A 4x4 vehicle with an experienced driver is the standard mode of transport. If you are organising your trip through a tour operator, they will provide an appropriate vehicle and driver. Self-driving is possible but not recommended for first-time visitors.
        </p>

        <h2>Which Airstrip for Which Sector?</h2>
        <div className="not-prose my-6 rounded-xl border border-sand/50 bg-cream/40 p-5">
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <h4 className="font-medium text-forest">Kihihi Airstrip</h4>
              <ul className="mt-1 space-y-1 text-dark/80">
                <li><Link href="/about-bwindi/buhoma-lodges" className="text-safari hover:underline">Buhoma sector</Link> — 1.5 hours</li>
                <li><Link href="/about-bwindi/ruhija-lodges" className="text-safari hover:underline">Ruhija sector</Link> — 2 to 3 hours</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-forest">Kisoro Airstrip</h4>
              <ul className="mt-1 space-y-1 text-dark/80">
                <li><Link href="/about-bwindi/rushaga-lodges" className="text-safari hover:underline">Rushaga sector</Link> — 1 hour</li>
                <li><Link href="/about-bwindi/nkuringo-lodges" className="text-safari hover:underline">Nkuringo sector</Link> — 1 to 1.5 hours</li>
              </ul>
            </div>
          </div>
        </div>

        <h2>Practical Tips</h2>
        <ol>
          <li><strong>Leave early from Kampala.</strong> Aim for a 6 a.m. departure to arrive before dark. Ugandan roads are best avoided after sunset.</li>
          <li><strong>Consider breaking the journey.</strong> An overnight at Lake Bunyonyi splits the drive and adds a beautiful experience to your trip.</li>
          <li><strong>Pack light for flights.</strong> Bush planes typically have a 15 kg luggage limit in soft bags only. Leave excess luggage at your Kampala or Entebbe hotel.</li>
          <li><strong>Arrange transfers through your lodge.</strong> Most lodges include or can arrange airstrip and road transfers. This removes the stress of navigation.</li>
          <li><strong>Carry cash for border crossings.</strong> Uganda visas on arrival cost $50 (subject to change). Carry US dollars in good condition.</li>
        </ol>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How long does it take to drive from Kampala to Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              The drive takes 8 to 10 hours (approximately 450 to 500 km depending on sector). The road is tarmacked for most of the way, with the final section on murram roads. Many visitors break the journey at Lake Bunyonyi or in Kabale town.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can I fly to Bwindi Impenetrable National Park?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. Scheduled and charter flights operate from Entebbe to Kihihi and Kisoro airstrips, both within 1 to 2 hours&apos; drive of Bwindi. Flight time is approximately 1 hour. Book early for peak season availability.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can I reach Bwindi from Kigali, Rwanda?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. Kigali is only 3 to 5 hours from Bwindi by road via the Cyanika border crossing. This is the shortest international route and is popular with travellers combining gorilla trekking in both Rwanda and Uganda.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Do I need a 4x4 vehicle to reach Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              A 4x4 is strongly recommended, especially during the rainy season. The last stretches to all sectors are unpaved and can become very muddy. During dry season, a sturdy 2WD may manage some routes, but 4x4 is always the safer choice.
            </p>
          </details>
        </div>
      </InfoPageLayout>
    </>
  );
}
