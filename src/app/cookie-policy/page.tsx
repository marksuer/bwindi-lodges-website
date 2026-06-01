import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Cookie Policy for Bwindi Lodges. Learn about the cookies we use and how to manage your preferences.',
};

export default function CookiePolicyPage() {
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
            <span className="text-cream">Cookie Policy</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Cookie Policy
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
              This Cookie Policy explains how Misty Gorilla Expeditions / Bwindi Lodges (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) uses cookies and similar technologies on our website{' '}
              <a href="https://www.bwindi-lodges.com" className="text-safari hover:underline">
                www.bwindi-lodges.com
              </a>{' '}
              (the &quot;Site&quot;). This policy should be read together with our{' '}
              <Link href="/privacy" className="text-safari hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          {/* Section 1 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              1. What Are Cookies?
            </h2>
            <p className="mt-4">
              Cookies are small text files that are placed on your device (computer, tablet, or mobile phone) when you visit a website. They are widely used to make websites work more efficiently and to provide information to the site owners. Cookies can be &quot;persistent&quot; (remaining on your device until deleted or until they expire) or &quot;session&quot; cookies (deleted when you close your browser).
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              2. Types of Cookies We Use
            </h2>

            <div className="mt-6 space-y-6">
              {/* Essential */}
              <div className="rounded-lg border border-sand/30 bg-white p-6">
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Essential Cookies
                </h3>
                <p className="mt-2 text-sm">
                  These cookies are strictly necessary for the Site to function properly. They enable core features such as page navigation, access to secure areas, and remembering your cookie consent preferences. The Site cannot function properly without these cookies, and they cannot be disabled.
                </p>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-sand/30">
                        <th className="py-2 pr-4 text-left font-medium text-dark">Cookie</th>
                        <th className="py-2 pr-4 text-left font-medium text-dark">Purpose</th>
                        <th className="py-2 text-left font-medium text-dark">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="text-dark/70">
                      <tr className="border-b border-sand/20">
                        <td className="py-2 pr-4">cookie_consent</td>
                        <td className="py-2 pr-4">Stores your cookie consent preferences</td>
                        <td className="py-2">1 year</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Analytics */}
              <div className="rounded-lg border border-sand/30 bg-white p-6">
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Analytics Cookies
                </h3>
                <p className="mt-2 text-sm">
                  These cookies help us understand how visitors interact with the Site by collecting and reporting information anonymously. They allow us to measure and improve the performance of our Site.
                </p>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-sand/30">
                        <th className="py-2 pr-4 text-left font-medium text-dark">Cookie</th>
                        <th className="py-2 pr-4 text-left font-medium text-dark">Purpose</th>
                        <th className="py-2 text-left font-medium text-dark">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="text-dark/70">
                      <tr className="border-b border-sand/20">
                        <td className="py-2 pr-4">_ga</td>
                        <td className="py-2 pr-4">Google Analytics &mdash; distinguishes unique users</td>
                        <td className="py-2">2 years</td>
                      </tr>
                      <tr className="border-b border-sand/20">
                        <td className="py-2 pr-4">_ga_*</td>
                        <td className="py-2 pr-4">Google Analytics 4 &mdash; maintains session state</td>
                        <td className="py-2">2 years</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Functional */}
              <div className="rounded-lg border border-sand/30 bg-white p-6">
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Functional Cookies
                </h3>
                <p className="mt-2 text-sm">
                  These cookies enable enhanced functionality and personalisation, such as remembering your preferences (e.g. language or region). They may be set by us or by third-party providers whose services we have added to our pages.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              3. Third-Party Cookies
            </h2>
            <p className="mt-4">
              Some cookies on our Site are set by third-party services. We use these services to enhance your experience and analyse site usage:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>
                <strong>Google Analytics</strong> &mdash; we use Google Analytics to understand how visitors use our Site. Google may transfer and store data on servers outside of the EU/EEA. For more information on how Google handles your data, visit{' '}
                <span className="text-safari">Google&apos;s Privacy &amp; Terms page</span>.
              </li>
              <li>
                <strong>Google Maps</strong> &mdash; if embedded maps are displayed on our Site, Google may set cookies to enable the map functionality.
              </li>
              <li>
                <strong>Social Media</strong> &mdash; if you interact with social media sharing buttons, the respective platforms (e.g. Facebook, Instagram) may set their own cookies.
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              4. How to Manage Cookies
            </h2>
            <p className="mt-4">
              You can control and manage cookies in several ways. Please note that removing or blocking cookies may impact your user experience and some features of the Site may no longer function as intended.
            </p>

            <h3 className="mt-6 font-serif text-lg font-semibold text-forest">
              Browser Settings
            </h3>
            <p className="mt-2">
              Most web browsers allow you to manage cookie preferences through their settings. You can set your browser to refuse cookies, delete existing cookies, or alert you when a cookie is being set. The method varies by browser:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Chrome: Settings &gt; Privacy and security &gt; Cookies and other site data</li>
              <li>Firefox: Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
              <li>Safari: Preferences &gt; Privacy &gt; Manage Website Data</li>
              <li>Edge: Settings &gt; Cookies and site permissions &gt; Cookies and site data</li>
            </ul>

            <h3 className="mt-6 font-serif text-lg font-semibold text-forest">
              Opt-Out Tools
            </h3>
            <p className="mt-2">
              You can opt out of Google Analytics tracking by installing the{' '}
              <span className="text-safari">Google Analytics Opt-out Browser Add-on</span>.
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              5. Changes to This Policy
            </h2>
            <p className="mt-4">
              We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our business practices. Any changes will be posted on this page with an updated revision date. We encourage you to check this page periodically.
            </p>
          </div>

          {/* Section 6 */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              6. Contact Us
            </h2>
            <p className="mt-4">
              If you have any questions about our use of cookies, please contact us:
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
