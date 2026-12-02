"use client";

import LanguageLink from "./challenge/LanguageLink";
import { challengeStrings } from "@/lib/challenge/strings";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Lang, SUPPORTED_LANGS, LANG_LABELS, getLangPath } from "@/lib/i18n";
import { Translations } from "@/lib/translations";
import BrandLogo from "./BrandLogo";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  t: Translations;
  lang: Lang;
  currentPath?: string; // e.g. "" | "/blog" | "/blog/slug" | "/about" | "/contact"
}

/**
 * Strip the language prefix (and optional .html suffix) from a pathname
 * to get the language-neutral path.
 * e.g. "/zh/blog/my-post"       → "/blog/my-post"
 *      "/zh/blog/my-post.html"  → "/blog/my-post"
 *      "/blog/my-post"          → "/blog/my-post"
 *      "/zh"                    → ""
 *      "/"                      → ""
 */
function stripLangPrefix(pathname: string): string {
  if (!pathname || pathname === "/") return "";
  let clean = pathname.replace(/\.html$/, "");
  const segments = clean.split("/").filter(Boolean);
  if (segments.length > 0 && SUPPORTED_LANGS.includes(segments[0] as Lang)) {
    const remaining = segments.slice(1).join("/");
    return remaining ? `/${remaining}` : "";
  }
  return clean;
}

export default function Header({ t, lang, currentPath }: HeaderProps) {
  const c = challengeStrings(lang);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!langOpen && !menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLangOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [langOpen, menuOpen]);

  const languageSwitchPath = mounted
    ? stripLangPrefix(pathname)
    : (currentPath ?? "");

  const navLinks = [
    { path: "", href: getLangPath(lang, ""), label: t.navHome },
    { path: "/challenge", href: getLangPath(lang, "/challenge"), label: c.title },
    ...(lang === "en"
      ? [{ path: "/reflex-test", href: "/reflex-test", label: "Reflex Test" }]
      : []),
    { path: "/blog", href: getLangPath(lang, "/blog"), label: t.navBlog },
    { path: "/about", href: getLangPath(lang, "/about"), label: t.navAbout },
    {
      path: "/contact",
      href: getLangPath(lang, "/contact"),
      label: t.navContact,
    },
  ];

  const isActive = (path: string) => {
    if (path === "") return languageSwitchPath === "";
    return (
      languageSwitchPath === path || languageSwitchPath.startsWith(`${path}/`)
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          href={getLangPath(lang, "")}
          className="inline-flex items-center gap-2.5 font-black text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight hover:opacity-85 transition-opacity shrink-0"
        >
          <BrandLogo className="w-8 h-8" />
          <span className="hidden sm:inline">Reaction Time Test</span>
          <span className="sm:hidden">RTT</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 whitespace-nowrap">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(link.path)
                  ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side: Theme toggle + Language switcher + mobile menu toggle */}
        <div className="flex items-center gap-1.5 shrink-0">
          <ThemeToggle />

          {/* Language dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/80 transition-colors"
              aria-label={c.selectLanguage}
              aria-expanded={langOpen}
              aria-haspopup="menu"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4 text-slate-500 dark:text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span className="hidden sm:inline">{LANG_LABELS[lang]}</span>
              <svg
                aria-hidden="true"
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${langOpen ? "rotate-180" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {langOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setLangOpen(false)}
                />
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-1.5 w-44 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 py-1 z-20"
                >
                  {SUPPORTED_LANGS.map((l) => (
                    <LanguageLink
                      key={l}
                      lang={l}
                      path={languageSwitchPath}
                      onNavigate={() => setLangOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors ${
                        l === lang
                          ? "text-slate-900 dark:text-white font-semibold"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      <span>{LANG_LABELS[l]}</span>
                      {l === lang && (
                        <svg
                          aria-hidden="true"
                          className="w-4 h-4 text-amber-500 dark:text-amber-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      )}
                    </LanguageLink>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={c.toggleMenu}
            aria-expanded={menuOpen}
          >
            <svg
              aria-hidden="true"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors mt-1 ${
                isActive(link.path)
                  ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
