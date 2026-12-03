import type { Metadata } from "next";
import { Lang, LANG_HREFLANG } from "../i18n";
import {
  canonicalUrl,
  defaultOgImages,
  defaultTwitterMetadata,
  languageAlternates,
} from "../seo";
import { getToolData } from "./registry";
import { ToolSlug } from "./types";

export function toolMetadata(lang: Lang, slug: ToolSlug): Metadata {
  const data = getToolData(lang, slug);
  const url = canonicalUrl(lang, slug);
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: url,
      languages: languageAlternates(slug),
    },
    openGraph: {
      type: "website",
      title: data.metaTitle,
      description: data.metaDescription,
      url,
      locale: LANG_HREFLANG[lang].replace("-", "_"),
      images: defaultOgImages(data.metaTitle),
    },
    twitter: defaultTwitterMetadata(data.metaTitle, data.metaDescription),
  };
}
