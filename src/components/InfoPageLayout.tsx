import Link from 'next/link';

const infoPages = [
  { href: '/about-bwindi/gorilla-trekking', label: 'Gorilla Trekking' },
  { href: '/about-bwindi/gorilla-permits', label: 'Gorilla Permits' },
  { href: '/about-bwindi/best-lodges', label: 'Best Lodges' },
  { href: '/about-bwindi/luxury-lodges', label: 'Luxury Lodges' },
  { href: '/about-bwindi/budget-lodges', label: 'Budget Lodges' },
  { href: '/about-bwindi/family-lodges', label: 'Family Lodges' },
  { href: '/about-bwindi/buhoma-lodges', label: 'Buhoma Sector Lodges' },
  { href: '/about-bwindi/rushaga-lodges', label: 'Rushaga Sector Lodges' },
  { href: '/about-bwindi/nkuringo-lodges', label: 'Nkuringo Sector Lodges' },
  { href: '/about-bwindi/ruhija-lodges', label: 'Ruhija Sector Lodges' },
  { href: '/about-bwindi/best-time-to-visit', label: 'Best Time to Visit' },
  { href: '/about-bwindi/how-to-get-to-bwindi', label: 'How to Get There' },
  { href: '/about-bwindi/uganda-safari', label: 'Uganda Safari' },
];

interface InfoPageLayoutProps {
  title: string;
  children: React.ReactNode;
  breadcrumb: string;
}

export default function InfoPageLayout({ title, children, breadcrumb }: InfoPageLayoutProps) {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-forest pt-20">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-cream/60">
              <li>
                <Link href="/" className="transition-colors hover:text-sand">
                  Home
                </Link>
              </li>
              <li className="text-cream/40">/</li>
              <li>
                <Link href="/about-bwindi" className="transition-colors hover:text-sand">
                  About Bwindi
                </Link>
              </li>
              <li className="text-cream/40">/</li>
              <li className="text-sand">{breadcrumb}</li>
            </ol>
          </nav>
          <h1 className="font-serif text-3xl font-bold text-cream sm:text-4xl lg:text-5xl">
            {title}
          </h1>
        </div>
      </section>

      {/* Content Area */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-12 lg:flex-row">
          {/* Main Content */}
          <article className="min-w-0 flex-1 lg:w-3/4">
            <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-forest prose-h2:text-2xl prose-h3:text-xl prose-p:text-dark/80 prose-a:text-safari prose-a:no-underline hover:prose-a:underline prose-strong:text-forest prose-li:text-dark/80">
              {children}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:w-1/4">
            <div className="sticky top-28 rounded-xl bg-cream/60 p-6">
              <h3 className="mb-4 font-serif text-lg font-semibold text-forest">
                Bwindi Travel Guide
              </h3>
              <nav aria-label="Info pages">
                <ul className="space-y-1">
                  {infoPages.map((page) => (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        className="block rounded-lg px-3 py-2 text-sm text-dark/70 transition-colors hover:bg-sand/30 hover:text-forest"
                      >
                        {page.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 border-t border-sand/40 pt-6">
                <Link
                  href="/lodges"
                  className="block rounded-full bg-forest px-6 py-3 text-center text-sm font-semibold text-cream transition-colors hover:bg-olive"
                >
                  Browse All Lodges
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
