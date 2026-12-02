import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import SeoPageLinks from "./SeoPageLinks";
import { t } from "@/lib/translations";
import { canonicalUrl, organizationJsonLd } from "@/lib/seo";
import { SEO_PAGES, SeoPagePath } from "@/lib/seoPages";

export default function SeoPageShell({
  path,
  heading,
  extraGraph = [],
  children,
}: {
  path: SeoPagePath;
  heading: string;
  extraGraph?: Record<string, unknown>[];
  children: React.ReactNode;
}) {
  const page = SEO_PAGES.find((entry) => entry.path === path)!;
  const tr = t("en");
  const pageUrl = canonicalUrl("en", path);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organizationJsonLd(),
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#page`,
              url: pageUrl,
              name: page.title,
              description: page.description,
              inLanguage: "en",
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${pageUrl}#breadcrumb`,
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: tr.navHome,
                  item: canonicalUrl("en"),
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: page.label,
                  item: pageUrl,
                },
              ],
            },
            ...extraGraph,
          ],
        }}
      />
      <Header t={tr} lang="en" currentPath={path} />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 text-sm text-slate-600 dark:text-slate-400"
        >
          <Link
            href="/"
            className="text-blue-700 dark:text-amber-400 underline underline-offset-4"
          >
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span>{page.label}</span>
        </nav>
        <h1 className="mb-4 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {heading}
        </h1>
        <p className="mb-8 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
          {page.description}
        </p>
        {children}
        <SeoPageLinks currentPath={path} />
      </main>
      <Footer t={tr} lang="en" />
    </>
  );
}
