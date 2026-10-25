import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import SeoPageLinks from "./SeoPageLinks";
import { t } from "@/lib/translations";
import { canonicalUrl, organizationJsonLd } from "@/lib/seo";
import { SEO_PAGES, SeoPagePath } from "@/lib/seoPages";

export default function SeoPageShell({ path, heading, children }: {
  path: SeoPagePath;
  heading: string;
  children: React.ReactNode;
}) {
  const page = SEO_PAGES.find((entry) => entry.path === path)!;
  const tr = t("en");
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [organizationJsonLd(), {
          "@type": "WebPage",
          "@id": `${canonicalUrl("en", path)}#page`,
          url: canonicalUrl("en", path),
          name: page.title,
          description: page.description,
          inLanguage: "en",
        }],
      }} />
      <Header t={tr} lang="en" currentPath={path} />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600">
          <Link href="/" className="text-blue-700 underline underline-offset-4">Home</Link>
          <span aria-hidden="true" className="mx-2">/</span><span>{page.label}</span>
        </nav>
        <h1 className="mb-4 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">{heading}</h1>
        <p className="mb-8 max-w-2xl leading-relaxed text-gray-600">{page.description}</p>
        {children}
        <SeoPageLinks currentPath={path} />
      </main>
      <Footer t={tr} lang="en" />
    </>
  );
}
