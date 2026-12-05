import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { LOCALE_TRANSLATIONS } from '../data/localeStrings';
import { FAQ_DATA } from '../data/faqData';

export type { FAQItem } from '../data/faqData';

interface FAQWithLabelsProps {
  locale?: string;
}

export const FAQWithLabels: React.FC<FAQWithLabelsProps> = ({ locale = 'en' }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = LOCALE_TRANSLATIONS[locale] || LOCALE_TRANSLATIONS.en;
  const localizedFaqs = locale === 'en' ? FAQ_DATA : t.faqs && t.faqs.length > 0 ? t.faqs : FAQ_DATA;

  return (
    <section id="faq-section" className="w-full bg-white dark:bg-[#1c1917] rounded-2xl p-4 sm:p-8 border border-[#e5e1d8] dark:border-[#332f2b] space-y-6 scroll-mt-20 transition-colors duration-200">
      <div className="flex items-start gap-3 border-b border-[#edeae3] dark:border-[#2a2623] pb-4">
        <HelpCircle className="w-4 h-4 mt-1.5 text-[#57534e] dark:text-[#b5afa6] shrink-0" strokeWidth={1.75} />
        <div>
          <h2 className="text-lg sm:text-2xl font-semibold text-[#1c1917] dark:text-[#f5f3ef] tracking-tight">
            {t.faqTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534e] dark:text-[#b5afa6] mt-1">
            {t.faqSubtitle}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {localizedFaqs.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="border border-[#e5e1d8] dark:border-[#332f2b] rounded-xl overflow-hidden transition-colors duration-150 bg-white dark:bg-[#1c1917]"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full min-h-[56px] p-4 text-left flex items-start justify-between gap-4 hover:bg-[#faf9f7] dark:hover:bg-[#25221f] transition-colors duration-150 cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="space-y-1">
                  <span className="text-xs font-normal text-[#78716c] dark:text-[#8c857d] block">
                    {item.topic}
                  </span>
                  <h3 className="text-sm sm:text-base font-medium text-[#1c1917] dark:text-[#f5f3ef] leading-snug">
                    {item.question}
                  </h3>
                </div>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[#78716c] dark:text-[#8c857d] shrink-0">
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#1c1917] dark:text-[#f5f3ef]" strokeWidth={1.75} />
                  ) : (
                    <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-0 text-xs sm:text-sm text-[#57534e] dark:text-[#b5afa6] leading-relaxed border-t border-[#edeae3] dark:border-[#2a2623] bg-[#faf9f7] dark:bg-[#141210]">
                  <p className="pt-3">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
