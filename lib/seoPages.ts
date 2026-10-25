// These pages currently exist in English only. Never advertise translations
// in hreflang or language-switch links before those pages actually exist.
export const SEO_PAGES = [
  {
    path: "/average-reaction-time",
    title: "Average Reaction Time: Research Data & Typical Scores",
    label: "Average reaction time",
    description: "Compare average, typical, and normal reaction time with sourced research data. Learn how age, task, and device affect your score in milliseconds.",
    summary: "Understand typical scores, study averages, and the limits of comparing different tests.",
  },
  {
    path: "/reflex-test",
    title: "Reflex Test: Free Visual Go/No-Go Response Test",
    label: "Visual reflex test",
    description: "Try a free 20-round visual reflex test: respond to green and wait on blue. See correct responses, mistakes, and reaction time with no sign-up.",
    summary: "React to green, hold back on blue, and compare accuracy with response speed over 20 rounds.",
  },
  {
    path: "/reaction-time-game",
    title: "Reaction Time Game: Play a Five-Round Speed Challenge",
    label: "Reaction time game",
    description: "Play a free five-round reaction time game. Wait for green, beat your session average, and practice consistent responses with mouse, touch, or keyboard.",
    summary: "Complete five clean rounds, compare your runs, and try to beat your best average this visit.",
  },
] as const;

export type SeoPagePath = (typeof SEO_PAGES)[number]["path"];

export function isEnglishOnlyPath(path: string): boolean {
  return SEO_PAGES.some((page) => page.path === path);
}
