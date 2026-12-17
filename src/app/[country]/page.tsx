import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { DirectoryRepository } from '@/lib/data/repository';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import CountryFlag from '@/components/ui/CountryFlag';
import { BusinessCard } from '@/components/business/BusinessCard';
import { MapPin, Globe2, Search, ArrowRight, ShieldCheck } from 'lucide-react';

interface CountryPageProps {
  params: Promise<{
    country: string;
  }>;
}

// Country pages live at short URLs: /<country> (e.g. /pakistan).
// Per-country H1/title/description overrides, from the keyword sheet
// (general keywords on general pages; specific keywords go on their own
// city/category pages, never in a country H1).
// Pakistan's H1 is the boss-specified primary keyword (16 Nov):
// "Free Business Listing Directory in Pakistan". Its highest-volume
// general Semrush keyword is "business directory pakistan" (390/mo, KD 40%),
// carried in the description below. USA/UK keep the template H1; their
// primaries go in the description.
const COUNTRY_META_OVERRIDES: Record<string, { h1?: string; title?: string; description: string }> = {
  pakistan: {
    h1: 'Free Business Listing Directory in Pakistan',
    title: 'Free Business Listing Directory in Pakistan',
    description:
      'Free business listing directory in Pakistan — the business directory in Pakistan with local businesses across 11 cities. See contact details and list your business free.',
  },
  usa: {
    description:
      'Find local businesses in the United States — one of the top free business listing sites in USA. Search our directory listings by city and category, see contact details, and list your business free.',
  },
  uk: {
    description:
      'Find local businesses in the United Kingdom — free business directory UK with listings across 9 cities. Search by city and category, see contact details, and list your business free.',
  },
};

export async function generateMetadata({ params }: CountryPageProps): Promise<Metadata> {
  const { country: countrySlug } = await params;
  const country = await DirectoryRepository.getCountryBySlug(countrySlug);

  if (!country) {
    return { title: 'Country Directory Not Found' };
  }

  const override = COUNTRY_META_OVERRIDES[country.slug];

  return {
    // Day 11: an inactive country page stays reachable but is noindexed.
    ...(country.is_active === false ? { robots: { index: false, follow: true } } : {}),
    title: override?.title ?? `${country.name} Business Directory | Free Business Listing`,
    description:
      override?.description ??
      `Find local businesses in ${country.name} — free business directory. Search by city and category, see contact details, and list your business free.`,
    alternates: {
      canonical: `https://globalbizzhub.com/${country.slug}`,
      // Day 7: the three country pages are regional variants of each other.
      languages: {
        'x-default': 'https://globalbizzhub.com',
        'en-PK': 'https://globalbizzhub.com/pakistan',
        'en-US': 'https://globalbizzhub.com/usa',
        'en-GB': 'https://globalbizzhub.com/uk',
      },
    },
    openGraph: {
      title: override ? `${override.title} | Global Bizz Hub` : `${country.name} Business Directory | Global Bizz Hub`,
      description:
        override?.description ??
        `Find local businesses in ${country.name} — free business directory. Search by city and category, see contact details, and list your business free.`,
      url: `https://globalbizzhub.com/${country.slug}`,
    },
  };
}

