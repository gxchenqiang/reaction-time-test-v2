# SEO implementation plan

The design was reviewed and approved by the spec reviewer. The user has authorized implementation and push. The referenced `writing-plans` skill was searched for in the repository and installed skill/plugin directories and is not installed; this document supplies the concrete plan without adding a dependency on a missing skill.

1. Add a shared English page registry, self-canonical metadata, page shell and discovery links. Keep all existing language clusters intact and send language switches on English-only pages to localized homepages.
2. Add `/en` and `/en/*` permanent aliases to the root English routes. Retain normal Cloudflare slash normalization and test query preservation against Wrangler.
3. Retarget English home copy, improve English About/Contact descriptions, and add the three English pages to the sitemap with real modification dates.
4. Write a sourced average/typical/normal reaction-time guide with a research-context table and links to existing specialist guides. Distinguish measured means, corrected measurements, session results and population claims.
5. Build a small React adapter over the existing Engine for independent advanced reflex practice and classic five-round games, with real statistics, session bests, release guards and lifecycle cleanup.
6. Extend static-export checks and add a browser acceptance script for both new tool modes. Run build, content/i18n checks, challenge tests, export checks, static preview HTTP checks and desktop/mobile browser verification. Fix any failures.
7. Record results in this plan, inspect the staged diff for private/unrelated files, commit task files and push normally to origin/main. Do not stage the pre-existing `docs/seo/` directory.

## Validation results

- `npm run build`: production compilation, lint, TypeScript and static export passed (93 generated routes including framework/metadata routes).
- `npm run check:seo:export`: all 87 canonical sitemap URLs passed canonical, hreflang reciprocity, language, metadata, initial HTML, JSON-LD FAQ and internal-link checks. New pages are English-only and do not advertise missing translations.
- `npm run check:seo`, `npm run check:blog-i18n`: passed for all seven existing languages.
- `npm run test:challenge`: all 25 existing engine, scoring, storage, sharing and localization tests passed.
- Wrangler Pages preview: `/en` and nested `/en/blog/...` return 301 to their root English equivalents and preserve query strings. All three new pages and `/zh/blog` return 200. Unknown destinations return 404.
- `tests/browser/seo-tools-smoke.mjs` passed in Ego against the production static preview: five-round completion and session best, false-start invalidation, held Space release guard, ignored key-repeat, early Enter, focus-loss abort, 20-round reflex completion with 12 hits and 8 correct waits, focus restoration and no captured game/reflex runtime errors. Auto-play timings are test inputs, not user performance data.
- Mobile at 390 × 844: homepage and three new pages have no horizontal document overflow; English-only page language switch lands at `/zh` and sets `html lang="zh-CN"`. Desktop and mobile screenshots were inspected locally under `/tmp/seo-*.png`.
- `git diff --check` and JavaScript syntax checks passed. Build reports the existing old Browserslist data notice; no dependency upgrades were needed.

Search Console required login in the current browser. The report's 38 individual unindexed URLs have not been exported or modified blindly. Existing translations remain indexable. IndexNow or Search Console submission requires a separate authenticated publishing step after deployment; no submission is claimed here.
