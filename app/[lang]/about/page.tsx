import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLang, LANG_HREFLANG, SUPPORTED_LANGS, Lang } from "@/lib/i18n";
import {
  canonicalUrl,
  defaultOgImages,
  defaultTwitterMetadata,
  languageAlternates,
} from "@/lib/seo";
import { t as getT } from "@/lib/translations";
import AboutPageContent from "@/components/AboutPageContent";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return SUPPORTED_LANGS.filter((l) => l !== "en").map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: langParam } = await params;
  if (!isValidLang(langParam) || langParam === "en") return {};
  const lang = langParam as Lang;
  const tr = getT(lang);
  return {
    title: tr.aboutTitle,
    description: tr.aboutDescription,
    alternates: {
      canonical: canonicalUrl(lang, "/about"),
      languages: languageAlternates("/about"),
    },
    openGraph: {
      type: "website",
      title: tr.aboutTitle,
      description: tr.aboutDescription,
      url: canonicalUrl(lang, "/about"),
      locale: LANG_HREFLANG[lang].replace("-", "_"),
      images: defaultOgImages(tr.aboutTitle),
    },
    twitter: defaultTwitterMetadata(tr.aboutTitle, tr.aboutDescription),
  };
}

export default async function LangAboutPage({ params }: Props) {
  const { lang: langParam } = await params;
  if (!isValidLang(langParam) || langParam === "en") notFound();
  return <AboutPageContent lang={langParam as Lang} />;
}
