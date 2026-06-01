import type { MetadataRoute } from 'next';
import { lodges } from '@/data/lodges';
import { guides } from '@/data/guides';
import { siteConfig } from '@/data/site-config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages = [
    '',
    '/lodges',
    '/guides',
    '/experiences',
    '/about-bwindi',
    '/about-bwindi/gorilla-trekking',
    '/about-bwindi/best-lodges',
    '/about-bwindi/luxury-lodges',
    '/about-bwindi/budget-lodges',
    '/about-bwindi/family-lodges',
    '/about-bwindi/buhoma-lodges',
    '/about-bwindi/rushaga-lodges',
    '/about-bwindi/nkuringo-lodges',
    '/about-bwindi/ruhija-lodges',
    '/about-bwindi/best-time-to-visit',
    '/about-bwindi/how-to-get-to-bwindi',
    '/about-bwindi/gorilla-permits',
    '/about-bwindi/uganda-safari',
    '/travel-info',
    '/about',
    '/contact',
    '/impressum',
    '/privacy',
    '/terms',
    '/cookie-policy',
  ];

  const lodgePages = lodges.map((lodge) => ({
    url: `${baseUrl}/lodges/${lodge.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const guidePages = guides.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    ...staticPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: (path === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: path === '' ? 1 : path === '/lodges' ? 0.9 : path === '/guides' ? 0.85 : 0.7,
    })),
    ...lodgePages,
    ...guidePages,
  ];
}
