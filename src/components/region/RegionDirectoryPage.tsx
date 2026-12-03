import React from 'react';
import Link from 'next/link';
import type { Business, City, Country, Region } from '@/lib/types';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import CountryFlag from '@/components/ui/CountryFlag';
import { BusinessCard } from '@/components/business/BusinessCard';
import { MapPin, Search, PlusCircle } from 'lucide-react';

interface RegionDirectoryPageProps {
  country: Country;
  region: Region;
  cities: City[];
  businesses: Business[];
  total: number;
  siblingRegions: Region[];
}

// Day 6: region pages (e.g. /pakistan/punjab). A region shares the
// [country]/[city] route — a separate [country]/[region] route would be
// the identical pattern and clash — so the city route renders this
// component when the second segment matches a region slug instead of a
// city slug. Lists only real businesses from the repository (approved,
// non-demo); cities with no listings still show, with their real count.
export const RegionDirectoryPage: React.FC<RegionDirectoryPageProps> = ({
  country,
  region,
  cities,
  businesses,
  total,
  siblingRegions,
}) => {
  // Day 11: inactive cities stay out of navigation lists.
  const visibleCities = cities.filter((c) => c.is_active !== false);

  // Breadcrumb Schema.org JSON-LD
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.globalbizzhub.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: country.name,
        item: `https://www.globalbizzhub.com/${country.slug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${region.name} Directory`,
        item: `https://www.globalbizzhub.com/${country.slug}/${region.slug}`,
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
            { label: country.name, href: `/${country.slug}` },
            { label: region.name },
          ]}
        />

        {/* Region Hero Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10B981] mb-1">
                <MapPin className="w-4 h-4" />
                <span className="inline-flex items-center gap-2"><CountryFlag country={country} className="h-6 w-6" /> {country.name} • Regional Directory</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#172B45] tracking-tight mb-2">
                {region.name} Business Directory, {country.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                Find local businesses in {region.name}, {country.name} — explore companies, shops, hospitals, restaurants and services across {visibleCities.length} {visibleCities.length === 1 ? 'city' : 'cities'}, with addresses and contact details where listed.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <Link
                href={`/search?country=${country.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#065F46] hover:bg-[#044E39] text-white text-xs font-bold transition-colors shadow-xs"
              >
                <Search className="w-4 h-4 text-[#10B981]" />
                <span>Search in {region.name}</span>
              </Link>

              <Link
                href="/add-business"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition-colors shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add {region.name} Business</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Cities in this Region */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs mb-10">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <h2 className="font-bold text-base text-[#172B45] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#10B981]" />
              Cities in {region.name}
            </h2>
            <span className="text-xs text-slate-400 font-semibold">
              {visibleCities.length} {visibleCities.length === 1 ? 'City' : 'Cities'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {visibleCities.map((city) => (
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
        </div>

        {/* Listings in this Region */}
        <div className="space-y-6 mb-12">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#172B45]">
              Businesses in {region.name} ({total})
            </h2>
            <Link
              href={`/search?country=${country.slug}`}
              className="text-xs font-semibold text-[#065F46] hover:underline"
            >
              Advanced Search in {region.name} &rarr;
            </Link>
          </div>

          {businesses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {businesses.map((biz) => (
                <BusinessCard key={biz.id} business={biz} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
              <p className="text-slate-500 text-sm">
                No published businesses currently registered in {region.name}.
              </p>
              <Link
                href="/add-business"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#10B981] hover:underline"
              >
                Submit the first {region.name} business listing &rarr;
              </Link>
            </div>
          )}
        </div>

        {/* Other Regions in Country */}
        {siblingRegions.length > 0 && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs">
            <h3 className="font-bold text-sm text-[#172B45] mb-4">
              Explore Other Regions in {country.name}:
            </h3>
            <div className="flex flex-wrap gap-2">
              {siblingRegions.map((other) => (
                <Link
                  key={other.id}
                  href={`/${country.slug}/${other.slug}`}
                  className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-100 hover:text-emerald-900 text-slate-700 font-medium transition-colors"
                >
                  {other.name} ({other.business_count ?? 0})
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
