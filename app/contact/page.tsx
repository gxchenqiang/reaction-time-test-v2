import type { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";
import {
  canonicalUrl,
  defaultOgImages,
  defaultTwitterMetadata,
  languageAlternates,
} from "@/lib/seo";

const TITLE = "Contact Reaction Time Test Online: Feedback & Support";
const DESCRIPTION =
  "Contact the Reaction Time Test Online team by email to report a test issue, ask about your results or privacy, or suggest an improvement to the site.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: canonicalUrl("en", "/contact"),
    languages: languageAlternates("/contact"),
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl("en", "/contact"),
    locale: "en_US",
    images: defaultOgImages(TITLE),
  },
  twitter: defaultTwitterMetadata(TITLE, DESCRIPTION),
};

export default function ContactPage() {
  return <ContactPageContent lang="en" />;
}
