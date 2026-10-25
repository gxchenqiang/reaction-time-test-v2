
import type { Metadata } from "next";
import AboutPageContent from "@/components/AboutPageContent";
import { canonicalUrl, languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Our Reaction Time Test: Timing, Data & Privacy",
  description:
    "Learn how our reaction time test measures responses, how device latency affects scores, and how local history, friend challenges, and privacy work.",
  alternates: {
    canonical: canonicalUrl("en", "/about"),
    languages: languageAlternates("/about"),
  },
};

export default function AboutPage() {
  return <AboutPageContent lang="en" />;
}
