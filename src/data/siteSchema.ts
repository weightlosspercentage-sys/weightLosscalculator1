// Shared WebPage / WebSite / publisher-Organization schema builders.
// Single source of truth for the JSON-LD blocks that describe the site
// itself (WPcalc pattern): the static generator
// (scripts/generate-route-html.mjs, via scripts/resolve-route-metadata.ts)
// and the runtime injector (src/components/StructuredData.tsx) both build
// from here, so the served source and the rendered DOM agree.
// The publisher Organization is the same object as the standalone
// homepage-only schema-org block, with the same @id, so the two never
// describe different organisations.

export const SITE_URL = 'https://www.weightlosspercentage.com';
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORG_ID = `${SITE_URL}/#organization`;

export const PUBLISHER_ORG = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Weight Loss Percentage',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.svg`,
  sameAs: [
    'https://www.instagram.com/weightlosspercentage',
    'https://x.com/weightlossperce',
    'https://www.facebook.com/weightlossnewborn/',
    'https://www.youtube.com/@WeightLossPercentage'
  ]
};

export interface WebPageSchemaInput {
  name: string;
  url: string;
  htmlLang: string;
  description?: string;
  /** ISO YYYY-MM-DD, from resolvePageModifiedDate; omitted when unknown. */
  dateModified?: string | null;
}

/**
 * WebPage block for one route. dateModified is included only when the page
 * visibly shows a last-update date; datePublished is never included — no
 * publish date is verifiable per page (see src/data/pageDates.ts).
 */
export function buildWebPageSchema(input: WebPageSchemaInput) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: input.name,
    url: input.url,
    inLanguage: input.htmlLang,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID }
  };
  if (input.description) {
    schema.description = input.description;
  }
  if (input.dateModified) {
    schema.dateModified = input.dateModified;
  }
  return schema;
}

/** WebSite block. One consistent block per route; publisher is the org. */
export function buildWebSiteSchema(htmlLang: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Weight Loss Percentage',
    url: `${SITE_URL}/`,
    inLanguage: htmlLang,
    publisher: PUBLISHER_ORG
  };
}
