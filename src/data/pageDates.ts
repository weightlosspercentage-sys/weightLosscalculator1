// Visible "Last updated" dates, copied from the page copy itself.
// Only these pages visibly state a last-update date (verified against the
// built HTML, 2026-12-05: 5 pages December 2026, 13 pages August 2026).
// Every other route shows no date, so no dateModified is claimed for it:
// inventing one would repeat the stale-date error the competitors make
// (WPcalc's schema says 2025-09-03 while its page visibly says updated
// October 2026). Dates are ISO YYYY-MM-DD; the visible copy states month
// + year only, so the 1st of the month is used.
// Keyed by canonical-path suffix and matched with endsWith, like
// pageFaqs.ts, so locale variants (e.g. /uk/calculators/bmr/) resolve to
// the same date as the English page.

// datePublished is deliberately NOT provided here: no publish date is
// verifiable per page. The sitemap's first-appearance date is not a publish
// date — /calculators/bmi/ first appears in sitemap.xml on 2026-11-04 but
// the page was only built on 2026-11-16 — so datePublished is omitted
// everywhere rather than invented.
const PAGE_MODIFIED: Record<string, string> = {
  '/calculators/newborn-weight-loss/': '2026-12-01',
  '/calculators/infant-weight-loss/': '2026-12-01',
  '/calculators/bmr/': '2026-08-01',
  '/calculators/baby-weight-loss/': '2026-08-01',
  '/calculators/biggest-loser/': '2026-08-01'
};

/**
 * The dateModified for one route, taken from the date the page itself
 * visibly shows. Returns null when the page shows no last-update date.
 */
export function resolvePageModifiedDate(canonicalPath: string): string | null {
  for (const suffix of Object.keys(PAGE_MODIFIED)) {
    if (canonicalPath.endsWith(suffix)) return PAGE_MODIFIED[suffix];
  }
  return null;
}
