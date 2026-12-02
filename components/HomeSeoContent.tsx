import Link from "next/link";
import { Lang, getLangPath } from "@/lib/i18n";
import { getPostBySlug } from "@/lib/blogPosts";
import { Translations } from "@/lib/translations";

interface HomeSeoContentProps {
  t: Translations;
  lang: Lang;
}

const SCORE_CATEGORIES = [
  {
    key: "lightning",
    range: "<150",
    bar: "bg-purple-500",
    color:
      "bg-purple-50/90 text-purple-900 border-purple-200 dark:bg-purple-950/35 dark:text-purple-200 dark:border-purple-800/70",
    dot: "bg-purple-500",
  },
  {
    key: "fast",
    range: "150–200",
    bar: "bg-emerald-500",
    color:
      "bg-emerald-50/90 text-emerald-900 border-emerald-200 dark:bg-emerald-950/35 dark:text-emerald-200 dark:border-emerald-800/70",
    dot: "bg-emerald-500",
  },
  {
    key: "average",
    range: "200–300",
    bar: "bg-blue-500",
    color:
      "bg-blue-50/90 text-blue-900 border-blue-200 dark:bg-blue-950/35 dark:text-blue-200 dark:border-blue-800/70",
    dot: "bg-blue-500",
  },
  {
    key: "slow",
    range: "300–400",
    bar: "bg-amber-400",
    color:
      "bg-amber-50/90 text-amber-900 border-amber-200 dark:bg-amber-950/35 dark:text-amber-200 dark:border-amber-800/70",
    dot: "bg-amber-500",
  },
  {
    key: "verySlow",
    range: "400+",
    bar: "bg-rose-500",
    color:
      "bg-rose-50/90 text-rose-900 border-rose-200 dark:bg-rose-950/35 dark:text-rose-200 dark:border-rose-800/70",
    dot: "bg-rose-500",
  },
] as const;

const RESOURCE_LINK_CLASS =
  "text-blue-700 dark:text-amber-400 underline underline-offset-4 hover:text-blue-900 dark:hover:text-amber-300";

