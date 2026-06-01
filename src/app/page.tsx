import HeroSection from '@/components/HeroSection';
import FeaturedLodges from '@/components/FeaturedLodges';
import WhyChoose from '@/components/WhyChoose';
import AboutBwindiSection from '@/components/AboutBwindiSection';
import ExperiencesSection from '@/components/ExperiencesSection';
import GuidesSection from '@/components/GuidesSection';
import CTASection from '@/components/CTASection';
import { siteConfig } from '@/data/site-config';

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
