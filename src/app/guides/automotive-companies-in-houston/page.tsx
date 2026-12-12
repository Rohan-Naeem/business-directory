import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

const GUIDE_URL = 'https://www.globalbizzhub.com/guides/automotive-companies-in-houston';

export const metadata: Metadata = {
  title: 'Automotive Companies in Houston | Dealers, Parts & Auto Service',
  description:
    'Automotive companies in Houston — Sterling McCall Toyota, AutoZone, Firestone Complete Auto Care, Rush Truck Centers, U-Pull-&-Pay and Beck & Masten Buick GMC — with official websites and contact details where listed. Free directory.',
  alternates: {
    canonical: GUIDE_URL,
  },
  openGraph: {
    title: 'Automotive Companies in Houston | Dealers, Parts & Auto Service | Global Bizz Hub',
    description:
      'Automotive companies in Houston with official websites and contact details where listed. Free directory.',
    url: GUIDE_URL,
  },
};

// Day 9: real listings only — no demo seeds. Facts from the directory data
// (verified phone/website where shown; blank where unconfirmed).
const COMPANIES = [
  {
    name: 'Sterling McCall Toyota Houston',
    slug: 'sterling-mccall-toyota-houston-houston',
    description:
      'Sterling McCall Toyota Houston is a car dealership in Houston.',
    website: '',
    phone: '',
    email: '',
  },
  {
    name: 'AutoZone',
    slug: 'autozone-houston',
    description:
      'AutoZone is an auto parts retailer serving vehicle owners and shops.',
    website: 'https://autozone.com',
    phone: '',
    email: '',
  },
  {
    name: 'Firestone Complete Auto Care',
    slug: 'firestone-complete-auto-care-houston',
    description:
      'Firestone Complete Auto Care is an auto service chain for tyres and repairs.',
    website: 'https://firestonecompleteautocare.com',
    phone: '',
    email: '',
  },
  {
    name: 'Rush Truck Centers',
    slug: 'rush-truck-centers-houston',
    description:
      'Rush Truck Centers is a truck dealership in Houston.',
    website: 'https://rushtruckcenters.com',
    phone: '832-690-5000',
    email: '',
  },
  {
    name: 'U-Pull-&-Pay Houston',
    slug: 'u-pull-pay-houston',
    description:
      'U-Pull-&-Pay Houston is an auto salvage yard in Houston.',
    website: 'https://upullandpay.com',
    phone: '(832) 706-2166',
    email: '',
  },
  {
    name: 'Beck & Masten Buick GMC North',
    slug: 'beck-and-masten-houston',
    description:
      'Beck & Masten Buick GMC North is a car dealership in Houston.',
    website: 'https://group1buickgmcnorth.com',
    phone: '(281) 469-5222',
    email: '',
  },
];

const FAQS = [
  {
    q: 'Which automotive companies are in Houston?',
    a: 'Sterling McCall Toyota Houston, AutoZone, Firestone Complete Auto Care, Rush Truck Centers, U-Pull-&-Pay Houston and Beck & Masten Buick GMC North are listed in Houston on Global Bizz Hub, covering car dealerships, auto parts, repairs and truck sales.',
  },
  {
    q: 'How do I find a car dealership in Houston?',
    a: 'Browse the dealerships listed on this page and compare what each one offers, then open its profile for its official website and contact details. You can also search all automotive businesses by city on Global Bizz Hub.',
  },
  {
    q: 'Are the listings on this page verified?',
    a: 'Contact details are shown only where they could be confirmed from the company\u2019s own website or public profiles. Where a phone number or email is not shown, it has not been confirmed \u2014 it is never guessed.',
  },
  {
    q: 'Can I list my automotive business in Houston for free?',
    a: 'Yes. Use the List Your Business Free page on Global Bizz Hub to add your dealership, parts store or repair shop at no cost.',
  },
];

export default function AutomotiveCompaniesInHoustonGuide() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Automotive Companies in Houston',
    itemListElement: COMPANIES.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      url: `https://www.globalbizzhub.com/business/${c.slug}`,
    })),
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides/automotive-companies-in-houston' },
            { label: 'Automotive Companies in Houston' },
          ]}
        />

        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            Guide &middot; Houston &middot; Automotive
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#172B45] tracking-tight mt-2 mb-3">
            Automotive Companies in Houston
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            Houston&rsquo;s automotive businesses include Sterling McCall Toyota, AutoZone,
            Firestone Complete Auto Care, Rush Truck Centers, U-Pull-&amp;-Pay and Beck &amp;
            Masten Buick GMC North. They cover car dealerships, auto parts, repairs, truck
            sales and salvage. This guide lists all six with their official websites and
            contact details where listed.
          </p>
          <p className="text-xs text-slate-400 mt-4">Last updated: 25 November 2026</p>
        </div>

        <div className="space-y-6 mb-8">
          {COMPANIES.map((c, i) => (
            <article
              key={c.slug}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs"
            >
              <h2 className="text-lg sm:text-xl font-bold text-[#172B45] mb-2">
                <span className="text-[#10B981] mr-2">{i + 1}.</span>
                <Link
                  href={`/business/${c.slug}`}
                  className="hover:text-[#065F46] hover:underline"
                >
                  {c.name}
                </Link>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">{c.description}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
                {c.website && (
                  <a
                    href={c.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#065F46] hover:underline"
                  >
                    {c.website.replace('https://', '')}
                  </a>
                )}
                {c.phone && <span>Phone: {c.phone}</span>}
                {c.email && <span>Email: {c.email}</span>}
                <Link
                  href={`/business/${c.slug}`}
                  className="font-semibold text-[#065F46] hover:underline"
                >
                  View full listing &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs mb-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#172B45] tracking-tight mb-3">
            How to choose an automotive company in Houston
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              Match the business to the job &mdash; a new-car dealership, a parts store, a
              repair shop and a truck dealer do very different work.
            </li>
            <li>
              Check the company&rsquo;s official website and contact it directly for prices,
              availability and opening hours before visiting.
            </li>
            <li>
              Compare Houston locations and read the business profile before deciding.
            </li>
          </ul>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            Looking for more? Browse all{' '}
            <Link
              href="/categories/automotive"
              className="font-semibold text-[#065F46] hover:underline"
            >
              automotive businesses
            </Link>{' '}
            or all{' '}
            <Link
              href="/usa/houston"
              className="font-semibold text-[#065F46] hover:underline"
            >
              businesses in Houston
            </Link>
            .
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs mb-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#172B45] tracking-tight mb-6">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="text-sm sm:text-base font-bold text-[#172B45] mb-1">{f.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#065F46] rounded-3xl p-8 sm:p-10 shadow-xs text-center">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-2">
            Run an automotive business in Houston?
          </h2>
          <p className="text-sm text-emerald-100 mb-5">
            List it on Global Bizz Hub for free and get found by customers searching for
            automotive companies in Houston.
          </p>
          <Link
            href="/add-business"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#065F46] text-sm font-bold hover:bg-emerald-50 transition-colors"
          >
            List your business free &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
