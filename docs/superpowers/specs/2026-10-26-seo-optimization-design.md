# SEO optimization design

Approved scope: the user approved the five-part proposal in chat and requested implementation and a Git push on 2026-10-26. This approval also authorizes proceeding through documentation and implementation without another review gate.

## Evidence and constraints

The shared SEO diagnosis recommends consolidating keyword intent into four useful pages. Live checks confirmed `/en` and `/en/blog` return 404, while `/de/blog` and the existing English guide return 200. The sitemap contains 84 canonical URLs. Existing translations already have self canonicals, reciprocal hreflang and sourced guides. The current browser has no Search Console login, so the diagnosis's 38 unindexed URLs cannot be individually verified. No blanket language noindex, removals, invented research norms, ranking promises or fabricated traffic data.

## URL and content design

- Keep the English homepage at `/`; target reaction speed test in its title, H1 and introductory copy. Preserve the five-round tool and its history.
- Add permanent Cloudflare Pages redirects from `/en` and `/en/*` to their unprefixed equivalents. Test nested article paths and query strings in the actual static preview. Do not redirect localized routes to English.
- Add three English-only self-canonical pages: `/average-reaction-time`, `/reflex-test`, `/reaction-time-game`. Do not advertise nonexistent translations in hreflang or the language selector; switching language on one of these pages goes to that language's homepage.
- The average page answers average, typical and normal reaction time together. Show a research-context table with sample, task, measured mean and hardware-corrected mean from the same cited study. Clearly distinguish these from site users, population percentiles and age norms. Cover age, sex and gamer/athlete comparisons only to the extent supported by sources; link existing detailed guides.
- The reflex tool is an explicit visual go/no-go exercise: 20 rounds, 12 green GO signals and 8 blue WAIT signals, showing correct hits, misses, false alarms, early responses and mean correct-hit latency. Reuse the tested challenge engine's advanced mode without modifying shared challenge rules. It is a visual response/inhibition task, not a clinical reflex examination.
- The reaction game is a five-round visual speed challenge using the existing engine's classic mode, with a run summary and session-best comparison across completed runs in memory. False starts and timeouts invalidate the run, never improve the score. Link existing friend challenges rather than introducing another sharing protocol. No new server, accounts or persistent data collection.
- Both tools support pointer and focused Space/Enter input, ignore key repeats, require release between rounds, abort on focus/visibility loss, dispose timers on unmount, and synchronously commit signal changes before timing. Results show real measurements only.

## Architecture and navigation

Use one small client adapter over the existing Engine for the two modes, with distinct server-rendered landing copy and instructions. Share a server page shell and related-page links. Add English discovery links from homepage, footer, existing relevant blog guides and the new pages. Preserve translated navigation. Centralize the new pages' metadata and path registry so the sitemap, navigation and language switching agree.

Update short English utility-page metadata with accurate descriptive titles and summaries; avoid arbitrary character padding or changing all translated editorial content. Update sitemap modification dates only for changed entries. New pages initially exist in English only and have no false seven-language alternate clusters.

## Verification and delivery

Run production build, TypeScript/lint through build, content/translation checks, challenge engine tests and static export canonical/hreflang/link checks. Extend export validation for the three pages' source text, English-only alternate policy and `/en` redirects. Exercise both actual tool modes in Ego browser, including early input, release guard, results, restart, visibility abort and mobile overflow. Check Cloudflare preview HTTP status, Location and query preservation. Commit only this task's files; existing untracked `docs/seo/` evidence includes private analytics and must stay untracked. Push the current main branch normally after checking origin for divergence, without force. Git push may trigger the repository's existing deployment integration; no separate deployment or indexing submission is part of this change.

## Sources

- Shared diagnosis: https://seo.web.cafe/chat/s/aae7337e4164479bab1493f59cbe4266
- Google canonicalization: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google multilingual guidance: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- Woods et al. (2015): https://pubmed.ncbi.nlm.nih.gov/25859198/