function RelatedGuides({
  lang,
  slugs,
  label,
}: {
  lang: Lang;
  slugs: string[];
  label: string;
}) {
  return (
    <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-sm">
      <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
        {label}
      </p>
      <ul className="space-y-2">
        {slugs.map((slug) => {
          const post = getPostBySlug(slug, lang);
          if (!post) return null;
          return (
            <li key={slug}>
              <Link
                href={getLangPath(lang, `/blog/${slug}`)}
                className={RESOURCE_LINK_CLASS}
              >
                {post.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FaqItem({
  faq,
  lang,
}: {
  faq: Translations["faqs"][number];
  lang: Lang;
}) {
  const guide = faq.guideSlug ? getPostBySlug(faq.guideSlug, lang) : undefined;
  return (
    <details className="group border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/40 dark:bg-slate-900/40">
      <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors">
        <span>{faq.q}</span>
        <svg
          aria-hidden="true"
          className="w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="px-5 pb-4 text-slate-600 dark:text-slate-300 leading-relaxed text-sm border-t border-slate-200/70 dark:border-slate-800 pt-3">
        <p>{faq.a}</p>
        {guide && (
          <p className="mt-3">
            <Link
              href={getLangPath(lang, `/blog/${guide.slug}`)}
              className={RESOURCE_LINK_CLASS}
            >
              {guide.title}
            </Link>
          </p>
        )}
      </div>
    </details>
  );
}

export default function HomeSeoContent({ t, lang }: HomeSeoContentProps) {
  const catLabels: Record<string, string> = {
    lightning: t.catLightning,
    fast: t.catFast,
    average: t.catAverage,
    slow: t.catSlow,
    verySlow: t.catVerySlow,
  };
  const catDescs: Record<string, string> = {
    lightning: t.catLightningDesc,
    fast: t.catFastDesc,
    average: t.catAverageDesc,
    slow: t.catSlowDesc,
    verySlow: t.catVerySlowDesc,
  };

  return (
    <div className="space-y-8 mt-8">
      {/* Section 1: How to take the test */}
      <section
        id="how-to"
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8 scroll-mt-20"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          {t.howToTitle}
        </h2>
        <ol className="space-y-4">
          {t.howToSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 dark:bg-amber-400/15 dark:border dark:border-amber-400/35 text-white dark:text-amber-300 text-sm font-bold flex items-center justify-center tabular-nums">
                {i + 1}
              </span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 2: Score meanings */}
      <section
        id="scores"
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8 scroll-mt-20"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          {t.scoresTitle}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
          {t.scoresDesc}
        </p>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
          {t.scoresExample}
        </p>
        <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
          {t.sourcesLabel}:{" "}
          <a
            href="https://pubmed.ncbi.nlm.nih.gov/25859198/"
            className={RESOURCE_LINK_CLASS}
          >
            Woods et al. (2015)
          </a>
        </p>

        {/* Horizontal millisecond spectrum scale */}
        <div className="mb-6" aria-hidden="true">
          <div className="grid grid-cols-5 gap-1.5 h-2.5 rounded-full overflow-hidden">
            {SCORE_CATEGORIES.map(({ key, bar }) => (
              <div key={key} className={bar} />
            ))}
          </div>
          <div className="grid grid-cols-5 gap-1.5 mt-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 text-center tabular-nums">
            {SCORE_CATEGORIES.map(({ key, range }) => (
              <span key={key}>
                {range} {t.ms}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {SCORE_CATEGORIES.map(({ key, color, dot }) => (
            <div
              key={key}
              className={`flex items-center gap-4 rounded-xl border px-4 py-3 ${color}`}
            >
              <div className={`w-3 h-3 rounded-full flex-shrink-0 ${dot}`} />
              <div className="flex-1 min-w-0">
                <span className="font-semibold">{catLabels[key]}</span>
                <span className="text-sm block mt-1 opacity-90">
                  {catDescs[key]}
                </span>
              </div>
            </div>
          ))}
        </div>
        <RelatedGuides
          lang={lang}
          slugs={["what-is-reaction-time", "reaction-time-by-age"]}
          label={t.relatedGuidesLabel}
        />
      </section>

      {/* Section 3: Who benefits */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          {t.whoTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {t.whoItems.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 rounded-xl p-4"
            >
              <span
                aria-hidden="true"
                className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center text-xl flex-shrink-0 shadow-xs"
              >
                {item.icon}
              </span>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white mb-1">
                  {item.title}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Long-tail use cases */}
      <section className="bg-slate-900 dark:bg-slate-900/90 text-white border border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white mb-3">
          {t.longTailTitle}
        </h2>
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          {t.longTailIntro}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {t.longTailItems.map((item, i) => (
            <div
              key={i}
              className="border border-slate-800 bg-slate-950/60 rounded-xl p-4"
            >
              <p className="font-semibold text-amber-300 mb-1">{item.title}</p>
              <p className="text-slate-300 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Accuracy and benchmarking */}
      <section
        id="accuracy"
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8 scroll-mt-20"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          {t.accuracyTitle}
        </h2>
        <ul className="space-y-3">
          {t.accuracyItems.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-amber-400" />
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {item}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
          <p className="mb-2 font-medium text-slate-700 dark:text-slate-300">
            {t.sourcesLabel}
          </p>
          <ul className="space-y-2">
            <li>
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/API/Performance/now"
                className={RESOURCE_LINK_CLASS}
              >
                MDN: performance.now()
              </a>
            </li>
            <li>
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame"
                className={RESOURCE_LINK_CLASS}
              >
                MDN: requestAnimationFrame()
              </a>
            </li>
          </ul>
          <p className="mt-3">
            <Link
              href={getLangPath(lang, "/about")}
              className={RESOURCE_LINK_CLASS}
            >
              {t.aboutTitle}
            </Link>
          </p>
        </div>
      </section>

      {/* Section 6: Tips */}
      <section
        id="practice"
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8 scroll-mt-20"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          {t.tipsTitle}
        </h2>
        <ul className="space-y-3">
          {t.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-400/15 text-amber-700 dark:text-amber-400 flex items-center justify-center mt-0.5"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {tip}
              </p>
            </li>
          ))}
        </ul>
        <RelatedGuides
          lang={lang}
          slugs={["how-to-improve-reaction-time"]}
          label={t.relatedGuidesLabel}
        />
      </section>

      {/* Section 7: FAQ */}
      <section
        id="faq"
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          {t.faqTitle}
        </h2>
        <div className="space-y-2.5">
          {t.faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} lang={lang} />
          ))}
        </div>
      </section>
    </div>
  );
}
