# Blog article header: layout fix (hand-off, 2026-12-01)

**For:** Project Start. **Scope:** the `/blog/<slug>` article header (`.hp-article-hero`) only. It replaces step 2 of `specs/blog-hero-images-handoff-2026-11-21.md` ("full content width, directly below the H1"); that wording was our mistake, and the current build follows it correctly.

**Problem (measured on production, 1440×900):** the H1 renders at 89 px and the hero at 1120×630 under it, so the summary line and byline start ~1,100 px down the page. The 16:9 file is also upscaled (1,012 px served for 1,120 CSS px at 1.5×). Phone (375) is fine.

**Rules:** `docs/brand/page-header-guidelines.md` §2. Mockup with all three live articles: `docs/brand/page-header-mockup/index.html`. Screenshots: `before-desktop-1440.png`, `proposed-desktop-1440.png`, `proposed-1024.png`, `proposed-tablet-768.png`, `proposed-phone-375.png`.

## Changes
1. **≥1000 px: two columns.** The text column (eyebrow, H1, summary, byline) goes on the left and the hero on the right, reusing the `.pillar-hero` grid pattern.
   - ≥1250: `grid-template-columns: minmax(0,1fr) 460px; gap: 80px;`
   - 1000–1249: `minmax(0,1fr) 360px; gap: 48px;`
   - `align-items: center`.
2. **Desktop image = the 4:3 crop** (`hero-4x3.jpg`, already in `public/blog/<slug>/`), shown at 460×345 (360×270 at 1000–1249). Below 1000 px, keep the 16:9 crop. Use art direction (`<picture>` with a `min-width: 1000px` source, or two `next/image` elements toggled by CSS). Keep `priority` and reserved dimensions.
   - `sizes="(max-width: 599px) 100vw, (max-width: 999px) 720px, (max-width: 1249px) 360px, 460px"`
3. **H1 size:** 52 px at ≥1250, 42 px at 1000–1249, 44 px at 600–999, 38 px under 600 (line height 1.04; 1.06 on phone), `text-wrap: balance`. Replaces `clamp(42px, 6.2vw, 96px)`.
4. **600–999 px (tablet):** stacked as today (eyebrow, H1, image, summary, byline), with the image capped at `max-width: 720px`.
5. **Under 600 px:** no layout change, only the H1 size from step 3.
6. **Tight, fixed spacing** (guidelines §2 "Spacing"). Lay the header out as one stack with `gap`, and drop the image's own `margin-top`.
   - Header padding: 56 / 48 / 32 px (desktop / tablet / phone).
   - Eyebrow → H1: 16 px (12 px on phone).
   - Two columns: H1 → summary 20 px, summary → byline 24 px.
   - Stacked: H1 → image 24 px, image → summary 24 px, summary → byline 20 px. On phone: 20 / 20 / 16 px.
   - No gap inside the header over 32 px.

## Done when
- At 1440×900, all three articles show the eyebrow, H1, summary, byline and the whole photo without scrolling.
- At 1024, there are two columns and the H1 is 4 lines or fewer.
- At 768 and 375, the stacked order is unchanged, and no image is wider than 720 px on tablet.
- Measured gaps match step 6 at every width (none over 32 px).
- The desktop image is the 4:3 file, sharp at 2×, with no layout shift.
- Article image data and share images are unchanged (the OG image stays `og.jpg`).
