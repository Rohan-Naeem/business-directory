import { NextResponse } from 'next/server';
import { DirectoryRepository } from '@/lib/data/repository';

export async function GET() {
  // Canonical domain, hardcoded: the Vercel NEXT_PUBLIC_SITE_URL variable
  // still points at the old vercel.app host, so the sitemap must not trust it.
  const baseUrl = 'https://www.globalbizzhub.com';

  const [countries, cities, categories, searchResult, regions] = await Promise.all([
    DirectoryRepository.getCountries(),
    DirectoryRepository.getCities(),
    DirectoryRepository.getCategories(),
    DirectoryRepository.searchBusinesses({ limit: 2000 }),
    // Day 6: region pages (only regions with at least one city have one).
    DirectoryRepository.getRegions(),
  ]);

  // Plain original sitemap: loc entries only, no priority / changefreq /
  // lastmod (boss, 4 Dec — those tags belong to the local site only).
  const staticUrls = [
    `${baseUrl}`,
    `${baseUrl}/categories`,
    `${baseUrl}/guides/software-companies-in-lahore`,
    `${baseUrl}/add-business`,
    `${baseUrl}/about`,
    `${baseUrl}/contact`,
    `${baseUrl}/guidelines`,
    `${baseUrl}/privacy`,
    `${baseUrl}/terms`,
  ];

  // Country URLs
  const countryUrls = countries.map(c => `${baseUrl}/${c.slug}`);

  // City URLs
  const cityUrls = cities.map(city => {
    const country = countries.find(c => c.id === city.country_id);
    const countrySlug = country?.slug || 'pakistan';
    return `${baseUrl}/${countrySlug}/${city.slug}`;
  });

  // Region URLs — only regions with at least one city have a page (Day 6).
  // Regions with no cities (Balochistan, Florida) have no page and no link.
  const regionUrls = regions
    .filter((region) => cities.some((city) => city.region_id === region.id))
    .map((region) => {
      const country = countries.find((c) => c.id === region.country_id);
      const countrySlug = country?.slug || 'pakistan';
      return `${baseUrl}/${countrySlug}/${region.slug}`;
    });

  // Category URLs
  const categoryUrls = categories.map(cat => `${baseUrl}/categories/${cat.slug}`);

  // Approved Business Profile URLs
  const businessUrls = searchResult.businesses.map(b => `${baseUrl}/business/${b.slug}`);

  const allUrls = [
    ...staticUrls,
    ...countryUrls,
    ...categoryUrls,
    ...cityUrls,
    ...regionUrls,
    ...businessUrls,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    url => `  <url>
    <loc>${url}</loc>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
