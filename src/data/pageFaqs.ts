// Page-specific FAQ blocks, copied verbatim from the visible FAQ sections
// (the static pre-rendered sections in scripts/generate-route-html.mjs and
// their React mirrors in SiloContentSections.tsx / BmiTopicalPages.tsx).
// The JSON-LD FAQPage schema (StructuredData.tsx + generate-route-html.mjs)
// reads from here so the schema always matches the visible questions and
// answers exactly. No invented Q&A: every entry below appears on the page.

import { FAQ_DATA } from './faqData';
import { LOCALE_TRANSLATIONS } from './localeStrings';

export interface PageFaqItem {
  question: string;
  answer: string;
}

// Keyed by canonical-path suffix. Matched with endsWith so locale variants
// (e.g. /uk/calculators/newborn-weight-loss/) resolve to the same block.
const PAGE_FAQS: Record<string, PageFaqItem[]> = {
  '/calculators/newborn-weight-loss/': [
    {
      question: 'How do I calculate newborn weight loss percentage?',
      answer:
        'Subtract current weight from birth weight, divide by birth weight, and multiply by 100. Example: 3,500g birth weight and 3,300g current weight gives (3,500 − 3,300) ÷ 3,500 × 100 = 5.71%. Use the same unit for both weights.'
    },
    {
      question: 'How much weight should a newborn lose in the first week?',
      answer:
        'Losing 5% to 7% of birth weight in the first 3 to 5 days is common. Breastfed babies typically lose up to 7%. Formula-fed babies typically lose 3% to 5%. A loss of 7% or more is a cue to review feeding. A loss of 10% or more calls for prompt medical assessment.'
    },
    {
      question: 'When should a newborn regain birth weight?',
      answer:
        'Most healthy newborns regain birth weight within 10 to 14 days after delivery, once maternal milk supply increases.'
    },
    {
      question: 'What if my newborn lost more than 10 percent of birth weight?',
      answer:
        'A loss above 10% exceeds the AAP guideline threshold. Contact a pediatrician immediately to assess hydration and the feeding plan. Do not wait for the next routine weigh-in.'
    },
    {
      question: 'Do breastfed babies lose more weight than formula-fed babies?',
      answer:
        'Breastfed babies tend to lose slightly more weight and regain it a bit more slowly, because milk supply takes two to five days to arrive fully while formula intake is consistent from the start. The 7% and 10% thresholds apply to healthy term babies regardless of feeding method.'
    },
    {
      question: "How do I calculate a baby's weight loss with pounds and ounces?",
      answer:
        'Convert both weights into total ounces first: (pounds × 16) + ounces. Then subtract current ounces from birth ounces, divide by birth ounces, and multiply by 100. Example: 7 lb 8 oz is 120 oz and 7 lb 0 oz is 112 oz, so (120 − 112) ÷ 120 × 100 = 6.7%. The calculator above accepts pounds and ounces directly and does this math for you.'
    }
  ],
  // /calculators/infant-weight-loss/ serves the identical newborn copy.
  '/calculators/infant-weight-loss/': [
    {
      question: 'How do I calculate newborn weight loss percentage?',
      answer:
        'Subtract current weight from birth weight, divide by birth weight, and multiply by 100. Example: 3,500g birth weight and 3,300g current weight gives (3,500 − 3,300) ÷ 3,500 × 100 = 5.71%. Use the same unit for both weights.'
    },
    {
      question: 'How much weight should a newborn lose in the first week?',
      answer:
        'Losing 5% to 7% of birth weight in the first 3 to 5 days is common. Breastfed babies typically lose up to 7%. Formula-fed babies typically lose 3% to 5%. A loss of 7% or more is a cue to review feeding. A loss of 10% or more calls for prompt medical assessment.'
    },
    {
      question: 'When should a newborn regain birth weight?',
      answer:
        'Most healthy newborns regain birth weight within 10 to 14 days after delivery, once maternal milk supply increases.'
    },
    {
      question: 'What if my newborn lost more than 10 percent of birth weight?',
      answer:
        'A loss above 10% exceeds the AAP guideline threshold. Contact a pediatrician immediately to assess hydration and the feeding plan. Do not wait for the next routine weigh-in.'
    },
    {
      question: 'Do breastfed babies lose more weight than formula-fed babies?',
      answer:
        'Breastfed babies tend to lose slightly more weight and regain it a bit more slowly, because milk supply takes two to five days to arrive fully while formula intake is consistent from the start. The 7% and 10% thresholds apply to healthy term babies regardless of feeding method.'
    },
    {
      question: "How do I calculate a baby's weight loss with pounds and ounces?",
      answer:
        'Convert both weights into total ounces first: (pounds × 16) + ounces. Then subtract current ounces from birth ounces, divide by birth ounces, and multiply by 100. Example: 7 lb 8 oz is 120 oz and 7 lb 0 oz is 112 oz, so (120 − 112) ÷ 120 × 100 = 6.7%. The calculator above accepts pounds and ounces directly and does this math for you.'
    }
  ],
  '/calculators/bmr/': [
    {
      question: 'What is BMR?',
      answer:
        'Basal Metabolic Rate (BMR) is the number of calories your body burns in 24 hours at complete rest to sustain breathing, heartbeat, organ function, and body temperature.'
    },
    {
      question: 'What is the difference between BMR and TDEE?',
      answer:
        'BMR counts only resting organ energy, while TDEE multiplies BMR by an activity factor (1.2 for sedentary up to 1.9 for very high physical labor) to reflect total daily calorie burn.'
    },
    {
      question: 'Should I eat below my BMR to lose weight?',
      answer:
        'Most adults should avoid eating below BMR for extended periods without medical supervision. Subtracting 500 kcal from your TDEE typically creates about 1 lb (0.45 kg) of weekly weight loss while keeping intake near or above your resting baseline.'
    },
    {
      question: 'How do I turn BMR and TDEE into a weight loss goal?',
      answer:
        'Compute your BMR first, multiply by your activity factor on the TDEE calculator to get maintenance calories, then subtract 250 to 500 kcal per day on the calorie deficit calculator and track milestones on the weight loss calculator and weight loss percentage calculator.'
    }
  ],
  // BMI page: the React BMI section shows 4 FAQs and the static section 2;
  // both are visible, so the schema carries all 6 (React first, then static).
  '/calculators/bmi/': [
    {
      question: 'What should your BMI be?',
      answer:
        'For adults aged 20 and older, a normal BMI is 18.5 to 24.9. The World Health Organization defines four adult BMI categories: Underweight is below 18.5, Normal is 18.5 to 24.9, Overweight is 25 to 29.9, and Obese is 30 and above.'
    },
    {
      question: 'What is my BMI for women?',
      answer:
        'Adult women use the exact same BMI formula and category cutoffs as adult men: BMI equals weight in kilograms divided by height in metres squared. For women, a BMI below 18.5 is Underweight, 18.5 to 24.9 is Normal, 25 to 29.9 is Overweight, and 30 and above is Obese.'
    },
    {
      question: 'How do you lower your BMI?',
      answer:
        'You lower your BMI by reducing total body weight relative to your height. Eating 500 kcal per day below your Total Daily Energy Expenditure (TDEE) produces roughly 1 pound (0.45 kg) of weight loss per week, while adequate protein intake and strength training preserve lean muscle as your BMI drops.'
    },
    {
      question: 'When was BMI created and who invented BMI (BMI history)?',
      answer:
        'The Body Mass Index formula was devised in the 1830s by Adolphe Quetelet, a Belgian mathematician, astronomer, and statistician, who called it the Quetelet Index. Modern public health agencies later adopted the formula with four adult category cutoffs: Underweight below 18.5, Normal 18.5 to 24.9, Overweight 25 to 29.9, and Obese 30 and above.'
    },
    {
      question: 'What is a healthy BMI?',
      answer:
        'A healthy BMI for adults aged 20 and older sits between 18.5 and 24.9 kg/m² under World Health Organization guidelines. Clinicians interpret BMI alongside waist circumference, muscle mass, and ethnic background.'
    },
    {
      question: 'How to lower BMI safely?',
      answer:
        'Lower BMI by reducing body weight relative to fixed adult height through a sustained daily calorie deficit. Eating 500 kcal per day below your Total Daily Energy Expenditure (TDEE) lowers weight by roughly 1 lb (0.45 kg) per week while protein intake and strength training protect lean muscle.'
    }
  ],
  '/blog/how-much-weight-have-i-lost/': [
    {
      question: 'How much weight have I lost?',
      answer:
        'To find how much weight you have lost, subtract your current weight from your starting weight to get your total pounds or kilograms lost, divide that number by your starting weight, and multiply by 100 to get your weight loss percentage. You can also enter your starting weight and current weight in the calculator at the top of this page to see both numbers at once.'
    },
    {
      question: 'How do you calculate percentage of weight loss?',
      answer:
        'Use the formula (Starting Weight − Current Weight) ÷ Starting Weight × 100. Always divide by your starting weight and never by your current weight. For example, starting at 200 lb and weighing 180 lb today equals 20 lb lost, and (20 ÷ 200) × 100 = 10% weight loss. In kilograms, dropping from 90 kg to 81 kg equals 9 kg lost, and (9 ÷ 90) × 100 = 10%.'
    },
    {
      question: 'How much weight can I lose in a month?',
      answer:
        'A safe and sustainable monthly loss for adults is 4 to 8 pounds per month, based on the CDC recommendation of 1 to 2 pounds per week. Your first month can show a larger drop on the scale when stored glycogen and water release, and the pace gradually slows as your body weight gets lighter. This range is general information, not medical advice.'
    },
    {
      question: 'How much weight can you lose in a month with a 500-calorie deficit?',
      answer:
        'Because 1 pound of body fat stores approximately 3,500 kcal, a consistent 500-calorie daily deficit creates a 3,500-calorie weekly deficit. That equals about 1 pound of weight loss per week, or roughly 4 pounds lost across a 4-week month.'
    },
    {
      question: 'How do I figure out my percentage of weight loss?',
      answer:
        'Follow three steps in order: first, subtract your current weight from your starting weight to find total weight lost; second, divide that difference by your starting weight; third, multiply the decimal by 100. For example, going from 185 lb to 172.5 lb removes 12.5 lb, and (12.5 ÷ 185) × 100 = 6.8%.'
    },
    {
      question: 'Is 5% weight loss good?',
      answer:
        'Yes. Losing 5% of your starting body weight is the first clinical milestone recognized by the CDC and the Look AHEAD study (2011, Diabetes Care), where blood pressure, blood sugar, and cholesterol improve measurably.'
    }
  ]
};

