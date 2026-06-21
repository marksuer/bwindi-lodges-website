import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Travel Info - How to Plan Your Bwindi Trip',
  description:
    'Everything you need to know about travelling to Bwindi Impenetrable National Park. Gorilla permits, getting there, best time to visit, what to pack, health advice, and visa information.',
  keywords: [
    'Bwindi travel guide',
    'gorilla trekking permits Uganda',
    'how to get to Bwindi',
    'best time to visit Bwindi',
    'what to pack gorilla trekking',
    'Uganda visa',
    'Bwindi Impenetrable National Park travel',
  ],
};

const faqData = [
  {
    question: 'How much does a gorilla trekking permit cost in Uganda?',
    answer:
      'A gorilla trekking permit in Uganda costs $800 USD for foreign non-residents and $600 USD for foreign residents. Ugandan nationals pay UGX 250,000. Permits are issued by the Uganda Wildlife Authority (UWA) and should be booked well in advance, especially for the peak dry seasons.',
  },
  {
    question: 'What is the best time to visit Bwindi Impenetrable National Park?',
    answer:
      'The best times to visit Bwindi are during the dry seasons from June to September and December to February. Trails are drier and trekking conditions are more comfortable. However, gorilla trekking is possible year-round, and the wet season (March to May, October to November) often means fewer visitors and lush green scenery.',
  },
  {
    question: 'How do I get to Bwindi from Kampala or Entebbe?',
    answer:
      'You can reach Bwindi by road from Kampala or Entebbe, which takes approximately 8 to 10 hours depending on road conditions and your chosen route. Alternatively, you can take a domestic charter flight from Entebbe or Kajjansi airfield to Kihihi or Kisoro airstrip, which takes about 1.5 hours, followed by a short drive to your lodge.',
  },
  {
    question: 'Do I need a visa to visit Uganda?',
    answer:
      'Most visitors to Uganda require a visa. You can apply for a single-entry e-visa online through the Uganda Immigration website before your trip. The East Africa Tourist Visa is also available if you plan to visit Uganda, Kenya, and Rwanda on the same trip. Visa requirements vary by nationality, so check with your nearest Ugandan embassy or consulate.',
  },
  {
    question: 'Is gorilla trekking in Bwindi safe?',
    answer:
      'Yes, gorilla trekking in Bwindi is generally safe. You will be accompanied by experienced UWA rangers and trackers throughout your trek. The mountain gorillas are habituated to human presence. However, trekking involves hiking through dense forest on uneven terrain at altitude, so a reasonable level of fitness is recommended.',
  },
  {
    question: 'What should I pack for gorilla trekking?',
    answer:
      'Essential items include sturdy waterproof hiking boots, long trousers, a long-sleeved shirt, a rain jacket or poncho, gardening gloves (for gripping vegetation), gaiters (to protect against nettles and mud), a hat, sunscreen, insect repellent, and a refillable water bottle. Do not forget your camera without a flash.',
  },
  {
    question: 'How physically demanding is gorilla trekking?',
    answer:
      'Gorilla trekking can range from moderate to strenuous. Treks can last from 1 to 8 hours depending on where the gorilla family is located. The terrain is hilly and often muddy, at altitudes between 1,160 and 2,607 metres. Porters are available to hire at the trailhead and are highly recommended to carry your daypack and assist you on steep sections.',
  },
  {
    question: 'Can I use US dollars in Uganda?',
    answer:
      'Yes, US dollars are widely accepted in the tourism sector in Uganda, especially for lodge payments, permit fees, and tour services. However, notes should be from 2006 or later, in good condition, and ideally in larger denominations ($50 or $100) for better exchange rates. For local purchases and tips, you will need Ugandan shillings.',
  },
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.bwindi-lodges.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Travel Info',
      item: 'https://www.bwindi-lodges.com/travel-info',
    },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function TravelInfoPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative bg-forest py-20">
        <img src="/images/placeholder.svg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-cream/60">
            <Link href="/" className="transition-colors hover:text-sand">
              Home
            </Link>
            <span>/</span>
            <span className="text-cream">Travel Info</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            How to Plan Your Bwindi Trip
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-cream/80">
            Everything you need to know before visiting Bwindi Impenetrable National Park for gorilla trekking in Uganda.
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="border-b border-sand/30 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-dark/50 uppercase tracking-wide">On this page</p>
          <nav className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href="#getting-there" className="text-safari hover:text-forest hover:underline">Getting to Bwindi</a>
            <a href="#best-time" className="text-safari hover:text-forest hover:underline">Best Time to Visit</a>
            <a href="#permits" className="text-safari hover:text-forest hover:underline">Gorilla Permits</a>
            <a href="#packing" className="text-safari hover:text-forest hover:underline">What to Pack</a>
            <a href="#health" className="text-safari hover:text-forest hover:underline">Health &amp; Safety</a>
            <a href="#currency" className="text-safari hover:text-forest hover:underline">Currency &amp; Payments</a>
            <a href="#visa" className="text-safari hover:text-forest hover:underline">Visa Information</a>
            <a href="#faq" className="text-safari hover:text-forest hover:underline">FAQ</a>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-20">
          {/* 1. Getting to Bwindi */}
          <section id="getting-there">
            <h2 className="font-serif text-3xl font-semibold text-forest">
              Getting to Bwindi
            </h2>
            <p className="mt-6 leading-relaxed text-dark/80">
              Bwindi Impenetrable National Park is located in southwestern Uganda, along the border with the Democratic Republic of Congo. The park covers 331 square kilometres of montane and lowland forest across a rugged landscape of steep hills and deep valleys. While the journey to Bwindi takes some effort, the reward of encountering mountain gorillas in their natural habitat makes it well worthwhile.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">By Road from Kampala or Entebbe</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              The overland drive from Kampala or Entebbe International Airport to Bwindi takes approximately 8 to 10 hours, depending on your destination sector (Buhoma, Ruhija, Rushaga, or Nkuringo) and current road conditions. Most travellers break the journey with an overnight stop in a town along the way, such as Mbarara or Kabale.
            </p>
            <p className="mt-3 leading-relaxed text-dark/80">
              The two main routes are via Mbarara and Kabale on the southern route, or via the Ishasha sector of Queen Elizabeth National Park on the northern route. The northern route is longer but offers the chance to spot tree-climbing lions in Ishasha along the way. Your tour operator or lodge can arrange private transfers with experienced drivers who know the roads well.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">By Air (Charter Flights)</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              For those who prefer to save time, scheduled and charter flights operate from Entebbe International Airport or Kajjansi Airfield to Kihihi Airstrip (for Buhoma and Ruhija sectors) and Kisoro Airstrip (for Nkuringo and Rushaga sectors). The flight takes approximately 1 to 1.5 hours. From the airstrip, a vehicle transfer to your lodge takes 1 to 2.5 hours depending on the sector. Airlines operating these routes include Aerolink Uganda and Fly Uganda.
            </p>

            {/* Key Facts Box */}
            <div className="mt-8 rounded-xl border border-sand/30 bg-sand/10 p-6">
              <h4 className="font-serif text-lg font-semibold text-forest">Key Facts: Getting There</h4>
              <ul className="mt-3 space-y-2 text-sm text-dark/80">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Kampala to Bwindi by road: 8&ndash;10 hours (approx. 450 km)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Charter flight: 1&ndash;1.5 hours to Kihihi or Kisoro airstrip
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  4WD vehicle recommended for all road transfers
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Most lodges arrange airport pickups and transfers
                </li>
              </ul>
            </div>
          </section>

          {/* 2. Best Time to Visit */}
          <section id="best-time">
            <h2 className="font-serif text-3xl font-semibold text-forest">
              Best Time to Visit
            </h2>
            <p className="mt-6 leading-relaxed text-dark/80">
              Bwindi Impenetrable National Park can be visited throughout the year, and gorilla trekking operates in all seasons. However, conditions on the forest trails vary depending on rainfall, and the time of year you visit can affect the difficulty of your trek and the overall comfort of your experience.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">Dry Seasons (Recommended)</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              The dry seasons run from June to September and from December to February. During these months, rainfall is lower, forest trails are less slippery, and driving conditions on unpaved roads are more comfortable. These are the most popular months for gorilla trekking, so permits tend to sell out well in advance. Book your permit and lodge at least three to six months ahead if you plan to visit during the dry season.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">Wet Seasons</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              The main wet season runs from March to May, with a shorter wet period from October to November. Trekking during the wet season can be more challenging as trails become muddy and steep sections are slippery. However, the forest is at its most lush and green, the birdlife is particularly active, and there are fewer tourists. Permits may be more readily available, and some lodges offer reduced rates.
            </p>

            <div className="mt-8 rounded-xl border border-sand/30 bg-sand/10 p-6">
              <h4 className="font-serif text-lg font-semibold text-forest">Key Facts: When to Visit</h4>
              <ul className="mt-3 space-y-2 text-sm text-dark/80">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Best months: June&ndash;September, December&ndash;February
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Gorilla trekking operates 365 days a year
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Wet season: fewer crowds, lush scenery, possible lodge discounts
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Average temperature: 11&ndash;23 &deg;C (bring layers for altitude)
                </li>
              </ul>
            </div>
            <p className="mt-6 leading-relaxed text-dark/80">
              For a full month-by-month breakdown including permit availability and lodge pricing by season, read our <Link href="/guides/best-time-to-visit-uganda" className="text-safari hover:underline font-medium">complete guide to the best time to visit Uganda</Link>. For Bwindi-specific weather and trail conditions, see the <Link href="/about-bwindi/best-time-to-visit" className="text-safari hover:underline font-medium">Bwindi seasonal guide</Link>.
            </p>
          </section>

          {/* 3. Gorilla Permits */}
          <section id="permits">
            <h2 className="font-serif text-3xl font-semibold text-forest">
              Gorilla Trekking Permits
            </h2>
            <p className="mt-6 leading-relaxed text-dark/80">
              A gorilla trekking permit is mandatory for anyone wishing to visit the mountain gorillas in Bwindi Impenetrable National Park. Permits are issued by the Uganda Wildlife Authority (UWA) and are limited to a set number per day to protect the gorillas and their habitat. Each permit allows you to spend one hour with a habituated gorilla family, accompanied by UWA rangers and trackers.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-6 shadow-sm text-center">
                <p className="text-sm font-medium text-dark/50 uppercase tracking-wide">Foreign Non-Resident</p>
                <p className="mt-2 font-serif text-3xl font-bold text-forest">$800</p>
                <p className="mt-1 text-sm text-dark/60">USD per person</p>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm text-center">
                <p className="text-sm font-medium text-dark/50 uppercase tracking-wide">Foreign Resident</p>
                <p className="mt-2 font-serif text-3xl font-bold text-forest">$600</p>
                <p className="mt-1 text-sm text-dark/60">USD per person</p>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm text-center">
                <p className="text-sm font-medium text-dark/50 uppercase tracking-wide">East African Citizen</p>
                <p className="mt-2 font-serif text-3xl font-bold text-forest">UGX 250k</p>
                <p className="mt-1 text-sm text-dark/60">per person</p>
              </div>
            </div>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">How to Book a Permit</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              Permits can be booked directly through the Uganda Wildlife Authority (UWA) or through a licensed tour operator. Booking through a tour operator is the most common and convenient method, as they handle the application process on your behalf and can advise on availability across different sectors and dates.
            </p>
            <p className="mt-3 leading-relaxed text-dark/80">
              During peak season (June to September and December to February), permits are in high demand and often sell out months in advance. We recommend booking at least three to six months ahead of your planned travel dates. In the low season, permits may be available at shorter notice, but advance booking is still advisable to secure your preferred date and sector.
            </p>

            <div className="mt-8 rounded-xl border border-sand/30 bg-sand/10 p-6">
              <h4 className="font-serif text-lg font-semibold text-forest">Key Facts: Permits</h4>
              <ul className="mt-3 space-y-2 text-sm text-dark/80">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Maximum 1 hour with the gorillas per visit
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Maximum 8 visitors per gorilla family per day
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Minimum age for trekking: 15 years
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Book 3&ndash;6 months in advance for peak season
                </li>
              </ul>
            </div>
            <p className="mt-6 leading-relaxed text-dark/80">
              Our dedicated <Link href="/about-bwindi/gorilla-permits" className="text-safari hover:underline font-medium">gorilla permits guide</Link> covers the full booking process, all price categories, and the Gorilla Habituation Experience ($1,500). Once you have your permit, use our <Link href="/lodges" className="text-safari hover:underline font-medium">lodge directory</Link> to find accommodation in the right sector.
            </p>
          </section>

          {/* 4. What to Pack */}
          <section id="packing">
            <h2 className="font-serif text-3xl font-semibold text-forest">
              What to Pack
            </h2>
            <p className="mt-6 leading-relaxed text-dark/80">
              Packing the right gear makes a significant difference to your comfort during gorilla trekking. The forest is dense, humid, and often wet. Trails are steep and overgrown, and you will be pushing through vegetation, climbing over roots, and navigating muddy slopes. Here is what to bring:
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-forest">Clothing</h3>
                <ul className="mt-3 space-y-2 text-sm text-dark/80">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Sturdy waterproof hiking boots with good ankle support
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Long trousers (tuck into socks to prevent ant and nettle stings)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Long-sleeved shirt in muted, natural colours
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Lightweight waterproof rain jacket or poncho
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Warm fleece or midlayer (temperatures drop with altitude)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Gardening gloves (essential for gripping vegetation and thorns)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Gaiters (optional but recommended for mud and nettles)
                  </li>
                </ul>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-forest">Gear &amp; Essentials</h3>
                <ul className="mt-3 space-y-2 text-sm text-dark/80">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Daypack with rain cover
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Refillable water bottle (at least 2 litres)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Camera (flash photography is not allowed)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Sunscreen and insect repellent (DEET-based)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Hat or cap for sun and rain
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Energy snacks (trail mix, energy bars)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                    Walking stick (available for hire at the trailhead)
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 5. Health & Safety */}
          <section id="health">
            <h2 className="font-serif text-3xl font-semibold text-forest">
              Health &amp; Safety
            </h2>
            <p className="mt-6 leading-relaxed text-dark/80">
              Bwindi Impenetrable National Park sits at altitudes ranging from 1,160 to 2,607 metres above sea level. The combination of altitude, tropical climate, and remote location means that visitors should take certain health precautions to ensure a safe and enjoyable trip.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">Altitude</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              While Bwindi is not at extreme altitude, the combination of elevation and physical exertion during trekking can cause shortness of breath and fatigue, particularly in the higher sectors like Ruhija (over 2,300 metres) and Nkuringo. Allow yourself time to acclimatise if you are arriving from sea level, and stay well hydrated throughout your trek.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">Malaria Prevention</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              Uganda is a malaria-endemic country. Although the risk is lower at higher altitudes in Bwindi, it is still present, especially at lower elevations. Consult your doctor or a travel health clinic about antimalarial medication before your trip. Use DEET-based insect repellent, sleep under a mosquito net (most lodges provide these), and wear long sleeves and trousers in the evenings.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">Vaccinations</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              A Yellow Fever vaccination certificate is required for entry into Uganda. Other recommended vaccinations include Hepatitis A and B, Typhoid, Tetanus, and Polio. Consult a travel health specialist at least six to eight weeks before your departure to ensure you are up to date on all recommended vaccinations.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">Gorilla Health Rules</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              Mountain gorillas are highly susceptible to human diseases. If you are feeling unwell on the day of your trek, particularly with cold or flu symptoms, or any contagious illness, you will not be allowed to trek and your permit fee will be refunded or rescheduled. During your time with the gorillas, you must maintain a minimum distance of 7 metres, avoid flash photography, and keep your voice low.
            </p>

            <div className="mt-8 rounded-xl border border-sand/30 bg-sand/10 p-6">
              <h4 className="font-serif text-lg font-semibold text-forest">Key Facts: Health</h4>
              <ul className="mt-3 space-y-2 text-sm text-dark/80">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Yellow Fever certificate required for Uganda entry
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Antimalarial medication strongly recommended
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Comprehensive travel insurance covering medical evacuation is essential
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Nearest hospital facilities are in Kabale (2&ndash;3 hours away)
                </li>
              </ul>
            </div>
          </section>

          {/* 6. Currency & Payments */}
          <section id="currency">
            <h2 className="font-serif text-3xl font-semibold text-forest">
              Currency &amp; Payments
            </h2>
            <p className="mt-6 leading-relaxed text-dark/80">
              The official currency of Uganda is the Ugandan Shilling (UGX). However, the US Dollar is widely accepted throughout the tourism industry, and most lodge tariffs, gorilla permits, and tour services are quoted in USD.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">US Dollars</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              When bringing US dollars, ensure your notes are dated 2006 or later, clean, and in good condition. Torn, marked, or older bills are frequently rejected. Larger denominations ($50 and $100) typically receive better exchange rates than smaller bills. Many lodges accept payment in US dollars, and gorilla permits are priced in USD.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">ATMs &amp; Cards</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              ATMs are available in larger towns such as Kabale and Kisoro, but they are not available in the immediate Bwindi area. It is wise to withdraw enough Ugandan shillings before you travel to Bwindi. Visa and Mastercard are accepted at some upscale lodges, but cash remains the most reliable payment method in the region. Mobile money (MTN Mobile Money) is also widely used in Uganda.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">Tipping</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              Tipping is customary and appreciated. A typical tip for UWA gorilla trekking rangers and trackers is $10 to $20 USD per person. Porters, who are available for hire at the trailhead, are usually tipped $5 to $10 USD. Lodge staff tips can be left in a communal tip box, with $10 to $20 USD per guest per day as a guideline.
            </p>

            <div className="mt-8 rounded-xl border border-sand/30 bg-sand/10 p-6">
              <h4 className="font-serif text-lg font-semibold text-forest">Key Facts: Money</h4>
              <ul className="mt-3 space-y-2 text-sm text-dark/80">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  1 USD &asymp; 3,700&ndash;3,800 UGX (rates fluctuate)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Bring clean, post-2006 US dollar notes
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  No ATMs near Bwindi &mdash; withdraw cash in Kabale or Kisoro
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Carry small bills for tips and local purchases
                </li>
              </ul>
            </div>
          </section>

          {/* 7. Visa Information */}
          <section id="visa">
            <h2 className="font-serif text-3xl font-semibold text-forest">
              Visa Information
            </h2>
            <p className="mt-6 leading-relaxed text-dark/80">
              Most international visitors require a visa to enter Uganda. The Ugandan government offers an electronic visa (e-visa) system that allows you to apply online before your trip, simplifying the process and reducing wait times at the airport.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">Uganda E-Visa</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              The single-entry tourist visa costs $50 USD and is valid for up to 90 days. Applications are submitted online through the official Uganda e-visa portal. You will need a passport valid for at least six months beyond your entry date, a passport-sized photograph, a yellow fever vaccination certificate, and proof of accommodation or an invitation letter. Processing typically takes 2 to 3 business days, but applying at least two weeks before travel is recommended.
            </p>

            <h3 className="mt-8 font-serif text-xl font-semibold text-forest">East Africa Tourist Visa</h3>
            <p className="mt-3 leading-relaxed text-dark/80">
              If you are planning to visit multiple East African countries on the same trip, the East Africa Tourist Visa covers Uganda, Kenya, and Rwanda for $100 USD. This visa is valid for 90 days and allows multiple entries between the three countries. It must be applied for from the country of first entry. This is particularly useful if you plan to combine gorilla trekking in Bwindi with a Kenyan safari or a visit to Rwanda&apos;s Volcanoes National Park.
            </p>

            <div className="mt-8 rounded-xl border border-sand/30 bg-sand/10 p-6">
              <h4 className="font-serif text-lg font-semibold text-forest">Key Facts: Visas</h4>
              <ul className="mt-3 space-y-2 text-sm text-dark/80">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Single-entry Uganda e-visa: $50 USD
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  East Africa Tourist Visa (Uganda + Kenya + Rwanda): $100 USD
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Passport must be valid for 6+ months beyond entry date
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-safari" />
                  Yellow Fever certificate required at immigration
                </li>
              </ul>
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq">
            <h2 className="font-serif text-3xl font-semibold text-forest">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-dark/70">
              Common questions about travelling to Bwindi and gorilla trekking in Uganda.
            </p>

            <div className="mt-8 divide-y divide-sand/30">
              {faqData.map((faq, index) => (
                <details key={index} className="group py-6">
                  <summary className="flex cursor-pointer items-center justify-between text-left">
                    <h3 className="pr-4 font-serif text-lg font-semibold text-forest group-open:text-safari">
                      {faq.question}
                    </h3>
                    <span className="flex-shrink-0 text-safari">
                      <svg
                        className="h-5 w-5 transition-transform group-open:rotate-180"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-dark/80">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="rounded-2xl bg-forest p-8 sm:p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-cream sm:text-3xl">
              Ready to Plan Your Trip?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-cream/80">
              Our team can help you find the right lodge, arrange transfers, and advise on gorilla permit availability for your preferred dates.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-cream px-6 py-3 font-medium text-forest transition-colors hover:bg-sand"
              >
                Get in Touch
              </Link>
              <Link
                href="/lodges"
                className="inline-flex items-center gap-2 rounded-lg border border-cream/30 px-6 py-3 font-medium text-cream transition-colors hover:bg-cream/10"
              >
                Browse Lodges
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
