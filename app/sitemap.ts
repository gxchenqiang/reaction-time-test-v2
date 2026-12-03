import { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { SUPPORTED_LANGS, Lang } from "@/lib/i18n";
import { canonicalUrl, languageAlternates } from "@/lib/seo";
import { SEO_PAGES } from "@/lib/seoPages";

export const dynamic = "force-static";

const SITE_LAST_MODIFIED = new Date("2026-09-22T00:00:00.000Z");
const HOME_LAST_MODIFIED = new Date("2026-09-29T00:00:00.000Z");
const SEO_LAST_MODIFIED = new Date("2026-10-26T00:00:00.000Z");
const NEW_MODES_LAST_MODIFIED = new Date("2026-12-03T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedPages = [
    "",
    "/f1-reaction-time-test",
    "/audio-reaction-time-test",
    "/choice-reaction-time-test",
    "/blog",
    "/about",
    "/contact",
    "/challenge",
  ];
  const newModePages = new Set([
    "/f1-reaction-time-test",
    "/audio-reaction-time-test",
    "/choice-reaction-time-test",
  ]);

  const urls: MetadataRoute.Sitemap = [];

  for (const page of localizedPages) {
    for (const lang of SUPPORTED_LANGS) {
      urls.push({
        url: canonicalUrl(lang as Lang, page),
        lastModified: newModePages.has(page)
          ? NEW_MODES_LAST_MODIFIED
          : page === ""
            ? NEW_MODES_LAST_MODIFIED
            : (lang === "en" && ["/about", "/contact"].includes(page) ? SEO_LAST_MODIFIED : SITE_LAST_MODIFIED),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1.0 : newModePages.has(page) ? 0.85 : 0.7,
        alternates: {
          languages: languageAlternates(page),
        },
      });
    }
  }

  for (const post of BLOG_POSTS) {
    for (const lang of SUPPORTED_LANGS) {
      const path = `/blog/${post.slug}`;
      urls.push({
        url: canonicalUrl(lang as Lang, path),
        lastModified: new Date(`${post.updatedDate ?? post.date}T00:00:00.000Z`),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: languageAlternates(path),
        },
      });
    }
  }

  for (const page of SEO_PAGES) {
    urls.push({
      url: canonicalUrl("en", page.path),
      lastModified: SEO_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return urls;
}
