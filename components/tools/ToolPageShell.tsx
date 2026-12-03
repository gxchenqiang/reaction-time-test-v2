import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ModeDock from "@/components/ModeDock";
import GuideLinks from "@/components/GuideLinks";
import AdBanner from "@/components/AdBanner";
import { Lang, getLangPath } from "@/lib/i18n";
import { t as getT } from "@/lib/translations";
import {
  BASE_URL,
  canonicalUrl,
  inLanguage,
  organizationJsonLd,
} from "@/lib/seo";
import { getToolData, modeBundle } from "@/lib/modes/registry";
import { ToolSlug } from "@/lib/modes/types";

export default function ToolPageShell({
  lang,
  slug,
  children,
}: {
  lang: Lang;
  slug: ToolSlug;
  children: React.ReactNode;
}) {
  const tr = getT(lang);
  const data = getToolData(lang, slug);
  const bundle = modeBundle(lang);
  const pageUrl = canonicalUrl(lang, slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#app`,
        name: data.metaTitle,
        description: data.metaDescription,
        url: pageUrl,
        applicationCategory: "GameApplication",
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
        mainEntity: data.faqs.map((faq) => ({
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
      <Header t={tr} lang={lang} currentPath={slug} />

      <main className="relative mx-auto max-w-4xl px-4 py-7 sm:px-6 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-12 h-64 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.10),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.14),transparent_70%)]"
        />

        <AdBanner slot="top" className="mb-6" />

        <div className="mb-6 text-center">
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {data.h1}
          </h1>
          <p className="mt-3 mx-auto max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {data.lead}
          </p>
        </div>

        <ModeDock lang={lang} activePath={slug} className="mb-6" />

        {children}

        {/* SEO Content Card */}
        <article className="mt-10 space-y-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {data.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="border-t border-slate-100 dark:border-slate-800 pt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
              {tr.sourcesLabel}
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-sm">
              {data.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 dark:text-emerald-400 underline underline-offset-4 break-words hover:text-blue-900 dark:hover:text-emerald-300"
                  >
                    {src.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              <Link
                href={getLangPath(lang, "")}
                className="font-semibold text-blue-700 dark:text-emerald-400 underline underline-offset-4"
              >
                {bundle.ui.homeLinkLabel}
              </Link>
            </p>
          </section>
        </article>

        {/* Visible FAQ matching FAQPage JSON-LD verbatim */}
        <section
          aria-labelledby="tool-faq-heading"
          className="mt-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
        >
          <h2
            id="tool-faq-heading"
            className="mb-5 text-xl font-bold text-slate-900 dark:text-white"
          >
            {tr.faqTitle}
          </h2>
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {data.faqs.map((faq) => (
              <details key={faq.q} className="group py-4 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white">
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-slate-400 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-8">
          <GuideLinks lang={lang} />
        </div>

        <AdBanner slot="bottom" className="mt-8" />
      </main>

      <Footer t={tr} lang={lang} currentPath={slug} />
    </>
  );
}
