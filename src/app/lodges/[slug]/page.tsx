import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { lodges, getLodgeBySlug, getRelatedLodges } from '@/data/lodges';
import { siteConfig } from '@/data/site-config';
import FallbackImage from '@/components/FallbackImage';
import { fetchAllLodgeImages, resolveLodgeImage, resolveLodgeGallery } from '@/lib/supabase-images';

export function generateStaticParams() {
  return lodges.map((lodge) => ({ slug: lodge.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lodge = getLodgeBySlug(slug);
  if (!lodge) return {};

  const title = lodge.seoTitle ?? `${lodge.name} — ${lodge.sector} Sector`;
  const description = lodge.shortDescription;

  return {
    title,
    description,
    openGraph: {
      title: `${lodge.name} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/lodges/${lodge.slug}`,
      siteName: siteConfig.name,
      images: [{ url: lodge.image, width: 1200, height: 630, alt: lodge.name }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${lodge.name} | ${siteConfig.name}`,
      description,
      images: [lodge.image],
    },
    alternates: { canonical: `${siteConfig.url}/lodges/${lodge.slug}` },
  };
}

const budgetColor: Record<string, string> = {
  Luxury: 'bg-sand text-forest',
  'Mid-range': 'bg-soft-olive/20 text-safari',
  Budget: 'bg-olive/10 text-olive',
};

function CheckIcon() {
  return (
    <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-soft-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </svg>
  );
}

export default async function LodgeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lodge = getLodgeBySlug(slug);
  if (!lodge) notFound();

  const relatedLodges = getRelatedLodges(lodge, 3);
  const imageOverrides = await fetchAllLodgeImages();
  const lodgeImage = resolveLodgeImage(imageOverrides, lodge.slug, lodge.image);
  const lodgeGallery = resolveLodgeGallery(imageOverrides, lodge.slug, lodge.gallery);

  const lodgingBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: lodge.name,
    description: lodge.shortDescription,
    url: `${siteConfig.url}/lodges/${lodge.slug}`,
    image: `${siteConfig.url}${lodge.image}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: `${lodge.sector} Sector`,
      addressRegion: 'Bwindi Impenetrable National Park',
      addressCountry: 'UG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: lodge.location.lat,
      longitude: lodge.location.lng,
    },
    priceRange: lodge.priceRange,
    amenityFeature: lodge.amenities.map((a) => ({
      '@type': 'LocationFeatureSpecification',
      name: a,
      value: true,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: lodge.faq.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Lodges', item: `${siteConfig.url}/lodges` },
      { '@type': 'ListItem', position: 3, name: lodge.name, item: `${siteConfig.url}/lodges/${lodge.slug}` },
    ],
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(
    `Hello, I am interested in ${lodge.name} in the ${lodge.sector} sector of Bwindi.`
  )}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="bg-cream">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-28 pb-4 sm:px-6 lg:px-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-dark/50">
            <li><Link href="/" className="transition-colors hover:text-forest">Home</Link></li>
            <li aria-hidden="true" className="select-none">/</li>
            <li><Link href="/lodges" className="transition-colors hover:text-forest">Lodges</Link></li>
            <li aria-hidden="true" className="select-none">/</li>
            <li className="font-medium text-forest">{lodge.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-safari/15 px-3 py-1 text-xs font-medium text-safari">
              {lodge.sector} Sector
            </span>
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${budgetColor[lodge.budget]}`}>
              {lodge.budget}
            </span>
          </div>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-forest md:text-5xl">{lodge.name}</h1>
          <p className="mt-3 text-lg text-dark/70">{lodge.priceRange}</p>
          <div className="mt-8 overflow-hidden rounded-xl">
            <FallbackImage
              src={lodgeImage}
              alt={lodge.name}
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
        </header>

        {/* Gallery */}
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {lodgeGallery.slice(0, 4).map((img, i) => (
              <div key={i} className="overflow-hidden rounded-lg">
                <FallbackImage
                  src={img}
                  alt={`${lodge.name} — Gallery ${i + 1}`}
                  className="h-40 w-full object-cover sm:h-56"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Two-column layout */}
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            {/* Left column */}
            <div className="lg:col-span-2 space-y-16">
              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Overview</h2>
                <div className="max-w-none text-dark/80 leading-relaxed">
                  {lodge.description.split('\n\n').map((paragraph, i) => (
                    <p key={i} className="mb-4 last:mb-0">{paragraph}</p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Location &amp; Access</h2>
                <div className="space-y-4 text-dark/80">
                  <div className="flex items-start gap-3">
                    <svg className="h-5 w-5 flex-shrink-0 text-soft-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                    <div><span className="font-medium text-dark">Distance to trekking gate:</span> {lodge.location.distanceToGate}</div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="h-5 w-5 flex-shrink-0 text-soft-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 17.25l6.386-6.386a1.5 1.5 0 012.128 0l6.386 6.386M7.5 11.25l.886-.886a1.5 1.5 0 012.128 0L21 21M3 21h18" /></svg>
                    <div><span className="font-medium text-dark">Altitude:</span> {lodge.location.altitude}</div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="h-5 w-5 flex-shrink-0 text-soft-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>
                    <div><span className="font-medium text-dark">Driving time:</span> {lodge.location.drivingTime}</div>
                  </div>
                </div>
                <div className="mt-8 flex h-64 items-center justify-center rounded-xl bg-olive/20">
                  <span className="text-sm font-medium tracking-wider text-dark/30 uppercase">Map</span>
                </div>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Room Types</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {lodge.roomTypes.map((room) => (
                    <div key={room.name} className="rounded-xl border border-sand bg-white p-6 shadow-sm">
                      <h3 className="font-serif text-lg font-semibold text-forest">{room.name}</h3>
                      <p className="mt-2 text-sm text-dark/70 leading-relaxed">{room.description}</p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-safari">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
                        Up to {room.maxGuests} guests
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Dining</h2>
                <p className="text-dark/80 leading-relaxed">{lodge.dining}</p>
              </section>

              {/* Permit & Experiences callout */}
              <div className="rounded-xl border border-safari/30 bg-sand/20 p-6">
                <h3 className="font-serif text-lg font-semibold text-forest mb-3">Planning Your Trek</h3>
                <p className="text-sm text-dark/75 leading-relaxed mb-3">
                  Staying at {lodge.name} puts you close to the <strong>{lodge.sector} sector</strong> trailhead — the briefing starts at 7:30 a.m.
                </p>
                <p className="text-sm text-dark/75 leading-relaxed mb-3">
                  A gorilla trekking permit costs <strong>$800 per person</strong> and is booked separately through the Uganda Wildlife Authority (UWA) — not included in your lodge rate. <strong>$10 from each permit</strong> goes directly to local communities surrounding Bwindi, linking conservation with the livelihoods of the people who live alongside the gorillas.
                </p>
                <p className="text-xs text-dark/40 mb-4">
                  Source: Uganda Wildlife Authority (ugandawildlife.org) — permit prices subject to change.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/about-bwindi/gorilla-permits" className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-4 py-2 text-sm font-medium text-cream transition-colors hover:bg-olive">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" /></svg>
                    Gorilla Permit Guide
                  </Link>
                  <Link href="/experiences" className="inline-flex items-center gap-1.5 rounded-lg border border-forest px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-cream">
                    All Bwindi Experiences
                  </Link>
                </div>
              </div>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Activities</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {lodge.activities.map((activity) => (
                    <li key={activity} className="flex items-start gap-3 text-dark/80">
                      <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-soft-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
                      {activity}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Who Should Stay Here</h2>
                <div className="flex flex-wrap gap-2">
                  {lodge.bestFor.map((tag) => (
                    <span key={tag} className="inline-block rounded-full bg-sand/60 px-4 py-1.5 text-sm font-medium text-forest">{tag}</span>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Why We Recommend It</h2>
                <ul className="space-y-3">
                  {lodge.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-3 text-dark/80"><CheckIcon />{pro}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Things to Know</h2>
                <ul className="space-y-3">
                  {lodge.thingsToKnow.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-dark/80"><InfoIcon />{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Frequently Asked Questions</h2>
                <div className="divide-y divide-sand/60 rounded-xl border border-sand/60 bg-white">
                  {lodge.faq.map((f, i) => (
                    <details key={i} className="group">
                      <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-dark font-medium transition-colors hover:text-forest">
                        <span>{f.question}</span>
                        <svg className="h-5 w-5 flex-shrink-0 text-dark/40 transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                      </summary>
                      <div className="px-6 pb-5 text-dark/70 leading-relaxed">{f.answer}</div>
                    </details>
                  ))}
                </div>
              </section>

              {/* Further Reading */}
              <section>
                <h2 className="font-serif text-2xl font-semibold text-forest mb-6">Further Reading</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { href: '/guides/complete-guide-gorilla-trekking-bwindi', label: 'Complete Guide to Gorilla Trekking in Bwindi', desc: 'Everything you need to know before you go.' },
                    { href: '/guides/what-to-pack-gorilla-trekking', label: 'What to Pack for Gorilla Trekking', desc: 'The definitive packing list for the trek.' },
                    { href: '/guides/how-difficult-is-gorilla-trekking', label: 'How Difficult Is Gorilla Trekking?', desc: 'Fitness requirements and what to expect.' },
                    { href: '/guides/best-time-to-visit-uganda', label: 'Best Time to Visit Uganda', desc: 'Month-by-month guide to seasons and permits.' },
                  ].map(({ href, label, desc }) => (
                    <Link key={href} href={href} className="group flex gap-3 rounded-xl border border-sand/60 bg-cream p-4 transition-all hover:border-safari/40 hover:shadow-sm">
                      <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                      <div>
                        <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">{label}</p>
                        <p className="mt-0.5 text-xs text-dark/50">{desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="mt-12 lg:mt-0">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-xl bg-white shadow-lg p-6">
                  <h3 className="font-serif text-lg font-semibold text-forest mb-5">Quick Info</h3>
                  <dl className="space-y-4 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <dt className="text-dark/50">Price Range</dt>
                      <dd className="text-right font-medium text-dark">{lodge.priceRange}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <dt className="text-dark/50">Sector</dt>
                      <dd className="font-medium text-dark">{lodge.sector}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <dt className="text-dark/50">Category</dt>
                      <dd><span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${budgetColor[lodge.budget]}`}>{lodge.budget}</span></dd>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <dt className="text-dark/50">Distance to Gate</dt>
                      <dd className="text-right font-medium text-dark">{lodge.location.distanceToGate}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <dt className="text-dark/50">Altitude</dt>
                      <dd className="text-right font-medium text-dark">{lodge.location.altitude}</dd>
                    </div>
                  </dl>
                  <div className="mt-6 pt-5 border-t border-sand/40">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-dark/40 mb-3">Key Amenities</h4>
                    <ul className="space-y-2">
                      {lodge.amenities.slice(0, 6).map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2 text-sm text-dark/70"><CheckIcon />{amenity}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 space-y-3">
                    <Link href={`/contact?lodge=${lodge.slug}`} className="flex w-full items-center justify-center rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-olive">
                      Inquire About This Lodge
                    </Link>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-forest px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Related Lodges */}
        {relatedLodges.length > 0 && (
          <section className="border-t border-sand/40 bg-cream">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
              <h2 className="font-serif text-2xl font-semibold text-forest mb-8">You Might Also Like</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedLodges.map((related) => (
                  <Link key={related.slug} href={`/lodges/${related.slug}`} className="group rounded-xl border border-sand/40 bg-white shadow-sm transition-all hover:shadow-md">
                    <div className="overflow-hidden rounded-t-xl">
                      <FallbackImage
                        src={related.image}
                        alt={related.name}
                        className="h-44 w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-safari">{related.sector}</span>
                        <span className="text-dark/20">|</span>
                        <span className={`text-xs font-medium ${budgetColor[related.budget]} rounded-full px-2 py-0.5`}>{related.budget}</span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-forest group-hover:text-safari transition-colors">{related.name}</h3>
                      <p className="mt-1.5 text-sm text-dark/60 line-clamp-2">{related.shortDescription}</p>
                      <p className="mt-3 text-sm font-medium text-dark/80">{related.priceRange}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
