import Link from "next/link";
import SeoPageShell from "@/components/SeoPageShell";
import ReactionPractice from "@/components/ReactionPractice";
import { BASE_URL, canonicalUrl, englishPageMetadata } from "@/lib/seo";
import { SEO_PAGES } from "@/lib/seoPages";

export const metadata = englishPageMetadata("/reaction-time-game");
const pageMeta = SEO_PAGES.find((entry) => entry.path === "/reaction-time-game")!;
const pageUrl = canonicalUrl("en", "/reaction-time-game");

export default function ReactionTimeGamePage() {
  return (
    <SeoPageShell
      path="/reaction-time-game"
      heading="Reaction Time Game: Beat Your Best Average"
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
      <ReactionPractice mode="classic" />
      <div className="mt-8 space-y-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 leading-relaxed text-slate-700 dark:text-slate-300 shadow-sm sm:p-8">
        <section><h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">How to play the five-round game</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Start a run. Wait for the green GO signal instead of predicting the delay.</li>
            <li>Click, tap, or press Space / Enter while the test area is focused. A primary mouse press or touch is measured at press-down.</li>
            <li>Release after every response. The next round begins automatically after feedback, with a fresh random wait of 1.2–3 seconds.</li>
            <li>Finish five rounds to earn a run average. A false start or an unanswered signal after five seconds ends the run.</li>
          </ol>
        </section>
        <section><h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Beat a whole run, not a lucky click</h2>
          <p>The game shows each round, your five-round average, your fastest round, and the lowest completed-run average from this visit. Try to lower that average with consistent responses. Incomplete and invalid runs cannot become your session best.</p>
          <p className="mt-3">There is no global leaderboard or population rank. Your session best stays in memory only and resets when you reopen or refresh this game. For saved local history and manually paced rounds, use the <Link href="/" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">main reaction speed test</Link>.</p>
        </section>
        <section><h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Use it as a reaction time trainer</h2>
          <p>Use a short practice run to get comfortable, then compare a planned number of completed runs on the same setup. Take breaks when attention drifts. Repeating until one click looks impressive makes progress harder to judge; keep the full-run averages instead.</p>
          <p className="mt-3">For a different challenge, the <Link href="/reflex-test" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">go/no-go reflex test</Link> adds blue signals that require holding back. For a head-to-head comparison, open <Link href="/challenge" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">friend challenges</Link> and create an invitation after completing a run there. Practice-game results are separate from challenge scores.</p>
        </section>
        <section><h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">What your score can tell you</h2>
          <p>The score describes visual responding on your current device. It includes screen and input latency and does not isolate biological reaction speed or predict a gaming rank. Changing tabs or losing window focus stops a run so background delays cannot count as a valid result.</p>
          <p className="mt-3">See <Link href="/average-reaction-time" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">typical reaction time and study averages</Link> for measurement context, or follow the <Link href="/blog/how-to-improve-reaction-time" className="text-blue-700 dark:text-amber-400 underline underline-offset-4">repeatable practice routine</Link> to keep comparisons consistent.</p>
        </section>
      </div>
    </SeoPageShell>
  );
}
