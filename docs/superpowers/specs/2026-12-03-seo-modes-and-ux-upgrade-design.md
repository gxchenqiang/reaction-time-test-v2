# SEO Modes & UX Upgrade Design (Release 1: A + C)

Date: 2026-12-03
Scope: Release 1 combines **Package A** (new gameplay modes, mode switcher, zero-friction homepage-to-challenge sharing, PNG/Emoji share upgrades, Auto-Next, refresh-rate estimate, improved audio/haptics) and **Package C**'s SEO gameplay landing pages (F1 start lights, audio reaction test, 4-choice & Stroop reaction test) across all 7 site languages (`en`, `zh`, `ko`, `ja`, `de`, `fr`, `vi`).

## Constraints & Honest Measurement Principles
- Static export (`output: "export"`) deployed on Cloudflare Pages. No backend database or server-side OG generator in Release 1.
- Preserve existing English-only utility pages (`lib/seoPages.ts`: `/average-reaction-time`, `/reflex-test`, `/reaction-time-game`) without modifying `isEnglishOnlyPath`.
- Never fabricate global percentiles, medical claims, or unverified lab norms. Physical comparisons (F1 300 km/h distance, speed of sound, blink duration) are deterministic calculations or cited textbook ranges.
- All interactive timing surfaces must commit signal state synchronously (`flushSync`) before sampling `performance.now()`, have zero CSS transition delay on stimulus frames, enforce release guards, ignore key repeats, abort on `blur`/`visibilitychange`, and dispose timers on unmount.

## Information Architecture & SEO
Three new localized 7-language tool routes (21 new canonical URLs, total 105 URLs in `sitemap.xml`):
1. `/f1-reaction-time-test` (+ `/[lang]/f1-reaction-time-test`) — F1 5-red-lights-out start test (1-start sprint & 5-start series).
2. `/audio-reaction-time-test` (+ `/[lang]/audio-reaction-time-test`) — 5-round auditory cue test with Web Audio API stimulus + personal visual-vs-audio delta from `rtt_history`.
3. `/choice-reaction-time-test` (+ `/[lang]/choice-reaction-time-test`) — 10-round 4-choice reaction test (default) + Stroop color-word interference submode toggle.

Each route renders:
- `JsonLd` `@graph`: `Organization`, `WebApplication` (`inLanguage`, free `Offer`), `BreadcrumbList`, and `FAQPage` whose questions/answers match the visible `<details>/<summary>` HTML verbatim.
- `ModeDock` real `<Link>` navigation bar, single `<h1>`, lead paragraph, SSR-visible interactive tool surface (`data-testid="tool-surface"`), science/methodology sections with primary external citations, FAQs, `GuideLinks` (plus cross-links to the 3 new tools on blog posts), and `Footer` preserving current route in language links.
- `sitemap.ts` includes the 3 new paths in `localizedPages` with priority `0.85` and reciprocal 7-language `alternates`. `scripts/check-seo-export.mjs` verifies all 105 canonical URLs, `hreflang`, `data-testid="tool-surface"`, and primary citations.

## Core Modules & Components
- `lib/modes/types.ts` — shared route, trial, summary, and localized copy types.
- `lib/modes/metrics.ts` — pure deterministic calculations: physical comparison text, Emoji share generator, visual-vs-audio delta, F1 & Choice/Stroop summaries, 1-click Home→Challenge invite builder (`v: 1, rv: 1, mode: "classic"`), smart next-step recommendation logic.
- `lib/modes/storage.ts` — safe `localStorage` persistence for `rtt_auto_next`, `rtt_f1_best`, `rtt_audio_best`, `rtt_choice_best`.
- `lib/modes/audio.ts` & `lib/modes/refreshRate.ts` — Web Audio tone cues, `navigator.vibrate` guard, and `requestAnimationFrame` refresh-rate estimator.
- `lib/modes/locales/{en,zh,ko,ja,de,fr,vi}.ts` + `lib/modes/registry.ts` + `lib/modes/seo.ts` — full 7-language translations and metadata builders.
- `components/ModeDock.tsx` — lightweight horizontal mode pill bar shared across homepage, `/challenge`, new tool pages, and English practice pages.
- `components/tools/ToolShareBar.tsx` & `ToolPageShell.tsx` — Canvas 2x PNG download + clipboard copy (`ClipboardItem`), Emoji report copy, X share, and shared localized SEO shell.
- `components/tools/F1ReactionTest.tsx`, `AudioReactionTest.tsx`, `ChoiceReactionTest.tsx` — the three new interactive tools.
- `components/ReactionTest.tsx` & `components/ResultsPanel.tsx` & `components/HomePageContent.tsx` — ModeDock, Auto-Next toggle, refresh rate badge, localized Sound/Median/Range labels, PB gap nudge, physical comparison, Clipboard PNG + Emoji copy, 1-click Home→Challenge invite generation, smart next-step CTA, and 7-language discovery cards.
