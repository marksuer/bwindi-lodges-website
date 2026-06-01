import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for Bwindi Lodges. Learn how we collect, use, and protect your personal data.',
};

export default function PrivacyPage() {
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
            <span className="text-cream">Privacy Policy</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Privacy Policy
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
              Misty Gorilla Expeditions / Bwindi Lodges (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website{' '}
              <a href="https://www.bwindi-lodges.com" className="text-safari hover:underline">
                www.bwindi-lodges.com
              </a>{' '}
              (the &quot;Site&quot;). Please read this policy carefully. By using the Site, you consent to the practices described in this policy.
            </p>
          </div>

          {/* Section 1 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              1. Data Collection
            </h2>
            <p className="mt-4">
              We may collect personal information that you voluntarily provide to us when you use our contact form, subscribe to our newsletter, or otherwise communicate with us. This information may include:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number or WhatsApp number</li>
              <li>Travel dates and preferences</li>
              <li>Number of travelers</li>
              <li>Any other information you choose to provide in your message</li>
            </ul>
            <p className="mt-4">
              We also automatically collect certain technical information when you visit our Site, including your IP address, browser type and version, operating system, referring URLs, pages visited, time and date of your visit, and time spent on each page. This data is collected through cookies and similar tracking technologies as described in our{' '}
              <Link href="/cookie-policy" className="text-safari hover:underline">
                Cookie Policy
              </Link>
              .
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              2. How We Use Your Data
            </h2>
            <p className="mt-4">We use the information we collect for the following purposes:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>To respond to your enquiries and provide customer support</li>
              <li>To assist you in finding suitable lodges and planning your trip to Bwindi</li>
              <li>To send you relevant travel information and updates (only with your consent)</li>
              <li>To improve and optimize our website and user experience</li>
              <li>To analyse website usage and traffic patterns</li>
              <li>To comply with legal obligations</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              3. Cookies
            </h2>
            <p className="mt-4">
              Our Site uses cookies and similar tracking technologies to enhance your browsing experience, analyse site traffic, and understand where our visitors are coming from. Cookies are small data files stored on your device when you visit a website.
            </p>
            <p className="mt-4">
              For detailed information about the types of cookies we use and how to manage your cookie preferences, please see our{' '}
              <Link href="/cookie-policy" className="text-safari hover:underline">
                Cookie Policy
              </Link>
              .
            </p>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              4. Third-Party Services
            </h2>
            <p className="mt-4">
              We may use third-party services that collect, monitor, and analyse data to help us improve our Site. These services may include:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>
                <strong>Google Analytics</strong> &mdash; for website traffic analysis and usage statistics. Google Analytics uses cookies to collect anonymous information about how visitors use our Site. For more information, visit Google&apos;s privacy policy.
              </li>
              <li>
                <strong>Hosting Providers</strong> &mdash; our website is hosted by third-party providers who may process server logs containing your IP address and request data.
              </li>
              <li>
                <strong>Communication Tools</strong> &mdash; we may use third-party tools for email and messaging services to respond to your enquiries.
              </li>
            </ul>
            <p className="mt-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties for marketing purposes.
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              5. Data Retention
            </h2>
            <p className="mt-4">
              We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected, including to satisfy any legal, accounting, or reporting requirements. Contact form submissions are retained for up to 24 months unless you request earlier deletion.
            </p>
          </div>

          {/* Section 6 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              6. Data Security
            </h2>
            <p className="mt-4">
              We implement appropriate technical and organisational security measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </div>

          {/* Section 7 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              7. Your Rights
            </h2>
            <p className="mt-4">
              Depending on your location, you may have the following rights regarding your personal data:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>
                <strong>Right of Access</strong> &mdash; you can request a copy of the personal data we hold about you.
              </li>
              <li>
                <strong>Right to Rectification</strong> &mdash; you can request that we correct any inaccurate or incomplete data.
              </li>
              <li>
                <strong>Right to Erasure</strong> &mdash; you can request that we delete your personal data, subject to certain legal exceptions.
              </li>
              <li>
                <strong>Right to Restrict Processing</strong> &mdash; you can request that we limit how we use your data.
              </li>
              <li>
                <strong>Right to Data Portability</strong> &mdash; you can request a copy of your data in a structured, commonly used, machine-readable format.
              </li>
              <li>
                <strong>Right to Object</strong> &mdash; you can object to the processing of your personal data for certain purposes, including direct marketing.
              </li>
              <li>
                <strong>Right to Withdraw Consent</strong> &mdash; where processing is based on consent, you may withdraw that consent at any time.
              </li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, please contact us at{' '}
              <a href="mailto:info@bwindi-lodges.com" className="text-safari hover:underline">
                info@bwindi-lodges.com
              </a>
              . We will respond to your request within 30 days.
            </p>
          </div>

          {/* Section 8 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              8. Children&apos;s Privacy
            </h2>
            <p className="mt-4">
              Our Site is not intended for children under the age of 16. We do not knowingly collect personal information from children. If you believe we have collected data from a child, please contact us so that we can delete that information.
            </p>
          </div>

          {/* Section 9 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              9. Changes to This Policy
            </h2>
            <p className="mt-4">
              We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We encourage you to review this page periodically. The &quot;Last updated&quot; date at the top of this policy indicates when it was last revised.
            </p>
          </div>

          {/* Section 10 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              10. Contact Us
            </h2>
            <p className="mt-4">
              If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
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
                WhatsApp:{' '}
                <a
                  href="https://wa.me/256700000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-safari hover:underline"
                >
                  +256 700 000 000
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
