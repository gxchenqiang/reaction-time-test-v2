import Link from "next/link";
import SeoPageShell from "@/components/SeoPageShell";
import {
  BASE_URL,
  canonicalUrl,
  englishPageMetadata,
  SITE_OG_IMAGE_URL,
} from "@/lib/seo";
import { SEO_PAGES } from "@/lib/seoPages";

export const metadata = englishPageMetadata("/average-reaction-time");
const link = "text-blue-700 underline underline-offset-4 hover:text-blue-900 dark:text-amber-400 dark:hover:text-amber-300";
const section = "mt-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm sm:p-8";
const heading = "mb-4 text-xl font-bold text-slate-900 dark:text-white";
const study = "https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2015.00131/full";
const pageMeta = SEO_PAGES.find((entry) => entry.path === "/average-reaction-time")!;
const pageUrl = canonicalUrl("en", "/average-reaction-time");

export default function AverageReactionTimePage() {
  return (
    <SeoPageShell
      path="/average-reaction-time"
      heading="Average Reaction Time: What Is Typical?"
      extraGraph={[
        {
          "@type": "Article",
          "@id": `${pageUrl}#article`,
          headline: "Average Reaction Time: What Is Typical?",
          description: pageMeta.description,
          datePublished: "2026-10-26",
          dateModified: "2026-10-26",
          image: SITE_OG_IMAGE_URL,
          mainEntityOfPage: pageUrl,
          url: pageUrl,
          inLanguage: "en",
          citation: [study],
          author: { "@id": `${BASE_URL}/#organization` },
          publisher: { "@id": `${BASE_URL}/#organization` },
        },
      ]}
    >
      <article className="leading-relaxed text-slate-700 dark:text-slate-300">
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">By Reaction Time Test Online · Updated <time dateTime="2026-10-26">October 26, 2026</time></p>
        <section className="rounded-2xl border border-blue-200/80 dark:border-amber-400/25 bg-blue-50/80 dark:bg-amber-400/10 p-6 sm:p-8">
          <h2 className={heading}>What is the average human reaction time?</h2>
          <p>One calibrated visual study of 1,469 adults aged 18–65 reported a mean of <strong>231 ms</strong>, or <strong>213 ms after correcting for hardware delay</strong>. These are study averages, not a worldwide norm or this website’s user average. <a className={link} href={study}>Source: Woods et al. (2015)</a>.</p>
          <p className="mt-4">For an online result, ask which task, device, input, and scoring method produced it. A best click, a five-round average, and a response that requires deciding whether to act answer different questions.</p>
          <Link href="/" className="mt-5 inline-flex rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 hover:bg-amber-300 transition-colors">Measure your five-round average</Link>
        </section>

        <section className={section}>
          <h2 className={heading}>Research data: compare the conditions with the number</h2>
          <p className="mb-5">The same paper reports two experiments. Keeping the samples and calibration visible makes the numbers more useful than a single unlabeled “normal” score.</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-sm">
              <caption className="p-4 text-left font-medium text-slate-800 dark:text-slate-200">Visual simple reaction time in Woods et al. (2015), Table 1 and abstract</caption>
              <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100"><tr>{["Experiment", "Sample", "Reported mean", "Context"].map((label) => <th key={label} scope="col" className="p-3">{label}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr><th scope="row" className="p-3 font-medium text-slate-900 dark:text-white">Experiment 1</th><td className="p-3">1,469 adults; 18–65 years</td><td className="p-3">231 ms measured; 213 ms hardware-corrected</td><td className="p-3">Visual target, mouse response, 120 test trials</td></tr>
                <tr><th scope="row" className="p-3 font-medium text-slate-900 dark:text-white">Experiment 2</th><td className="p-3">189 adults; 18–82 years</td><td className="p-3">238 ms measured</td><td className="p-3">Separate laboratory, 100 test trials</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm">These are means, not medians or percentile cutoffs. The corrected value is not a fixed adjustment to subtract from your browser score. <a href={study} className={link}>Read the methods and results</a>.</p>
        </section>

        <section className={section}>
          <h2 className={heading}>Typical, average, and normal reaction time</h2>
          <p>“Average” should identify a statistic, such as the arithmetic mean of all valid rounds. “Typical” is an informal description unless a source defines it; it can refer to a mean, median, or common range. “Normal” needs a defined reference group and task. None is a universal pass mark.</p>
          <p className="mt-4">On this site, your five-round average is the sum of those five response times divided by five. Your best round is the smallest value. For example, 220, 240, 230, 260, and 250 ms give a 240 ms average and a 220 ms best. Both describe that session; neither establishes your rank among all people.</p>
        </section>

        <section className={section}>
          <h2 className={heading}>Is 200, 250, or 300 ms a good reaction time?</h2>
          <p>Use each number as a measurement of one task on one setup. A repeatable 200 ms average and a single 200 ms best attempt are different results. A 300 ms phone result cannot be fairly ranked against a 250 ms desktop result without accounting for the changed conditions.</p>
          <p className="mt-4">First compare your own full-session averages with the same device and input. If you want to compare with a study, check its task and calibration before treating the difference as a difference in ability. See <Link className={link} href="/blog/what-is-reaction-time">how to interpret a good reaction time</Link>.</p>
        </section>

        <section className={section}>
          <h2 className={heading}>How do age and sex affect the average?</h2>
          <p>Woods et al. observed slower responses with age in their adult samples. Experiment 1 did not find an effect of sex on simple reaction time. These results concern that protocol; they do not create an individual age or sex target. <a href={study} className={link}>Study findings</a>.</p>
          <p className="mt-4">This site does not collect a representative age-norm dataset. It therefore does not assign an age percentile or publish an age-by-age score chart. For the limits of those comparisons, read the <Link className={link} href="/blog/reaction-time-by-age">reaction time by age guide</Link>.</p>
        </section>

        <section className={section}>
          <h2 className={heading}>Gamers, athletes, and different response tasks</h2>
          <p>A click after a color change, choosing a target in a game, and moving to intercept a ball use different cues and responses. A professional’s number from one of these tasks is not an appropriate benchmark for another. An occupation label alone does not make measurements comparable.</p>
          <p className="mt-4">There is no verified professional-gamer or athlete average in this site’s results. Use the <Link className={link} href="/blog/gamers-vs-athletes-reaction-time">gamer and athlete comparison guide</Link> to check what a reported number actually measures. For a task that includes withholding a response, try the <Link className={link} href="/reflex-test">visual go/no-go reflex test</Link>; its hit times should be read alongside accuracy.</p>
        </section>

        <section className={section}>
          <h2 className={heading}>Make your next comparison useful</h2>
          <ol className="list-decimal space-y-3 pl-5">
            <li>Use the same device, browser, and response method. Start a separate baseline if you change them.</li>
            <li>Take a practice session, then complete the same planned number of rounds each time.</li>
            <li>Record full-session averages and false starts. Avoid choosing only a lucky fastest attempt.</li>
            <li>Repeat on another day under similar conditions before interpreting a small change.</li>
          </ol>
          <p className="mt-4">A browser clock measures software events. Screen refresh, display processing, and input delay remain part of the setup. See our <Link className={link} href="/about">timing method</Link> and <Link className={link} href="/blog/how-to-improve-reaction-time">repeatable practice routine</Link>.</p>
        </section>
      </article>
    </SeoPageShell>
  );
}
