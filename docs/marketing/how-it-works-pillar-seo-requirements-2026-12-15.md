# /how-it-works (Core Product Pillar): SEO requirements for the build

This is the SEO pass on the /how-it-works v3 design (Figma desktop `194:2`, mobile `194:469`) with Brandon's product-claim answers of 2026-12-14 applied. It follows the format of the P4 and P7 passes (`goal-setting-pillar-seo-requirements-2026-11-04.md`, `types-of-personal-goals-pillar-seo-requirements-2026-11-05.md`).

Companion files:
- **Copy, media slots and link map:** the hand-off, [`content/pillars/how-it-works.md`](../../content/pillars/how-it-works.md).
- **The build PR** still gets its own `seo-review` against the real diff.

**Route:** `/how-it-works`, replaced in place. Same URL, no redirect; it stays in `staticMarketingRoutes` in `src/app/sitemap.ts`.

## Checked in the design

- **Headings.** One H1. H2s: the cycle timeline, "Start with your goals", "Then every cycle runs the same way", the worked example, the mid-page CTA, Roles, What repeats, Fairness, FAQ and the close CTA. The four numbered steps are H3s under the two section-intro H2s (Step 1 under "Start with your goals"; Steps 2 to 4 under "Then every cycle runs the same way"). The role titles, fairness card titles and FAQ questions are H3s. No level is skipped.
- **Claims.** Every product claim was checked by Brandon against the app's docs and code (2026-12-14); the answer-by-answer map is in `notes/inbox-plans/2026-12-15-how-it-works-brandon-product-claims.md`. The page makes no research claims, so it cites no studies. The pricing line ("$1 and card processing") matches live `/pricing`. Two claims are held until Brandon confirms them ("Set it up in five minutes", "No monthly fee"); the close sub line ships without them until then.
- **Images.** All four photos and both product screens have alt text that describes the scene (in the hand-off). No face is in focus, and no logos or real titles show (see `docs/brand/assets/site-imagery/manifest.md`). Every product screen carries the "Illustrative" caption.
- **Links.** Every internal target is an existing route in the repo: `/create-account`, `/pricing`, `/faq`, and `/goal-setting`. The live site returns 403 to command-line checks (Cloudflare), so check them again in the browser during the build PR.

## Blocking (the page can't go live without these)

1. **Render all copy as server HTML.** The timeline, tracking modes, cycle options, kitty card, ledger panel, fairness cards and FAQ answers must be text in the server response, not baked into images or filled in by client JavaScript. The two product screens may ship as images (with alt text and captions), but the kitty card and the ledger panel are HTML.
2. **Replace the description** with the value below. The current one describes the old four-act page ("set the standard, run the cycle, close with receipts, and pool forfeits"), which the new page no longer uses.

## Metadata

Set through `buildMarketingMetadata()` in `src/app/how-it-works/page.tsx`. The template appends " | Accountability Guild".

| Field | Value | Length |
|---|---|---|
| Title (page part) | How Accountability Guild Works | 30 (53 with the suffix); unchanged |
| Description | Set goals as a small group, report back every cycle, and back each commitment with money at stake. See how cycles, reports, forfeits and the kitty work. | 152, script-counted |
| Canonical | `/how-it-works` | |

## Required in this PR

- **Structured data.** Add `WebPage` JSON-LD with the H1 as `name`, the description, and the hero photo as `image`, plus a `BreadcrumbList` (Home › How it works). Add `FAQPage` only if the five FAQ answers render visibly on load, word for word with the markup. Don't add `HowTo` (Google retired its rich result) or `Article`: this is a product page, not an article.
- **Images.** Use the crops in `docs/brand/assets/site-imagery/out/` (`hiw-*`) and the product-view PNGs in `docs/brand/assets/product-views/out/`, not the Gemini sources. Serve WebP through `next/image` with explicit `width`/`height` and the public file names in the hand-off. The hero is the LCP image: load it eagerly with `priority`, and lazy-load the rest.
- **Product screens.** If they ship as PNGs, re-render them on a schedule so their sample dates stay current (they use the shared demo clock), or render them as HTML like the homepage v5 screens.
- **H1 size.** Use the page header standard (`docs/brand/page-header-guidelines.md`, proposed §17): about 52 px on desktop. The current /how-it-works H1 is about 101 px.
- **CTA attribution.** "Start a group" appears three times (hero, mid-page band, close). Tag each with its own `PublicSignupCta` context.
- **Inbound links.** The homepage and both live pillars already link to `/how-it-works`. Keep those links working; no anchors on this page are linked from elsewhere yet.

## Recommended

- **Open Graph image.** Give the page its own 1200×630 card (the H1 on the brand ground, or the hero photo under an ink scrim, brand §14) instead of the sitewide `/opengraph-image`.
- **`llms.txt`.** Update the `/how-it-works` line to the new framing: goals and commitments, a reporting cycle, money at stake split across commitments, forfeits pooled in the group kitty.
- **Section anchors.** Give the main H2s IDs (for example `#one-cycle`, `#start-with-your-goals`, `#every-cycle`, `#example`, `#roles`, `#fairness`, `#faq`), so other pages and the FAQ can link straight to them.

## Baseline (not caused by this page)

- **Crawler access.** The live `robots.txt` is Cloudflare's managed block and still disallows GPTBot, ClaudeBot, Google-Extended and others (checked 2026-10-28). The Cloudflare setting has to change before AI crawlers can read this page.
