import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Uganda Safari — Gorilla Trekking Itineraries',
  description:
    'Plan a Uganda safari combining gorilla trekking in Bwindi with Queen Elizabeth NP, Kibale chimpanzees, and Lake Bunyonyi. Sample 7-day and 10-day itineraries included.',
  keywords: [
    'Uganda safari',
    'gorilla trekking safari',
    'Uganda safari itinerary',
    'Uganda safari and gorilla trek',
    'Queen Elizabeth National Park',
    'Kibale chimpanzee tracking',
  ],
  openGraph: {
    title: 'Uganda Safari — Gorilla Trekking Itineraries',
    description: 'Plan a Uganda safari combining gorilla trekking in Bwindi with Queen Elizabeth NP, Kibale chimpanzees, and Lake Bunyonyi. Sample 7-day and 10-day itineraries included.',
    url: `${siteConfig.url}/about-bwindi/uganda-safari`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Uganda Safari — Gorilla Trekking Itineraries' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uganda Safari — Gorilla Trekking Itineraries',
    description: 'Plan a Uganda safari combining gorilla trekking in Bwindi with Queen Elizabeth NP, Kibale chimpanzees, and Lake Bunyonyi. Sample 7-day and 10-day itineraries included.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/uganda-safari` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Uganda Safari and Gorilla Trekking — Itineraries and Planning',
      description: 'Plan a Uganda safari combining gorilla trekking with other national parks and experiences.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/uganda-safari',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Can I combine a Uganda safari with gorilla trekking in Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Uganda is one of the few countries where you can combine classic big-game safari drives with mountain gorilla trekking. Popular combinations include Queen Elizabeth National Park (lions, elephants, hippos), Kibale Forest (chimpanzee tracking), Lake Bunyonyi, and Murchison Falls.',
          },
        },
        {
          '@type': 'Question',
          name: 'How many days do I need for a Uganda gorilla safari?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A minimum of 5 days allows for travel and gorilla trekking alone. For a combined safari with Queen Elizabeth NP and Kibale, plan 7 to 10 days. A comprehensive Uganda circuit covering multiple parks takes 10 to 14 days.',
          },
        },
        {
          '@type': 'Question',
          name: 'What other wildlife can I see on a Uganda safari?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Uganda offers extraordinary wildlife diversity. Beyond mountain gorillas, you can see chimpanzees in Kibale Forest, tree-climbing lions in Ishasha, elephants and hippos in Queen Elizabeth NP, the Nile at Murchison Falls, and over 1,000 bird species across the country.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why choose Uganda for a safari instead of Kenya or Tanzania?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Uganda offers unique experiences not available in Kenya or Tanzania: mountain gorilla trekking, chimpanzee tracking, and the chance to see tree-climbing lions. It is also less crowded, more affordable, and its lush green landscapes offer a different aesthetic from the classic savannah safari.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Uganda Safari', item: 'https://www.bwindi-lodges.com/about-bwindi/uganda-safari' },
      ],
    },
  ],
};

