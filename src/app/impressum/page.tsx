import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Legal notice (Impressum) for Bwindi Lodges, operated by Misty Gorilla Expeditions.',
};

export default function ImpressumPage() {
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
            <span className="text-cream">Impressum</span>
          </nav>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Impressum
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="prose prose-lg max-w-none text-dark/80">
          <h2 className="font-serif text-2xl font-semibold text-forest">
            Information pursuant to Section 5 TMG (German Telemedia Act)
          </h2>

          <div className="mt-8 space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">Company</h3>
              <p className="mt-2 leading-relaxed">
                Misty Gorilla Expeditions<br />
                [Street Address]<br />
                [Postal Code, City]<br />
                [Country]
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">Contact</h3>
              <p className="mt-2 leading-relaxed">
                Email:{' '}
                <a href="mailto:info@bwindi-lodges.com" className="text-safari hover:underline">
                  info@bwindi-lodges.com
                </a>
                <br />
                Phone: [Phone Number]<br />
                WhatsApp: +256 700 000 000
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">
                Represented by
              </h3>
              <p className="mt-2 leading-relaxed">[Managing Director / Owner Name]</p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">
                Commercial Register
              </h3>
              <p className="mt-2 leading-relaxed">
                [Register Court]<br />
                [Registration Number]
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">
                VAT Identification Number
              </h3>
              <p className="mt-2 leading-relaxed">
                VAT ID pursuant to Section 27a of the German Value Added Tax Act:<br />
                [VAT ID Number]
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">
                Responsible for Content
              </h3>
              <p className="mt-2 leading-relaxed">
                Pursuant to Section 55(2) RStV (German Interstate Broadcasting Treaty):<br />
                [Name]<br />
                [Address]
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">
                Dispute Resolution
              </h3>
              <p className="mt-2 leading-relaxed">
                The European Commission provides a platform for online dispute resolution (ODR):{' '}
                <a
                  href="https://ec.europa.eu/consumers/odr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-safari hover:underline"
                >
                  https://ec.europa.eu/consumers/odr
                </a>
                .
              </p>
              <p className="mt-2 leading-relaxed">
                We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">
                Liability for Content
              </h3>
              <p className="mt-2 leading-relaxed">
                As a service provider, we are responsible for our own content on these pages in accordance with general laws pursuant to Section 7(1) TMG. However, pursuant to Sections 8 to 10 TMG, we are not obligated to monitor transmitted or stored third-party information, or to investigate circumstances that indicate illegal activity.
              </p>
              <p className="mt-2 leading-relaxed">
                Obligations to remove or block the use of information under general law remain unaffected. However, liability in this regard is only possible from the time of knowledge of a specific infringement. Upon becoming aware of such violations, we will remove this content immediately.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-forest">
                Liability for Links
              </h3>
              <p className="mt-2 leading-relaxed">
                Our website contains links to external third-party websites over whose content we have no influence. We therefore cannot accept any liability for this third-party content. The respective provider or operator of the pages is always responsible for the content of the linked pages. The linked pages were checked for possible legal violations at the time of linking. Illegal content was not apparent at the time of linking.
              </p>
              <p className="mt-2 leading-relaxed">
                Permanent monitoring of the content of linked pages is not reasonable without concrete evidence of an infringement. Upon becoming aware of legal violations, we will remove such links immediately.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
