import Link from "next/link";
import type { Metadata } from "next";
import BrandLogo from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "404 – Page Not Found | Reaction Time Test",
  description:
    "The page you're looking for doesn't exist. Return to Reaction Time Test Online.",
};

export default function NotFound() {
  return (
    <div
      lang="en"
      className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
        {/* Brand header */}
        <div className="relative px-8 pt-9 pb-7 text-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.12),transparent_70%)]"
          />
          <div className="relative">
            <div className="inline-flex items-center gap-3 mb-4">
              <BrandLogo className="w-10 h-10" />
              <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                Reaction Time Test
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
              Test your reaction speed online for free. Complete five rounds and compare your own results over time.
            </p>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />

        {/* Error body */}
        <div className="px-8 pt-8 pb-9 text-center">
          <span className="block text-7xl sm:text-8xl font-black tracking-tighter leading-none bg-gradient-to-br from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 bg-clip-text text-transparent mb-4 tabular-nums">
            404
          </span>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Page Not Found
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-7">
            Oops! This page doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm px-5 py-3 shadow-sm shadow-amber-500/20 transition-colors"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7m-7-7v14"
                />
              </svg>
              Go Back Home
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium text-sm px-5 py-3 transition-colors"
            >
              Browse Our Blog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
