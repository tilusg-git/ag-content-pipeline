# /how-it-works v3: media prompts (2026-12-08)

These are the image prompts for the How It Works hi-fi draft (Figma frame on page "Core Product Pillars · v1", x 9000), written from Grant's comments on v2. There are four persona photos for Gemini and two product screens. All six are placed in v3 (photos on 2026-12-10, logged in `docs/brand/assets/site-imagery/manifest.md`). Their prompts are here so either one can be re-run.

Imagery rules: brand standards §16 (`docs/brand/website-imagery-guidelines.md`). Log every photo you pick in `docs/brand/assets/site-imagery/manifest.md`.

## Gemini persona photos

Add the shared **style line** to the end of every prompt (from `pillar-media-plan-2026-11-03.md` §9):

> Photorealistic candid documentary photo, natural daylight, warm-neutral colors with slightly muted saturation, shallow depth of field, ordinary real-life setting. No visible faces: people are seen from behind, cropped at the shoulders, or as hands only. No logos, brand names, app screens, celebration poses, or posed stock-photo smiles.

Generate 3 or 4 variations of each, then save the ones you pick in Drive "Website Images" under any name. Text on notebooks should stay unreadable. Blurred background faces are fine; in-focus faces are not.

| # | Slot (desktop / mobile crop) | Ratio |
|---|---|---|
| HIW-1 | Hero (520×440 / 335×283) | 6:5 |
| HIW-2 | Step 1, Set individual goals (520×440 / 335×283) | 6:5 |
| HIW-3 | Roles, the group leader (576×357 / 335×208) | 16:10 |
| HIW-4 | Roles, members (576×357 / 335×208) | 16:10 |

**HIW-1 · Hero: a small group mid-meeting**
> A small group of five adults around a wooden kitchen table in the evening, mid-meeting. The camera is behind one person at the head of the table who leads, with an open notebook and a pen in hand, seen from behind and cropped at the shoulders. The others sit around the table with mugs and notebooks, shown as hands, forearms and shoulders, and their faces are out of frame or soft in the background. Warm lamp light mixed with the last daylight from a window. 6:5, subject slightly left of center.

**HIW-2 · Step 1: presenting commitments**
> Over-the-shoulder view of one person at a meeting table, holding open a notebook with a short handwritten list of three lines, as if reading it out to the group. Across the table, two other people listen, cropped at the chest with hands resting near coffee cups. A church fellowship hall or community room setting: plain folding table, simple chairs, soft window light. The handwriting is slightly out of focus so no words are readable. 6:5.

**HIW-3 · Roles: the group leader**
> A person standing at the end of a long table in a living room, leaning forward with both hands on an open notebook, talking to a small seated group. Seen from behind and slightly to the side, cropped at the shoulders. The seated group appears as shoulders and hands in the soft foreground and background. Evening, warm practical light. 16:10, wide framing with room on the right.

**HIW-4 · Roles: a member submitting their report in the app** (revised 2026-12-10: members file their report in the app; placed 2026-12-10 as a composite, see the site-imagery manifest)
> Over-the-shoulder view of a person sitting at a kitchen table in the morning, holding a smartphone in one hand at a comfortable reading angle and tapping the screen with the thumb of the other hand. The phone screen faces the camera squarely and is filled with a plain, evenly lit white screen with no text, icons or interface. A mug and an open paper planner sit on the table beside them. Cropped at the shoulder, no face in frame. Early morning window light from the left. 16:10, phone slightly right of center and large enough to read clearly.

Use the shared style line, but leave out "app screens" for this one. Gemini can't draw our real interface, so ask for a blank screen. We then place the real mobile report render (`product-views`, `layout: "mobile"`, the Ready to file panel) on the screen in Figma, with the "Illustrative" caption. If Gemini still puts UI on the screen, regenerate it or add "the screen is completely blank white" to the prompt.

## Product screens: prompts for Claude

Both use the product-view renderer, which renders the app's own markup and stylesheet with sample data. Paste either prompt into a Claude Code session in the AccountabilityGuild folder.

**Step 2 · Week board** (placed in v3 as `out/pillar-how-it-works-week-2000x1200-bare.png`)
> Using `docs/brand/assets/product-views` (read its README first), render a bare `week-board` for the /how-it-works Step 2 slot with one commitment per tracking style, using the page's own sample commitments: faith "Morning prayer, every day" as daily marks (a mostly kept week with one note and one skip, today still open), fitness "Lift three times a week" as a running count at 2 of 3, and family "Family dinner every Sunday, phones away" as tracked at the cycle report. Use demo-clock tokens for the dates, not fixed dates. Save the spec as `examples/pillar-how-it-works-week.json`, render it at 2000x1200, check the PNG, and place it in the Step 2 slot of the How It Works frame in Figma (page "Core Product Pillars · v1") at 560 px wide on desktop and full width on mobile, with the caption "Illustrative: sample data in the Accountability Guild app."

**Step 3 · Cycle-close report** (placed in v3 as `out/pillar-how-it-works-report-1080x1240-bare.png`)
> Using `docs/brand/assets/product-views` (read its README first), render a bare `report-close` for the /how-it-works Step 3 slot that matches the page's worked example exactly: a monthly cycle with a $25 stake across five commitments ($5 each). Lift three times a week, Read 20 pages five days a week, Family dinner every Sunday phones away, and Morning prayer every day are kept at 100%, and Two hours of deep work four days a week is missed at 0%. That gives kept 4/5, forfeit $5, returned $20, ready to file, with no masthead tally. Save the spec as `examples/pillar-how-it-works-report.json`, render it at 1080x1240, check that every money value agrees, and place it in the Step 3 slot at 520 px wide on desktop and full width on mobile, with the "Illustrative" caption.
