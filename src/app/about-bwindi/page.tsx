import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'About Bwindi Impenetrable National Park',
  description:
    'Everything you need to know about Bwindi Impenetrable National Park — UNESCO World Heritage Site, home to half the world\'s mountain gorillas. Explore trekking sectors, wildlife, climate and travel tips.',
  alternates: { canonical: `${siteConfig.url}/about-bwindi` },
  openGraph: {
    title: 'About Bwindi Impenetrable National Park | Bwindi Lodges',
    description:
      'Everything you need to know about Bwindi Impenetrable National Park — UNESCO World Heritage Site, home to half the world\'s mountain gorillas.',
    url: `${siteConfig.url}/about-bwindi`,
    siteName: siteConfig.name,
    type: 'website',
  },
};

const keyFacts = [
  { label: 'Area', value: '331 km²' },
  { label: 'Altitude Range', value: '1,160 – 2,607 m' },
  { label: 'Established', value: '1991' },
  { label: 'UNESCO Status', value: 'World Heritage Site (1994)' },
  { label: 'Mountain Gorillas', value: '459+ individuals' },
  { label: 'Habituated Families', value: '20+' },
  { label: 'Bird Species', value: '350+' },
  { label: 'Trekking Sectors', value: '4 (Buhoma, Rushaga, Nkuringo, Ruhija)' },
];

const sectors = [
  {
    name: 'Buhoma',
    href: '/about-bwindi/buhoma-lodges',
    description:
      'The original and most popular trekking sector, located at the northern edge of the park. Buhoma offers the widest selection of accommodation, from budget hostels to luxury lodges. It is the most accessible sector from Kampala via the Kabale road and has the most developed tourism infrastructure. Several habituated gorilla families are tracked from the Buhoma trailhead, and the area also provides excellent birding and nature walk trails along the Munyaga River.',
  },
  {
    name: 'Rushaga',
    href: '/about-bwindi/rushaga-lodges',
    description:
      'Located in the southern part of the park, Rushaga has the highest number of habituated gorilla families, making permit availability slightly better than other sectors during peak season. The terrain is generally considered less strenuous than Nkuringo or Ruhija, which makes Rushaga a popular choice for visitors seeking a moderately challenging trek. The sector has seen significant lodge development in recent years, offering a growing range of mid-range and luxury options.',
  },
  {
    name: 'Nkuringo',
    href: '/about-bwindi/nkuringo-lodges',
    description:
      'Perched on a steep ridge on the western edge of the park, Nkuringo is known for its dramatic scenery and physically demanding treks. The gorilla families here often range on the steep hillsides of the Rift Valley escarpment, and treks can be challenging. However, the reward is a more exclusive, less crowded experience with stunning views across the valley to the Virunga volcanoes. Nkuringo is also the start point for the Buhoma-Nkuringo trail, a popular multi-day hiking route.',
  },
  {
    name: 'Ruhija',
    href: '/about-bwindi/ruhija-lodges',
    description:
      'Situated at the highest altitude in the park, Ruhija offers a distinctly different trekking environment. The cooler temperatures and bamboo-mixed montane forest give the area its own character. Ruhija is a particularly rewarding sector for birders, with good chances of spotting Albertine Rift endemics including the African Green Broadbill. Accommodation options are more limited than Buhoma or Rushaga, lending Ruhija a quieter, more remote atmosphere.',
  },
];

