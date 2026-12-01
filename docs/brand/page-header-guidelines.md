# Page header guidelines (H1 scale and hero layout)

**Status:** proposed 2026-12-01 and waiting on Grant's approval. Once approved it becomes brand standards §17 and fills the "Follow the blog image rules once they exist" gap in `website-imagery-guidelines.md` §3.

**Why:** Grant's review of the first three live blog heroes (2026-12-01) found that the hero image and the H1 are both far too large on desktop. Measured on production at 1440×900:

| Page | H1 size | Hero image | What the first screen shows |
|---|---|---|---|
| `/blog/<slug>` (article) | 89 px (`clamp(42px, 6.2vw, 96px)`) | 1120×630, stacked under the H1 | Date, H1, and the top half of the photo. The summary line starts at y≈1,106 and the byline at y≈1,206, two screens down |
| `/types-of-personal-goals` (Topical Pillar) | 60 px | 460×400, to the right of the H1 | H1, sub line, CTA and photo, all visible |
| `/` (homepage v5) | 60 px | product screen to the right | All visible |
| `/how-it-works`, `/pricing`, `/blog` | 101 px | none | H1 only |

The cause is in our own spec. The hero hand-off (`specs/blog-hero-images-handoff-2026-11-21.md` step 2) asked for "full content width" directly below the H1, and Project Start built exactly that. The article H1 scale predates the v5 homepage and the pillar template. On phones (375) the article header is fine and stays as it is.

There's also a sharpness problem. The 16:9 file is served at 1,012 px wide but shown at 1,120 CSS px on a 1.5× screen, so it gets upscaled.

## 1. One H1 scale for the whole site

The approved designs (homepage v5, Topical Pillar v2.3) already use a 60 px H1. That becomes the ceiling. The design system's `Display H1 clamp(40–72px)` stays the outer bound.

| Page type | Desktop ≥1250 | 1000–1249 | 600–999 | Phone <600 | Line height |
|---|---|---|---|---|---|
| Homepage, Core Product Pillars, Topical Pillars | 60 px | 52 px | 44 px | 38 px | 1.02 (1.06 on phone) |
| Blog article (Field notes) | **52 px** | 42 px | 44 px (stacked) | 38 px | 1.04 (1.06 on phone) |
| Blog index, other landing pages | 60 px | 52 px | 44 px | 38 px | 1.02 |

- Article titles are longer than page titles (up to ~75 characters), so they sit one step below. In the mockup, the three live titles wrap to 2 to 3 lines at 1440 and 2 to 4 lines at 1024.
- Use `text-wrap: balance`. Desktop and tablet headers should hold the H1 to 4 lines or fewer. On phones, titles over ~65 characters may run to 5 lines, and that's acceptable.
- The 101 px pages (`/how-it-works`, `/pricing`, `/blog`) are older builds. Moving them to this scale is a separate follow-up, not part of the blog hero fix.

## 2. Blog article header

### Desktop (≥1000 px): two columns, image on the right
Copy the pillar hero grid (`.pillar-hero`) so blog and pillar headers read as one system.

```
| eyebrow: DATE · N MIN READ            |                      |
| H1 (52 px, up to 3 lines)             |   hero photo, 4:3    |
| summary line (Newsreader 300, 20 px)  |   460 × 345          |
| byline (mono, 11 px)                  |                      |
```

- **Grid:** `grid-template-columns: minmax(0, 1fr) 460px` with an 80 px gap at ≥1250, and `minmax(0, 1fr) 360px` with a 48 px gap at 1000–1249. Same side padding as the pillar hero, `align-items: center`.
- **Image:** the **4:3 crop** (`hero-4x3.jpg`, 1200×900), which is already delivered, shown at 460×345 (360×270 at 1000–1249). That's sharp at 2× (920 px from a 1,200 px source). No new crops are needed.
- **Order in the left column:** eyebrow, H1, summary line, byline. Everything stays in the left column, and nothing runs under the image.
- **Fold test:** at 1440×900 the eyebrow, H1, summary, byline and the whole photo are visible without scrolling. In the mockup the header is 490 px tall at 1440 and 415 to 510 px at 1024.

### Tablet (600–999 px): stacked, capped
- Order: eyebrow, H1 (44 px), image, summary, byline.
- Image: 16:9 crop, full column width, **max 720 px**, left-aligned with the text.

### Phone (<600 px): layout unchanged
The current layout is right: eyebrow, H1, 16:9 image at full width, summary, byline. The only change is the H1 dropping from 42 px to 38 px (line height 1.06), to match the pillar phone H1 and keep long titles shorter.

### Spacing (Grant, 2026-12-01)
Grant's review of a stacked build found ~120 px between the H1 and the image and ~110 px between the image and the summary. The header has to read as one block, so the gaps are fixed values, not `clamp()` or `vw` values that grow on wide screens.

| Gap | Two columns (≥1000) | Stacked (600–999) | Phone (<600) |
|---|---|---|---|
| Header padding, top and bottom | 56 px | 48 px | 32 px |
| Eyebrow → H1 | 16 px | 16 px | 12 px |
| H1 → summary | 20 px | n/a | n/a |
| H1 → image | n/a (side by side, 80 or 48 px column gap) | 24 px | 20 px |
| Image → summary | n/a | 24 px | 20 px |
| Summary → byline | 24 px | 20 px | 16 px |

- **Ceiling:** no vertical gap inside the header is larger than 32 px, apart from the header padding.
- The image never carries its own top or bottom margin beyond these values. Remove the `.hp-article-hero-image` `margin-top: 32px` and set the gaps on the stack (`gap` on a flex or grid column), so one place controls them.

### Image markup
- `sizes="(max-width: 599px) 100vw, (max-width: 999px) 720px, (max-width: 1249px) 360px, 460px"`, so desktop downloads the small file.
- Serve the 4:3 source at ≥1000 px and 16:9 below, through `<picture>` / art direction (`next/image` with two sources or a `<picture>` wrapper).
- `priority` / `fetchpriority="high"`, reserved dimensions (no layout shift), alt from the article's `heroImage.alt`.
- No caption, no overlay, square corners, and no shadow (`website-imagery-guidelines.md` §6).

## 3. Checks before a header ships
1. At 1440×900: H1, summary, byline and the whole photo are above the fold.
2. At 1024: the two columns hold (image 360 px), and the H1 is 4 lines or fewer.
3. At 768 and 375: the stacked order is right, and the image doesn't exceed 720 px on tablet.
4. The image is sharp at 2× (its natural width is at least twice the displayed width).
5. No layout shift as the image loads.
6. Measured gaps match the spacing table, and no gap inside the header is over 32 px.

## 4. Related
- Mockup of this spec with the three live articles: `docs/brand/page-header-mockup/index.html` (screenshots in the same folder).
- Pillar hero: `website-imagery-guidelines.md` §7 (23:20, 460×400). The blog hero keeps the same 460 px column width with a 4:3 ratio, so the existing crops work as they are.
- Hand-off for the fix: `specs/blog-hero-layout-fix-2026-12-01.md`.
