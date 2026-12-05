import fs from 'fs';
import path from 'path';
import { resolveSearchIntentFromPath } from '../src/utils/seoIntentRouter';
import { LOCALE_TRANSLATIONS } from '../src/data/localeStrings';
import { EXTENDED_LOCALE_PARITY } from '../src/data/multilingualParity';
import { resolvePageFaqs } from '../src/data/pageFaqs';
import { resolvePageModifiedDate } from '../src/data/pageDates';
import { PUBLISHER_ORG } from '../src/data/siteSchema';

const SITEMAP_PATH = path.resolve('public/sitemap.xml');
const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);

const results: Record<string, any> = {};

for (const loc of locs) {
  const routePath = new URL(loc).pathname;
  const res = resolveSearchIntentFromPath(routePath);
  const t = LOCALE_TRANSLATIONS[res.locale] || LOCALE_TRANSLATIONS.en;
  const parity = EXTENDED_LOCALE_PARITY[res.locale] || EXTENDED_LOCALE_PARITY.en;

  results[routePath] = {
    locale: res.locale,
    htmlLang: t.htmlLang || (res.locale === 'en' ? 'en' : res.locale),
    canonicalPath: res.canonicalPath,
    customMetaTitle: res.customMetaTitle || null,
    fallbackTitle: t.metaTitle,
    customMetaDescription: res.customMetaDescription || null,
    fallbackDescription: t.metaDescription,
    customHeroTitle: res.customHeroTitle || t.heroTitle || null,
    // JSON-LD schema data: FAQs exactly as visible on the page
    // (page-specific block, else the locale's generic accordion set;
    // [] on info/reviewer pages that show no FAQs) and the HowTo steps.
    faqs: resolvePageFaqs(res.canonicalPath, res.locale),
    howTo: {
      title: parity.howToTitle,
      steps: parity.howToSteps
    },
    // JSON-LD WebPage dates: the date the page itself visibly shows
    // ("Last updated ..."), or null when the page shows no date — never
    // invented (see src/data/pageFaqs.ts for the same rule on FAQs).
    // publisherOrg is the shared publisher Organization (src/data/siteSchema.ts).
    dateModified: resolvePageModifiedDate(res.canonicalPath),
    publisherOrg: PUBLISHER_ORG
  };
}

// Write to a temporary JSON file or stdout
const outJson = path.resolve('scripts/route-metadata.json');
fs.writeFileSync(outJson, JSON.stringify(results, null, 2), 'utf8');
console.log(`[resolve-route-metadata] Dumped metadata for ${Object.keys(results).length} routes to ${outJson}`);