const exploreLinks = [
  { title: 'Gorilla Trekking', href: '/about-bwindi/gorilla-trekking', description: 'The complete guide to tracking mountain gorillas in Bwindi.' },
  { title: 'Best Lodges', href: '/about-bwindi/best-lodges', description: 'Our top-rated lodges across all four trekking sectors.' },
  { title: 'Luxury Lodges', href: '/about-bwindi/luxury-lodges', description: 'Premium accommodation for an unforgettable stay.' },
  { title: 'Budget Lodges', href: '/about-bwindi/budget-lodges', description: 'Affordable options that deliver solid value and comfort.' },
  { title: 'Family Lodges', href: '/about-bwindi/family-lodges', description: 'Child-friendly lodges for families visiting Bwindi.' },
  { title: 'Buhoma Sector', href: '/about-bwindi/buhoma-lodges', description: 'Lodges near the most popular trekking trailhead.' },
  { title: 'Rushaga Sector', href: '/about-bwindi/rushaga-lodges', description: 'Lodges near the sector with the most gorilla families.' },
  { title: 'Nkuringo Sector', href: '/about-bwindi/nkuringo-lodges', description: 'Lodges near the dramatic western ridge of Bwindi.' },
  { title: 'Ruhija Sector', href: '/about-bwindi/ruhija-lodges', description: 'Lodges near the highest-altitude trekking sector.' },
  { title: 'Best Time to Visit', href: '/about-bwindi/best-time-to-visit', description: 'Seasonal guide to weather, crowds and permit availability.' },
  { title: 'Month-by-Month Guide', href: '/guides/best-time-to-visit-uganda', description: 'Detailed month-by-month guide to Uganda weather and gorilla trekking conditions.' },
  { title: 'How to Get There', href: '/about-bwindi/how-to-get-to-bwindi', description: 'Road, air and transfer options from Kampala and Entebbe.' },
  { title: 'Gorilla Permits', href: '/about-bwindi/gorilla-permits', description: 'Pricing, booking and practical permit information.' },
  { title: 'Uganda Safari', href: '/about-bwindi/uganda-safari', description: 'Combine Bwindi with other Ugandan safari destinations.' },
];

const faqs = [
  {
    question: 'Where is Bwindi Impenetrable National Park located?',
    answer:
      'Bwindi Impenetrable National Park is located in southwestern Uganda, along the edge of the Albertine Rift Valley. The park borders the Democratic Republic of Congo and is approximately 530 kilometres by road from the capital city Kampala, a journey that takes around 8 to 10 hours by car. Domestic flights from Entebbe to the nearby airstrips at Kihihi or Kisoro reduce travel time to under two hours.',
  },
  {
    question: 'How many mountain gorillas live in Bwindi?',
    answer:
      'According to the most recent census data, Bwindi Impenetrable National Park is home to more than 459 mountain gorillas, representing roughly half of the entire world population. The total global population of mountain gorillas, shared between Bwindi and the Virunga Massif across Uganda, Rwanda and the Democratic Republic of Congo, has risen above 1,000 individuals thanks to sustained conservation efforts.',
  },
  {
    question: 'What is the best time to visit Bwindi for gorilla trekking?',
    answer:
      'Gorilla trekking is available year-round, but the dry seasons from June to September and December to February are generally considered the best times to visit. Trails are firmer, rainfall is lighter and the overall trekking experience is more comfortable. However, the wet months of March to May and October to November offer lower permit demand and lush green scenery, and gorilla sightings remain excellent throughout the year.',
  },
  {
    question: 'How much does a gorilla permit cost in Uganda?',
    answer:
      'A gorilla trekking permit in Uganda costs $800 per person for foreign non-residents and $700 for foreign residents. East African citizens pay UGX 300,000. Permits are issued by the Uganda Wildlife Authority (UWA) and should be booked well in advance, especially for the peak dry season months. Each permit grants a one-hour observation session with a habituated gorilla family, with groups limited to eight visitors per family per day.',
  },
  {
    question: 'Which trekking sector in Bwindi should I choose?',
    answer:
      'The best sector depends on your priorities. Buhoma is the most established with the widest lodge selection and easiest access. Rushaga has the most habituated gorilla families, offering slightly better permit availability. Nkuringo provides dramatic scenery and a more exclusive atmosphere but with more strenuous treks. Ruhija appeals to birders and those who enjoy cooler, higher-altitude environments. All four sectors offer outstanding gorilla trekking experiences.',
  },
  {
    question: 'Do I need to be fit to go gorilla trekking?',
    answer:
      'A reasonable level of fitness is recommended. Treks typically last between one and six hours over uneven, often steep and muddy terrain. The park altitude ranges from 1,160 to 2,607 metres, and some sectors such as Nkuringo involve significant elevation changes. However, UWA rangers assign gorilla families based on trekkers fitness levels, and porters are available for hire to carry bags and provide support. Trekkers must be at least 15 years old.',
  },
];

