import Link from "next/link";
import { challengeStrings } from "@/lib/challenge/strings";
import { Lang, getLangPath } from "@/lib/i18n";
import { t as getT } from "@/lib/translations";
import { ADS_ENABLED } from "@/lib/config";
import { TOOL_SLUGS, modeBundle } from "@/lib/modes/registry";
import {
  BASE_URL,
  canonicalUrl,
  inLanguage,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import Header from "./Header";
import Footer from "./Footer";
import ModeDock from "./ModeDock";
import ReactionTest from "./ReactionTest";
import FunFacts from "./FunFacts";
import AdBanner from "./AdBanner";
import HomeSeoContent from "./HomeSeoContent";
import JsonLd from "./JsonLd";
import SeoPageLinks from "./SeoPageLinks";

interface HomePageContentProps {
  lang: Lang;
}

export default function HomePageContent({ lang }: HomePageContentProps) {
  const tr = getT(lang);
  const bundle = modeBundle(lang);
  const pageUrl = canonicalUrl(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      websiteJsonLd(),
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#reaction-time-test`,
        name: tr.siteTitle,
        description: tr.siteDescription,
        url: pageUrl,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        inLanguage: inLanguage(lang),
        publisher: {
          "@id": `${BASE_URL}/#organization`,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: inLanguage(lang),
        mainEntity: tr.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header t={tr} lang={lang} currentPath="" />

      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-12 h-72 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.10),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.14),transparent_70%)]"
        />

        {/* Top ad banner */}
        <AdBanner slot="top" className="mb-8" />

        <div className={ADS_ENABLED ? "flex gap-8" : ""}>
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Hero title */}
            <div className="text-center mb-6">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white mb-3">
                {tr.siteTitle}
              </h1>
              <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
                {tr.siteDescription}
              </p>
            </div>

            <div className="max-w-3xl mx-auto mb-5">
              <ModeDock lang={lang} activePath="" />
            </div>

            {/* Test component */}
            <ReactionTest t={tr} lang={lang} modeUi={bundle.ui} />

            <div className="max-w-2xl mx-auto mt-5 flex flex-wrap justify-center gap-3 text-sm">
              <Link href={getLangPath(lang, "/challenge")} className="challenge-primary">
                {challengeStrings(lang).challengeFriend}
              </Link>
              <Link
                href={getLangPath(lang, "/challenge?mode=advanced")}
                className="challenge-secondary"
              >
                {challengeStrings(lang).tryAdvanced}
              </Link>
            </div>

            {/* Localized discovery cards for new modes across all 7 languages */}
            <section
              aria-labelledby="more-reaction-modes"
              className="mt-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
            >
              <h2
                id="more-reaction-modes"
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                {bundle.ui.discoverTitle}
              </h2>
              <p className="mt-1.5 mb-5 text-sm text-slate-600 dark:text-slate-400">
                {bundle.ui.discoverSubtitle}
              </p>
              <ul className="grid gap-4 sm:grid-cols-3">
                {TOOL_SLUGS.map((slug) => {
                  const tool = bundle.tools[slug];
                  return (
                    <li key={slug}>
                      <Link
                        href={getLangPath(lang, slug)}
                        className="group block h-full rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 hover:border-emerald-400/70 dark:hover:border-emerald-500/60 hover:bg-white dark:hover:bg-slate-800/80 transition-all"
                      >
                        <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700 dark:text-emerald-400 group-hover:underline underline-offset-4">
                          <span>{tool.navLabel}</span>
                          <svg
                            aria-hidden="true"
                            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {tool.shortSummary}
                        </p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>

            {lang === "en" && <SeoPageLinks />}

            <div className="mt-8">
              <FunFacts t={tr} />
            </div>

            {/* Bottom ad */}
            <AdBanner slot="bottom" className="mt-8" />

            {/* About the test - SEO content */}
            <section className="mt-12 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                {tr.aboutTestTitle}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {tr.aboutTestDesc}
              </p>
            </section>

            {/* Extended SEO content sections */}
            <HomeSeoContent t={tr} lang={lang} />
          </div>

          {/* Sidebar ad - desktop only, only rendered when ads are enabled */}
          {ADS_ENABLED && (
            <aside className="hidden lg:block w-44 flex-shrink-0">
              <div className="sticky top-24">
                <AdBanner slot="sidebar" />
              </div>
            </aside>
          )}
        </div>
      </main>

      <Footer t={tr} lang={lang} />
    </>
  );
}
