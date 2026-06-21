import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'About Bwindi Lodges — Independent Travel Guide',
  description:
    'Bwindi Lodges is an independent travel information platform helping visitors find the right lodge around Bwindi Impenetrable National Park, Uganda.',
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: {
    title: 'About Bwindi Lodges — Independent Travel Guide',
    description:
      'Bwindi Lodges is an independent travel information platform helping visitors find the right lodge around Bwindi Impenetrable National Park, Uganda.',
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    type: 'website',
  },
};

const pillars = [
  {
    title: 'Independent Reviews',
    description:
      'We are not owned by or affiliated with any lodge or tour operator. Our recommendations are based on thorough research, guest feedback and personal visits, not commercial partnerships. You can trust that every lodge featured on our platform earns its place on merit.',
    icon: (
      <svg
        className="h-8 w-8 text-soft-olive"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
        />
      </svg>
    ),
  },
  {
    title: 'Local Expertise',
    description:
      'Our knowledge comes from deep familiarity with the Bwindi region. We understand the differences between trekking sectors, the varying standards of accommodation and the practical realities of travelling in southwestern Uganda. This local insight helps you make better-informed decisions.',
    icon: (
      <svg
        className="h-8 w-8 text-soft-olive"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
        />
      </svg>
    ),
  },
  {
    title: 'Responsible Tourism',
    description:
      'We believe that tourism should benefit both travellers and the communities that host them. We highlight lodges that invest in conservation, support local employment and contribute to community development. Choosing responsibly helps protect Bwindi for future generations.',
    icon: (
      <svg
        className="h-8 w-8 text-soft-olive"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
        />
      </svg>
    ),
  },
];

export default function AboutPage() {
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
            name: 'About Us',
            item: `${siteConfig.url}/about`,
          },
        ],
      },
      {
        '@type': 'Organization',
        name: siteConfig.name,
        url: siteConfig.url,
        description:
          'Independent travel information platform helping visitors find the right lodge around Bwindi Impenetrable National Park.',
        contactPoint: {
          '@type': 'ContactPoint',
          email: siteConfig.email,
          contactType: 'customer service',
        },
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
            <span className="text-cream">About Us</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            About Us
          </h1>
          <p className="mt-2 max-w-xl text-lg text-cream/80">
            Independent, trusted information for your Bwindi journey
          </p>
        </div>
      </section>

      {/* About Bwindi Lodges */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
            About Bwindi Lodges
          </h2>
          <div className="mt-8 space-y-5 text-dark/80 leading-relaxed">
            <p>
              Bwindi Lodges is an independent travel information platform
              helping visitors find the right lodge around Bwindi Impenetrable
              National Park. We provide detailed, honest profiles of
              accommodation options across all four trekking sectors so that
              travellers can compare locations, comfort levels and gorilla
              trekking access before making a booking.
            </p>
            <p>
              Planning a trip to Bwindi can be overwhelming. Dozens of lodges
              are spread across a remote region of southwestern Uganda, each
              offering different standards, price points and proximity to
              trekking trailheads. Tour operator websites and booking platforms
              do not always give you the complete picture. We created Bwindi
              Lodges to fill that gap, providing the kind of clear, practical
              guidance that helps you choose accommodation with confidence.
            </p>
            <p>
              Trust is at the heart of everything we do. We do not accept
              payment from lodges to feature them on our platform, and we do
              not rank properties based on commercial relationships. Every
              lodge profile is built from first-hand knowledge, verified guest
              reviews and up-to-date information about facilities, pricing and
              access. When we recommend a property, it is because we genuinely
              believe it delivers a good experience for its category and price
              range.
            </p>
            <p>
              We are also passionate advocates for responsible travel. Bwindi
              is home to roughly half the world&apos;s remaining mountain
              gorillas, and the communities living around the park play a vital
              role in their protection. We highlight lodges and experiences
              that contribute positively to conservation and local livelihoods,
              because we believe that where you choose to stay matters far
              beyond your own comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-sand/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
              Our Mission
            </h2>
            <p className="mt-4 text-dark/70">
              We are guided by three core principles that shape every piece of
              content on our platform.
            </p>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-cream p-8 shadow-sm"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-forest/5">
                  {pillar.icon}
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-forest">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark/70">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
            What We Do
          </h2>
          <div className="mt-8 space-y-5 text-dark/80 leading-relaxed">
            <p>
              Our platform provides comprehensive lodge profiles covering
              every major accommodation option around Bwindi Impenetrable
              National Park. Each profile includes practical details such as
              location and sector, room types, pricing guidance, included
              amenities and how close the lodge is to gorilla trekking
              starting points. We also cover the broader travel experience,
              from obtaining gorilla permits to choosing the best time of year
              to visit.
            </p>
            <p>
              Beyond accommodation, we publish detailed guides to the
              experiences available in and around Bwindi. Whether you are
              interested in birding, cultural encounters with the Batwa
              community, waterfall hikes or coffee tours, our guides help you
              plan a well-rounded itinerary that goes beyond the gorilla trek
              itself.
            </p>
            <p>
              We organise information by trekking sector, budget level and
              travel style so that you can quickly find what is most relevant
              to your trip. Whether you are a first-time visitor looking for a
              luxury experience, a family seeking child-friendly options, or a
              budget-conscious traveller wanting solid value, Bwindi Lodges
              helps you navigate your choices with clarity and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-forest">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-cream sm:text-4xl">
            Have Questions?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/70">
            We are happy to help you find the right lodge for your Bwindi
            adventure. Reach out to us anytime.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`https://wa.me/${siteConfig.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: '#25D366' }}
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
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-8 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:border-cream hover:bg-cream/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
