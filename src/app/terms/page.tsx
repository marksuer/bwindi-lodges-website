import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions for using the Bwindi Lodges website. Read about our terms of service, disclaimers, and liability.',
};

export default function TermsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-forest py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/hero-legal.jpg')" }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-cream/60">
            <Link href="/" className="transition-colors hover:text-sand">
              Home
            </Link>
            <span>/</span>
            <span className="text-cream">Terms &amp; Conditions</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-cream/70">Last updated: January 2025</p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-12 text-dark/80 leading-relaxed">
          {/* Introduction */}
          <div>
            <p>
              Welcome to Bwindi Lodges (&quot;Site&quot;), operated by Misty Gorilla Expeditions (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). By accessing and using this website at{' '}
              <a href="https://www.bwindi-lodges.com" className="text-safari hover:underline">
                www.bwindi-lodges.com
              </a>
              , you accept and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use the Site.
            </p>
          </div>

          {/* Section 1 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              1. Use of Service
            </h2>
            <p className="mt-4">
              This Site is an informational platform designed to help travellers discover and compare lodges in and around Bwindi Impenetrable National Park, Uganda. The Site provides lodge descriptions, travel information, and contact facilities to assist you in planning your trip.
            </p>
            <p className="mt-4">By using the Site, you agree to:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Use the Site only for lawful purposes and in accordance with these Terms</li>
              <li>Provide accurate and truthful information when using our contact forms</li>
              <li>Not attempt to interfere with the proper working of the Site</li>
              <li>Not use the Site in any way that could damage, disable, or impair the Site or interfere with any other party&apos;s use of the Site</li>
              <li>Not use automated systems or software to extract data from the Site without our prior written permission</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              2. Content
            </h2>
            <p className="mt-4">
              All content on this Site, including text, photographs, graphics, logos, icons, and other material (&quot;Content&quot;), is the property of Misty Gorilla Expeditions or its content suppliers and is protected by international copyright laws.
            </p>
            <p className="mt-4">You may:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>View and print pages from the Site for personal, non-commercial use</li>
              <li>Share links to pages on the Site</li>
            </ul>
            <p className="mt-4">You may not:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Republish, reproduce, or redistribute Content from the Site without our express written permission</li>
              <li>Use Content from the Site for commercial purposes without a licence from us</li>
              <li>Modify or alter any Content on the Site</li>
            </ul>
            <p className="mt-4">
              Lodge descriptions, photographs, and other listing information are provided for informational purposes. While we strive to keep this information accurate and up to date, we do not guarantee the completeness or accuracy of any listing details. Amenities, pricing, and availability are subject to change by the respective lodge operators.
            </p>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              3. Disclaimers
            </h2>
            <p className="mt-4">
              The information on this Site is provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind, either express or implied.
            </p>
            <p className="mt-4">We do not warrant that:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>The Site will be available at all times or operate without interruption</li>
              <li>The information on the Site is complete, accurate, or current</li>
              <li>The Site is free of viruses or other harmful components</li>
              <li>Any specific lodge will meet your expectations or requirements</li>
            </ul>
            <p className="mt-4">
              Bwindi Lodges is an informational and referral platform. We are not a travel agency and do not directly manage, own, or operate any of the lodges listed on this Site. Booking arrangements, cancellations, and payments are handled directly between you and the respective lodge or tour operator. We are not a party to any such agreement and bear no responsibility for the services provided by third-party lodges or operators.
            </p>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              4. Limitation of Liability
            </h2>
            <p className="mt-4">
              To the fullest extent permitted by applicable law, Misty Gorilla Expeditions and its directors, employees, partners, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Loss of profits, data, use, or goodwill</li>
              <li>Costs of procuring substitute services</li>
              <li>Any damages arising from your use of or inability to use the Site</li>
              <li>Any damages arising from the conduct of third parties, including lodge operators, on or related to the Site</li>
              <li>Personal injury, property damage, or other harm resulting from your travel to Bwindi Impenetrable National Park or any related destination</li>
            </ul>
            <p className="mt-4">
              Our total liability for all claims arising out of or relating to these Terms or the use of the Site shall not exceed the amount you have paid to us, if any, in the twelve months prior to the claim.
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              5. Links to Third Parties
            </h2>
            <p className="mt-4">
              The Site may contain links to third-party websites, including lodge websites, booking platforms, and other travel resources. These links are provided for your convenience and informational purposes only.
            </p>
            <p className="mt-4">
              We have no control over the content, privacy policies, or practices of third-party websites and assume no responsibility for them. The inclusion of a link does not imply endorsement, sponsorship, or affiliation with the linked site. We encourage you to review the terms and privacy policies of any third-party website you visit.
            </p>
          </div>

          {/* Section 6 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              6. Gorilla Trekking &amp; Travel Information
            </h2>
            <p className="mt-4">
              Information about gorilla trekking permits, travel logistics, health recommendations, visa requirements, and related topics is provided for general guidance only. Regulations, prices, and requirements may change without notice.
            </p>
            <p className="mt-4">
              We strongly recommend that you verify all travel-related information with the Uganda Wildlife Authority (UWA), your embassy, and relevant health authorities before planning your trip. Travel to remote areas involves inherent risks, and you are responsible for your own safety, health, and insurance arrangements.
            </p>
          </div>

          {/* Section 7 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              7. Changes to These Terms
            </h2>
            <p className="mt-4">
              We reserve the right to modify or replace these Terms at any time. Changes will be effective immediately upon posting to the Site. Your continued use of the Site after any changes constitutes acceptance of the new Terms. We encourage you to review these Terms periodically.
            </p>
          </div>

          {/* Section 8 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              8. Governing Law
            </h2>
            <p className="mt-4">
              These Terms shall be governed by and construed in accordance with applicable law. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts.
            </p>
          </div>

          {/* Section 9 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              9. Contact
            </h2>
            <p className="mt-4">
              If you have any questions about these Terms and Conditions, please contact us:
            </p>
            <div className="mt-4 rounded-lg border border-sand/30 bg-sand/10 p-6">
              <p>
                <strong>Misty Gorilla Expeditions / Bwindi Lodges</strong>
              </p>
              <p className="mt-2">
                Email:{' '}
                <a href="mailto:info@bwindi-lodges.com" className="text-safari hover:underline">
                  info@bwindi-lodges.com
                </a>
              </p>
              <p>
                Website:{' '}
                <Link href="/" className="text-safari hover:underline">
                  www.bwindi-lodges.com
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
