import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import FeaturedLodges from '@/components/FeaturedLodges';
import WhyChoose from '@/components/WhyChoose';
import AboutBwindiSection from '@/components/AboutBwindiSection';
import ExperiencesSection from '@/components/ExperiencesSection';
import GuidesSection from '@/components/GuidesSection';
import CTASection from '@/components/CTASection';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Bwindi Lodges — Gorilla Trekking Accommodation Guide',
  description:
    'Find the best lodges near Bwindi Impenetrable National Park. Independent reviews, sector guides, and expert advice for gorilla trekking in Uganda.',
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: 'Bwindi Lodges — Gorilla Trekking Accommodation Guide',
    description:
      'Find the best lodges near Bwindi Impenetrable National Park. Independent reviews and expert advice for gorilla trekking in Uganda.',
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Bwindi Lodges — Gorilla Trekking Uganda' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bwindi Lodges — Gorilla Trekking Accommodation Guide',
    description:
      'Find the best lodges near Bwindi Impenetrable National Park. Independent reviews and expert advice for gorilla trekking in Uganda.',
    images: ['/images/og-image.jpg'],
  },
};

export default function Home() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.png`,
    description: siteConfig.description,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.whatsapp,
      contactType: 'customer service',
      availableLanguage: ['English'],
    },
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.twitter,
    ].filter((url) => url !== '#'),
  };

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/lodges?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteSchema),
        }}
      />

      <HeroSection />
      <FeaturedLodges />
      <WhyChoose />
      <AboutBwindiSection />
      <ExperiencesSection />
      <GuidesSection />
      <CTASection />
    </>
  );
}
