"use client";

import { useState } from "react";
import { Translations } from "@/lib/translations";

interface FunFactsProps {
  t: Translations;
}

export default function FunFacts({ t }: FunFactsProps) {
  const [index, setIndex] = useState(0);
  const total = t.funFacts.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-7 text-center">
      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
        <svg
          aria-hidden="true"
          className="w-4 h-4 text-amber-500 dark:text-amber-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
        <span>{t.funFactsTitle}</span>
      </div>

      <p className="text-slate-700 dark:text-slate-200 text-base leading-relaxed min-h-[48px] max-w-2xl mx-auto">
        {t.funFacts[index]}
      </p>

      <div className="flex items-center justify-center gap-2 mt-4">
        <button
          type="button"
          onClick={prev}
          aria-label={`${t.funFactsTitle} previous`}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <svg aria-hidden="true" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div className="flex justify-center gap-1">
          {t.funFacts.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              type="button"
              aria-label={`${t.funFactsTitle}: ${i + 1}`}
              aria-pressed={i === index}
              className="flex h-8 w-6 items-center justify-center rounded-full"
            >
              <span
                aria-hidden="true"
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? "w-5 bg-amber-500 dark:bg-amber-400"
                    : "w-2 bg-slate-300 dark:bg-slate-700"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label={`${t.funFactsTitle} next`}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <svg aria-hidden="true" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
