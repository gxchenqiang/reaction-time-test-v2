import Link from "next/link";
import { Lang, getLangPath } from "@/lib/i18n";
import {
  BASE_URL,
  canonicalUrl,
  inLanguage,
  organizationJsonLd,
  SITE_NAME,
  SITE_OG_IMAGE_URL,
} from "@/lib/seo";
import { t as getT } from "@/lib/translations";
import { BlogPost, BlogSection } from "@/lib/blogPosts";
import Header from "./Header";
import Footer from "./Footer";
import AdBanner from "./AdBanner";
import JsonLd from "./JsonLd";
import GuideLinks from "./GuideLinks";

const ARTICLE_COPY: Record<Lang, { sources: string; updated: string; by: string }> = {
  en: { sources: "Sources and further reading", updated: "Updated", by: "Published by" },
  zh: { sources: "来源与延伸阅读", updated: "更新于", by: "发布方" },
  ko: { sources: "출처 및 참고 자료", updated: "수정일", by: "게시자" },
  ja: { sources: "出典と参考資料", updated: "更新日", by: "発行者" },
  de: { sources: "Quellen und weiterführende Informationen", updated: "Aktualisiert", by: "Veröffentlicht von" },
  fr: { sources: "Sources et lectures complémentaires", updated: "Mise à jour", by: "Publié par" },
  vi: { sources: "Nguồn và tài liệu đọc thêm", updated: "Cập nhật", by: "Đăng bởi" },
};

interface BlogPostContentProps {
  post: BlogPost;
  lang: Lang;
}

function renderSection(section: BlogSection, i: number) {
  switch (section.type) {
    case "h2":
      return (
        <h2
          key={i}
          className="text-xl font-bold text-slate-900 dark:text-white mt-10 mb-3 leading-snug"
        >
          {section.content}
        </h2>
      );
    case "h3":
      return (
        <h3 key={i} className="text-lg font-semibold text-slate-800 dark:text-slate-100 mt-6 mb-2">
          {section.content}
        </h3>
      );
    case "paragraph":
      return (
        <p key={i} className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          {section.content}
        </p>
      );
    case "list":
      return (
        <ul key={i} className="space-y-2 mb-4 pl-1">
          {section.items?.map((item, j) => (
            <li key={j} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ordered-list":
      return (
        <ol key={i} className="space-y-2 mb-4 pl-1">
          {section.items?.map((item, j) => (
            <li key={j} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <span className="flex-shrink-0 font-semibold text-slate-400 dark:text-slate-500 text-sm w-5 text-right mt-0.5 tabular-nums">
                {j + 1}.
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ol>
      );
    case "highlight":
      return (
        <div
          key={i}
          className="my-8 bg-slate-900 dark:bg-amber-400/10 border border-slate-800 dark:border-amber-400/30 rounded-2xl px-6 py-5 text-white"
        >
          <p className="font-medium leading-relaxed">{section.content}</p>
        </div>
      );
    default:
      return null;
  }
}

export default function BlogPostContent({ post, lang }: BlogPostContentProps) {
  const tr = getT(lang);
  const copy = ARTICLE_COPY[lang];
  const blogPath = getLangPath(lang, "/blog");
  const pageUrl = canonicalUrl(lang, `/blog/${post.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.updatedDate ?? post.date,
        image: SITE_OG_IMAGE_URL,
        citation: post.sources?.map((source) => source.url),
        mainEntityOfPage: pageUrl,
        url: pageUrl,
        inLanguage: inLanguage(lang),
        author: {
          "@id": `${BASE_URL}/#organization`,
        },
        publisher: {
          "@id": `${BASE_URL}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: tr.navHome,
            item: canonicalUrl(lang),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: tr.navBlog,
            item: canonicalUrl(lang, "/blog"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header t={tr} lang={lang} currentPath={`/blog/${post.slug}`} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <AdBanner slot="top" className="mb-8" />

        {/* Breadcrumb */}
        <nav className="text-sm text-slate-500 dark:text-slate-400 mb-8 flex items-center gap-2">
          <Link
            href={getLangPath(lang, "")}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {tr.navHome}
          </Link>
          <span>/</span>
          <Link
            href={blogPath}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {tr.navBlog}
          </Link>
          <span>/</span>
          <span className="text-slate-700 dark:text-slate-200 truncate">{post.title}</span>
        </nav>

        {/* Article */}
        <article className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-10">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-4">
            <time dateTime={post.date}>{post.date}</time>
            <span>·</span>
            <span>{post.readTime}</span>
            {post.updatedDate && (
              <span>{copy.updated} <time dateTime={post.updatedDate}>{post.updatedDate}</time></span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            {copy.by}{" "}
            <Link href={getLangPath(lang, "/about")} className="underline underline-offset-4 hover:text-slate-900 dark:hover:text-white">{SITE_NAME}</Link>
          </p>

          {/* Excerpt / lead */}
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed border-l-4 border-amber-400/80 pl-4 mb-8 italic">
            {post.excerpt}
          </p>

          {/* Body */}
          <div>{post.sections.map((section, i) => renderSection(section, i))}</div>
          {post.sources && post.sources.length > 0 && (
            <section className="mt-10 border-t border-slate-100 dark:border-slate-800 pt-6" aria-labelledby="article-sources">
              <h2 id="article-sources" className="text-xl font-bold text-slate-900 dark:text-white mb-4">{copy.sources}</h2>
              <ul className="list-disc pl-5 space-y-3 text-sm">
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} className="text-blue-700 dark:text-amber-400 underline underline-offset-4 break-words hover:text-blue-900 dark:hover:text-amber-300">{source.title}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <div className="mt-6"><GuideLinks lang={lang} currentSlug={post.slug} /></div>

        {/* Back link */}
        <div className="mt-6">
          <Link
            href={blogPath}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            ← {tr.navBlog}
          </Link>
        </div>

        <AdBanner slot="bottom" className="mt-8" />
      </main>

      <Footer t={tr} lang={lang} />
    </>
  );
}
