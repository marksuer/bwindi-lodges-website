import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { experiences } from '@/data/experiences';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Experiences & Activities in Bwindi | Bwindi Lodges',
  description:
    'Discover unforgettable experiences around Bwindi Impenetrable National Park. From gorilla trekking and bird watching to cultural encounters and coffee tours.',
  alternates: { canonical: `${siteConfig.url}/experiences` },
  openGraph: {
    title: 'Experiences & Activities in Bwindi | Bwindi Lodges',
    description:
      'Discover unforgettable experiences around Bwindi Impenetrable National Park. From gorilla trekking and bird watching to cultural encounters and coffee tours.',
    url: `${siteConfig.url}/experiences`,
    siteName: siteConfig.name,
    type: 'website',
  },
};

export default function ExperiencesPage() {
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
            name: 'Experiences',
            item: `${siteConfig.url}/experiences`,
          },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Bwindi Experiences & Activities',
        description:
          'Unforgettable activities in and around Bwindi Impenetrable National Park.',
        numberOfItems: experiences.length,
        itemListElement: experiences.map((exp, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'TouristAttraction',
            name: exp.name,
            description: exp.shortDescription,
            url: `${siteConfig.url}/experiences#${exp.slug}`,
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
      <section className="relative flex h-64 items-end">
        <Image
          src="/images/2601_HopeOnTheRoad_Uganda_@LaurentBiel--193.jpg"
          alt="Mountain gorilla trekking experience in Bwindi Impenetrable National Park"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/60 to-forest/80" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <nav className="mb-4 flex items-center gap-2 text-sm text-cream/60">
            <Link href="/" className="transition-colors hover:text-sand">
              Home
            </Link>
            <span>/</span>
            <span className="text-cream">Experiences</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Experiences
          </h1>
          <p className="mt-2 max-w-xl text-lg text-cream/80">
            Unforgettable activities in and around Bwindi Impenetrable National
            Park
          </p>
        </div>
      </section>

      {/* Experience Sections */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-24">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={exp.slug}
                id={exp.slug}
                className="scroll-mt-24"
              >
                <div
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    isEven ? 'lg:direction-rtl' : ''
                  }`}
                >
                  {/* Experience image */}
                  <div
                    className={`${
                      isEven ? 'lg:order-2' : ''
                    }`}
                  >
                    {index === 0 ? (
                      <div className="relative h-80 overflow-hidden rounded-xl">
                        <Image
                          src="/images/babygorilla-wald.jpg"
                          alt="Mountain gorilla in Bwindi Impenetrable Forest"
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : index === 1 ? (
                      <div className="relative h-80 overflow-hidden rounded-xl">
                        <Image
                          src="/images/2601_HopeOnTheRoad_Uganda_@LaurentBiel--193.jpg"
                          alt="Gorilla trekking experience in Bwindi, Uganda"
                          fill
                          className="object-cover object-center"
                        />
                      </div>
                    ) : (
                      <div
                        className={`flex h-80 items-center justify-center rounded-xl ${
                          index % 2 === 0 ? 'bg-olive' : 'bg-safari'
                        }`}
                      >
                        <svg
                          className="h-16 w-16 text-cream/30"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className={isEven ? 'lg:order-1' : ''}>
                    <h2 className="font-serif text-3xl font-bold text-forest">
                      {exp.name}
                    </h2>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sand/60 px-3 py-1 text-xs font-medium text-forest">
                        <svg
                          className="h-3.5 w-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                          />
                        </svg>
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sand/60 px-3 py-1 text-xs font-medium text-forest">
                        <svg
                          className="h-3.5 w-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
                          />
                        </svg>
                        {exp.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sand/60 px-3 py-1 text-xs font-medium text-forest">
                        <svg
                          className="h-3.5 w-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                          />
                        </svg>
                        {exp.bestTime}
                      </span>
                    </div>

                    {/* Description */}
                    <div className="mt-5 space-y-4 text-dark/80 leading-relaxed">
                      {exp.description.split('\n\n').map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Highlights */}
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-safari">
                        Highlights
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-dark/70"
                          >
                            <svg
                              className="mt-0.5 h-4 w-4 flex-shrink-0 text-soft-olive"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m4.5 12.75 6 6 9-13.5"
                              />
                            </svg>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price */}
                    <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-forest/5 px-4 py-2.5">
                      <span className="text-sm font-medium text-forest">
                        From {exp.price}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Planning Links */}
      <section className="border-t border-sand/30 bg-cream/50 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-bold text-forest">Plan Your Bwindi Trip</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Link href="/about-bwindi/gorilla-permits" className="group rounded-xl border border-sand/60 bg-white p-5 transition-all hover:border-safari/40 hover:shadow-sm">
              <p className="font-serif font-semibold text-forest group-hover:text-safari">Gorilla Permits</p>
              <p className="mt-1 text-sm text-dark/55">Booking, prices, and what to expect — $800 per person</p>
            </Link>
            <Link href="/guides/best-time-to-visit-uganda" className="group rounded-xl border border-sand/60 bg-white p-5 transition-all hover:border-safari/40 hover:shadow-sm">
              <p className="font-serif font-semibold text-forest group-hover:text-safari">Best Time to Visit</p>
              <p className="mt-1 text-sm text-dark/55">Season-by-season guide — dry season vs. rainy season</p>
            </Link>
            <Link href="/lodges" className="group rounded-xl border border-sand/60 bg-white p-5 transition-all hover:border-safari/40 hover:shadow-sm">
              <p className="font-serif font-semibold text-forest group-hover:text-safari">Find a Lodge</p>
              <p className="mt-1 text-sm text-dark/55">Compare lodges by sector, budget, and comfort level</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-forest">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-cream sm:text-4xl">
            Ready to Experience Bwindi?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/70">
            Let us help you plan the perfect itinerary combining gorilla
            trekking with the best activities Bwindi has to offer. Get in touch
            today.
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
