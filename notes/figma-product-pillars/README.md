# Core Product Pillar mockups (/pricing, /how-it-works), v1

These scripts build the review mockups on page **"Core Product Pillars · v1"** (`173:2`) of the homepage Figma file (`l27WIk0vje0syTYWN2iZee`). They were built 2026-12-01.

| Page | Desktop 1440 | Mobile 375 | Band notes | Source |
|---|---|---|---|---|
| /pricing v1 | `173:3` (x 0) | `173:383` | 11, between the frames | Pricing copy doc (Google Doc `1FJi94cRp4WE4VsSqBzixbFostGRy24il2JhkNARlY6Q`), word for word |
| /how-it-works v1 | `174:2` (x 3000) | `174:473` | 14 | First-draft copy written from the brief on Asana card 1218487645120675 (no copy doc yet). Keeps Grant's 26 comments. |
| /how-it-works v2 | `182:2` (x 6000) | `182:466` | 13, plus change log `182:863` | `how-it-works-v2.js`, built 2026-12-02 from Grant's comments on v1. Keeps Grant's 27 comments. |
| /how-it-works v3 (hi-fi) | `194:2` (x 9000) | `194:469` | 13, plus change log `194:869` | `how-it-works-v3.js`, built 2026-12-08 from Grant's comments on v2 |

The layout follows `pillar-page-structure` Part A2 (hero, core answer, feature blocks, worked example, mid CTA, comparison, objections, questions, learn the practice, close CTA). It's styled like homepage v5: bone and panel bands, Newsreader headings with an italic ember span, mono eyebrows, and ink buttons.

Media slots are labelled placeholders that name their render spec. The ledgers and the kitty card are drawn in Figma as stand-ins for product-view renders.

## Files
- `lib.js`: helpers (text with `*italic ember*` and `[[link]]` markup, auto-layout frames, buttons, placeholders, ledgers). It doesn't use `figma.createAutoLayout` or components.
- `bands.js`: one renderer per band type, plus `buildPage` (desktop and mobile from the same data) and `buildAll` (desktop, notes column, mobile, label).
- `pricing.js`, `how-it-works.js`: page data, with a `note` per band for the notes column.
- `assemble.js`: `node assemble.js pricing` writes `out/pricing.js`, an async function body.

## How it ran
Claude in Chrome couldn't script any tab: every call failed with "Cannot access a chrome-extension:// URL of different extension", the same extension conflict as before. So the builds went through the Figma MCP `use_figma`, with each page's script pasted inline. That used 7 MCP calls in total: a session, 2 builds, 3 screenshots and a mobile wrap fix. `use_figma` doesn't support `setPluginData`, so `buildAll` clears an old build by its x range instead.

The How It Works build ran a few renderer changes inline that aren't back in `bands.js` yet: the single ledger with commitment lines in a text-plus-panel split, the hero caption, and `EL.modes` stacking on mobile. Port them before rebuilding from these files.

After the build:
- The Month C value row on desktop pricing was switched to vertical so its label doesn't wrap.
- Long text links and eyebrows in both mobile frames now fill and wrap.

## v2 (2026-12-02)
Built from Claude in Chrome (the extension conflict was gone), with no MCP calls. The 40 KB script went into the Figma tab through a temporary file input and `file_upload`, then ran with `new Function`. `bands.js` now carries the v1 inline changes (split worked example, hero caption, stacked modes on mobile) plus new pieces: `people` and `cards` bands, `bullets` and `opts` elements, an optional secondary link on the ink CTA, paragraphs after an element (`after`), column subtitles, eyebrows optional everywhere, and a change log beside the mobile frame. Mobile fixes (nav gap, cycle legend, FAQ review-aid label) are ported back too.

Open from v2: Brandon to confirm that annual goals are the focus (Step 1 copy) and that monthly is the recommended cycle (Step 3); Gemini prompts for the two role photos; Grant's stray text node `180:2` (a copy of his request) sits on the page at x 305.

## v3 (2026-12-08): hi-fi draft for Brandon
This is v2 with Grant's 27 comments applied to desktop and mobile. Steps 2 and 3 now show real product renders (`docs/brand/assets/product-views/examples/pillar-how-it-works-{week,report}.json`). They're uploaded with the script through the temporary file input, turned into image hashes in the page (`window._imgHash`), and placed by the new `img` visual. The worked example and the report render share one set of numbers: a $25 stake and a $5 forfeit. The four persona-photo slots carry Gemini prompts HIW-1 to HIW-4, from `docs/marketing/how-it-works-media-prompts-2026-12-08.md`. New in `bands.js`: `img` visuals, a mixed `body` list in split bands (paragraphs and elements), and a caption under the panel in the split worked example. If Claude in Chrome says "Cannot access a chrome-extension:// URL" on a Figma tab, open the file in a new tab; that worked on 2026-12-08.

## Open
- **How It Works v3:** the four Gemini photos are placed (2026-12-10) by swapping the placeholder frames in Figma for image fills, so re-running `out/how-it-works-v3.js` would bring the placeholders back. HIW-4 is a composite with the real report screen, plus an "Illustrative" caption (it pushes the Members title about 20 px below the leader title). Crops and scripts: `docs/brand/assets/site-imagery/` (`out/hiw-*.jpg`, `hiw/`). Mobile fairness is a swipe row (2026-12-10, `cards` band `swipe:true`; change log rows 28-29). Grant's 2026-12-10 comments are applied in Figma and in the data: "Start with yearly goals" above Step 1 (goals are set once a year) and "Then every cycle runs the same way" above Step 2 (steps 2-4 repeat), with the step headings at H3 size (`split` band `intro`, `h3`), and Roles before What repeats (change log rows 30-31). Brandon's product-claim answers (2026-12-14) are applied to the data and patched in place in Figma (2026-12-15): see `notes/inbox-plans/2026-12-15-how-it-works-brandon-product-claims.md`. Patch the Figma text in place rather than re-running the out script. Still open: Grant's review, and three held claims (five-minute setup, no monthly fee, monthly as the recommended cycle).
- **Pricing:** the Doc's Month C processing line and meta description were garbled when the Doc was written (bash `$` expansion). The mockup shows the corrected line, and the Doc still needs the fix.
- **How It Works:** the copy needs Grant's review in Figma before it becomes a copy doc.
- **Media:** the hero media choice, then placing the week-board, report-close and persona images.
