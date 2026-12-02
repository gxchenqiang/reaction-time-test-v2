import type { Metadata } from "next";
import BlogPageContent from "@/components/BlogPageContent";
import {
  canonicalUrl,
  defaultOgImages,
  defaultTwitterMetadata,
  languageAlternates,
} from "@/lib/seo";

const TITLE = "Reaction Time Blog – Tips, Science & Research";
const DESCRIPTION =
  "Explore articles about reaction time, reflexes, and how to improve your response speed. Science-backed insights for gamers, athletes, and curious minds.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: canonicalUrl("en", "/blog"),
    languages: languageAlternates("/blog"),
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl("en", "/blog"),
    locale: "en_US",
    images: defaultOgImages(TITLE),
  },
  twitter: defaultTwitterMetadata(TITLE, DESCRIPTION),
};

export default function BlogPage() {
  return <BlogPageContent lang="en" />;
}
