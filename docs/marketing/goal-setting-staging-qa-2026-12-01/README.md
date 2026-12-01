# /goal-setting staging QA (2026-12-01)

Checked https://staging.accountabilityguild.com/goal-setting (the www PR 12 preview, commit `f314c182`) against the v2.4.2 hand-off (`content/pillars/goal-setting.md`) and the SEO requirements (`docs/marketing/goal-setting-pillar-seo-requirements-2026-11-04.md`). Checked at 1440, 768 and 375 widths.

## Fix before publishing

1. **"Start a group" in the dark CTA band is invisible.** The button is ink (#0F0F0E) on the ink band, so only the label shows. It should be the light filled button (bone #FAFAF7 background, ink text), as on production /types-of-personal-goals since 2026-11-23. Screenshot 02.
2. **No mobile menu.** At 375 the header has only the logo and "Create account", with no "Navigation menu" button, so the other pages and Log in can't be reached. Production has the hamburger menu (live 2026-11-23). Screenshot 01. Tablet (768) is fine: all links show.
   - Items 1 and 2 both went live on production on 2026-11-23, so PR 12 likely needs updating with the current main.
3. **Inline links don't look like links.** All 11 inline links (8 citations, 3 internal) and the 3 Related guides links have the same color as the text and no underline. The approved mockup underlines them (1px, 3px offset; the `.tl` class in the P7 mockup). **Production /types-of-personal-goals has the same problem**, so the fix belongs in the shared pillar template. Screenshot 03 (module 4.8).

## Small

4. **4.7 product screen heading.** "Write the report." inside the sample app screen is an `<h3>`, so it shows up in the page outline. Make it a non-heading element.
5. **`dateModified`** in the Article schema is 2026-11-06. Set it to the real publish date when it goes live.

## Passing

- **Copy:** matches the v2.4.2 hand-off word for word, including the 4.1 "what it takes" and deferral lines, the "why" paragraphs in 4.1 to 4.8, Atomic Habits in 4.2, and the 4.6 checklist.
- **Structure:** 1 H1 and 16 H2s in hand-off order; 14 anchors in the contents rail and mobile dropdown; the rail stays fixed while scrolling; no Quick Summary, byline, read time or visible date.
- **SEO:** title (57 characters) and description (158) match exactly; canonical points to production; the Article JSON-LD has the right headline, `datePublished` 2026-04-15, an Organization author and the hero image; no FAQ or HowTo schema; staging sends `noindex, nofollow`.
- **Links:** all 8 DOIs and the internal links match the hand-off, with exact anchor text, opening in the same tab and with no nofollow; all 12 internal routes return 200. CTA placements are tagged (`goal-setting-hero`, `goal-setting-band`).
- **Inbound retrofit:** all four are in, with the listed anchor text (30-day sprint, reporting template, /types-of-personal-goals, /personal-accountability).
- **Images:** all 7 have the public names, alt text, set sizes and art-directed mobile crops; the hero loads eagerly at high priority and the rest lazily.
- **Design details:** "Goal setting" in ember italic; the rhythm figure matches Figma (ember outline on the daily bar); the 4.7 app screen is HTML with current dates and the "Illustrative" caption; "If" and "then" in italic; the CTA band steps aren't boxed; the pricing line is correct.
- **Mobile:** no sideways scrolling; swipe rows for the tables, the 4.8 cards and the path cards; the sticky "Start a group" bar appears after the hero button scrolls away.

## Not checked

- Pixel-level comparison against Figma frame `150:454`. The page was checked from the DOM and spot screenshots.
- Open Graph image: still the sitewide card. This is recommended in the SEO doc, not required.
