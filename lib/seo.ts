import {
  DEFAULT_LANG,
  LANG_HREFLANG,
  Lang,
  SUPPORTED_LANGS,
  getLangPath,
} from "./i18n";
import type { Metadata } from "next";
import { SEO_PAGES, SeoPagePath } from "./seoPages";

export const BASE_URL = "https://reactiontimetestonline.com";
export const SITE_NAME = "Reaction Time Test Online";
export const SITE_LOGO_URL = `${BASE_URL}/logo.png`;
export const SITE_OG_IMAGE_URL = `${BASE_URL}/og-image.png`;

export function absoluteUrl(path: string): string {
  return `${BASE_URL}${path}`;
}

export function canonicalUrl(lang: Lang, path: string = ""): string {
  return absoluteUrl(getLangPath(lang, path));
}

export function languageAlternates(path: string = ""): Record<string, string> {
  return {
    ...Object.fromEntries(
      SUPPORTED_LANGS.map((lang) => [
        LANG_HREFLANG[lang],
        canonicalUrl(lang, path),
      ])
    ),
    "x-default": canonicalUrl(DEFAULT_LANG, path),
  };
}

export function inLanguage(lang: Lang): string {
  return LANG_HREFLANG[lang];
}

export function defaultOgImages(alt: string = SITE_NAME) {
  return [
    {
      url: SITE_OG_IMAGE_URL,
      width: 1200,
      height: 630,
      alt,
    },
  ];
}

export function defaultTwitterMetadata(title: string, description: string) {
  return {
    card: "summary_large_image" as const,
    title,
    description,
    images: [SITE_OG_IMAGE_URL],
  };
}

export function englishPageMetadata(path: SeoPagePath): Metadata {
  const page = SEO_PAGES.find((entry) => entry.path === path)!;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: canonicalUrl("en", path) },
    openGraph: {
      type: "website",
      title: page.title,
      description: page.description,
      url: canonicalUrl("en", path),
      locale: "en_US",
      images: defaultOgImages(page.title),
    },
    twitter: defaultTwitterMetadata(page.title, page.description),
  };
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: SITE_NAME,
    url: BASE_URL,
    logo: SITE_LOGO_URL,
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: SITE_NAME,
    url: BASE_URL,
    inLanguage: SUPPORTED_LANGS.map((lang) => LANG_HREFLANG[lang]),
  };
}
