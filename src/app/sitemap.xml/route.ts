import { NextResponse } from 'next/server';
import { DirectoryRepository } from '@/lib/data/repository';

export async function GET() {
  // Canonical domain, hardcoded: the Vercel NEXT_PUBLIC_SITE_URL variable
  // still points at the old vercel.app host, so the sitemap must not trust it.
  const baseUrl = 'https://www.globalbizzhub.com';

  // Plain original sitemap: loc entries only, no priority / changefreq /
  // lastmod (boss, 4 Dec — those tags belong to the local site only).

  const [countries, cities, categories, searchResult, regions] = await Promise.all([
    DirectoryRepository.getCountries(),
    DirectoryRepository.getCities(),
    DirectoryRepository.getCategories(),
    DirectoryRepository.searchBusinesses({ limit: 2000 }),
    DirectoryRepository.getRegions(),
  ]);

  const staticUrls = [
    `${baseUrl}`,
    `${baseUrl}/categories`,
    `${baseUrl}/guides/software-companies-in-lahore`,
    `${baseUrl}/guides/software-companies-in-karachi`,
    `${baseUrl}/guides/hospitals-in-lahore`,
    `${baseUrl}/guides/automotive-companies-in-houston`,
    `${baseUrl}/add-business`,
    `${baseUrl}/about`,
    `${baseUrl}/contact`,
    `${baseUrl}/guidelines`,
    `${baseUrl}/privacy`,
    `${baseUrl}/terms`,
  ];

  // Country URLs (Day 11: inactive countries are excluded)
  const countryUrls = countries.filter(c => c.is_active !== false).map(c => `${baseUrl}/${c.slug}`);

  // City URLs (Day 11: inactive cities are excluded)
  const cityUrls = cities.filter(city => city.is_active !== false).map(city => {
    const country = countries.find(c => c.id === city.country_id);
    const countrySlug = country?.slug || 'pakistan';
    return `${baseUrl}/${countrySlug}/${city.slug}`;
  });

  // Region URLs (Day 6) — only regions with at least one city
  const regionUrls = regions
    .filter(region => cities.some(city => city.region_id === region.id))
    .map(region => {
      const country = countries.find(c => c.id === region.country_id);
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
