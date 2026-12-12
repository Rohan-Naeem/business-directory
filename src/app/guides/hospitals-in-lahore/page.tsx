import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

const GUIDE_URL = 'https://www.globalbizzhub.com/guides/hospitals-in-lahore';

export const metadata: Metadata = {
  title: 'Hospitals in Lahore | Cancer, General & Teaching Hospitals',
  description:
    'Hospitals in Lahore — Shaukat Khanum Memorial Cancer Hospital, Services Hospital and Mayo Hospital — with contact details where listed. Free directory.',
  alternates: {
    canonical: GUIDE_URL,
  },
  openGraph: {
    title: 'Hospitals in Lahore | Cancer, General & Teaching Hospitals | Global Bizz Hub',
    description:
      'Hospitals in Lahore with contact details where listed. Free directory.',
    url: GUIDE_URL,
  },
};

// Day 9: real listings only — no demo seeds. Facts from the directory data
// (verified phone where shown; blank where unconfirmed).
const COMPANIES = [
  {
    name: 'Shaukat Khanum Memorial Cancer Hospital and Research Centre',
    slug: 'shaukat-khanum-memorial-cancer-hospital-and-research-centre-lahore',
    description:
      'Shaukat Khanum Memorial Cancer Hospital and Research Centre is a cancer hospital and research centre in Lahore, providing cancer diagnosis and treatment.',
    website: '',
    phone: '+92 42 35905000',
    email: '',
  },
  {
    name: 'Services Hospital',
    slug: 'services-hospital-lahore',
    description:
      'Services Hospital is a hospital in Lahore.',
    website: '',
    phone: '',
    email: '',
  },
  {
    name: 'Mayo Hospital',
    slug: 'mayo-hospital-lahore',
    description:
      'Mayo Hospital is a hospital in Lahore.',
    website: '',
    phone: '',
    email: '',
  },
];

const FAQS = [
  {
    q: 'Which hospitals are in Lahore?',
    a: 'Shaukat Khanum Memorial Cancer Hospital and Research Centre, Services Hospital and Mayo Hospital are listed in Lahore on Global Bizz Hub.',
  },
  {
    q: 'How do I find a hospital in Lahore?',
    a: 'Browse the hospitals listed on this page, then open a profile for its contact details where listed. You can also search all healthcare businesses by city on Global Bizz Hub.',
  },
  {
    q: 'Are the listings on this page verified?',
    a: 'Contact details are shown only where they could be confirmed from the hospital\u2019s own website or public profiles. Where a phone number or email is not shown, it has not been confirmed \u2014 it is never guessed.',
  },
  {
    q: 'Can I list my hospital or clinic in Lahore for free?',
    a: 'Yes. Use the List Your Business Free page on Global Bizz Hub to add your hospital or clinic at no cost.',
  },
];

export default function HospitalsInLahoreGuide() {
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
    name: 'Hospitals in Lahore',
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
            { label: 'Guides', href: '/guides/hospitals-in-lahore' },
            { label: 'Hospitals in Lahore' },
          ]}
        />

        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            Guide &middot; Lahore &middot; Healthcare
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#172B45] tracking-tight mt-2 mb-3">
            Hospitals in Lahore
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            Lahore&rsquo;s hospitals include Shaukat Khanum Memorial Cancer Hospital and Research
            Centre, Services Hospital and Mayo Hospital. This guide lists all three with
            their contact details where listed.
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
            How to choose a hospital in Lahore
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              Match the hospital to the care needed &mdash; cancer treatment, general care, or
              emergency services are very different.
            </li>
            <li>
              Contact the hospital directly for appointments, visiting hours and services before
              visiting.
            </li>
            <li>
              Check the hospital&rsquo;s official website or phone number for the latest
              information.
            </li>
          </ul>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            Looking for more? Browse all{' '}
            <Link
              href="/categories/healthcare"
              className="font-semibold text-[#065F46] hover:underline"
            >
              healthcare businesses
            </Link>{' '}
            or all{' '}
            <Link
              href="/pakistan/lahore"
              className="font-semibold text-[#065F46] hover:underline"
            >
              businesses in Lahore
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
            Run a hospital or clinic in Lahore?
          </h2>
          <p className="text-sm text-emerald-100 mb-5">
            List it on Global Bizz Hub for free and get found by patients searching for hospitals
            in Lahore.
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
