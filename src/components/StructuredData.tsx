import React, { useEffect } from 'react';
import { LOCALE_TRANSLATIONS } from '../data/localeStrings';
import { EXTENDED_LOCALE_PARITY } from '../data/multilingualParity';
import { resolvePageFaqs } from '../data/pageFaqs';
import { resolvePageModifiedDate } from '../data/pageDates';
import { buildWebPageSchema, buildWebSiteSchema } from '../data/siteSchema';

interface StructuredDataProps {
  locale?: string;
  canonicalPath?: string;
  customTitle?: string;
  customDescription?: string;
}

export const StructuredData: React.FC<StructuredDataProps> = ({
  locale = 'en',
  canonicalPath,
  customTitle,
  customDescription
}) => {
  useEffect(() => {
    const t = LOCALE_TRANSLATIONS[locale] || LOCALE_TRANSLATIONS.en;
    const p = EXTENDED_LOCALE_PARITY[locale] || EXTENDED_LOCALE_PARITY.en;

    const effectivePath = canonicalPath || t.canonicalPath;
    const effectiveTitle = customTitle || t.heroTitle;
    const effectiveDesc = customDescription || t.metaDescription;
    const fullUrl = `https://www.weightlosspercentage.com${effectivePath}`;

    // Visible FAQs for this page: the page-specific block when one exists,
    // otherwise the locale's generic accordion set (see src/data/pageFaqs.ts).
    // [] on info/reviewer pages, which show no FAQs at all.
    const localizedFaqs = resolvePageFaqs(effectivePath, locale);

    // 1. WebApplication Schema with Medical Reviewer, Author Attribution & inLanguage
    const webAppSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: effectiveTitle,
      url: fullUrl,
      inLanguage: t.htmlLang,
      description: effectiveDesc,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      reviewedBy: {
        '@type': 'Person',
        name: 'Dr. Rekha Kumar, M.D., M.S.',
        jobTitle: 'Lead Medical Reviewer & Obesity Medicine Specialist',
        url: 'https://www.weightlosspercentage.com/authors/dr-rekha-kumar/',
        sameAs: ['https://www.linkedin.com/in/rekha-kumar-m-d-m-s-70b481237/'],
        affiliation: {
          '@type': 'Organization',
          name: 'Weill Cornell Medicine'
        }
      },
      creator: {
        '@type': 'Organization',
        name: 'Weight Loss Percentage',
        url: 'https://www.weightlosspercentage.com/',
        sameAs: ['https://www.linkedin.com/in/wordpress-seo-specialist-abhi/']
      },
      browserRequirements: 'Requires JavaScript. Operates offline.'
    };

    // 2. Organization & Medical Reviewer Person Schema (same @id as the
    // publisher in the WebSite block, so both describe one organisation)
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://www.weightlosspercentage.com/#organization',
      name: 'Weight Loss Percentage',
      url: 'https://www.weightlosspercentage.com/',
      logo: 'https://www.weightlosspercentage.com/favicon.svg',
      sameAs: [
        'https://www.instagram.com/weightlosspercentage',
        'https://x.com/weightlossperce',
        'https://www.facebook.com/weightlossnewborn/',
        'https://www.youtube.com/@WeightLossPercentage'
      ],
      member: [
        {
          '@type': 'Person',
          name: 'Dr. Rekha Kumar, M.D., M.S.',
          jobTitle: 'Lead Medical Reviewer & Obesity Medicine Specialist',
          url: 'https://www.weightlosspercentage.com/authors/dr-rekha-kumar/',
          sameAs: ['https://www.linkedin.com/in/rekha-kumar-m-d-m-s-70b481237/']
        }
      ]
    };

    // 3. BreadcrumbList Schema: Home -> this page (single item on the homepage).
    const breadcrumbItems: { '@type': string; position: number; name: string; item: string }[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Weight Loss Percentage',
        item: 'https://www.weightlosspercentage.com/'
      }
    ];

    if (effectivePath !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: effectiveTitle,
        item: fullUrl
      });
    }

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems
    };

    // 4. FAQPage Schema — only the FAQs visible on this page (page-specific
    // block, else the locale's generic accordion set). Omitted entirely on
    // info/reviewer pages, which show no FAQs.
    const faqSchema =
      localizedFaqs.length > 0
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: t.htmlLang,
            mainEntity: localizedFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
              }
            }))
          }
        : null;

    // 5. HowTo Schema (localized 3-step formula guide for Google rich results)
    const howToSchema = {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: p.howToTitle,
      inLanguage: t.htmlLang,
      totalTime: 'PT10S',
      step: p.howToSteps.map((stepItem, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: stepItem.name,
        text: stepItem.text
      }))
    };

    const injectScript = (id: string, data: object) => {
      let script = document.getElementById(id) as HTMLScriptElement;
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(data);
    };

    // 6. WebPage + WebSite (WPcalc pattern) — same builders and dates as
    // the static generator, so the rendered DOM matches the served source.
    // dateModified only when the page visibly shows a last-update date.
    const webPageSchema = buildWebPageSchema({
      name: effectiveTitle,
      url: fullUrl,
      htmlLang: t.htmlLang,
      description: effectiveDesc,
      dateModified: resolvePageModifiedDate(effectivePath)
    });
    const webSiteSchema = buildWebSiteSchema(t.htmlLang);

    injectScript('schema-webapp', webAppSchema);
    injectScript('schema-org', orgSchema);
    injectScript('schema-webpage', webPageSchema);
    injectScript('schema-website', webSiteSchema);
    injectScript('schema-breadcrumb', breadcrumbSchema);
    if (faqSchema) {
      injectScript('schema-faq', faqSchema);
    } else {
      // No visible FAQs on this page: drop a stale FAQ script left over
      // from client-side navigation instead of claiming invisible FAQs.
      document.getElementById('schema-faq')?.remove();
    }
    injectScript('schema-howto', howToSchema);
  }, [locale, canonicalPath, customTitle, customDescription]);

  return null;
};

