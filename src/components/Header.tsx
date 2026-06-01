'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/lodges', label: 'Lodges' },
  { href: '/guides', label: 'Guides' },
  { href: '/experiences', label: 'Experiences' },
  { href: '/about-bwindi', label: 'About Bwindi' },
  { href: '/travel-info', label: 'Travel Info' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const showSolidBg = !isHome || scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          showSolidBg
            ? 'bg-forest/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <span className="font-serif text-xl font-bold tracking-[0.2em] text-cream sm:text-2xl">
                BWINDI LODGES
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium tracking-wide text-cream/80 transition-colors duration-300 hover:text-sand"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/lodges"
                className="ml-4 rounded-full bg-sand px-6 py-2.5 text-sm font-semibold text-forest transition-all duration-300 hover:bg-cream hover:shadow-lg"
              >
                Explore Lodges
              </Link>
            </nav>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="flex items-center justify-center lg:hidden"
              aria-label="Open menu"
            >
              <svg
                className="h-7 w-7 text-cream"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
          mobileOpen
            ? 'visible opacity-100'
            : 'invisible opacity-0'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-forest/98 backdrop-blur-lg"
          onClick={() => setMobileOpen(false)}
        />

        {/* Content */}
        <div
          className={`relative flex h-full flex-col items-center justify-center transition-transform duration-500 ${
            mobileOpen ? 'translate-y-0' : '-translate-y-8'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute right-6 top-6 flex items-center justify-center"
            aria-label="Close menu"
          >
            <svg
              className="h-8 w-8 text-cream"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Logo */}
          <span className="mb-12 font-serif text-2xl font-bold tracking-[0.25em] text-cream">
            BWINDI LODGES
          </span>

          {/* Links */}
          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-lg font-light tracking-widest text-cream/80 transition-colors duration-300 hover:text-sand"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <Link
            href="/lodges"
            onClick={() => setMobileOpen(false)}
            className="mt-12 rounded-full bg-sand px-8 py-3 text-sm font-semibold tracking-wider text-forest transition-all duration-300 hover:bg-cream"
          >
            Explore Lodges
          </Link>
        </div>
      </div>
    </>
  );
}
