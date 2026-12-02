import type { Metadata } from "next";
import AboutPageContent from "@/components/AboutPageContent";
import {
  canonicalUrl,
  defaultOgImages,
  defaultTwitterMetadata,
  languageAlternates,
} from "@/lib/seo";

const TITLE = "About Our Reaction Time Test: Timing, Data & Privacy";
const DESCRIPTION =
  "Learn how our reaction time test measures responses, how device latency affects scores, and how local history, friend challenges, and privacy work.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: canonicalUrl("en", "/about"),
    languages: languageAlternates("/about"),
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl("en", "/about"),
    locale: "en_US",
    images: defaultOgImages(TITLE),
  },
  twitter: defaultTwitterMetadata(TITLE, DESCRIPTION),
};

export default function AboutPage() {
  return <AboutPageContent lang="en" />;
}
