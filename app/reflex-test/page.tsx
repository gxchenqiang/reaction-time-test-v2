import Link from "next/link";
import SeoPageShell from "@/components/SeoPageShell";
import ReactionPractice from "@/components/ReactionPractice";
import { BASE_URL, canonicalUrl, englishPageMetadata } from "@/lib/seo";
import { SEO_PAGES } from "@/lib/seoPages";

export const metadata = englishPageMetadata("/reflex-test");
const pageMeta = SEO_PAGES.find((entry) => entry.path === "/reflex-test")!;
const pageUrl = canonicalUrl("en", "/reflex-test");

export default function ReflexTestPage() {
  return (
    <SeoPageShell
      path="/reflex-test"
      heading="Visual Reflex Test: React or Wait"
      extraGraph={[
        {
          "@type": "WebApplication",
          "@id": `${pageUrl}#app`,
          name: pageMeta.title,
          description: pageMeta.description,
          url: pageUrl,
          applicationCategory: "GameApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          inLanguage: "en",
          publisher: { "@id": `${BASE_URL}/#organization` },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        },
      ]}
    >
      <ReactionPractice mode="advanced" />
      <div className="mt-8 space-y-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 leading-relaxed text-slate-700 dark:text-slate-300 shadow-sm sm:p-8">
        <section><h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">How to take the reflex test</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Start the test and keep the test area focused. Wait through the neutral screen.</li>
            <li>Respond once when you see green and the word GO. Use a click, tap, Space, or Enter.</li>
            <li>When blue WAIT appears, do nothing. A correct wait lasts for the full one-second signal window.</li>
            <li>Release your key or finger between rounds. Complete all 20 rounds: 12 green signals and 8 blue signals in shuffled order.</li>
          </ol>
        </section>
        <section><h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Read accuracy before speed</h2>
          <p>A correct green response is a hit; not responding within one second is a miss. Pressing on blue is a false alarm. Pressing before a signal is an early response and consumes that round. Withholding your response on blue is a correct wait.</p>
          <p className="mt-3">The average time includes correct green hits only. If you miss every green signal, there is no hit-time average to report. Fast guesses with many mistakes do not indicate better performance. Compare both correct responses out of 20 and your correct-hit time across runs.</p>
        </section>
        <section><h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">What does an online reflex test measure?</h2>
          <p>This is a visual go/no-go response task: you must recognize a signal and decide whether to respond. It differs from a simple test in which every signal means click. The word “reflex” here describes an everyday reaction exercise; this is not a clinical examination of involuntary reflexes.</p>
          <p className="mt-3">For a simpler baseline, use the <Link href="/" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">five-round reaction speed test</Link>. Read the <Link href="/average-reaction-time" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">average reaction time guide</Link> before comparing results from different tasks.</p>
        </section>
        <section><h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Practice on a consistent setup</h2>
          <p>The exercise runs in your browser and does not require an account. These practice results are held in memory and reset when you leave or refresh. Switching away or hiding the window stops an active run. Display and input latency remain part of your measured time, so keep the same setup when comparing sessions.</p>
          <p className="mt-3">The response clock uses <a href="https://developer.mozilla.org/en-US/docs/Web/API/Performance/now" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">performance.now()</a> after the signal is committed to the page. This cannot detect the instant that your physical screen displays the signal. See <Link href="/about" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">how timing and privacy work</Link>.</p>
        </section>
      </div>
    </SeoPageShell>
  );
}