// Routes with no visible FAQ accordion (SiteInfoPages / reviewer layouts).
// FAQPage schema must not claim questions that are not on the page.
const NO_FAQ_PATHS = new Set([
  '/about/',
  '/methodology/',
  '/privacy-policy/',
  '/terms-of-service/',
  '/contact/',
  '/authors/dr-rekha-kumar/'
]);

/**
 * Resolve the FAQPage entries for one route, mirroring exactly what the
 * visitor sees: the page-specific FAQ block when one exists, otherwise the
 * generic FAQ accordion for the locale (FAQ_DATA's 26 items on English
 * pages; the locale's translated faqs elsewhere — the same selection
 * FAQWithLabels renders). Returns [] when the page shows no FAQs at all.
 */
export function resolvePageFaqs(canonicalPath: string, locale = 'en'): PageFaqItem[] {
  if (NO_FAQ_PATHS.has(canonicalPath)) return [];

  for (const suffix of Object.keys(PAGE_FAQS)) {
    if (canonicalPath.endsWith(suffix)) return PAGE_FAQS[suffix];
  }

  const t = LOCALE_TRANSLATIONS[locale] || LOCALE_TRANSLATIONS.en;
  const generic =
    locale === 'en'
      ? FAQ_DATA
      : t.faqs && t.faqs.length > 0
        ? t.faqs
        : FAQ_DATA;

  const seen = new Set<string>();
  const out: PageFaqItem[] = [];
  for (const item of generic) {
    if (seen.has(item.question)) continue;
    seen.add(item.question);
    out.push({ question: item.question, answer: item.answer });
  }
  return out;
}
