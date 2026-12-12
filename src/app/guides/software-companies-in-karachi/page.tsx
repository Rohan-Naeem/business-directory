import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

const GUIDE_URL = 'https://www.globalbizzhub.com/guides/software-companies-in-karachi';

export const metadata: Metadata = {
  title: 'Software Companies in Karachi | Software Houses',
  description:
    'Software companies in Karachi — Systems Limited, 10Pearls and Folio3 — with official websites and contact details where listed. Free directory.',
  alternates: {
    canonical: GUIDE_URL,
  },
  openGraph: {
    title: 'Software Companies in Karachi | Software Houses | Global Bizz Hub',
    description:
      'Software companies in Karachi with official websites and contact details where listed. Free directory.',
    url: GUIDE_URL,
  },
};

// Day 9: real listings only — no demo seeds. Facts from the directory data
// (verified phone/website where shown; blank where unconfirmed).
const COMPANIES = [
  {
    name: 'Systems Limited',
    slug: 'systems-limited-karachi',
    description:
      'Systems Limited is Pakistan\u2019s first software house, founded in Lahore in 1977, and its largest publicly listed IT exporter, working on digital transformation, cloud, AI and enterprise solutions for banks, telecoms and government.',
    website: 'https://www.systemsltd.com',
    phone: '',
    email: '',
  },
  {
    name: '10Pearls',
    slug: '10pearls-karachi',
    description:
      '10Pearls is a digital engineering company focused on product development, AI and digital solutions for healthcare, fintech and retail.',
    website: '',
    phone: '+92 21 34328447',
    email: '',
  },
  {
    name: 'Folio3',
    slug: 'folio3-karachi',
    description:
      'Folio3 is a digital transformation and software development company working on e-commerce, ERP integrations and AI.',
    website: '',
    phone: '+92 21 34323721',
    email: '',
  },
];

const FAQS = [
  {
    q: 'Which software companies are in Karachi?',
    a: 'Systems Limited, 10Pearls and Folio3 are listed in Karachi on Global Bizz Hub. Each is a Pakistan-wide software company with a Karachi presence, working on custom software, AI, cloud and digital transformation.',
  },
  {
    q: 'How do I find a software company in Karachi?',
    a: 'Browse the companies listed on this page and compare what each one does, then open its profile for its official website and contact details. You can also search all IT and software companies by city on Global Bizz Hub.',
  },
  {
    q: 'Are the listings on this page verified?',
    a: 'Contact details are shown only where they could be confirmed from the company\u2019s own website or public profiles. Where a phone number or email is not shown, it has not been confirmed \u2014 it is never guessed.',
  },
  {
    q: 'Can I list my software company in Karachi for free?',
    a: 'Yes. Use the List Your Business Free page on Global Bizz Hub to add your company at no cost.',
  },
];

export default function SoftwareCompaniesInKarachiGuide() {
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
    name: 'Software Companies in Karachi',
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
            { label: 'Guides', href: '/guides/software-companies-in-karachi' },
            { label: 'Software Companies in Karachi' },
          ]}
        />

        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            Guide &middot; Karachi &middot; IT &amp; Software
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#172B45] tracking-tight mt-2 mb-3">
            Software Companies in Karachi
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            Karachi is home to software companies including Systems Limited, 10Pearls and
            Folio3. They offer custom software development, AI, cloud, enterprise and
            digital transformation work. This guide lists all three with their official
            websites and contact details where listed.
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
            How to choose a software company in Karachi
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              Match the company&rsquo;s focus to your project &mdash; enterprise systems, product
              development, AI, or e-commerce are very different jobs.
            </li>
            <li>
              Check the company&rsquo;s official website and contact it directly before deciding.
            </li>
            <li>
              Compare Karachi offices and delivery experience, and ask for examples of similar
              work.
            </li>
          </ul>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            Looking for more? Browse all{' '}
            <Link
              href="/categories/it-software"
              className="font-semibold text-[#065F46] hover:underline"
            >
              IT &amp; Software companies
            </Link>{' '}
            or all{' '}
            <Link
              href="/pakistan/karachi"
              className="font-semibold text-[#065F46] hover:underline"
            >
              businesses in Karachi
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
            Run a software company in Karachi?
          </h2>
          <p className="text-sm text-emerald-100 mb-5">
            List it on Global Bizz Hub for free and get found by customers searching for software
            companies in Karachi.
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
