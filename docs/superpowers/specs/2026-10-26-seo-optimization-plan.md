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

Results are recorded below when checks complete.
