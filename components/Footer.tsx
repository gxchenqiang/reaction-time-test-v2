import LanguageLink from "./challenge/LanguageLink";
import Link from "next/link";
import { Lang, SUPPORTED_LANGS, LANG_LABELS, getLangPath } from "@/lib/i18n";
import { Translations } from "@/lib/translations";
import { SEO_PAGES } from "@/lib/seoPages";

interface FooterProps {
  t: Translations;
  lang: Lang;
  challenge?: boolean;
}

const FOOTER_COPY: Record<
  Lang,
  {
    navigation: string;
    languages: string;
    privacy: string;
  }
> = {
  en: {
    navigation: "Navigation",
    languages: "Languages",
    privacy: "Privacy",
  },
  zh: {
    navigation: "导航",
    languages: "语言",
    privacy: "隐私",
  },
  ko: {
    navigation: "탐색",
    languages: "언어",
    privacy: "개인정보",
  },
  ja: {
    navigation: "ナビゲーション",
    languages: "言語",
    privacy: "プライバシー",
  },
  de: {
    navigation: "Navigation",
    languages: "Sprachen",
    privacy: "Datenschutz",
  },
  fr: {
    navigation: "Navigation",
    languages: "Langues",
    privacy: "Confidentialité",
  },
  vi: {
    navigation: "Điều hướng",
    languages: "Ngôn ngữ",
    privacy: "Quyền riêng tư",
  },
};

export default function Footer({ t, lang, challenge = false }: FooterProps) {
  const year = new Date().getFullYear();
  const copy = FOOTER_COPY[lang];

  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <p className="font-black text-gray-900 text-lg mb-2">
              Reaction Time Test
            </p>
            <p className="text-sm text-gray-600">{t.footerTagline}</p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-semibold text-gray-600 text-sm uppercase tracking-wide mb-3">
              {copy.navigation}
            </p>
            <ul className="space-y-2">
              {[
                { href: getLangPath(lang, ""), label: t.navHome },
                { href: getLangPath(lang, "/blog"), label: t.navBlog },
                { href: getLangPath(lang, "/about"), label: t.navAbout },
                { href: getLangPath(lang, "/contact"), label: t.navContact },
                ...(lang === "en" ? SEO_PAGES.map((page) => ({ href: page.path, label: page.label })) : []),
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-gray-700 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <p className="font-semibold text-gray-600 text-sm uppercase tracking-wide mb-3">
              {copy.languages}
            </p>
            <ul className="space-y-2">
              {SUPPORTED_LANGS.map((l) => (
                <li key={l}>
                  <LanguageLink
                    lang={l}
                    path={challenge ? "/challenge" : ""}
                    className={`text-sm transition-colors ${
                      l === lang
                        ? "text-gray-900 font-semibold"
                        : "text-gray-600 hover:text-gray-700"
                    }`}
                  >
                    {LANG_LABELS[l]}
                  </LanguageLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-600">
            © {year} ReactionTimeTestOnline.com — {t.footerRights}
          </p>
          <div className="flex gap-4 text-xs text-gray-600">
            <Link
              href={getLangPath(lang, "/about#privacy")}
              className="hover:text-gray-600 transition-colors"
            >
              {copy.privacy}
            </Link>
            <Link
              href={getLangPath(lang, "/contact")}
              className="hover:text-gray-600 transition-colors"
            >
              {t.navContact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
