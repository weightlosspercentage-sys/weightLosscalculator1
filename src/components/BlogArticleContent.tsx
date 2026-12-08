import React from 'react';
import { Scale, Activity, Calendar, TrendingDown, CheckCircle2, Ruler } from 'lucide-react';

export type DistinctBlogSlug =
  | 'fat-loss-vs-weight-loss'
  | 'weight-tracking-guide'
  | 'how-much-weight-have-i-lost'
  | 'how-to-calculate-weight-loss-percentage'
  | 'healthy-weight-loss-per-month'
  | 'weight-loss-percentage-chart'
  | 'weight-loss-percentage-at-130-to-170-lbs'
  | 'weight-loss-percentage-at-170-to-230-lbs'
  | 'weight-loss-percentage-at-230-to-300-lbs'
  | 'weight-loss-percentage-at-300-to-400-lbs';

interface BlogArticleContentProps {
  slug: DistinctBlogSlug;
}

export const BlogArticleContent: React.FC<BlogArticleContentProps> = ({ slug }) => {
  if (slug === 'how-much-weight-have-i-lost') {
    return (
      <article
        id="blog-article-how-much-weight-have-i-lost"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <Scale className="w-4 h-4" />
            <span>Weight Loss Progress &amp; Monthly Pace Guide</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            How Much Weight Have I Lost?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            How much weight you have lost is one number: the percentage of your starting weight that is gone. Enter your starting weight and current weight in{' '}
            <a href="/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the weight loss percentage calculator
            </a>{' '}
            to see your total weight loss as both a percentage and a pound or kilogram total.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            When you ask how much weight have I lost, how much weight did I lose, or how much have I lost in weight, two numbers answer the question together. First, total pounds or kilograms lost measures the raw mass removed from the scale. Second, weight loss percentage expresses that loss as a share of your starting body weight. Whether you need a free how much weight have I lost calculator or a how many lbs have I lost calculator, the formula below computes both figures.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            1. How to Calculate Your Weight Loss Percentage (The Formula)
          </h3>
          <p>
            To calculate weight loss percentage, subtract your current weight from your starting weight, divide the difference by your starting weight, and multiply the result by 100. This equation answers how to calculate weight loss percentage, how to calculate percentage of weight loss, and how do you calculate percentage of weight loss across pounds and kilograms.
          </p>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Weight Loss Percentage Formula
            </h4>
            <p className="font-mono text-xs sm:text-sm text-[#02838d] dark:text-teal-300 font-bold">
              Weight Loss Percentage = ((Starting Weight − Current Weight) ÷ Starting Weight) × 100
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Inputs: Starting Weight and Current Weight in the same unit (lb or kg). Output: Percentage of starting weight lost.
            </p>
          </div>
          <p>
            <strong className="text-slate-900 dark:text-white">The denominator rule: always divide by starting weight, never current weight.</strong> The most common mistake when people ask how to figure out your percentage of weight loss or how to figure percent of weight loss is dividing by the new, lighter weight. Dividing by current weight inflates the result. Dropping from 200 lb to 180 lb is a 20 lb loss: dividing 20 by the starting weight of 200 gives the true 10.0% loss, whereas dividing 20 by the current weight of 180 gives a false 11.1%.
          </p>

          <h4 className="text-base font-bold text-slate-900 dark:text-white pt-2">
            Do It in 30 Seconds: Three-Step Calculation
          </h4>
          <p>
            To answer how to figure out percentage of weight loss, how to find percentage of weight loss, or how to measure weight loss percentage on any calculator, follow three steps:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              <strong className="text-slate-900 dark:text-white">First, subtract current weight from starting weight</strong> to get total pounds or kilograms lost.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Second, divide weight lost by starting weight</strong> to get the decimal fraction of starting mass lost.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Third, multiply by 100</strong> to state the result as a percentage, rounded to one decimal place.
            </li>
          </ol>

          <h4 className="text-base font-bold text-slate-900 dark:text-white pt-2">
            Worked Examples in Pounds and Kilograms
          </h4>
          <p>
            Whether you search how to calculate percentage weight loss, how do you calculate your weight loss percentage, or how to calculate percent weight loss, the math is identical in pounds (lb) and kilograms (kg):
          </p>
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Example</th>
                  <th className="p-3">Starting Weight</th>
                  <th className="p-3">Current Weight</th>
                  <th className="p-3">Weight Lost</th>
                  <th className="p-3">Calculation</th>
                  <th className="p-3">Percentage Lost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Example 1 (Pounds)</td>
                  <td className="p-3">200 lb</td>
                  <td className="p-3">180 lb</td>
                  <td className="p-3">20 lb</td>
                  <td className="p-3 font-mono">(200 − 180) ÷ 200 × 100</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">10.0%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Example 2 (Kilograms)</td>
                  <td className="p-3">90 kg</td>
                  <td className="p-3">81 kg</td>
                  <td className="p-3">9 kg</td>
                  <td className="p-3 font-mono">(90 − 81) ÷ 90 × 100</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">10.0%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Example 3 (Decimal Pounds)</td>
                  <td className="p-3">185 lb</td>
                  <td className="p-3">172.5 lb</td>
                  <td className="p-3">12.5 lb</td>
                  <td className="p-3 font-mono">(185 − 172.5) ÷ 185 × 100</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">6.8%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Example 4 (Kilograms, 8.89%)</td>
                  <td className="p-3">90 kg</td>
                  <td className="p-3">82 kg</td>
                  <td className="p-3">8 kg</td>
                  <td className="p-3 font-mono">(90 − 82) ÷ 90 × 100</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">8.89%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Going from 200 lb to 180 lb removes 20 lb, and (20 ÷ 200) × 100 = 10%. Going from 90 kg to 81 kg removes 9 kg, and (9 ÷ 90) × 100 = 10%. Going from 185 lb to 172.5 lb removes 12.5 lb, and (12.5 ÷ 185) × 100 = 6.8%. Going from 90 kg to 82 kg removes 8 kg, and (8 ÷ 90) × 100 = 8.89%. For spreadsheet formulas, see{' '}
            <a href="/blog/how-to-calculate-weight-loss-percentage/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the guide to calculating weight loss percentage
            </a>
            .
          </p>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            2. What Your Weight Loss Percentage Means (Reference Table)
          </h3>
          <p>
            Weight loss percentage normalizes progress across body sizes. Raw pounds hide that context: losing 10 lb at 180 lb is 5.6% of starting weight (10 ÷ 180 × 100 = 5.6%), whereas losing 10 lb at 300 lb is 3.3% (10 ÷ 300 × 100 = 3.3%). Both people lost 10 lb, but the 180 lb person crossed the 5% clinical milestone while the 300 lb person is two-thirds of the way there.
          </p>
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Percentage Lost</th>
                  <th className="p-3">At 180 lb Start</th>
                  <th className="p-3">At 300 lb Start</th>
                  <th className="p-3">What It Means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">1% to 3%</td>
                  <td className="p-3">1.8 to 5.4 lb</td>
                  <td className="p-3">3 to 9 lb</td>
                  <td className="p-3">Initial downward trend beyond day-to-day water fluctuations.</td>
                </tr>
                <tr className="bg-emerald-50/70 dark:bg-emerald-950/40">
                  <td className="p-3 font-bold text-emerald-800 dark:text-emerald-300">5%</td>
                  <td className="p-3 font-semibold">9 lb</td>
                  <td className="p-3 font-semibold">15 lb</td>
                  <td className="p-3">First clinical milestone: blood pressure, blood sugar, and cholesterol improve (Look AHEAD 2011, Diabetes Care; CDC).</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">10%</td>
                  <td className="p-3">18 lb</td>
                  <td className="p-3">30 lb</td>
                  <td className="p-3">Larger health gains across glycemic control, triglycerides, and joint load.</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">15% to 20%</td>
                  <td className="p-3">27 to 36 lb</td>
                  <td className="p-3">45 to 60 lb</td>
                  <td className="p-3">The total weight loss range that clinical GLP-1 trials report.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            In the Look AHEAD study (<em>Diabetes Care</em>, 2011) and CDC guidance, a 5% loss is the first clinical milestone where blood pressure, blood sugar, and cholesterol improve measurably. Read more on{' '}
            <a href="/blog/5-percent-weight-loss/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              what a 5% weight loss means
            </a>{' '}
            or check your starting weight on{' '}
            <a href="/blog/weight-loss-percentage-chart/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the weight loss percentage chart
            </a>
            .
          </p>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-[#02838d] dark:text-teal-400 shrink-0" />
            <span>3. How Much Weight Can You Lose in a Month? (Safe Pace)</span>
          </h3>
          <p>
            A safe monthly weight loss pace for adults is <strong className="text-slate-900 dark:text-white">4 to 8 pounds per month</strong>, matching the CDC guideline of <strong className="text-slate-900 dark:text-white">1 to 2 pounds per week</strong>. Whether you ask how much weight can I lose in a month, how much weight can you lose in a month, or how many pounds can you lose in a month, 4 to 8 pounds is the benchmark that protects lean muscle. Because <strong className="text-slate-900 dark:text-white">1 pound of fat equals approximately 3,500 kcal</strong>, your daily calorie deficit sets your monthly loss:
          </p>
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Daily Deficit</th>
                  <th className="p-3">Weekly Deficit</th>
                  <th className="p-3">Weekly Loss</th>
                  <th className="p-3">Monthly Loss (4 Weeks)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">500 kcal / day</td>
                  <td className="p-3">3,500 kcal / week</td>
                  <td className="p-3">~1.0 lb / week</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">~4 lb / month</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">750 kcal / day</td>
                  <td className="p-3">5,250 kcal / week</td>
                  <td className="p-3">~1.5 lb / week</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">~6 lb / month</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">1,000 kcal / day</td>
                  <td className="p-3">7,000 kcal / week</td>
                  <td className="p-3">~2.0 lb / week</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">~8 lb / month</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            First, the first month is often higher because glycogen depletion releases bound water, which is why people using a how to lose 15 pounds in a month calculator, a how much weight can you lose in a month calculator, or a how much weight can i lose in a month calculator often see a larger drop in month one that includes water weight. Second, the pace slows as you get lighter because a smaller body burns fewer calories. Third, a bigger starting weight loses more pounds at the same deficit. See{' '}
            <a href="/blog/healthy-weight-loss-per-month/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the healthy monthly pace guide
            </a>{' '}
            and find your resting baseline with{' '}
            <a href="/calculators/bmr/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the BMR calculator
            </a>
            . Project the timeline with{' '}
            <a href="/calculators/how-much-weight-can-i-lose-in-a-month/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the monthly pace calculator
            </a>
            .
          </p>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>4. How to Track It Without Fooling Yourself</span>
          </h3>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong className="text-slate-900 dark:text-white">First, weigh at the same time of day:</strong> Step on the scale each morning after using the restroom and before eating or drinking.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Second, use the weekly average:</strong> Daily scale weight swings 1 to 2 kg with water, salt, and glycogen. Compare 7-day weekly averages rather than single days.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Third, remember percentage is scale weight, not fat:</strong> The formula cannot tell fat from muscle or water on a single reading.
            </li>
          </ol>
          <p>
            Read our protocol on{' '}
            <a href="/blog/weight-tracking-guide/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              how to track your weight
            </a>{' '}
            and our comparison of{' '}
            <a href="/blog/fat-loss-vs-weight-loss/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              fat loss vs weight loss
            </a>
            . All figures on this page are general information, not medical advice.
          </p>
        </section>

        <section className="space-y-4 text-xs sm:text-sm border-t border-slate-100 dark:border-slate-800 pt-6">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            5. Frequently Asked Questions
          </h3>
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">
                How much weight have I lost?
              </h4>
              <p>
                To find how much weight you have lost, subtract your current weight from your starting weight to get your total pounds or kilograms lost, divide that number by your starting weight, and multiply by 100 to get your weight loss percentage. You can also enter your starting weight and current weight in the calculator at the top of this page to see both numbers at once.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">
                How do you calculate percentage of weight loss?
              </h4>
              <p>
                Use the formula (Starting Weight − Current Weight) ÷ Starting Weight × 100. Always divide by your starting weight and never by your current weight. For example, starting at 200 lb and weighing 180 lb today equals 20 lb lost, and (20 ÷ 200) × 100 = 10% weight loss. In kilograms, dropping from 90 kg to 81 kg equals 9 kg lost, and (9 ÷ 90) × 100 = 10%.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">
                How much weight can I lose in a month?
              </h4>
              <p>
                A safe and sustainable monthly loss for adults is 4 to 8 pounds per month, based on the CDC recommendation of 1 to 2 pounds per week. Your first month can show a larger drop on the scale when stored glycogen and water release, and the pace gradually slows as your body weight gets lighter. This range is general information, not medical advice.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">
                How much weight can you lose in a month with a 500-calorie deficit?
              </h4>
              <p>
                Because 1 pound of body fat stores approximately 3,500 kcal, a consistent 500-calorie daily deficit creates a 3,500-calorie weekly deficit. That equals about 1 pound of weight loss per week, or roughly 4 pounds lost across a 4-week month.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">
                How do I figure out my percentage of weight loss?
              </h4>
              <p>
                Follow three steps in order: first, subtract your current weight from your starting weight to find total weight lost; second, divide that difference by your starting weight; third, multiply the decimal by 100. For example, going from 185 lb to 172.5 lb removes 12.5 lb, and (12.5 ÷ 185) × 100 = 6.8%.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">
                Is 5% weight loss good?
              </h4>
              <p>
                Yes. Losing 5% of your starting body weight is the first clinical milestone recognized by the CDC and the Look AHEAD study (2011, Diabetes Care), where blood pressure, blood sugar, and cholesterol improve measurably.
              </p>
            </div>
          </div>
        </section>
      </article>
    );
  }

  if (slug === 'how-to-calculate-weight-loss-percentage') {
    return (
      <article
        id="blog-article-how-to-calculate-weight-loss-percentage"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <Scale className="w-4 h-4" />
            <span>Weight Loss Percentage Formula &amp; Worked Examples</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            How to Calculate Weight Loss Percentage
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Weight loss percentage is the share of your starting weight that is gone. The formula divides weight lost by starting weight and multiplies by 100: ((Starting Weight − Current Weight) ÷ Starting Weight) × 100.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            The formula has three values. The input values are starting weight and current weight. The output value is weight loss percentage. The formula works in pounds and in kilograms, as long as both weights use the same unit.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            1. Three Steps
          </h3>
          <p>
            Firstly, subtract current weight from starting weight to find total weight lost. Secondly, divide weight lost by starting weight. Finally, multiply by 100 to state the result as a percentage, rounded to one decimal place.
          </p>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            2. Worked Examples in Pounds and Kilograms
          </h3>
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Example</th>
                  <th className="p-3">Starting Weight</th>
                  <th className="p-3">Current Weight</th>
                  <th className="p-3">Weight Lost</th>
                  <th className="p-3">Calculation</th>
                  <th className="p-3">Percentage Lost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Example 1 (Pounds)</td>
                  <td className="p-3">200 lb</td>
                  <td className="p-3">185 lb</td>
                  <td className="p-3">15 lb</td>
                  <td className="p-3 font-mono">(200 − 185) ÷ 200 × 100</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">7.5%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Example 2 (Kilograms, 8.89%)</td>
                  <td className="p-3">90 kg</td>
                  <td className="p-3">82 kg</td>
                  <td className="p-3">8 kg</td>
                  <td className="p-3 font-mono">(90 − 82) ÷ 90 × 100</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">8.89%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Example 3 (Pounds)</td>
                  <td className="p-3">200 lb</td>
                  <td className="p-3">180 lb</td>
                  <td className="p-3">20 lb</td>
                  <td className="p-3 font-mono">(200 − 180) ÷ 200 × 100</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">10.0%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Going from 200 lb to 185 lb removes 15 lb, and (15 ÷ 200) × 100 = 7.5%. Going from 90 kg to 82 kg removes 8 kg, and (8 ÷ 90) × 100 = 8.89%. Going from 200 lb to 180 lb removes 20 lb, and (20 ÷ 200) × 100 = 10%.
          </p>
          <p>
            <strong className="text-slate-900 dark:text-white">The denominator rule: always divide by starting weight, never current weight.</strong> Dividing by current weight inflates the result. Dropping from 200 lb to 180 lb is a 20 lb loss: dividing 20 by the starting weight of 200 gives the true 10.0% loss, whereas dividing 20 by the current weight of 180 gives a false 11.1%.
          </p>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            3. What the Percentage Means
          </h3>
          <p>
            A 5% loss is the first clinical milestone where blood pressure, blood sugar, and cholesterol improve measurably (Look AHEAD 2011, Diabetes Care; CDC). Check your starting weight on{' '}
            <a href="/blog/weight-loss-percentage-chart/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the weight loss percentage chart
            </a>{' '}
            or read{' '}
            <a href="/blog/5-percent-weight-loss/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              what a 5% weight loss means
            </a>
            .
          </p>
          <p>
            The{' '}
            <a href="/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              calculator
            </a>{' '}
            applies this formula to any starting weight and current weight. Past loss uses the same formula in reverse: the{' '}
            <a href="/blog/how-much-weight-have-i-lost/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              how-much-weight-have-I-lost guide
            </a>{' '}
            applies it to a start weight and a current weight. A safe monthly pace turns a target percentage into a per-month plan, which the{' '}
            <a href="/calculators/how-much-weight-can-i-lose-in-a-month/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              monthly weight-loss calculator
            </a>{' '}
            projects from any starting weight. Fat loss differs from weight loss because water and muscle also move the scale, and the{' '}
            <a href="/blog/fat-loss-vs-weight-loss/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              fat-loss guide
            </a>{' '}
            separates the two.
          </p>
        </section>
      </article>
    );
  }

  if (slug === 'healthy-weight-loss-per-month') {
    return (
      <article
        id="blog-article-healthy-weight-loss-per-month"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <TrendingDown className="w-5 h-5" />
            <span>Safe Monthly Pace Guide</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            How Much Weight Can You Lose in a Month? Healthy Pace Guide
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            A healthy monthly weight loss pace for adults is 4 to 8 pounds per month, matching the CDC guideline of 1 to 2 pounds per week. A 500 kcal daily deficit loses about 1 pound per week.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            The deficit sets the pace. One pound of fat equals approximately 3,500 kcal, so a daily deficit adds up to a weekly loss, and the weekly loss adds up to a monthly loss.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            1. Daily Deficit to Monthly Loss
          </h3>
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Daily Deficit</th>
                  <th className="p-3">Weekly Deficit</th>
                  <th className="p-3">Weekly Loss</th>
                  <th className="p-3">Monthly Loss (4 Weeks)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">500 kcal / day</td>
                  <td className="p-3">3,500 kcal / week</td>
                  <td className="p-3">~1.0 lb / week</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">~4 lb / month</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">750 kcal / day</td>
                  <td className="p-3">5,250 kcal / week</td>
                  <td className="p-3">~1.5 lb / week</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">~6 lb / month</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">1,000 kcal / day</td>
                  <td className="p-3">7,000 kcal / week</td>
                  <td className="p-3">~2.0 lb / week</td>
                  <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">~8 lb / month</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            First, the first month is often higher because glycogen depletion releases bound water. Second, the pace slows as you get lighter because a smaller body burns fewer calories. Third, a bigger starting weight loses more pounds at the same deficit.
          </p>
          <p>
            A safe monthly pace turns a target percentage into a per-month plan, which the{' '}
            <a href="/calculators/how-much-weight-can-i-lose-in-a-month/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              monthly weight-loss calculator
            </a>{' '}
            projects from any starting weight. Find your resting baseline with{' '}
            <a href="/calculators/bmr/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the BMR calculator
            </a>
            , size the gap with{' '}
            <a href="/calculators/calorie-deficit/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the calorie deficit calculator
            </a>
            , and work the percentage with{' '}
            <a href="/blog/how-to-calculate-weight-loss-percentage/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the guide to calculating weight loss percentage
            </a>
            . The{' '}
            <a href="/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              percentage calculator
            </a>{' '}
            gives the total change behind the monthly pace.
          </p>
        </section>
      </article>
    );
  }

  if (slug === 'fat-loss-vs-weight-loss') {
    return (
      <article
        id="blog-article-fat-loss-vs-weight-loss"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <Scale className="w-4 h-4" />
            <span>Body Composition &amp; Measurement Guide</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Fat Loss vs Weight Loss: Why Scale Weight and Body Fat Percentage Are Two Different Numbers
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Weight loss is a reduction in total body mass measured on a scale, whereas fat loss is a specific reduction in adipose fat tissue relative to lean mass.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            1. What Scale Weight Includes: Water, Glycogen, Muscle, and Fat
          </h3>
          <p>
            Scale weight measures the combined mass of every tissue and fluid inside your body at the moment you step on the platform. That single reading sums adipose fat tissue, skeletal muscle mass, bone mineral content, organs, extracellular and intracellular water, stored carbohydrate glycogen, and undigested food or fluid in the digestive tract.
          </p>
          <p>
            Because skeletal muscle and liver tissue store carbohydrate glycogen alongside bound water, total scale weight can drop or rise noticeably over a short period purely from carbohydrate and water shifts. Losing scale weight rapidly when starting a calorie deficit reflects glycogen and water release alongside early fat loss, not pure adipose tissue loss.
          </p>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            2. What Body Fat Percentage Measures and How a Fat Loss Percentage Calculator Works
          </h3>
          <p>
            Body fat percentage is the proportion of your total body weight that consists of adipose fat mass, calculated as (Fat Mass divided by Total Body Weight) multiplied by 100. The remaining percentage is fat-free mass (lean body mass), which includes skeletal muscle, bone, connective tissue, and body water.
          </p>
          <p>
            A fat loss percentage calculator tracks two distinct metrics depending on the inputs you record:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <h4 className="font-bold text-slate-900 dark:text-white">
                Total Weight Loss Percentage Formula
              </h4>
              <p className="font-mono text-xs text-[#02838d] dark:text-teal-300">
                ((Starting Weight - Current Weight) ÷ Starting Weight) × 100
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Measures the percentage reduction in overall scale weight from your starting weight to your current weight.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <h4 className="font-bold text-slate-900 dark:text-white">
                Fat Mass &amp; Body Fat Percentage Tracking
              </h4>
              <p className="font-mono text-xs text-[#02838d] dark:text-teal-300">
                Fat Mass = Total Weight × (Body Fat % ÷ 100)
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Separates adipose fat mass from lean body mass so you can see how much of your total weight change comes from fat tissue versus lean muscle and water.
              </p>
            </div>
          </div>
          <p>
            A worked example separates the two numbers. A person who weighs 200 lb with 25% body fat carries 50 lb of fat mass (200 × 25 ÷ 100). At 180 lb with 20% body fat, fat mass is 36 lb (180 × 20 ÷ 100). Total weight loss is 20 lb, and (20 ÷ 200) × 100 = 10%. Fat loss is 14 lb of that 20 lb, so most of the loss came from fat.
          </p>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            3. Direct Comparison: Fat Loss vs Weight Loss
          </h3>
          <p>
            Distinguishing fat loss from weight loss prevents misinterpreting plateaus when you strength train or adjust carbohydrate intake. The table below compares both numbers across composition, daily changes, and measurement tools.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Measurement Dimension</th>
                  <th className="p-3">Weight Loss (Scale Mass)</th>
                  <th className="p-3">Fat Loss (Adipose Reduction)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Tissues Included</td>
                  <td className="p-3">Adipose fat, skeletal muscle, water, glycogen, and digestive contents.</td>
                  <td className="p-3">Subcutaneous and visceral adipose fat tissue only.</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Daily Volatility</td>
                  <td className="p-3">Moves up or down noticeably from day to day due to hydration, sodium, and meal volume.</td>
                  <td className="p-3">Changes gradually over time in proportion to your sustained calorie deficit.</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Effect on Resting Metabolism</td>
                  <td className="p-3">Losing lean muscle mass lowers Basal Metabolic Rate (BMR).</td>
                  <td className="p-3">Preserving lean muscle while losing fat maintains higher resting energy expenditure.</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">Primary Verification Tool</td>
                  <td className="p-3">Calibrated digital floor scale and weight loss percentage calculator.</td>
                  <td className="p-3">Waist circumference tape, skinfold calipers, DEXA, or circumference body fat methods.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Ruler className="w-5 h-5 text-[#02838d] dark:text-teal-400 shrink-0" />
            <span>4. How to Track Both Numbers: Scale Weight, Waist Measurement, and Body Fat</span>
          </h3>
          <p>
            Tracking scale weight alone cannot tell you how much of your weight loss came from adipose fat tissue versus water or skeletal muscle. Pairing your scale weight percentage with body composition checks solves that ambiguity:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-slate-900 dark:text-white">Waist Circumference at the Navel:</strong> Visceral and abdominal subcutaneous fat shrink directly as adipose tissue is lost. If your scale weight stays flat while you start resistance training, but your waist measurement decreases, you are losing body fat while retaining muscle glycogen and lean tissue.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Circumference or Caliper Body Fat Estimates:</strong> Recording neck, waist, and hip measurements on a consistent schedule under identical morning conditions tracks the downward trend in body fat percentage alongside your total weight loss percentage.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Strength and Resistance Performance:</strong> Maintaining or increasing the weight and repetitions you lift in compound exercises confirms that skeletal muscle mass is being retained during your calorie deficit.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-xs sm:text-sm">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>5. When Each Number Matters Most and How to Keep Loss Mostly Fat</span>
          </h3>
          <p>
            Total weight loss percentage is the primary clinical benchmark in medical studies because a 5% to 10% reduction in total body weight reliably supports healthier blood pressure, blood glucose, and joint load. Body fat percentage matters most when you are strength training, approaching a healthy weight range, or working to preserve athletic performance and resting metabolic rate.
          </p>
          <p>
            To ensure that the percentage you lose on the calculator above comes predominantly from fat mass rather than lean muscle, keep your daily calorie deficit moderate and sustainable, consume adequate dietary protein at each meal, and perform regular resistance training. The{' '}
            <a href="/calculators/weight-loss/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              percentage calculator
            </a>{' '}
            measures total weight change, while fat loss isolates the fat component.
          </p>
        </section>
      </article>
    );
  }

  if (slug === 'weight-loss-percentage-chart') {
    return (
      <article
        id="blog-article-weight-loss-percentage-chart"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <Scale className="w-4 h-4" />
            <span>5% and 10% Milestones by Starting Weight</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Weight Loss Percentage Chart
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            A weight loss percentage chart maps 5% and 10% milestones to pounds lost at each starting weight. Each row comes from the same percentage calculation: ((Starting Weight − Current Weight) ÷ Starting Weight) × 100.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Starting Weight</th>
                  <th className="p-3">5% Weight Loss</th>
                  <th className="p-3">10% Weight Loss</th>
                  <th className="p-3">5% Target Weight</th>
                  <th className="p-3">10% Target Weight</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">150 lbs</td>
                  <td className="p-3">7.5 lbs</td>
                  <td className="p-3">15 lbs</td>
                  <td className="p-3">142.5 lbs</td>
                  <td className="p-3">135 lbs</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">180 lbs</td>
                  <td className="p-3">9 lbs</td>
                  <td className="p-3">18 lbs</td>
                  <td className="p-3">171 lbs</td>
                  <td className="p-3">162 lbs</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">200 lbs</td>
                  <td className="p-3">10 lbs</td>
                  <td className="p-3">20 lbs</td>
                  <td className="p-3">190 lbs</td>
                  <td className="p-3">180 lbs</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">250 lbs</td>
                  <td className="p-3">12.5 lbs</td>
                  <td className="p-3">25 lbs</td>
                  <td className="p-3">237.5 lbs</td>
                  <td className="p-3">225 lbs</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">300 lbs</td>
                  <td className="p-3">15 lbs</td>
                  <td className="p-3">30 lbs</td>
                  <td className="p-3">285 lbs</td>
                  <td className="p-3">270 lbs</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            At 200 lbs, 5% is 10 lbs (200 lbs to 190 lbs) and 10% is 20 lbs (200 lbs to 180 lbs). At 300 lbs, 5% is 15 lbs and 10% is 30 lbs. A 5% loss is the first clinical milestone where blood pressure, blood sugar, and cholesterol improve measurably (Look AHEAD 2011, Diabetes Care; CDC).
          </p>
          <p>
            Each row of the chart comes from the same percentage calculation the{' '}
            <a href="/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              calculator
            </a>{' '}
            performs. The{' '}
            <a href="/blog/weight-loss-percentage-by-starting-weight/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              range guides
            </a>{' '}
            show the percentage for common start-to-goal pairs, from 130–170 lbs up to 300–400 lbs. Work the formula step by step in{' '}
            <a href="/blog/how-to-calculate-weight-loss-percentage/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              the guide to calculating weight loss percentage
            </a>
            .
          </p>
        </section>
      </article>
    );
  }

  if (slug === 'weight-loss-percentage-at-130-to-170-lbs') {
    return (
      <article
        id="blog-article-weight-loss-percentage-at-130-to-170-lbs"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <Scale className="w-4 h-4" />
            <span>5%, 10% and 20% Milestones from 130 to 170 lbs</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Weight Loss Percentage at 130 to 170 lbs
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Weight loss percentage at 130 to 170 lbs turns pounds lost into a share of starting weight. The formula divides weight lost by starting weight and multiplies by 100: ((Starting Weight − Current Weight) ÷ Starting Weight) × 100.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Starting Weight</th>
                  <th className="p-3">5% Weight Loss</th>
                  <th className="p-3">10% Weight Loss</th>
                  <th className="p-3">20% Weight Loss</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">130 lbs</td>
                  <td className="p-3">6.5 lbs (123.5 lbs)</td>
                  <td className="p-3">13 lbs (117 lbs)</td>
                  <td className="p-3">26 lbs (104 lbs)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">150 lbs</td>
                  <td className="p-3">7.5 lbs (142.5 lbs)</td>
                  <td className="p-3">15 lbs (135 lbs)</td>
                  <td className="p-3">30 lbs (120 lbs)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">170 lbs</td>
                  <td className="p-3">8.5 lbs (161.5 lbs)</td>
                  <td className="p-3">17 lbs (153 lbs)</td>
                  <td className="p-3">34 lbs (136 lbs)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            A 4% loss from 71 kg removes 2.84 kg: 71 kg × 0.04 = 2.84 kg, leaving 68.16 kg. 71 kg equals 156.5 lbs, so the pair sits inside the 130–170 lb range.
          </p>
          <p>
            The{' '}
            <a href="/blog/weight-loss-percentage-at-170-to-230-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              170–230 lb range
            </a>{' '}
            covers the next band up, the{' '}
            <a href="/blog/weight-loss-percentage-at-230-to-300-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              230–300 lb range
            </a>{' '}
            covers heavier starts, and the{' '}
            <a href="/blog/weight-loss-percentage-at-300-to-400-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              300–400 lb range
            </a>{' '}
            covers the heaviest starts. The{' '}
            <a href="/blog/weight-loss-percentage-chart/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              weight loss percentage chart
            </a>{' '}
            maps the same milestones across all starting weights. The{' '}
            <a href="/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              weight loss percentage calculator
            </a>{' '}
            covers any pair outside the 130–170 lb range shown here.
          </p>
        </section>
      </article>
    );
  }

  if (slug === 'weight-loss-percentage-at-170-to-230-lbs') {
    return (
      <article
        id="blog-article-weight-loss-percentage-at-170-to-230-lbs"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <Scale className="w-4 h-4" />
            <span>5%, 10% and 20% Milestones from 170 to 230 lbs</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Weight Loss Percentage at 170 to 230 lbs
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Weight loss percentage at 170 to 230 lbs turns pounds lost into a share of starting weight. The formula divides weight lost by starting weight and multiplies by 100: ((Starting Weight − Current Weight) ÷ Starting Weight) × 100.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Starting Weight</th>
                  <th className="p-3">5% Weight Loss</th>
                  <th className="p-3">10% Weight Loss</th>
                  <th className="p-3">20% Weight Loss</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">170 lbs</td>
                  <td className="p-3">8.5 lbs (161.5 lbs)</td>
                  <td className="p-3">17 lbs (153 lbs)</td>
                  <td className="p-3">34 lbs (136 lbs)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">200 lbs</td>
                  <td className="p-3">10 lbs (190 lbs)</td>
                  <td className="p-3">20 lbs (180 lbs)</td>
                  <td className="p-3">40 lbs (160 lbs)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">230 lbs</td>
                  <td className="p-3">11.5 lbs (218.5 lbs)</td>
                  <td className="p-3">23 lbs (207 lbs)</td>
                  <td className="p-3">46 lbs (184 lbs)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Going from 180 lbs to 140 lbs removes 40 lbs, and (40 ÷ 180) × 100 = 22.2%. Going from 190 lbs to 140 lbs removes 50 lbs, and (50 ÷ 190) × 100 = 26.3%. Going from 210 lbs to 180 lbs removes 30 lbs, and (30 ÷ 210) × 100 = 14.3%. Going from 210 lbs to 190 lbs removes 20 lbs, and (20 ÷ 210) × 100 = 9.5%.
          </p>
          <p>
            The{' '}
            <a href="/blog/weight-loss-percentage-at-130-to-170-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              130–170 lb range
            </a>{' '}
            covers lighter starts, the{' '}
            <a href="/blog/weight-loss-percentage-at-230-to-300-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              230–300 lb range
            </a>{' '}
            covers heavier starts, and the{' '}
            <a href="/blog/weight-loss-percentage-at-300-to-400-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              300–400 lb range
            </a>{' '}
            covers the heaviest starts. The{' '}
            <a href="/blog/weight-loss-percentage-chart/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              weight loss percentage chart
            </a>{' '}
            maps the same milestones across all starting weights. The{' '}
            <a href="/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              weight loss percentage calculator
            </a>{' '}
            covers any pair outside the 170–230 lb range shown here.
          </p>
        </section>
      </article>
    );
  }

  if (slug === 'weight-loss-percentage-at-230-to-300-lbs') {
    return (
      <article
        id="blog-article-weight-loss-percentage-at-230-to-300-lbs"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <Scale className="w-4 h-4" />
            <span>5%, 10% and 20% Milestones from 230 to 300 lbs</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Weight Loss Percentage at 230 to 300 lbs
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Weight loss percentage at 230 to 300 lbs turns pounds lost into a share of starting weight. The formula divides weight lost by starting weight and multiplies by 100: ((Starting Weight − Current Weight) ÷ Starting Weight) × 100.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Starting Weight</th>
                  <th className="p-3">5% Weight Loss</th>
                  <th className="p-3">10% Weight Loss</th>
                  <th className="p-3">20% Weight Loss</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">230 lbs</td>
                  <td className="p-3">11.5 lbs (218.5 lbs)</td>
                  <td className="p-3">23 lbs (207 lbs)</td>
                  <td className="p-3">46 lbs (184 lbs)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">250 lbs</td>
                  <td className="p-3">12.5 lbs (237.5 lbs)</td>
                  <td className="p-3">25 lbs (225 lbs)</td>
                  <td className="p-3">50 lbs (200 lbs)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">300 lbs</td>
                  <td className="p-3">15 lbs (285 lbs)</td>
                  <td className="p-3">30 lbs (270 lbs)</td>
                  <td className="p-3">60 lbs (240 lbs)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Going from 280 lbs to 200 lbs removes 80 lbs, and (80 ÷ 280) × 100 = 28.6%. Going from 250 lbs to 200 lbs removes 50 lbs, and (50 ÷ 250) × 100 = 20%. Going from 270 lbs to 199 lbs removes 71 lbs, and (71 ÷ 270) × 100 = 26.3%. Going from 240 lbs to 140 lbs removes 100 lbs, and (100 ÷ 240) × 100 = 41.7%. Losing 20% of body weight from 260 lbs removes 52 lbs, leaving 208 lbs.
          </p>
          <p>
            The{' '}
            <a href="/blog/weight-loss-percentage-at-130-to-170-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              130–170 lb range
            </a>{' '}
            covers lighter starts, the{' '}
            <a href="/blog/weight-loss-percentage-at-170-to-230-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              170–230 lb range
            </a>{' '}
            covers the band below, and the{' '}
            <a href="/blog/weight-loss-percentage-at-300-to-400-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              300–400 lb range
            </a>{' '}
            covers the heaviest starts. The{' '}
            <a href="/blog/weight-loss-percentage-chart/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              weight loss percentage chart
            </a>{' '}
            maps the same milestones across all starting weights. The{' '}
            <a href="/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              weight loss percentage calculator
            </a>{' '}
            covers any pair outside the 230–300 lb range shown here.
          </p>
        </section>
      </article>
    );
  }

  if (slug === 'weight-loss-percentage-at-300-to-400-lbs') {
    return (
      <article
        id="blog-article-weight-loss-percentage-at-300-to-400-lbs"
        className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
      >
        <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
            <Scale className="w-4 h-4" />
            <span>5%, 10% and 20% Milestones from 300 to 400 lbs</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Weight Loss Percentage at 300 to 400 lbs
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Weight loss percentage at 300 to 400 lbs turns pounds lost into a share of starting weight. The formula divides weight lost by starting weight and multiplies by 100: ((Starting Weight − Current Weight) ÷ Starting Weight) × 100.
          </p>
        </header>

        <section className="space-y-3 text-xs sm:text-sm">
          <div className="overflow-x-auto pt-1">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                <tr>
                  <th className="p-3">Starting Weight</th>
                  <th className="p-3">5% Weight Loss</th>
                  <th className="p-3">10% Weight Loss</th>
                  <th className="p-3">20% Weight Loss</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">300 lbs</td>
                  <td className="p-3">15 lbs (285 lbs)</td>
                  <td className="p-3">30 lbs (270 lbs)</td>
                  <td className="p-3">60 lbs (240 lbs)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">350 lbs</td>
                  <td className="p-3">17.5 lbs (332.5 lbs)</td>
                  <td className="p-3">35 lbs (315 lbs)</td>
                  <td className="p-3">70 lbs (280 lbs)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">400 lbs</td>
                  <td className="p-3">20 lbs (380 lbs)</td>
                  <td className="p-3">40 lbs (360 lbs)</td>
                  <td className="p-3">80 lbs (320 lbs)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Going from 300 lbs to 180 lbs removes 120 lbs, and (120 ÷ 300) × 100 = 40%. Going from 340 lbs to 240 lbs removes 100 lbs, and (100 ÷ 340) × 100 = 29.4%. Going from 335 lbs to 290 lbs removes 45 lbs, and (45 ÷ 335) × 100 = 13.4%.
          </p>
          <p>
            The{' '}
            <a href="/blog/weight-loss-percentage-at-130-to-170-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              130–170 lb range
            </a>{' '}
            covers lighter starts, the{' '}
            <a href="/blog/weight-loss-percentage-at-170-to-230-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              170–230 lb range
            </a>{' '}
            covers the band below, and the{' '}
            <a href="/blog/weight-loss-percentage-at-230-to-300-lbs/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              230–300 lb range
            </a>{' '}
            covers the band just below this one. The{' '}
            <a href="/blog/weight-loss-percentage-chart/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              weight loss percentage chart
            </a>{' '}
            maps the same milestones across all starting weights. The{' '}
            <a href="/" className="text-[#02838d] dark:text-teal-400 font-bold hover:underline">
              weight loss percentage calculator
            </a>{' '}
            covers any pair outside the 300–400 lb range shown here.
          </p>
        </section>
      </article>
    );
  }

  return (
    <article
      id="blog-article-weight-tracking-guide"
      className="bg-black dark:bg-black wlp-dark-section rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed"
    >
      <header className="border-b border-slate-100 dark:border-slate-800 pb-5 space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#02838d] dark:text-teal-400">
          <Calendar className="w-4 h-4" />
          <span>Evidence-Based Measurement Protocol</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
          Weight Tracking Guide: How to Weigh Yourself Correctly and Read the Weekly Trend
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Accurate weight tracking requires weighing yourself under identical morning conditions, logging the daily reading, and comparing 7-day weekly averages rather than single-day numbers.
        </p>
      </header>

      <section className="space-y-3 text-xs sm:text-sm">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>1. Standardized Morning Weigh-In Protocol: Same Time, Same Conditions</span>
        </h3>
        <p>
          A scale reading is only comparable to previous days when you eliminate variable weight from clothing, meals, beverages, and bladder contents. Follow this standardized morning routine every time you step on the scale:
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong className="text-slate-900 dark:text-white">Weigh first thing after waking:</strong> Step on the scale immediately after waking up and using the restroom, before drinking water, coffee, or eating breakfast.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Wear minimal or identical clothing:</strong> Weigh unclothed or in lightweight sleepwear so heavy shoes, jeans, or sweaters never add artificial variance to the reading.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Place the scale on a hard, level floor:</strong> Keep your digital scale on flat tile, hardwood, or linoleum. Carpet or uneven bath mats absorb force and cause inconsistent sensor readings.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Stand centered and still:</strong> Distribute your weight evenly across both feet and wait for the digital display to lock before stepping off.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Record the number immediately:</strong> Log the reading in your weight tracker or calculator and treat it as one data point in your 7-day weekly average.
          </li>
        </ol>
      </section>

      <section className="space-y-3 text-xs sm:text-sm">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-[#02838d] dark:text-teal-400 shrink-0" />
          <span>2. Why You Must Read the 7-Day Weekly Average, Not a Single Day</span>
        </h3>
        <p>
          Comparing a single morning weight to another isolated day often hides real fat loss behind temporary water retention. Even when you maintain a consistent daily calorie deficit, a higher-sodium dinner or a higher-carbohydrate meal the night before can temporarily add noticeable water weight overnight.
        </p>
        <p>
          To calculate your 7-day weekly average, use the formula <span className="font-mono font-bold text-slate-900 dark:text-white">Sum of 7 Morning Weights / 7</span>: add all seven morning weigh-ins from Monday through Sunday and divide the total by 7. Compare your current 7-day weekly average against the previous week&apos;s 7-day weekly average. Smoothing out daily spikes reveals the true underlying rate of fat loss.
        </p>

        <div className="overflow-x-auto pt-2">
          <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
              <tr>
                <th className="p-3">Tracking Method</th>
                <th className="p-3">Calculation</th>
                <th className="p-3">Sensitivity to Overnight Water Shifts</th>
                <th className="p-3">How to Interpret the Reading</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-semibold text-slate-900 dark:text-white">Single-Day Morning Weigh-In</td>
                <td className="p-3">One isolated daily scale reading</td>
                <td className="p-3 text-amber-700 dark:text-amber-400">High sensitivity to sodium, carbohydrate glycogen water, and digestive volume</td>
                <td className="p-3">Log the number without reacting to single-day jumps or drops</td>
              </tr>
              <tr className="bg-emerald-50/70 dark:bg-emerald-950/40 font-semibold text-slate-900 dark:text-white">
                <td className="p-3">7-Day Weekly Average</td>
                <td className="p-3 font-mono">Sum of 7 Morning Weights / 7</td>
                <td className="p-3 text-emerald-700 dark:text-emerald-400">Low sensitivity because day-to-day fluid fluctuations average out across the week</td>
                <td className="p-3">Compare Week 2 average to Week 1 average to read your true weight trend</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3 text-xs sm:text-sm">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
          3. What Daily Scale Fluctuations Actually Mean
        </h3>
        <p>
          Daily weight can move up or down by a noticeable amount from day to day due to fluid balance and digestive volume rather than changes in body fat:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-900 dark:text-white">Sodium Intake and Extracellular Water:</strong> Eating a restaurant meal or processed food higher in sodium causes the kidneys to retain extra water temporarily to maintain normal blood sodium balance. That extra fluid clears naturally once you return to your normal hydration and sodium intake.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Carbohydrate Refills and Muscle Glycogen:</strong> Stored muscle glycogen binds water alongside carbohydrate. A higher-carbohydrate meal replenishes muscle glycogen stores and increases scale weight without adding body fat.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Sore Muscles After Exercise:</strong> New or intense resistance workouts create microscopic muscle fiber repair accompanied by localized fluid retention, temporarily raising scale weight while the muscle recovers.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Hormonal Cycle Shifts:</strong> Hormonal shifts prior to menstruation commonly cause temporary extracellular water retention that resolves once the cycle begins.
          </li>
        </ul>
      </section>

      <section className="space-y-3 text-xs sm:text-sm">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
          4. When to Act and Adjust Your Plan vs When to Stay the Course
        </h3>
        <p>
          Never cut calories or add extra cardio in reaction to a single high morning weigh-in or a few flat days. Compare your 7-day weekly averages across consecutive weeks to decide when to stay the course and when to act:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-900 dark:text-white">Stay the course during a short-term flat trend:</strong> If your 7-day weekly average stays briefly flat while your nutrition and activity are consistent, keep your plan steady. Temporary water retention from stress, sleep changes, muscle soreness, or hormonal cycles frequently masks ongoing fat loss.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white">Act and make a small adjustment when the trend stays flat:</strong> If your 7-day weekly average weight and waist measurement remain unchanged across several consecutive weeks, review your food logging accuracy and make a small adjustment to your daily calorie intake or daily walking activity to restart steady progress.
          </li>
        </ul>
      </section>
    </article>
  );
};
