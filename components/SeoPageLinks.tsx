import Link from "next/link";
import { SEO_PAGES, SeoPagePath } from "@/lib/seoPages";

export default function SeoPageLinks({ currentPath }: { currentPath?: SeoPagePath }) {
  return (
    <section
      aria-labelledby="explore-reaction-tools"
      className="mt-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm"
    >
      <h2
        id="explore-reaction-tools"
        className="mb-5 text-xl font-bold text-slate-900 dark:text-white"
      >
        Explore reaction speed and practice
      </h2>
      <ul className="grid gap-4 sm:grid-cols-3">
        {SEO_PAGES.filter((page) => page.path !== currentPath).map((page) => (
          <li key={page.path}>
            <Link
              href={page.path}
              className="group block h-full rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 hover:border-amber-400/80 dark:hover:border-amber-400/60 hover:bg-white dark:hover:bg-slate-800/80 transition-all"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700 dark:text-amber-400 group-hover:underline underline-offset-4">
                <span>{page.label}</span>
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {page.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/"
        className="mt-5 inline-block text-sm font-medium text-blue-700 dark:text-amber-400 underline underline-offset-4 hover:text-blue-900 dark:hover:text-amber-300"
      >
        Take the five-round reaction speed test
      </Link>
    </section>
  );
}
