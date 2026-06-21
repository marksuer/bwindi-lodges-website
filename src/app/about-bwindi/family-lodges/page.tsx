import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { lodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Family Lodges in Bwindi — Kids & Gorilla Treks',
  description:
    'Discover family-friendly lodges near Bwindi Impenetrable National Park. Learn about age requirements for gorilla trekking, alternative activities for children, and the best lodges for family safaris.',
  keywords: [
    'family lodges Bwindi',
    'Bwindi with children',
    'family gorilla trekking',
    'kid-friendly Bwindi lodges',
    'gorilla trekking age requirement',
  ],
  openGraph: {
    title: 'Family Lodges in Bwindi — Kids & Gorilla Treks',
    description: 'Discover family-friendly lodges near Bwindi Impenetrable National Park. Learn about age requirements for gorilla trekking, alternative activities for children, and the best lodges for family safaris.',
    url: `${siteConfig.url}/about-bwindi/family-lodges`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Family Lodges in Bwindi — Kids & Gorilla Treks' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Family Lodges in Bwindi — Kids & Gorilla Treks',
    description: 'Discover family-friendly lodges near Bwindi Impenetrable National Park. Learn about age requirements for gorilla trekking, alternative activities for children, and the best lodges for family safaris.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/family-lodges` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Family Lodges in Bwindi Impenetrable Forest',
      description: 'Discover family-friendly lodges near Bwindi and learn about activities for children.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/family-lodges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Can children go gorilla trekking in Bwindi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Children must be at least 15 years old to participate in gorilla trekking in Bwindi Impenetrable National Park. This age restriction is set by the Uganda Wildlife Authority to protect both the gorillas and the children, as the terrain is demanding and close encounters with wild animals require maturity.',
          },
        },
        {
          '@type': 'Question',
          name: 'What can younger children do while parents go gorilla trekking?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Many family-friendly lodges arrange supervised activities for younger children, including nature walks outside the park, community village visits, craft workshops, birdwatching, and waterfall hikes. Some lodges also offer babysitting services.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which Bwindi lodges are best for families?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mahogany Springs Lodge in Buhoma, Buhoma Lodge, and Gorilla Safari Lodge in Rushaga are popular choices for families. They offer spacious rooms, child-friendly meals, proximity to the park gate, and can arrange activities for children who are too young to trek.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Bwindi safe for children?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, Bwindi is safe for families. The area around the park is peaceful and community-oriented. Malaria precautions should be taken as the park is in a malaria zone. Lodges are experienced in hosting families and ensure a safe, comfortable environment for children of all ages.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Family Lodges', item: 'https://www.bwindi-lodges.com/about-bwindi/family-lodges' },
      ],
    },
  ],
};

const familyFriendlyLodges = lodges.filter(
  (l) => ['mahogany-springs-lodge', 'buhoma-lodge', 'gorilla-safari-lodge', 'sanctuary-gorilla-forest-camp'].includes(l.slug)
);

