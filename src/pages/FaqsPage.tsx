import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, type FAQItem } from '../data/faqs';
import { PageHeader } from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

export function FaqsPage() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const [category, setCategory] = useState<FAQItem['category'] | 'All'>('All');

  usePageMeta(
    'Frequently Asked Questions',
    'Answers about the Aurelia Heights concept demo, floor plans, pricing calculators, and compliance placeholders.'
  );

  const categories: Array<FAQItem['category'] | 'All'> = [
    'All',
    'Project & Demo',
    'Residences & Floor Plans',
    'Pricing & Finance',
    'Location & Amenities',
  ];

  const visibleFaqs = category === 'All' ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <div>
      <PageHeader
        eyebrow="Clarity & Support"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about this Aurelia Heights portfolio demonstration, sample data, and interactive tools."
        breadcrumb="FAQs"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  category === cat
                    ? 'bg-[#242424] text-[#F7F5F0]'
                    : 'bg-white border border-[#EAE8E2] text-[#242424] hover:border-[#B89B62]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="bg-white rounded-2xl border border-[#EAE8E2] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[#B89B62] block mb-1">
                        {faq.category}
                      </span>
                      <span className="text-base font-semibold text-[#242424]">{faq.question}</span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#777B65] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-0 text-sm text-[#242424]/80 leading-relaxed border-t border-[#EAE8E2]/60 mt-1 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
