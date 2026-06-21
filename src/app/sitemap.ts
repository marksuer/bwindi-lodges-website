import type { MetadataRoute } from 'next';
import { lodges } from '@/data/lodges';
import { guides } from '@/data/guides';
import { siteConfig } from '@/data/site-config';

export const dynamic = 'force-static';

const STATIC_PAGES: Array<{ path: string; lastMod: string; priority?: number; freq?: 'weekly' | 'monthly' }> = [
  { path: '',                                    lastMod: '2026-06-18', priority: 1.0,  freq: 'weekly' },
  { path: '/lodges',                             lastMod: '2026-06-18', priority: 0.9 },
  { path: '/guides',                             lastMod: '2026-06-18', priority: 0.85 },
  { path: '/experiences',                        lastMod: '2026-06-10', priority: 0.75 },
  { path: '/about-bwindi',                       lastMod: '2026-06-18', priority: 0.8 },
  { path: '/about-bwindi/gorilla-trekking',      lastMod: '2026-06-01', priority: 0.8 },
  { path: '/about-bwindi/gorilla-permits',       lastMod: '2026-06-01', priority: 0.8 },
  { path: '/about-bwindi/best-time-to-visit',    lastMod: '2026-06-18', priority: 0.75 },
  { path: '/about-bwindi/best-lodges',           lastMod: '2026-06-01', priority: 0.75 },
  { path: '/about-bwindi/luxury-lodges',         lastMod: '2026-06-01', priority: 0.7 },
  { path: '/about-bwindi/budget-lodges',         lastMod: '2026-06-01', priority: 0.7 },
  { path: '/about-bwindi/family-lodges',         lastMod: '2026-06-01', priority: 0.7 },
  { path: '/about-bwindi/buhoma-lodges',         lastMod: '2026-06-01', priority: 0.7 },
  { path: '/about-bwindi/rushaga-lodges',        lastMod: '2026-06-01', priority: 0.7 },
  { path: '/about-bwindi/nkuringo-lodges',       lastMod: '2026-06-01', priority: 0.7 },
  { path: '/about-bwindi/ruhija-lodges',         lastMod: '2026-06-01', priority: 0.7 },
  { path: '/about-bwindi/lodges-in-bwindi',      lastMod: '2026-06-01', priority: 0.7 },
  { path: '/about-bwindi/how-to-get-to-bwindi',  lastMod: '2026-06-01', priority: 0.65 },
  { path: '/about-bwindi/uganda-safari',         lastMod: '2026-06-01', priority: 0.65 },
  { path: '/travel-info',                        lastMod: '2026-06-18', priority: 0.7 },
  { path: '/about',                              lastMod: '2026-06-01', priority: 0.5 },
  { path: '/contact',                            lastMod: '2026-06-01', priority: 0.5 },
  { path: '/impressum',                          lastMod: '2025-01-01', priority: 0.2 },
  { path: '/privacy',                            lastMod: '2025-01-01', priority: 0.2 },
  { path: '/terms',                              lastMod: '2025-01-01', priority: 0.2 },
  { path: '/cookie-policy',                      lastMod: '2025-01-01', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const lodgePages = lodges.map((lodge) => ({
    url: `${baseUrl}/lodges/${lodge.slug}`,
    lastModified: new Date('2026-06-01'),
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
    ...STATIC_PAGES.map(({ path, lastMod, priority = 0.7, freq = 'monthly' }) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(lastMod),
      changeFrequency: freq,
      priority,
    })),
    ...lodgePages,
    ...guidePages,
  ];
}