export default function UgandaSafariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Uganda Safari and Gorilla Trekking" breadcrumb="Uganda Safari">
        <p className="text-lg leading-relaxed">
          Uganda is one of the most rewarding safari destinations in Africa — and one of the most underrated. Often called the Pearl of Africa, the country packs an extraordinary diversity of landscapes and wildlife into a compact area. From the snow-capped Rwenzori Mountains to the vast savannahs of Queen Elizabeth National Park, from the thundering Murchison Falls to the misty depths of Bwindi Impenetrable Forest, Uganda offers experiences that are impossible to replicate anywhere else on the continent.
        </p>
        <p>
          What makes Uganda truly unique is the ability to combine classic big-game safari drives with mountain gorilla trekking and chimpanzee tracking in a single trip. No other country offers this combination with such ease and quality.
        </p>

        <h2>Why Choose Uganda for Safari</h2>
        <ul>
          <li><strong>Mountain gorillas:</strong> Half the world&apos;s remaining mountain gorillas live in Uganda. Gorilla trekking in Bwindi is the country&apos;s signature experience. Read our <Link href="/about-bwindi/gorilla-trekking">complete gorilla trekking guide</Link>.</li>
          <li><strong>Chimpanzees:</strong> Kibale Forest National Park has the highest density of primates in Africa, including habituated chimpanzee groups available for tracking.</li>
          <li><strong>Tree-climbing lions:</strong> The Ishasha sector of Queen Elizabeth National Park is one of only two places in Africa where lions regularly climb trees.</li>
          <li><strong>Birdwatching paradise:</strong> Over 1,000 bird species — more than any other African country of its size. Bwindi alone has over 350 species.</li>
          <li><strong>Fewer crowds:</strong> Uganda sees a fraction of the tourist numbers of Kenya and Tanzania, making for a more exclusive, intimate experience.</li>
          <li><strong>Value for money:</strong> Safari costs in Uganda are generally lower than in East African neighbours, and gorilla permits ($800) are less than half the price of Rwanda&apos;s ($1,500).</li>
          <li><strong>Diverse landscapes:</strong> Equatorial forests, volcanic mountains, vast lakes, and savannah plains — all within a day&apos;s drive of each other.</li>
        </ul>

        <h2>Popular Safari Destinations to Combine with Bwindi</h2>

        <h3>Queen Elizabeth National Park</h3>
        <p>
          Uganda&apos;s most popular savannah park, Queen Elizabeth NP covers nearly 2,000 square kilometres along the western rift. Highlights include the Kazinga Channel boat cruise (hippos, crocodiles, elephants, and buffalo at the water&apos;s edge), game drives on the Kasenyi Plains (lions, leopards, Uganda kob), and the famous tree-climbing lions of Ishasha. The park is about 3 to 4 hours from Bwindi&apos;s Ruhija sector and 5 to 6 hours from Buhoma.
        </p>

        <h3>Kibale Forest National Park</h3>
        <p>
          Home to 13 primate species including habituated chimpanzees, Kibale is a must for primate enthusiasts. Chimpanzee tracking works similarly to gorilla trekking — a guided forest walk to find a habituated group, with one hour of observation. Kibale is about 4 to 5 hours from Bwindi and works well as a stop before or after gorilla trekking.
        </p>

        <h3>Lake Bunyonyi</h3>
        <p>
          This stunning crater lake near Kabale is one of the deepest in Africa and one of the most beautiful. Surrounded by terraced hills and dotted with 29 islands, it is the perfect place to unwind before or after a gorilla trek. Activities include canoeing, island-hopping, swimming, and community visits. Lake Bunyonyi is just 1.5 to 2 hours from Rushaga and Nkuringo sectors.
        </p>

        <h3>Murchison Falls National Park</h3>
        <p>
          Uganda&apos;s largest national park is home to the dramatic Murchison Falls, where the entire Nile River forces through a 7-metre gap. The park offers excellent big-game viewing — elephants, giraffes, lions, leopards, hippos, and crocodiles. A Nile boat cruise to the base of the falls is a highlight. Murchison Falls is in northern Uganda, about 5 to 6 hours from Kampala, so it works best at the start or end of a longer itinerary.
        </p>

        <h3>Rwenzori Mountains</h3>
        <p>
          The legendary Mountains of the Moon, reaching 5,109 metres at Margherita Peak, offer world-class multi-day trekking through Afro-alpine vegetation, glaciers, and giant groundsel. The Rwenzoris are about 4 to 5 hours from Bwindi and appeal to serious trekkers looking for a physical challenge beyond gorilla trekking.
        </p>

        <h2>Sample Itineraries</h2>

        <div className="not-prose my-6 rounded-xl border border-sand/50 bg-cream/40 p-6">
          <h3 className="font-serif text-xl font-semibold text-forest">7-Day Gorilla and Safari Itinerary</h3>
          <p className="mt-2 text-sm text-dark/60">A classic combination of gorilla trekking, savannah safari, and chimpanzees.</p>
          <div className="mt-4 space-y-3 text-sm text-dark/80">
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 1</span>
              <span>Arrive Entebbe. Transfer to Kibale Forest area. Overnight at a Kibale lodge.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 2</span>
              <span>Morning chimpanzee tracking in Kibale Forest. Afternoon Bigodi Wetland walk for primates and birds. Overnight Kibale.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 3</span>
              <span>Transfer to Queen Elizabeth NP. Afternoon Kazinga Channel boat cruise. Overnight Queen Elizabeth.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 4</span>
              <span>Morning game drive on Kasenyi Plains. Drive south through Ishasha (tree-climbing lions). Continue to Bwindi. Overnight at your <Link href="/about-bwindi/best-lodges" className="text-safari hover:underline">chosen Bwindi lodge</Link>.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 5</span>
              <span>Gorilla trekking in Bwindi. Afternoon rest or community walk. Overnight Bwindi.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 6</span>
              <span>Transfer to Lake Bunyonyi. Afternoon canoeing and island visit. Overnight Lake Bunyonyi.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 7</span>
              <span>Transfer to Kigali or Entebbe for departure flight.</span>
            </div>
          </div>
        </div>

        <div className="not-prose my-6 rounded-xl border border-sand/50 bg-cream/40 p-6">
          <h3 className="font-serif text-xl font-semibold text-forest">10-Day Comprehensive Uganda Safari</h3>
          <p className="mt-2 text-sm text-dark/60">The ultimate Uganda experience covering the country&apos;s top highlights.</p>
          <div className="mt-4 space-y-3 text-sm text-dark/80">
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 1</span>
              <span>Arrive Entebbe. Overnight Entebbe or Kampala.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 2</span>
              <span>Fly or drive to Murchison Falls NP. Afternoon Nile boat cruise to the base of the falls.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 3</span>
              <span>Morning game drive in Murchison Falls. Hike to the top of the falls. Transfer or fly south.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 4</span>
              <span>Chimpanzee tracking in Kibale Forest. Afternoon Bigodi Wetland walk.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 5</span>
              <span>Transfer to Queen Elizabeth NP. Kazinga Channel boat cruise. Overnight Queen Elizabeth.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 6</span>
              <span>Morning game drive. Drive south through Ishasha sector (tree-climbing lions). Continue to Bwindi.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 7</span>
              <span>Gorilla trekking in Bwindi. Afternoon at leisure or community visit.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 8</span>
              <span>Optional second gorilla trek or forest walk. Transfer to Lake Bunyonyi.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 9</span>
              <span>Lake Bunyonyi — canoeing, island-hopping, swimming, and relaxation.</span>
            </div>
            <div className="flex gap-3">
              <span className="w-16 flex-shrink-0 font-medium text-forest">Day 10</span>
              <span>Transfer to Kigali or Entebbe for departure.</span>
            </div>
          </div>
        </div>

        <h2>Planning Tips</h2>
        <ol>
          <li><strong>Secure gorilla permits first.</strong> Your permit date and sector determine the rest of your itinerary. Book permits before anything else. See our <Link href="/about-bwindi/gorilla-permits">permits guide</Link>.</li>
          <li><strong>Allow buffer days.</strong> Uganda travel involves long drives on variable roads. Build in flexibility so one delay does not cascade through your schedule.</li>
          <li><strong>Consider internal flights.</strong> Flying between parks saves a full day of driving each way and is well worth the cost if time is limited.</li>
          <li><strong>Work with a local operator.</strong> A reputable Uganda tour operator handles logistics, provides an experienced driver-guide, and ensures a smoother experience than self-drive.</li>
          <li><strong>Travel light.</strong> If using bush flights, luggage is limited to 15 kg in a soft bag. Pack versatile layers that work for both savannah and mountain environments.</li>
          <li><strong>Stay healthy.</strong> Uganda requires yellow fever vaccination. Antimalarials are recommended for all areas. Consult a travel doctor before your trip.</li>
        </ol>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Uganda Safari at a Glance</h3>
          <ul className="grid gap-2 text-sm text-dark/80 sm:grid-cols-2">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />10 national parks</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Over 1,000 bird species</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Mountain gorillas and chimpanzees</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Tree-climbing lions in Ishasha</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Gorilla permit: $800 (vs $1,500 in Rwanda)</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />Best combined with 7 – 14 day itinerary</li>
          </ul>
        </div>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can I combine a Uganda safari with gorilla trekking?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. Uganda is one of the few countries where you can combine classic big-game safari drives with mountain gorilla trekking. Popular combinations include Queen Elizabeth NP, Kibale Forest for chimpanzees, and Lake Bunyonyi — all within a day&apos;s drive of Bwindi.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How many days do I need for a Uganda gorilla safari?
            </summary>
            <p className="mt-3 text-dark/80">
              A minimum of 5 days covers travel and gorilla trekking alone. For a combined safari with Queen Elizabeth NP and Kibale, plan 7 to 10 days. A comprehensive circuit takes 10 to 14 days. Internal flights can shorten itineraries.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What other wildlife can I see on a Uganda safari?
            </summary>
            <p className="mt-3 text-dark/80">
              Beyond gorillas, Uganda offers chimpanzees in Kibale Forest, tree-climbing lions in Ishasha, elephants and hippos in Queen Elizabeth NP, giraffes and Nile crocodiles at Murchison Falls, and over 1,000 bird species. It is one of Africa&apos;s most diverse wildlife destinations.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Why choose Uganda over Kenya or Tanzania for safari?
            </summary>
            <p className="mt-3 text-dark/80">
              Uganda offers unique experiences unavailable in Kenya or Tanzania: mountain gorilla trekking, chimpanzee tracking, and tree-climbing lions. It is also less crowded, more affordable, and its lush green landscapes offer a different aesthetic from the classic dry savannah safari.
            </p>
          </details>
        </div>
      </InfoPageLayout>
    </>
  );
}
