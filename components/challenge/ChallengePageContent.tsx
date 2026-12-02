import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ChallengeApp from "./ChallengeApp";
import { Lang, getLangPath, LANG_HREFLANG } from "@/lib/i18n";
import { t } from "@/lib/translations";
import { challengeStrings } from "@/lib/challenge/strings";
import {
  BASE_URL,
  canonicalUrl,
  defaultOgImages,
  defaultTwitterMetadata,
  inLanguage,
  languageAlternates,
  organizationJsonLd,
} from "@/lib/seo";

export function challengeMetadata(lang: Lang): Metadata {
  const c = challengeStrings(lang);
  return {
    title: c.pageTitle,
    description: c.description,
    alternates: {
      canonical: canonicalUrl(lang, "/challenge"),
      languages: languageAlternates("/challenge"),
    },
    openGraph: {
      title: c.pageTitle,
      description: c.description,
      url: canonicalUrl(lang, "/challenge"),
      locale: LANG_HREFLANG[lang].replace("-", "_"),
      images: defaultOgImages(c.pageTitle),
      type: "website",
    },
    twitter: defaultTwitterMetadata(c.pageTitle, c.description),
  };
}
export default function ChallengePageContent({ lang }: { lang: Lang }) {
  const tr = t(lang);
  const c = challengeStrings(lang);
  const pageUrl = canonicalUrl(lang, "/challenge");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#challenge-app`,
        name: c.pageTitle,
        description: c.description,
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
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: tr.navHome,
            item: canonicalUrl(lang),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: c.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header t={tr} lang={lang} currentPath="/challenge" />
      <main className="max-w-2xl mx-auto px-4 py-5 sm:py-8">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
          {c.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
          {c.description}
        </p>
        <ChallengeApp key={lang} lang={lang} />
        <section className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400">
          <h2 className="font-bold text-slate-900 dark:text-white">{c.rules}</h2>
          <p>{c.classicDetail}</p>
          <p>{c.advancedDetail}</p>
          <p>{c.latency}</p>
          <p>{c.privacy}</p>
          <Link
            href={getLangPath(lang)}
            className="inline-block underline underline-offset-4 text-blue-700 dark:text-amber-400 hover:text-blue-900 dark:hover:text-amber-300"
          >
            {c.back}
          </Link>
        </section>
      </main>
      <Footer t={t(lang)} lang={lang} challenge />
    </>
  );
}