export default function AboutBwindiPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteConfig.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'About Bwindi',
            item: `${siteConfig.url}/about-bwindi`,
          },
        ],
      },
      {
        '@type': 'TouristDestination',
        name: 'Bwindi Impenetrable National Park',
        description:
          'A UNESCO World Heritage Site in southwestern Uganda, home to roughly half the world\'s remaining mountain gorillas. One of Africa\'s most biodiverse forests, spanning 331 square kilometres of dense montane rainforest.',
        url: `${siteConfig.url}/about-bwindi`,
        touristType: ['Wildlife Tourism', 'Gorilla Trekking', 'Eco Tourism', 'Bird Watching'],
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -1.0,
          longitude: 29.6,
        },
        containedInPlace: {
          '@type': 'Country',
          name: 'Uganda',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative flex h-64 items-end bg-forest">
        <div className="absolute inset-0 bg-gradient-to-b from-forest/80 to-forest" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <nav className="mb-4 flex items-center gap-2 text-sm text-cream/60">
            <Link href="/" className="transition-colors hover:text-sand">
              Home
            </Link>
            <span>/</span>
            <span className="text-cream">About Bwindi</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            About Bwindi Impenetrable National Park
          </h1>
          <p className="mt-2 max-w-xl text-lg text-cream/80">
            Uganda&apos;s ancient rainforest and home to half the world&apos;s
            mountain gorillas
          </p>
        </div>
      </section>

      {/* Quick navigation */}
      <nav aria-label="Page sections" className="border-b border-sand/40 bg-cream/70 backdrop-blur-sm sticky top-16 z-10">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex gap-6 py-3 text-sm whitespace-nowrap">
            {[
              { label: 'Overview', href: '#overview' },
              { label: 'Geography', href: '#geography' },
              { label: 'Wildlife', href: '#wildlife' },
              { label: 'Batwa People', href: '#batwa' },
              { label: 'Trekking Sectors', href: '#sectors' },
              { label: 'Explore', href: '#explore' },
              { label: 'FAQ', href: '#faq' },
            ].map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="font-medium text-dark/60 transition-colors hover:text-forest">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* What is Bwindi? */}
      <section id="overview" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
              What Is Bwindi Impenetrable National Park?
            </h2>
            <div className="mt-8 space-y-5 text-dark/80 leading-relaxed">
              <p>
                Bwindi Impenetrable National Park is a 331-square-kilometre
                expanse of ancient montane rainforest in the far southwest of
                Uganda, straddling the edge of the Albertine Rift Valley. It
                was gazetted as a national park in 1991 and inscribed as a
                UNESCO World Heritage Site in 1994 in recognition of its
                outstanding biodiversity and its critical importance as a
                habitat for the endangered mountain gorilla.
              </p>
              <p>
                The forest is one of the oldest and most biologically diverse
                on the African continent. Scientific estimates suggest that
                Bwindi has existed continuously for more than 25,000 years,
                surviving the ice ages that destroyed most other tropical
                forests in Africa. This remarkable age has allowed an
                exceptional concentration of species to evolve, including
                many that are found nowhere else on Earth.
              </p>
              <p>
                For most visitors, Bwindi is synonymous with mountain gorilla
                trekking. The park shelters more than 459 individual mountain
                gorillas, roughly half the entire world population of the
                species. Over 20 gorilla families have been habituated to human
                presence, allowing small groups of visitors to spend one hour
                observing these magnificent primates in their natural
                environment. It is widely regarded as one of the most
                extraordinary wildlife encounters available anywhere on Earth.
              </p>
              <p>
                But Bwindi is far more than gorillas alone. The park holds
                over 350 species of birds, including 23 of the 24 Albertine
                Rift endemic species, making it one of the most important
                birding destinations in Africa. It is home to 120 species of
                mammals, more than 200 species of butterflies, 27 species of
                frogs and toads, and an estimated 1,000 flowering plant
                species. The forest also supports several other primate
                species, including chimpanzees, L&apos;Hoest&apos;s monkeys,
                black-and-white colobus monkeys and red-tailed monkeys.
              </p>
            </div>
          </div>

          {/* Key Facts Box */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-forest p-8 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-sand">
                Key Facts
              </h3>
              <dl className="mt-6 space-y-4">
                {keyFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-medium uppercase tracking-wider text-cream/50">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-cream">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Geography & Climate */}
      <section id="geography" className="bg-sand/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
              Geography &amp; Climate
            </h2>
            <div className="mt-8 space-y-5 text-dark/80 leading-relaxed">
              <p>
                Bwindi spans a dramatic altitudinal range from 1,160 metres in
                the valley floors to 2,607 metres at the summit of Rwamunyonyi
                Hill. The terrain is characterised by steep ridges, narrow
                valleys and fast-flowing streams, all cloaked in dense,
                layered vegetation that justifies the park&apos;s name. The
                word &quot;impenetrable&quot; reflects both the thick
                undergrowth and the challenging topography that early explorers
                and scientists encountered.
              </p>
              <p>
                The climate is equatorial but moderated by altitude. Average
                temperatures range from about 7 to 20 degrees Celsius
                depending on elevation, with nights at higher altitudes feeling
                genuinely cold. Rainfall is distributed throughout the year,
                with two drier periods from June to September and December to
                February. Annual rainfall averages between 1,400 and 1,900
                millimetres. Mist and cloud frequently envelop the forest,
                creating the atmospheric conditions for which the park is
                famous.
              </p>
              <p>
                The park sits along the Albertine Rift, the western branch of
                the Great Rift Valley, and borders the Democratic Republic of
                Congo. This location at the junction of lowland and montane
                forest ecosystems, combined with the geological complexity of
                the rift, has created a mosaic of habitats that supports the
                extraordinary species richness for which Bwindi is celebrated.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wildlife */}
      <section id="wildlife" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
            Wildlife
          </h2>
          <div className="mt-8 space-y-5 text-dark/80 leading-relaxed">
            <p>
              The mountain gorilla is the flagship species of Bwindi and the
              primary reason most visitors travel to the park. With more than
              459 individuals recorded in the most recent census, Bwindi
              harbours approximately half the global population of this
              critically endangered great ape. The species is found only in
              two locations on Earth: Bwindi and the Virunga Massif, which
              straddles Uganda, Rwanda and the Democratic Republic of Congo.
              Decades of careful habituation work have made it possible for
              small groups of tourists to observe gorilla families at close
              range, providing both an unforgettable experience and a vital
              economic incentive for ongoing conservation.
            </p>
            <p>
              Beyond gorillas, Bwindi supports an impressive roster of
              primates. The park is home to chimpanzees, although they are not
              habituated for tourist visits. Other commonly encountered primates
              include L&apos;Hoest&apos;s monkey, the handsome black-and-white
              colobus monkey, red-tailed monkey, blue monkey and olive baboon.
              Forest elephants are present but rarely seen, while forest
              buffalo, giant forest hog, several species of duiker and African
              golden cat are among the other mammal residents.
            </p>
            <p>
              Bwindi&apos;s birdlife is exceptional. The park holds more than
              350 recorded bird species, including 23 of the 24 Albertine Rift
              endemic species. Target species for visiting birders include the
              African Green Broadbill, Shelley&apos;s Crimsonwing, Grauer&apos;s
              Rush Warbler, Short-tailed Warbler and the striking Ruwenzori
              Turaco. More than 200 butterfly species have been documented, and
              the park&apos;s herpetofauna includes 27 species of frogs and
              toads, along with numerous chameleon and lizard species.
            </p>
          </div>
        </div>
      </section>

      {/* Batwa Cultural Heritage */}
      <section id="batwa" className="bg-sand/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
              The Batwa People &amp; Cultural Heritage
            </h2>
            <div className="mt-8 space-y-5 text-dark/80 leading-relaxed">
              <p>
                Long before Bwindi became a national park, the forest was the ancestral home of the Batwa — an indigenous hunter-gatherer people who had lived in and around the Impenetrable Forest for thousands of years. The Batwa relied on the forest for food, medicine, shelter, and spiritual identity, developing an intimate knowledge of its plants, animals, and ecology that remains unmatched.
              </p>
              <p>
                When Bwindi was gazetted as a national park in 1991, the Batwa were displaced from their traditional forest homeland without compensation or land replacement. This displacement had profound social and economic consequences that continue to affect Batwa communities today. Many Batwa families live in marginalised conditions in villages at the edges of the park, facing challenges around land rights, healthcare, and education.
              </p>
              <p>
                Several conservation and community organisations are working to support Batwa wellbeing and cultural preservation. The Batwa Cultural Trail, operated near Buhoma and Mgahinga, offers visitors a guided immersive experience of traditional Batwa forest life — including foraging, honey gathering, fire-making, and storytelling — led by Batwa community members themselves. Revenue from the trail supports Batwa families directly.
              </p>
              <p>
                Engaging with Batwa culture is one of the most meaningful additions to a Bwindi visit, providing context for both the forest&apos;s human history and the complex relationship between conservation and indigenous rights. Many lodges in the Buhoma and Nkuringo sectors can arrange Batwa Cultural Trail visits as part of your stay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Four Trekking Sectors */}
      <section id="sectors">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
              The Four Trekking Sectors
            </h2>
            <p className="mt-4 text-dark/70">
              Bwindi is divided into four sectors, each with its own trailhead,
              habituated gorilla families and selection of lodges.
            </p>
          </div>
          <div className="mx-auto mt-14 grid max-w-6xl gap-8 sm:grid-cols-2">
            {sectors.map((sector) => (
              <Link
                key={sector.name}
                href={sector.href}
                className="group rounded-2xl bg-cream p-8 shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <h3 className="font-serif text-2xl font-semibold text-forest transition-colors group-hover:text-safari">
                  {sector.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark/70">
                  {sector.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-safari transition-colors group-hover:text-forest">
                  View lodges
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Explore More About Bwindi */}
      <section id="explore" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
            Explore More About Bwindi
          </h2>
          <p className="mt-4 text-dark/70">
            Dive deeper into everything you need to plan your trip to Bwindi
            Impenetrable National Park.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exploreLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col rounded-xl border border-sand/60 bg-cream p-6 transition-all duration-300 hover:border-safari/30 hover:shadow-md"
            >
              <h3 className="font-serif text-lg font-semibold text-forest transition-colors group-hover:text-safari">
                {link.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-dark/60">
                {link.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-safari">
                Read more
                <svg
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-sand/30">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <h2 className="text-center font-serif text-3xl font-bold text-forest sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-center text-dark/70">
            Common questions about visiting Bwindi Impenetrable National Park.
          </p>
          <div className="mt-14 space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-xl bg-cream p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-forest">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark/70">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-forest">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-cream sm:text-4xl">
            Start Planning Your Bwindi Adventure
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/70">
            Whether you need help choosing a trekking sector, finding the right
            lodge or understanding gorilla permits, we are here to help.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/lodges"
              className="inline-flex items-center gap-2 rounded-full bg-sand px-8 py-3.5 text-sm font-semibold text-forest shadow-lg transition-all duration-300 hover:bg-cream hover:shadow-xl"
            >
              Explore Lodges
            </Link>
            <a
              href={`https://wa.me/${siteConfig.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-8 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:border-cream hover:bg-cream/10"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
