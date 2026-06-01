import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { guides, getGuideBySlug, getRelatedGuides } from '@/data/guides';
import { getLodgeBySlug } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.seoTitle,
    description: guide.metaDescription,
    openGraph: {
      title: `${guide.seoTitle} | ${siteConfig.name}`,
      description: guide.metaDescription,
      url: `${siteConfig.url}/guides/${guide.slug}`,
      siteName: siteConfig.name,
      images: [{ url: guide.image, width: 1200, height: 630, alt: guide.title }],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${guide.seoTitle} | ${siteConfig.name}`,
      description: guide.metaDescription,
      images: [guide.image],
    },
    alternates: { canonical: `${siteConfig.url}/guides/${guide.slug}` },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedGuides = getRelatedGuides(guide);
  const relatedLodges = guide.relatedLodgeSlugs
    .map((s) => getLodgeBySlug(s))
    .filter((l): l is NonNullable<typeof l> => l !== undefined);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    image: `${siteConfig.url}${guide.image}`,
    datePublished: guide.publishedDate,
    dateModified: guide.updatedDate,
    author: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
      logo: { '@type': 'ImageObject', url: `${siteConfig.url}/images/logo.png` },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/guides/${guide.slug}`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteConfig.url}/guides` },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: `${siteConfig.url}/guides/${guide.slug}`,
      },
    ],
  };

  const faqSchema =
    guide.faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: guide.faq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Hero */}
      <section className="bg-forest pt-32 pb-12 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-cream/50" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-sand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/guides" className="transition-colors hover:text-sand">
              Guides
            </Link>
            <span className="mx-2">/</span>
            <span className="text-cream/80">{guide.title}</span>
          </nav>

          <h1 className="font-serif text-3xl font-bold leading-tight text-cream sm:text-4xl lg:text-5xl">
            {guide.title}
          </h1>

          <div className="mt-4 flex items-center gap-4 text-sm text-cream/50">
            <time dateTime={guide.updatedDate}>
              Updated {new Date(guide.updatedDate).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
            <span className="rounded-full bg-cream/10 px-3 py-0.5 text-xs font-medium text-cream/70">
              {guide.sections.length + 2} min read
            </span>
          </div>
        </div>
      </section>

      {/* Quick Answer */}
      <section className="border-b border-sand/30 bg-sand/20 py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-forest/5">
            <div className="mb-2 flex items-center gap-2">
              <svg
                className="h-5 w-5 text-soft-olive"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h2 className="text-sm font-bold tracking-wide text-forest uppercase">
                Quick Answer
              </h2>
            </div>
            <p className="text-base leading-relaxed text-olive">{guide.quickAnswer}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-12">
            {/* Content Column */}
            <div className="min-w-0">
              {/* Table of Contents */}
              <nav className="mb-12 rounded-xl bg-cream/50 p-6 ring-1 ring-sand/50">
                <h2 className="mb-4 text-sm font-bold tracking-wide text-forest uppercase">
                  In This Guide
                </h2>
                <ol className="space-y-2">
                  {guide.sections.map((section, i) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-start gap-2 text-sm text-olive/80 transition-colors hover:text-forest"
                      >
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-forest/10 text-xs font-medium text-forest">
                          {i + 1}
                        </span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                  {guide.faq.length > 0 && (
                    <li>
                      <a
                        href="#faq"
                        className="flex items-start gap-2 text-sm text-olive/80 transition-colors hover:text-forest"
                      >
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-forest/10 text-xs font-medium text-forest">
                          ?
                        </span>
                        Frequently Asked Questions
                      </a>
                    </li>
                  )}
                </ol>
              </nav>

              {/* Content Sections */}
              {guide.sections.map((section) => (
                <section key={section.id} id={section.id} className="mb-12 scroll-mt-24">
                  <h2 className="mb-4 font-serif text-2xl font-bold text-forest sm:text-3xl">
                    {section.title}
                  </h2>
                  {section.content.split('\n\n').map((paragraph, pi) => (
                    <p
                      key={pi}
                      className="mb-4 text-base leading-relaxed text-olive/80 last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              {/* FAQ */}
              {guide.faq.length > 0 && (
                <section id="faq" className="mb-12 scroll-mt-24">
                  <h2 className="mb-6 font-serif text-2xl font-bold text-forest sm:text-3xl">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {guide.faq.map((item, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-cream/40 p-6 ring-1 ring-sand/40"
                      >
                        <h3 className="mb-2 text-lg font-semibold text-forest">
                          {item.question}
                        </h3>
                        <p className="text-base leading-relaxed text-olive/80">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Summary */}
              <section className="mb-12 rounded-xl bg-forest/5 p-6 ring-1 ring-forest/10">
                <h2 className="mb-3 text-sm font-bold tracking-wide text-forest uppercase">
                  Summary
                </h2>
                <p className="text-base leading-relaxed text-olive">{guide.summary}</p>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-8">
                {/* Related Lodges */}
                {relatedLodges.length > 0 && (
                  <div className="rounded-xl bg-cream/50 p-5 ring-1 ring-sand/50">
                    <h3 className="mb-4 text-sm font-bold tracking-wide text-forest uppercase">
                      Recommended Lodges
                    </h3>
                    <div className="space-y-3">
                      {relatedLodges.map((lodge) => (
                        <Link
                          key={lodge.slug}
                          href={`/lodges/${lodge.slug}`}
                          className="block rounded-lg p-3 transition-colors hover:bg-sand/30"
                        >
                          <p className="font-medium text-forest">{lodge.name}</p>
                          <p className="mt-0.5 text-xs text-olive/60">
                            {lodge.sector} &middot; {lodge.budget} &middot; {lodge.priceRange}
                          </p>
                        </Link>
                      ))}
                    </div>
                    <Link
                      href="/lodges"
                      className="mt-4 block text-center text-sm font-medium text-safari transition-colors hover:text-forest"
                    >
                      View All Lodges &rarr;
                    </Link>
                  </div>
                )}

                {/* Related Guides */}
                {relatedGuides.length > 0 && (
                  <div className="rounded-xl bg-cream/50 p-5 ring-1 ring-sand/50">
                    <h3 className="mb-4 text-sm font-bold tracking-wide text-forest uppercase">
                      Related Guides
                    </h3>
                    <div className="space-y-3">
                      {relatedGuides.map((rg) => (
                        <Link
                          key={rg.slug}
                          href={`/guides/${rg.slug}`}
                          className="block rounded-lg p-3 text-sm font-medium text-olive transition-colors hover:bg-sand/30 hover:text-forest"
                        >
                          {rg.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Links */}
                <div className="rounded-xl bg-forest p-5">
                  <h3 className="mb-4 text-sm font-bold tracking-wide text-cream uppercase">
                    Quick Links
                  </h3>
                  <div className="space-y-2">
                    <Link
                      href="/guides"
                      className="block text-sm text-cream/70 transition-colors hover:text-sand"
                    >
                      &larr; Back to All Guides
                    </Link>
                    <Link
                      href="/lodges"
                      className="block text-sm text-cream/70 transition-colors hover:text-sand"
                    >
                      Explore Lodges
                    </Link>
                    <Link
                      href="/experiences"
                      className="block text-sm text-cream/70 transition-colors hover:text-sand"
                    >
                      Experiences
                    </Link>
                    <Link
                      href="/contact"
                      className="block text-sm text-cream/70 transition-colors hover:text-sand"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Bottom CTA */}
      <section className="border-t border-sand/30 bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-serif text-2xl font-bold text-forest sm:text-3xl">
            Ready to Start Planning?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-olive/70">
            Find the perfect lodge for your gorilla trekking adventure or get in touch for
            personalised travel advice.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/lodges"
              className="rounded-full bg-forest px-8 py-3 text-sm font-semibold tracking-wider text-cream transition-all duration-300 hover:bg-olive hover:shadow-lg"
            >
              Explore Lodges
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-forest/30 px-8 py-3 text-sm font-semibold tracking-wider text-forest transition-all duration-300 hover:border-forest hover:bg-forest/5"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
