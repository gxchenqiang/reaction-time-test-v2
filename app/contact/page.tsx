
import type { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";
import { canonicalUrl, languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Reaction Time Test Online: Feedback & Support",
  description:
    "Contact the Reaction Time Test Online team by email to report a test issue, ask about your results or privacy, or suggest an improvement to the site.",
  alternates: {
    canonical: canonicalUrl("en", "/contact"),
    languages: languageAlternates("/contact"),
  },
};

export default function ContactPage() {
  return <ContactPageContent lang="en" />;
}
