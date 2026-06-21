/**
 * Ping IndexNow after each deploy.
 * Usage: node scripts/ping-indexnow.mjs
 *
 * Dynamically reads lodge + guide slugs from src/data so the URL list
 * stays in sync with the data files automatically.
 */

import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const KEY = 'bwindi-lodges-indexnow-7f3a9c2d';
const HOST = 'www.bwindi-lodges.com';
const BASE = `https://${HOST}`;

// Read slugs dynamically from data files
const lodgesTs = readFileSync(join(__dirname, '../src/data/lodges.ts'), 'utf8');
const guidesTs = readFileSync(join(__dirname, '../src/data/guides.ts'), 'utf8');

const lodgeSlugs = [...lodgesTs.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
const guideSlugs = [...guidesTs.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);

// Static pages (mirrors STATIC_PAGES in sitemap.ts)
const staticUrls = [
  `${BASE}/`,
  `${BASE}/lodges`,
  `${BASE}/guides`,
  `${BASE}/experiences`,
  `${BASE}/about-bwindi`,
  `${BASE}/about-bwindi/gorilla-trekking`,
  `${BASE}/about-bwindi/gorilla-permits`,
  `${BASE}/about-bwindi/best-time-to-visit`,
  `${BASE}/about-bwindi/best-lodges`,
  `${BASE}/about-bwindi/luxury-lodges`,
  `${BASE}/about-bwindi/budget-lodges`,
  `${BASE}/about-bwindi/family-lodges`,
  `${BASE}/about-bwindi/buhoma-lodges`,
  `${BASE}/about-bwindi/rushaga-lodges`,
  `${BASE}/about-bwindi/nkuringo-lodges`,
  `${BASE}/about-bwindi/ruhija-lodges`,
  `${BASE}/about-bwindi/lodges-in-bwindi`,
  `${BASE}/about-bwindi/uganda-safari`,
  `${BASE}/travel-info`,
  `${BASE}/about`,
  `${BASE}/contact`,
];

const lodgeUrls = lodgeSlugs.map(s => `${BASE}/lodges/${s}`);
const guideUrls = guideSlugs.map(s => `${BASE}/guides/${s}`);

const urls = [...staticUrls, ...lodgeUrls, ...guideUrls];

console.log(`Submitting ${urls.length} URLs (${staticUrls.length} static, ${lodgeUrls.length} lodges, ${guideUrls.length} guides)`);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `${BASE}/${KEY}.txt`,
  urlList: urls,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: ${res.status} ${res.statusText}`);
// 202 Accepted is the correct success response from IndexNow
if (res.status === 200 || res.status === 202) {
  console.log(`✓ Submitted ${urls.length} URLs to IndexNow`);
} else {
  const body = await res.text().catch(() => '');
  console.error('Error body:', body);
  process.exit(1);
}
