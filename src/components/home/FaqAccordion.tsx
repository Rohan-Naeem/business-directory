import React from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'How do I search for businesses in my city?',
    answer: 'You can use the interactive search bar at the top of the homepage or the dedicated Search page. Select your country (Pakistan, USA, or UK), pick your target city from the dynamically updated dropdown, and type the service or company name you are looking for.',
  },
  {
    question: 'Is listing my business on Global Bizz Hub free?',
    answer: 'Yes! Standard business listing submissions on Global Bizz Hub are 100% free. Once you submit your details through our multi-step form, we check the information before publishing it live on the directory.',
  },
  {
    question: 'How does business verification work?',
    answer: 'No listing carries a Verified badge yet. Business owners will soon be able to claim their listing and confirm their phone number and email, and only then will a listing show the green "Verified" badge.',
  },
  {
    question: 'Can business owners update or edit their listing information?',
    answer: 'Yes. Business owners can sign in to their account to edit operating hours, upload updated cover photos, update phone and WhatsApp numbers, and manage listing details. Updates undergo administrative review to prevent unauthorized changes.',
  },
  {
    question: 'How are customer reviews and ratings moderated?',
    answer: 'To protect businesses and consumers from review fraud, all reviews submitted by customers undergo automated spam filtration and administrative moderation before appearing publicly on a business profile.',
  },
  {
    question: 'What is a free business directory?',
    answer: 'A free business directory is a searchable list of real businesses by city and category. On Global Bizz Hub you can find local businesses in Pakistan, USA and UK, see their contact details and reviews, and business owners can list their business free.',
  },
  {
    question: 'How do I find local businesses near me?',
    answer: 'Choose your country, then your city, then a category, or search by service name. For example, search for a hospital in Karachi, a restaurant in London, or a software company in Lahore, and you will see only businesses listed for that city.',
  },
  {
    question: 'What makes Global Bizz Hub different from other business directories?',
    answer: 'Listing and searching are free, and one directory covers Pakistan, USA and UK instead of one country only. Every listing is checked before it goes live, and business profiles show contact details and reviews so you can reach the business directly.',
  },
  {
    question: 'Can more countries and cities be added to the directory?',
    answer: 'Global Bizz Hub is architected as an expandable multi-country platform. We currently support Pakistan, the United States, and the United Kingdom, and our geographic management system enables seamless expansion to new territories and cities.',
  },
];

// Day 7: native <details>/<summary> — every answer is in the server-rendered
// HTML (the old client accordion only rendered the open answer, so 8 of 9
// answers were invisible to crawlers without JavaScript). First item open
// by default, same as before. No JavaScript needed to read the answers.
export const FaqAccordion: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {FAQS.map((faq, index) => (
        <details
          key={faq.question}
          open={index === 0}
          className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-all"
        >
          <summary className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-slate-800 hover:text-[#065F46] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="text-sm sm:text-base">{faq.question}</span>
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:bg-emerald-50 group-open:text-emerald-700 text-slate-500">
              <ChevronDown className="w-4 h-4" />
            </span>
          </summary>

          <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
};
