import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Lodges in Bwindi — Complete Accommodation Guide',
  description:
    'Find the best lodges in Bwindi Impenetrable National Park and the surrounding region. Compare accommodation across all four trekking sectors and nearby areas including Kisoro, Kabale and Lake Bunyonyi.',
  keywords: [
    'lodges in Bwindi',
    'Bwindi accommodation',
    'where to stay near Bwindi',
    'Bwindi lodges and surroundings',
    'gorilla trekking accommodation Uganda',
    'Kisoro lodges',
    'Kabale lodges',
    'Lake Bunyonyi accommodation',
    'Uganda gorilla lodges',
    'Bwindi Impenetrable National Park hotels',
  ],
  alternates: { canonical: `${siteConfig.url}/about-bwindi/lodges-in-bwindi` },
  openGraph: {
    title: 'Lodges in Bwindi — Complete Accommodation Guide',
    description:
      'Find the best lodges in and around Bwindi Impenetrable National Park. Compare all four trekking sectors and nearby areas.',
    url: `${siteConfig.url}/about-bwindi/lodges-in-bwindi`,
    siteName: siteConfig.name,
    type: 'article',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Lodges in Bwindi and Surroundings',
      description:
        'A comprehensive guide to accommodation in and around Bwindi Impenetrable National Park, covering all four trekking sectors and nearby towns.',
      author: { '@type': 'Organization', name: siteConfig.name },
      publisher: { '@type': 'Organization', name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/about-bwindi/lodges-in-bwindi`,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: `${siteConfig.url}/about-bwindi` },
        { '@type': 'ListItem', position: 3, name: 'Lodges in Bwindi', item: `${siteConfig.url}/about-bwindi/lodges-in-bwindi` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Where should I stay for gorilla trekking in Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Stay as close as possible to your assigned trekking sector gate. Buhoma has the widest lodge selection and is the most accessible. Rushaga suits those seeking more permit availability. Nkuringo offers dramatic scenery and Ruhija appeals to birders. Confirm your sector with UWA before booking your lodge.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are there lodges inside Bwindi Impenetrable National Park?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, Sanctuary Gorilla Forest Camp in the Buhoma sector is the only lodge located entirely within the national park boundaries. Gorillas occasionally wander through the camp grounds. All other lodges are situated on the forest edge or within a few kilometres of the park gate.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I stay in Kabale or Kisoro and travel to Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It is possible but not recommended. The roads to Bwindi are unpaved and the drive from Kabale to Buhoma takes around two hours. From Kisoro to Rushaga or Nkuringo takes 45 to 60 minutes. The gorilla briefing starts at 7:30 a.m., so staying within the park area avoids a very early departure and ensures you arrive relaxed.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the price range for lodges near Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Prices range widely. Budget camps charge from around $80 to $150 per person per night. Midrange lodges typically fall between $150 and $400. Luxury lodges and tented camps, including Sanctuary Gorilla Forest Camp and Clouds Mountain Gorilla Lodge, charge from $500 to over $1,000 per person per night, often including meals and activities.',
          },
        },
      ],
    },
  ],
};

const sectors = [
  {
    name: 'Buhoma Sector',
    href: '/about-bwindi/buhoma-lodges',
    distance: 'North of the park — 8–10 hrs from Kampala',
    description:
      'Buhoma is the oldest and most established trekking sector in Bwindi. The village sits at the northern entrance to the park and has the widest range of accommodation, from budget banda camps to the luxury of Sanctuary Gorilla Forest Camp — the only lodge inside the national park itself. The sector has several habituated gorilla families, well-maintained trails and a community visitor centre. Most visitors who enter Uganda via Entebbe and travel overland pass through this sector.',
    lodgeTypes: ['Sanctuary Gorilla Forest Camp', 'Mahogany Springs Lodge', 'Gorilla Safari Lodge', 'Trekkers Hostel'],
  },
  {
    name: 'Rushaga Sector',
    href: '/about-bwindi/rushaga-lodges',
    distance: 'South of the park — near Kisoro',
    description:
      'Rushaga, in the southern section of the park, has the highest number of habituated gorilla families of any sector — an advantage for permit availability during peak periods. The terrain is considered moderately challenging. The area has seen rapid lodge development in recent years and now offers strong midrange and luxury options. Rushaga is convenient for travellers arriving from Rwanda via Kisoro or Cyanika border.',
    lodgeTypes: ['Rushaga Gorilla Camp', 'Ichumbi Gorilla Lodge', 'Gorilla Mist Camp', 'Wagtail Eco Safari Camp'],
  },
  {
    name: 'Nkuringo Sector',
    href: '/about-bwindi/nkuringo-lodges',
    distance: 'Southwest — dramatic ridge setting',
    description:
      'Nkuringo sits on a steep ridge on the western edge of the park with sweeping views across the Rift Valley escarpment toward the Virunga volcanoes on the Congo border. Treks here are physically demanding — gorilla families range on sharp hillsides — but the scenery and the sense of exclusivity are unmatched. The lodge selection is smaller but includes the exceptional Clouds Mountain Gorilla Lodge. Nkuringo is a favourite for travellers combining Bwindi with a Rwandan visit.',
    lodgeTypes: ['Clouds Mountain Gorilla Lodge', 'Nkuringo Bwindi Gorilla Lodge', 'Nkuringo Safari Camp'],
  },
  {
    name: 'Ruhija Sector',
    href: '/about-bwindi/ruhija-lodges',
    distance: 'Northeast — highest altitude in the park',
    description:
      'Ruhija is the least visited sector and sits at the highest altitude in the park, giving it a distinctly cooler, cloudier character. The dense bamboo-mixed montane forest is a paradise for birders — Ruhija offers the best access to Albertine Rift endemics including the African Green Broadbill. Accommodation options are limited, giving the area a quiet, remote atmosphere that appeals to travellers who want to avoid the more touristy feel of Buhoma.',
    lodgeTypes: ['Ruhija Gorilla Friends Camp', 'Gorilla Trackers Camp'],
  },
];

const surroundings = [
  {
    area: 'Kisoro',
    description:
      'A small highland town about 15 kilometres from both the Rushaga and Nkuringo sector gates. Kisoro is the main service hub for the southern part of the park. Several budget and midrange guesthouses are available here, and it is a reasonable base for travellers on tight budgets who do not mind the early-morning drive to the park. Kisoro is also close to Lake Mutanda, a beautiful caldera lake with views of the Virunga volcanoes.',
  },
  {
    area: 'Lake Bunyonyi',
    description:
      'One of Uganda\'s most scenic destinations, Lake Bunyonyi lies about 25 kilometres from Kabale and around 90 kilometres from Buhoma. Several lodges and island camps sit on the lake\'s edge or on its many islands. Travellers often spend a night at Lake Bunyonyi before or after their gorilla trek, combining the wildlife experience with the lake\'s peaceful atmosphere and hiking opportunities.',
  },
  {
    area: 'Kabale',
    description:
      'The largest town in southwestern Uganda, Kabale is around two hours by road from the Buhoma gate. It offers the most comprehensive services in the region including banks, hospitals and a range of accommodation. While staying in Kabale for a gorilla trek is possible, the long morning drive makes it less practical than lodging near the park. Kabale is better used as a transit point before driving deeper into the Bwindi area.',
  },
  {
    area: 'Queen Elizabeth National Park',
    description:
      'Around three to four hours north of Bwindi by road, Queen Elizabeth National Park is commonly combined with a Bwindi gorilla trek to form a classic Uganda safari. The park offers tree-climbing lions, large elephant herds, hippos and the famous Kazinga Channel boat cruise. Travellers drive between the parks via Ishasha, where lions are regularly spotted in fig trees.',
  },
];

export default function LodgesInBwindiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <InfoPageLayout
        title="Lodges in Bwindi and Surroundings"
        breadcrumb="Lodges in Bwindi"
      >
        <p className="text-lg leading-relaxed">
          Bwindi Impenetrable National Park sits in the far southwest of Uganda, surrounded by a landscape of steep ridges, fertile valleys and small highland towns. Choosing the right place to stay is one of the most important decisions you will make before your gorilla trek — and the options range from simple forest camps to some of the most acclaimed luxury lodges in East Africa. This guide covers accommodation across all four trekking sectors inside the park area, as well as nearby towns and destinations worth considering before or after your visit.
        </p>

        <h2>Why Your Lodge Location Matters</h2>
        <p>
          Gorilla trekking in Bwindi starts early. Briefings at the park gate begin at 7:30 a.m., and trekkers are expected to arrive on time. The roads in and around the park are unpaved, often steep, and can be slow after rain. Staying close to your assigned trekking sector gate eliminates a stressful morning drive and gives you more time to rest the night before.
        </p>
        <p>
          Uganda Wildlife Authority (UWA) assigns each gorilla permit to a specific sector and a specific gorilla family. Before you book a lodge, confirm which sector your permit is assigned to — Buhoma, Rushaga, Nkuringo or Ruhija — and choose accommodation near that gate. A permit for Rushaga is of little use if you are staying in Buhoma, as the sectors are separated by over two hours of rough mountain road.
        </p>

        <h2>The Four Trekking Sectors and Their Lodges</h2>
        <p>
          Each of Bwindi&apos;s four trekking sectors has its own distinct character, lodge selection and trekking experience. Here is an overview of what to expect in each area.
        </p>

        <div className="not-prose my-8 grid gap-6 sm:grid-cols-2">
          {sectors.map((sector) => (
            <Link
              key={sector.name}
              href={sector.href}
              className="group block rounded-xl border border-sand/60 bg-cream p-6 transition-all hover:border-safari/40 hover:shadow-md"
            >
              <h3 className="font-serif text-xl font-semibold text-forest transition-colors group-hover:text-safari">
                {sector.name}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-dark/40">
                {sector.distance}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-dark/70">
                {sector.description}
              </p>
              <ul className="mt-4 space-y-1">
                {sector.lodgeTypes.map((lodge) => (
                  <li key={lodge} className="flex items-center gap-2 text-xs text-dark/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-safari" />
                    {lodge}
                  </li>
                ))}
              </ul>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-safari transition-colors group-hover:text-forest">
                View sector lodges
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <h2>What to Expect from a Bwindi Lodge</h2>
        <p>
          Most lodges in Bwindi are small, owner-managed properties with between 8 and 20 rooms or tents. Large international hotel chains are absent from the area. Instead, accommodation tends to be intimate, built from natural materials and designed to blend into the forested hillside. Many lodges emphasise sustainability, employ staff from the surrounding communities and contribute to conservation funds.
        </p>
        <p>
          Power supply in the Bwindi area can be intermittent. Most lodges use solar panels and generators to maintain electricity, but charging your devices during meals or in the dining area is often more reliable than relying on in-room power. Mobile phone coverage is available in most lodge areas, though signal strength varies. Wi-Fi is offered by most midrange and luxury lodges but tends to be slow.
        </p>
        <p>
          Meals are generally included in the nightly rate at higher-end lodges. Budget camps typically serve simple set meals. Expect hearty, wholesome food — soups, local stews, roasted vegetables, rice, and ugali — rather than elaborate international menus. Most lodges can accommodate dietary requirements if notified in advance.
        </p>

        <h2>Accommodation Budget Guide</h2>
        <p>
          Prices at Bwindi lodges vary considerably by sector, season and comfort level. As a rough guide:
        </p>
        <ul>
          <li><strong>Budget camps ($80–$150 per person per night):</strong> Simple banda or dorm accommodation, shared bathrooms in some cases, set meals included or available at low cost. Options include Trekkers Hostel in Buhoma and Gorilla Trackers Camp in Ruhija.</li>
          <li><strong>Midrange lodges ($150–$400 per person per night):</strong> Private en-suite rooms or tents, good meals, some amenities such as a bar, communal fire and organised nature walks. The majority of lodges in Rushaga and Nkuringo fall into this category.</li>
          <li><strong>Luxury lodges and tented camps ($400–$1,000+ per person per night):</strong> Private cottages or luxury tents with premium furnishings, panoramic views, full-board dining, guided activities and high staff-to-guest ratios. Sanctuary Gorilla Forest Camp, Clouds Mountain Gorilla Lodge and Mahogany Springs Lodge are the standout options at this level.</li>
        </ul>
        <p>
          Note that these rates are typically quoted per person sharing and usually include accommodation, all meals and a range of activities. Gorilla trekking permits ($800 per person) are booked separately through Uganda Wildlife Authority and are not included.
        </p>

        <h2>Nearby Areas and Surroundings</h2>
        <p>
          While the best strategy is always to stay as close to the park as possible, several nearby destinations are worth considering as part of a broader Uganda itinerary or as a less expensive overnight option.
        </p>

        <div className="not-prose my-8 space-y-4">
          {surroundings.map((area) => (
            <div key={area.area} className="rounded-xl border border-sand/40 bg-sand/20 p-6">
              <h3 className="font-serif text-lg font-semibold text-forest">{area.area}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dark/70">{area.description}</p>
            </div>
          ))}
        </div>

        <h2>Tips for Booking a Bwindi Lodge</h2>
        <ul>
          <li><strong>Book early.</strong> Peak season runs from June to September and December to January. Popular lodges — especially luxury camps — sell out months in advance during these periods.</li>
          <li><strong>Confirm your permit sector first.</strong> Do not book a lodge until you know which sector UWA has assigned your gorilla permit to.</li>
          <li><strong>Check the transfer time.</strong> Ask lodges directly how far they are from the park gate and how long the transfer takes on current road conditions.</li>
          <li><strong>Pack for cold nights.</strong> Bwindi sits at altitude. Even in the dry season, temperatures can drop significantly after dark. Lodges provide blankets but a warm layer is essential.</li>
          <li><strong>Budget for tips.</strong> Porter and guide tips are customary and expected. Budget around $10–$15 per porter and $20–$30 per guide for the trekking day.</li>
        </ul>

        <h2>Combining Bwindi with Other Uganda Destinations</h2>
        <p>
          Many travellers combine a Bwindi gorilla trek with other destinations in Uganda. The most popular combination is Bwindi plus Queen Elizabeth National Park, which lies three to four hours to the north and offers classic savanna wildlife including the famous tree-climbing lions of Ishasha. Lake Bunyonyi, about 90 kilometres from Buhoma, provides a peaceful half-day or overnight stop for travellers who want to unwind after the trek. Mgahinga Gorilla National Park, across the border near Kisoro, is another option for those with permits in the Rushaga or Nkuringo sectors.
        </p>
        <p>
          If you need help planning your stay or finding the right lodge for your budget and sector, our team is happy to advise.
        </p>

        <div className="not-prose mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/lodges"
            className="inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-olive"
          >
            Browse All Lodges
          </Link>
          <a
            href={`https://wa.me/${siteConfig.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent('Hello, I need help choosing a lodge in Bwindi.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-forest px-8 py-3.5 text-sm font-semibold text-forest transition-all hover:bg-forest hover:text-cream"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Ask via WhatsApp
          </a>
        </div>
      </InfoPageLayout>
    </>
  );
}
