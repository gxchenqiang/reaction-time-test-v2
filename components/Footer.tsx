import LanguageLink from "./challenge/LanguageLink";
import Link from "next/link";
import { Lang, SUPPORTED_LANGS, LANG_LABELS, getLangPath } from "@/lib/i18n";
import { Translations } from "@/lib/translations";
import { SEO_PAGES } from "@/lib/seoPages";
import { challengeStrings } from "@/lib/challenge/strings";
import { TOOL_SLUGS, modeBundle } from "@/lib/modes/registry";
import BrandLogo from "./BrandLogo";

interface FooterProps {
  t: Translations;
  lang: Lang;
  challenge?: boolean;
  currentPath?: string;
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

export default function Footer({ t, lang, challenge = false, currentPath }: FooterProps) {
  const year = new Date().getFullYear();
  const copy = FOOTER_COPY[lang];
  const c = challengeStrings(lang);
  const bundle = modeBundle(lang);
  const langSwitchPath = currentPath ?? (challenge ? "/challenge" : "");

  return (
    <footer className="bg-white dark:bg-slate-900/70 border-t border-slate-200 dark:border-slate-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link
              href={getLangPath(lang, "")}
              className="inline-flex items-center gap-2.5 font-black text-slate-900 dark:text-white text-lg mb-2.5"
            >
              <BrandLogo className="w-7 h-7" />
              <span>Reaction Time Test</span>
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.footerTagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider mb-3">
              {copy.navigation}
            </p>
            <ul className="space-y-2">
              {[
                { href: getLangPath(lang, ""), label: t.navHome },
                ...TOOL_SLUGS.map((slug) => ({
                  href: getLangPath(lang, slug),
                  label: bundle.tools[slug].navLabel,
                })),
                { href: getLangPath(lang, "/challenge"), label: c.title },
                { href: getLangPath(lang, "/blog"), label: t.navBlog },
                { href: getLangPath(lang, "/about"), label: t.navAbout },
                { href: getLangPath(lang, "/contact"), label: t.navContact },
                ...(lang === "en"
                  ? SEO_PAGES.map((page) => ({ href: page.path, label: page.label }))
                  : []),
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <p className="font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider mb-3">
              {copy.languages}
            </p>
            <ul className="space-y-2">
              {SUPPORTED_LANGS.map((l) => (
                <li key={l}>
                  <LanguageLink
                    lang={l}
                    path={langSwitchPath}
                    className={`text-sm transition-colors ${
                      l === lang
                        ? "text-slate-900 dark:text-white font-semibold"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {LANG_LABELS[l]}
                  </LanguageLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {year} ReactionTimeTestOnline.com — {t.footerRights}
          </p>
          <div className="flex gap-4 text-xs text-slate-500 dark:text-slate-400">
            <Link
              href={getLangPath(lang, "/about#privacy")}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {copy.privacy}
            </Link>
            <Link
              href={getLangPath(lang, "/contact")}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {t.navContact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
