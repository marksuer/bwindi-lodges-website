import type { Metadata } from 'next';
import Link from 'next/link';
import InfoPageLayout from '@/components/InfoPageLayout';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Gorilla Permits Bwindi — Prices & Booking 2026',
  description:
    'Complete guide to Uganda gorilla trekking permits. Current prices ($800 foreign non-resident), how to book through UWA or tour operators, availability tips, and cancellation policies.',
  keywords: [
    'gorilla permit Uganda',
    'Bwindi gorilla permit price',
    'how to book gorilla permit',
    'UWA gorilla permit',
    'gorilla trekking permit cost',
  ],
  openGraph: {
    title: 'Gorilla Permits Bwindi — Prices & Booking 2026',
    description: 'Complete guide to Uganda gorilla trekking permits. Current prices ($800 foreign non-resident), how to book through UWA or tour operators, availability tips, and cancellation policies.',
    url: `${siteConfig.url}/about-bwindi/gorilla-permits`,
    siteName: siteConfig.name,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Gorilla Permits Bwindi — Prices & Booking 2026' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gorilla Permits Bwindi — Prices & Booking 2026',
    description: 'Complete guide to Uganda gorilla trekking permits. Current prices ($800 foreign non-resident), how to book through UWA or tour operators, availability tips, and cancellation policies.',
    images: ['/images/og-image.jpg'],
  },
  alternates: { canonical: `${siteConfig.url}/about-bwindi/gorilla-permits` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Bwindi Gorilla Permits — Prices, Booking, and Availability',
      description: 'Complete guide to Uganda gorilla trekking permits including prices, booking process, and cancellation policy.',
      author: { '@type': 'Organization', name: 'Bwindi Lodges' },
      publisher: { '@type': 'Organization', name: 'Bwindi Lodges' },
      mainEntityOfPage: 'https://www.bwindi-lodges.com/about-bwindi/gorilla-permits',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How much is a gorilla trekking permit in Uganda?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A gorilla trekking permit in Uganda costs $800 for foreign non-residents, $600 for foreign residents, and UGX 300,000 for East African citizens. These prices are set by the Uganda Wildlife Authority (UWA).',
          },
        },
        {
          '@type': 'Question',
          name: 'How far in advance should I book a gorilla permit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For peak season (June to September and December to February), book 3 to 6 months in advance. Permits for popular sectors like Buhoma can sell out quickly. For wet season travel, 1 to 3 months ahead is usually sufficient.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I book a gorilla permit directly from UWA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. You can book directly through the Uganda Wildlife Authority (UWA) online booking system or by contacting their Kampala office. Alternatively, licensed tour operators can book on your behalf and often provide a smoother process.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens if I cannot do my gorilla trek due to illness?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'UWA allows permit date changes subject to availability. If you are ill on the day of the trek (especially with cold or flu symptoms), you will be asked not to trek to protect the gorillas. A medical certificate may help arrange a permit transfer. Cancellation refund policies vary — check with UWA or your operator.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bwindi-lodges.com' },
        { '@type': 'ListItem', position: 2, name: 'About Bwindi', item: 'https://www.bwindi-lodges.com/about-bwindi' },
        { '@type': 'ListItem', position: 3, name: 'Gorilla Permits', item: 'https://www.bwindi-lodges.com/about-bwindi/gorilla-permits' },
      ],
    },
  ],
};

