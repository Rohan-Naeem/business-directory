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

  const staticUrls = [
    { loc: `${baseUrl}`, priority: '1.0', changefreq: 'daily' },
    { loc: `${baseUrl}/categories`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/guides/software-companies-in-lahore`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/add-business`, priority: '0.7', changefreq: 'monthly' },
    { loc: `${baseUrl}/about`, priority: '0.5', changefreq: 'monthly' },
    { loc: `${baseUrl}/contact`, priority: '0.5', changefreq: 'monthly' },
    { loc: `${baseUrl}/guidelines`, priority: '0.5', changefreq: 'monthly' },
    { loc: `${baseUrl}/privacy`, priority: '0.3', changefreq: 'yearly' },
    { loc: `${baseUrl}/terms`, priority: '0.3', changefreq: 'yearly' },
  ];

  // Country URLs
  const countryUrls = countries.map(c => ({
    loc: `${baseUrl}/${c.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  }));

  // City URLs
  const cityUrls = cities.map(city => {
    const country = countries.find(c => c.id === city.country_id);
    const countrySlug = country?.slug || 'pakistan';
    return {
      loc: `${baseUrl}/${countrySlug}/${city.slug}`,
      priority: '0.7',
      changefreq: 'weekly',
    };
  });

  // Region URLs — only regions with at least one city have a page (Day 6).
  // Regions with no cities (Balochistan, Florida) have no page and no link.
  const regionUrls = regions
    .filter((region) => cities.some((city) => city.region_id === region.id))
    .map((region) => {
      const country = countries.find((c) => c.id === region.country_id);
      const countrySlug = country?.slug || 'pakistan';
      return {
        loc: `${baseUrl}/${countrySlug}/${region.slug}`,
        priority: '0.7',
        changefreq: 'weekly',
      };
    });

  // Category URLs
  const categoryUrls = categories.map(cat => ({
    loc: `${baseUrl}/categories/${cat.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  }));

  // Approved Business Profile URLs
  const businessUrls = searchResult.businesses.map(b => ({
    loc: `${baseUrl}/business/${b.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
  }));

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
    <loc>${url.loc}</loc>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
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