export default async function CountryDirectoryPage({ params }: CountryPageProps) {
  const { country: countrySlug } = await params;
  const country = await DirectoryRepository.getCountryBySlug(countrySlug);

  if (!country) {
    notFound();
  }

  const [regions, cities, searchResult] = await Promise.all([
    DirectoryRepository.getRegions(country.id),
    DirectoryRepository.getCities({ countryId: country.id }),
    DirectoryRepository.searchBusinesses({ country: country.slug, limit: 9 }),
  ]);

  const popularCities = cities.filter(c => c.is_popular);
  const override = COUNTRY_META_OVERRIDES[country.slug];

  // Schema.org BreadcrumbList JSON-LD (Day 7)
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://globalbizzhub.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${country.name} Directory`,
        item: `https://globalbizzhub.com/${country.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: country.name },
          ]}
        />

        {/* Country Hero Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <CountryFlag country={country} className="h-12 w-12" />
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10B981] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>National Commercial Directory</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#172B45] tracking-tight mb-2">
                  {override?.h1 ?? `${country.name} Business Directory`}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  Discover businesses across {regions.length} regions and {cities.length} cities in {country.name}. Free to search and free to list, in one directory covering Pakistan, USA and UK.
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <Link
                href={`/search?country=${country.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#065F46] hover:bg-[#044E39] text-white text-xs font-bold transition-colors shadow-xs"
              >
                <Search className="w-4 h-4 text-[#10B981]" />
                <span>Search in {country.name}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Cities Section */}
        {/* USA-only about copy — Group A keywords, day 1 (10 keywords, each used once). */}
        {country.slug === 'usa' && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs mb-10">
            <h2 className="font-bold text-base text-[#172B45] mb-2">
              About the USA Business Directory
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Global Bizz Hub is a business directory business that runs a free business listing directory for the United States — an online business listing service where every free listing is checked before it goes live. Use our directory listings to search a small business directory of local companies, or browse the full businesses list by city and category. Whether you are comparing business directory sites or the top 100 free business listing sites in USA, this is one of the business listing sites USA owners use to find real companies and list their own for free.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mt-3">
              When owners compare USA business listing sites, they usually want two things: a free place to list and real customers who find it. This directory is one of the free business listing sites USA owners use to get found, and every entry appears in our businesses lists by city and category. Most listing sites only show a name and a phone number — here you also get the address, website and category. We do not sell paid listings: a business cannot pay for a higher place in the results, and every listing is checked before it goes live.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mt-3">
              If you are comparing USA business directory sites, look for the ones that show real contact details for every business. A quick way to check any company is to look it up on more than one of the US business listing websites and see that the name, address and phone match — that is how to find if a business is legitimate before you call or pay. You can also browse the business listing websites in USA from our city pages, or search any business listing online here by name, city or category.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mt-3">
              Local business listing services work best when they are simple: a business listing service should let any owner put up a free company listing in minutes, with no payment and no sales call. You can list your company for free here, and your business appears on the free business listing sites list in USA that owners actually search — one of the free USA business listing sites and US free business listing sites where customers look first. Unlike paid directories, the business listing free sites on this page cost nothing — and the free business listing websites here show the same checked contact details as any US business listing sites you will find elsewhere.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mt-3">
              Business listing sites in USA are not all the same, and a free listing for business owners is the simplest way to be found: you can list your company in minutes, or list your self as a sole trader, and appear in any list of business listing pages that customers actually open. Unlike business listing sites for USA visitors that charge for every click, the free business listing websites USA owners rely on show the same checked details as the business listing sites USA searchers trust. A local business directory listing also helps your local SEO business listings, so your business shows up when nearby customers search — and if you ever want a business listing report of where your listing appears, the directory keeps that record for you. If you are asking what is a company directory, it is simply a list of businesses with the contact details customers need to find them and get in touch.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mt-3">
              So, what are business directories? They are searchable collections of business profiles — name, address, phone number, website and category — organized by city and trade, so customers can compare local companies before they call. On Global Bizz Hub, listing stays free for owners and every entry is checked, so customers get contact details they can trust.
            </p>
          </div>
        )}

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs mb-10">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <h2 className="font-bold text-base text-[#172B45] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#10B981]" />
              Major Cities in {country.name}
            </h2>
            <span className="text-xs text-slate-400 font-semibold">
              {cities.length} Cities Covered
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
            {cities.map((city) => (
              <Link
                key={city.id}
                href={`/${country.slug}/${city.slug}`}
                className="p-3 rounded-xl border border-slate-200/80 hover:border-emerald-300 hover:bg-emerald-50/40 text-center transition-all group"
              >
                <div className="text-sm font-bold text-slate-800 group-hover:text-[#065F46] transition-colors truncate">
                  {city.name}
                </div>
                <div className="text-[11px] text-slate-400">
                  {city.business_count ?? 0} listings
                </div>
              </Link>
            ))}
          </div>

          {/* Region list */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">
              Regions & Provinces:
            </span>
            {regions.map((reg) => {
              // Day 6: regions with at least one city link to their region
              // page (/{country}/{region}); regions with no cities yet
              // (e.g. Balochistan, Florida) stay plain text — no dead link.
              const hasCities = cities.some((c) => c.region_id === reg.id);
              return hasCities ? (
                <Link
                  key={reg.id}
                  href={`/${country.slug}/${reg.slug}`}
                  className="text-xs px-2.5 py-1 rounded-md bg-slate-100 hover:bg-emerald-100 hover:text-emerald-900 text-slate-700 font-medium transition-colors"
                >
                  {reg.name}
                </Link>
              ) : (
                <span
                  key={reg.id}
                  className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium"
                >
                  {reg.name}
                </span>
              );
            })}
          </div>
        </div>

        {/* Businesses in this Country */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#172B45]">
              Featured Businesses in {country.name} ({searchResult.total})
            </h2>
            <Link
              href={`/search?country=${country.slug}`}
              className="text-xs font-semibold text-[#065F46] hover:underline"
            >
              View all {country.name} listings &rarr;
            </Link>
          </div>

          {searchResult.businesses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResult.businesses.map((biz) => (
                <BusinessCard key={biz.id} business={biz} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
              <p className="text-slate-500 text-sm">
                No published businesses in {country.name} yet.
              </p>
              <Link
                href="/add-business"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#10B981] hover:underline"
              >
                Add the first {country.name} listing &rarr;
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