export default function FamilyLodgesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Family Lodges in Bwindi" breadcrumb="Family Lodges">
        <p className="text-lg leading-relaxed">
          Bwindi Impenetrable National Park is one of the most rewarding destinations in Africa for families, but it requires some planning — especially around the age restrictions for gorilla trekking. The right lodge can make all the difference, offering spacious rooms, child-friendly menus, and supervised activities for younger children who cannot yet join the trek. This guide helps families choose the best accommodation and plan a trip that works for every age group.
        </p>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Important: Age Requirement</h3>
          <p className="text-sm text-dark/80">
            <strong>Children must be at least 15 years old</strong> to participate in gorilla trekking. This rule is strictly enforced by the Uganda Wildlife Authority. It exists to protect the mountain gorillas from disease transmission and because the trekking terrain is physically demanding. No exceptions are made.
          </p>
        </div>

        <h2>Visiting Bwindi with Children Under 15</h2>
        <p>
          Having children under 15 does not mean you should skip Bwindi. Many families visit with mixed age groups — teenagers trek with one parent while the other stays with younger children at the lodge. Family-friendly properties are well prepared for this arrangement and offer a range of activities to keep younger travellers engaged and entertained.
        </p>
        <h3>Alternative Activities for Children</h3>
        <ul>
          <li><strong>Nature walks:</strong> Guided walks outside the national park boundaries along forest edges, streams, and waterfalls. Children learn about medicinal plants, butterflies, and birdlife.</li>
          <li><strong>Community village visits:</strong> Meet local families, visit schools, and see how daily life unfolds in the communities surrounding Bwindi. Children often enjoy baking with local families or learning traditional crafts.</li>
          <li><strong>Batwa cultural experience:</strong> The Batwa are the original forest-dwelling people of Bwindi. Cultural performances, storytelling, and demonstrations of traditional forest skills are engaging for older children.</li>
          <li><strong>Birdwatching:</strong> Bwindi has over 350 bird species, many of which can be seen from lodge grounds. Lodges can provide binoculars and simple identification guides suitable for children.</li>
          <li><strong>Waterfall hikes:</strong> Several sectors have accessible waterfall trails that are shorter and less demanding than gorilla treks — suitable for children with adult supervision.</li>
          <li><strong>Lake Bunyonyi:</strong> Just 1.5 to 2 hours from the southern sectors, Lake Bunyonyi offers canoeing, swimming, and island-hopping — a wonderful family day out.</li>
        </ul>

        <h2>Best Family-Friendly Lodges</h2>
        <p>
          The following lodges are particularly well suited for families. They offer spacious rooms or family configurations, flexible meal times, proximity to the park gate (minimising travel), and can arrange children&apos;s activities.
        </p>
        <div className="not-prose my-6 space-y-4">
          {familyFriendlyLodges.map((lodge) => (
            <div key={lodge.slug} className="rounded-xl border border-sand/50 bg-cream/40 p-5">
              <h3 className="font-serif text-lg font-semibold text-forest">{lodge.name}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-safari">
                {lodge.sector} Sector &middot; {lodge.budget} &middot; {lodge.priceRange}
              </p>
              <p className="mt-3 text-sm text-dark/80">{lodge.shortDescription}</p>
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

        <h2>Tips for Families Visiting Bwindi</h2>
        <ol>
          <li><strong>Plan around the age rule.</strong> If you have children aged 13 or 14, consider timing your trip for after their 15th birthday so the whole family can trek together.</li>
          <li><strong>Choose Buhoma sector.</strong> Buhoma has the most developed infrastructure, the widest range of lodges, and the most alternative activities. It is also the most accessible sector. See <Link href="/about-bwindi/buhoma-lodges">Buhoma lodges</Link>.</li>
          <li><strong>Book a family room.</strong> Ask lodges about family suites, connecting rooms, or extra beds. Most properties are flexible with room arrangements for families.</li>
          <li><strong>Arrange childcare in advance.</strong> Confirm with your lodge that they can provide a trusted staff member to supervise younger children during trekking hours.</li>
          <li><strong>Pack for altitude.</strong> Bwindi&apos;s altitude means evenings can be cool. Bring warm layers for children, especially in the higher sectors like Ruhija.</li>
          <li><strong>Combine with a wider safari.</strong> Bwindi works well as part of a broader <Link href="/about-bwindi/uganda-safari">Uganda family safari</Link> that includes Queen Elizabeth National Park, Kibale chimpanzee tracking, and Lake Bunyonyi.</li>
        </ol>

        <h2>Health and Safety for Families</h2>
        <p>
          Bwindi is in a malaria zone, so antimalarial medication and insect repellent are essential for all family members. Consult your travel doctor about vaccinations (yellow fever is required for Uganda) and any medications your children may need. The lodges are experienced in hosting families and maintain high standards of food hygiene and water safety.
        </p>
        <p>
          The communities around Bwindi are welcoming and safe. Crime affecting tourists is extremely rare. Your main considerations are health precautions, altitude, and the physical demands of the terrain.
        </p>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can children go gorilla trekking in Bwindi?
            </summary>
            <p className="mt-3 text-dark/80">
              Children must be at least 15 years old to participate in gorilla trekking. This is a strict Uganda Wildlife Authority rule to protect the gorillas from disease and because the terrain is physically demanding. No exceptions are made regardless of a child&apos;s fitness or maturity.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What can younger children do while parents go gorilla trekking?
            </summary>
            <p className="mt-3 text-dark/80">
              Family-friendly lodges arrange supervised activities including nature walks, community village visits, craft workshops, birdwatching, and waterfall hikes. Some lodges offer dedicated babysitting services. Lake Bunyonyi, a short drive from the southern sectors, offers canoeing and swimming.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Which Bwindi lodges are best for families?
            </summary>
            <p className="mt-3 text-dark/80">
              Mahogany Springs Lodge in Buhoma, Buhoma Lodge, and Gorilla Safari Lodge in Rushaga are popular family choices. They offer spacious rooms, child-friendly meals, proximity to the park gate, and can arrange activities for children too young to trek.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Is Bwindi safe for children?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. The communities around Bwindi are peaceful and welcoming. Lodges maintain high safety standards. The main health considerations are malaria precautions and altitude — consult your travel doctor before visiting and bring appropriate medication for all family members.
            </p>
          </details>
        </div>
      </InfoPageLayout>
    </>
  );
}