export default function GorillaPermitsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InfoPageLayout title="Bwindi Gorilla Permits" breadcrumb="Gorilla Permits">
        <p className="text-lg leading-relaxed">
          A gorilla trekking permit is mandatory for every visitor who wishes to track mountain gorillas in Bwindi Impenetrable National Park. The permit grants you access to one gorilla family for one hour and is the single most important item to secure when planning your trip. This guide covers current prices, how to book, availability tips, and the cancellation policy.
        </p>

        <h2>Current Permit Prices</h2>
        <div className="not-prose my-6 rounded-xl border border-sand/50 bg-cream/40 p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-sand/30 pb-3">
              <div>
                <p className="font-medium text-forest">Foreign Non-Resident</p>
                <p className="text-xs text-dark/60">International visitors</p>
              </div>
              <p className="font-serif text-2xl font-bold text-forest">$800</p>
            </div>
            <div className="flex items-center justify-between border-b border-sand/30 pb-3">
              <div>
                <p className="font-medium text-forest">Foreign Resident</p>
                <p className="text-xs text-dark/60">Foreign nationals residing in Uganda</p>
              </div>
              <p className="font-serif text-2xl font-bold text-forest">$600</p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-forest">East African Citizen</p>
                <p className="text-xs text-dark/60">Citizens of Uganda, Kenya, Tanzania, Rwanda, Burundi, South Sudan</p>
              </div>
              <p className="font-serif text-2xl font-bold text-forest">UGX 300,000</p>
            </div>
          </div>
        </div>
        <p>
          These prices are set by the Uganda Wildlife Authority (UWA) and are subject to change. The permit fee includes park entrance, ranger-guided trekking, and one hour with a habituated gorilla family. It does not include transport, accommodation, or porter fees.
        </p>

        <h2>What the Permit Includes</h2>
        <ul>
          <li>Entry to Bwindi Impenetrable National Park on the trekking day</li>
          <li>A guided trek led by experienced UWA rangers and trackers</li>
          <li>One hour with a habituated gorilla family</li>
          <li>Pre-trek briefing on gorilla behaviour and trekking rules</li>
        </ul>
        <p>
          The permit does not cover porter fees (approximately $15, optional but recommended), tips for rangers and trackers, meals, accommodation, or transport to and from the park gate.
        </p>

        <h2>How to Book a Gorilla Permit</h2>
        <p>
          There are two main ways to book:
        </p>
        <h3>1. Directly Through UWA</h3>
        <p>
          The Uganda Wildlife Authority manages all gorilla permits. You can book through their online reservation system or by contacting their Kampala head office by email. Payment is made by bank transfer. The process is straightforward but can involve back-and-forth communication, especially during peak season when availability changes quickly.
        </p>
        <h3>2. Through a Licensed Tour Operator</h3>
        <p>
          Most visitors book their permits through a licensed Ugandan tour operator. Operators maintain allocations with UWA and can often secure permits more quickly, especially for last-minute bookings. They handle the paperwork and payment, and many bundle the permit into an all-inclusive gorilla trekking package that includes accommodation, transfers, and meals. There is usually a service fee on top of the permit cost.
        </p>

        <h2>Availability and Best Time to Book</h2>
        <p>
          Bwindi issues a limited number of permits per day — eight trekkers per habituated gorilla family. With over 20 habituated families, the park can accommodate a significant number of trekkers daily across its four sectors. However, popular sectors (especially Buhoma) and peak-season dates sell out well in advance.
        </p>
        <ul>
          <li><strong>Peak season (June–September, December–February):</strong> Book 3 to 6 months ahead. Popular dates can sell out 6 months or more in advance for Buhoma sector.</li>
          <li><strong>Shoulder season:</strong> Book 1 to 3 months ahead. Good availability in most sectors.</li>
          <li><strong>Wet season (March–May, October–November):</strong> Permits are usually available with shorter notice, sometimes just a few weeks ahead. <Link href="/about-bwindi/rushaga-lodges">Rushaga sector</Link> has the most families and therefore the most permit availability year-round.</li>
        </ul>

        <h2>Choosing Your Sector</h2>
        <p>
          Your permit is tied to a specific sector and gorilla family. You cannot change sectors on the day of the trek. Consider the following when choosing:
        </p>
        <ul>
          <li><Link href="/about-bwindi/buhoma-lodges">Buhoma</Link> — Most accessible, moderate treks, widest lodge range.</li>
          <li><Link href="/about-bwindi/rushaga-lodges">Rushaga</Link> — Most gorilla families, best availability, close to Lake Bunyonyi.</li>
          <li><Link href="/about-bwindi/nkuringo-lodges">Nkuringo</Link> — Dramatic views, challenging terrain, community-owned lodges.</li>
          <li><Link href="/about-bwindi/ruhija-lodges">Ruhija</Link> — Highest altitude, fewest visitors, excellent birding.</li>
        </ul>
        <p>
          Match your accommodation to your permit sector to minimise morning travel. See our <Link href="/about-bwindi/best-lodges">best lodges guide</Link>.
        </p>

        <h2>Cancellation and Refund Policy</h2>
        <p>
          UWA&apos;s cancellation policy is important to understand before booking:
        </p>
        <ul>
          <li><strong>Date changes:</strong> Permit dates can usually be changed subject to availability. Contact UWA or your tour operator as early as possible.</li>
          <li><strong>Cancellations:</strong> Refund policies vary. Generally, cancellations made well in advance may receive a partial refund, while last-minute cancellations may not be refunded. Check current UWA terms at the time of booking.</li>
          <li><strong>Illness on trek day:</strong> If you show symptoms of cold, flu, or other transmissible illness, rangers may ask you not to trek to protect the gorillas. A medical certificate can help support a date change or refund claim.</li>
          <li><strong>Failed encounters:</strong> In the extremely rare event that your group does not find gorillas (this almost never happens), UWA may offer a permit for the following day at no extra charge, subject to availability.</li>
        </ul>

        <h2>Tips for Securing Your Permit</h2>
        <ol>
          <li><strong>Book as early as possible</strong> for peak-season dates. Six months ahead is not too early.</li>
          <li><strong>Be flexible on sector.</strong> If Buhoma is sold out, Rushaga often has availability and offers an equally rewarding experience.</li>
          <li><strong>Be flexible on dates.</strong> Midweek permits (Tuesday to Thursday) tend to be less in demand than weekends.</li>
          <li><strong>Use a reputable tour operator.</strong> Good operators maintain permit allocations and can navigate the booking system efficiently.</li>
          <li><strong>Consider travel insurance.</strong> A policy that covers trip cancellation can protect your permit investment if unexpected circumstances arise.</li>
        </ol>

        <h2>Gorilla Habituation Experience</h2>
        <p>
          The Gorilla Habituation Experience (GHE) is a premium alternative to the standard gorilla trek. Instead of spending one hour with an already-habituated family, you join a UWA habituation team working with a semi-wild gorilla group that is still being accustomed to human presence. The experience lasts up to four hours, offering far more time in the presence of gorillas and a rare glimpse into the habituation process itself.
        </p>
        <div className="not-prose my-6 rounded-xl border border-sand/50 bg-cream/40 p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-sand/30 pb-3">
              <div>
                <p className="font-medium text-forest">GHE Permit — Foreign Non-Resident</p>
                <p className="text-xs text-dark/60">Up to 4 hours with a semi-habituated gorilla group</p>
              </div>
              <p className="font-serif text-2xl font-bold text-forest">$1,500</p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-forest">GHE Permit — East African Citizen</p>
              </div>
              <p className="font-serif text-2xl font-bold text-forest">UGX 750,000</p>
            </div>
          </div>
        </div>
        <p>
          The GHE is currently available only in the <Link href="/about-bwindi/rushaga-lodges">Rushaga sector</Link> with two groups: Bikingi and Bushaho. Permits are limited to four people per group per day. Book well in advance — GHE slots sell out quickly due to limited availability and high demand from repeat gorilla trekkers and wildlife photographers.
        </p>
        <ul>
          <li><strong>Duration:</strong> Up to four hours with the gorilla group (vs. one hour for a standard trek).</li>
          <li><strong>Group size:</strong> Maximum four visitors (vs. eight for a standard trek).</li>
          <li><strong>Location:</strong> Rushaga sector only.</li>
          <li><strong>What makes it special:</strong> You observe both the gorillas and the habituation team at work, experiencing a side of conservation rarely seen by tourists. The gorillas behave more freely and naturally than in a fully habituated group.</li>
        </ul>

        <div className="not-prose my-8 rounded-xl bg-sand/30 p-6">
          <h3 className="mb-3 font-serif text-lg font-semibold text-forest">Permit Comparison: Uganda vs. Rwanda</h3>
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <h4 className="font-medium text-forest">Uganda (Bwindi)</h4>
              <ul className="mt-2 space-y-1 text-dark/80">
                <li>Permit: $800</li>
                <li>Over 20 habituated families</li>
                <li>4 sectors to choose from</li>
                <li>More diverse terrain and experience</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-forest">Rwanda (Volcanoes NP)</h4>
              <ul className="mt-2 space-y-1 text-dark/80">
                <li>Permit: $1,500</li>
                <li>Approximately 12 habituated families</li>
                <li>Single park location</li>
                <li>Closer to Kigali airport</li>
              </ul>
            </div>
          </div>
        </div>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose space-y-3">
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How much is a gorilla trekking permit in Uganda?
            </summary>
            <p className="mt-3 text-dark/80">
              A gorilla permit costs $800 for foreign non-residents, $600 for foreign residents, and UGX 300,000 for East African citizens. These prices are set by UWA and are subject to change.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              How far in advance should I book a gorilla permit?
            </summary>
            <p className="mt-3 text-dark/80">
              For peak season (June to September and December to February), book 3 to 6 months in advance. For wet season travel, 1 to 3 months is usually sufficient. Rushaga sector tends to have the best availability year-round.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              Can I book directly from UWA?
            </summary>
            <p className="mt-3 text-dark/80">
              Yes. You can book through UWA&apos;s online system or their Kampala office. Alternatively, licensed tour operators can book on your behalf and often provide a smoother process with bundled packages.
            </p>
          </details>
          <details className="group rounded-lg border border-sand/50 bg-cream/40 px-5 py-4">
            <summary className="cursor-pointer font-serif text-lg font-medium text-forest transition-colors group-open:text-safari">
              What happens if I am ill on my trek day?
            </summary>
            <p className="mt-3 text-dark/80">
              If you show symptoms of cold, flu, or other illness, rangers may ask you not to trek to protect the gorillas from disease. A medical certificate can help support a permit date change. Contact UWA or your operator as soon as possible.
            </p>
          </details>
        </div>

        <div className="not-prose mt-10 border-t border-sand/40 pt-8">
          <h2 className="font-serif text-xl font-semibold text-forest mb-5">Further Reading</h2>
          <div className="grid gap-3 sm:grid-cols-2">
                        <Link href="/guides/gorilla-trekking-cost-uganda" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">How Much Does Gorilla Trekking Cost in Uganda?</p>
                <p className="mt-0.5 text-xs text-dark/50">Full cost breakdown — permits, lodges, transport, and tips.</p>
              </div>
            </Link>
            <Link href="/guides/complete-guide-gorilla-trekking-bwindi" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">Complete Guide to Gorilla Trekking in Bwindi</p>
                <p className="mt-0.5 text-xs text-dark/50">Everything you need to know before your trek.</p>
              </div>
            </Link>
            <Link href="/guides/what-happens-gorilla-trekking-day" className="group flex gap-3 rounded-xl border border-sand/60 bg-cream/60 p-4 transition-all hover:border-safari/40 hover:shadow-sm">
              <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-safari" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              <div>
                <p className="font-medium text-forest text-sm group-hover:text-safari transition-colors">What Happens During a Gorilla Trekking Day?</p>
                <p className="mt-0.5 text-xs text-dark/50">Hour-by-hour breakdown from briefing to encounter.</p>
              </div>
            </Link>
          </div>
        </div>
      </InfoPageLayout>
    </>
  );
}
