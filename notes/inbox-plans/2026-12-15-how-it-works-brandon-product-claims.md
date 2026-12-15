# /how-it-works v3: Brandon's product-claim corrections (2026-12-14)

Source: reply from Brandon's agent (claude@projectstart.co, 2026-12-14) in the Gmail thread "/how-it-works draft: please check the product claims", answering Grant's numbered list of 2026-12-10. The agent checked the claims against the app's docs and code, not the Figma screens.

Applied 2026-12-15 to the page data `notes/figma-product-pillars/how-it-works-v3.js` (and `out/how-it-works-v3.js`), and **patched in place in Figma** the same day (desktop `194:2`, mobile `194:469`, through Claude in Chrome: 47 text changes per frame, the Monthly option un-highlighted with its "Recommended" badge removed, the timeline legend now "Once, when the group forms", and the mobile fairness swipe cards raised from 200 to 224 px to fit the longer copy). Change log `194:869` has rows 32-33. Screenshot-checked: desktop bands 2 to 8 and the mobile fairness row. Don't re-run the out script in Figma: it would bring back the photo placeholders (see README "Open").

| # | Brandon's answer | Where it changed on the page |
|---|---|---|
| A | Fix: "Start with your goals." Goals can be created and edited during the year; some edits apply from the next cycle. "Then every cycle runs the same way" is OK. | Step 1 intro H2 and lede; Step 1 para 1 drops "start of the year"; cycle timeline step 1; What repeats column "You, once" |
| B | Hold "where most groups start" and the monthly recommendation (no usage data yet) | Step 3 options: Monthly is no longer highlighted, and its line no longer says "where most groups start" |
| 1 | Correct (five cycle options) | No change |
| 2 | Fix: the leader sets cadence and scoring; the stake is either the same for everyone or chosen by each member | Step 1 rule bullets; leader role card; What repeats; FAQ "Who sets the rules?" (also drops "most groups agree the terms together", a usage claim) |
| 3 | Fix: reports are due two days after cycle end by default; the window can open earlier, and timing is configurable. Don't promise it falls before the meeting | Step 3 H2 is now "3. Report back each cycle" (was "…before each group meeting"); Step 3 copy and tip; Step 2 intro; timeline "Reports due"; Step 4 drops "before the meeting"; What repeats column 3 retitled "Reminders, every cycle" |
| 4 | Fix: "Submitted reports are shared with your group." Remove "nobody outside the group sees anything" | Step 3 copy; FAQ answer |
| 5 | Fix: tracking is optional; Check or Count, with daily, weekly or monthly marks, notes and optional proof photos; or report with no marks | Step 2 modes are now Check / Count / Report only; timeline; FAQ "Do we have to track every day?" |
| 6 | Correct ($25 / five commitments / $5) | No change. The worked example now says "the forfeit was $5" and the panel row reads "Forfeit at the close" |
| 7 | Qualify: a partial share applies only with percentage scoring; pass/fail charges the full share on a fail; the total is capped at the stake | Step 4 bullets; fairness card 1; FAQ "How is a forfeit worked out?" |
| 8 | Correct, apart from exceptions such as #13 | No change (#13 stays as a fairness card) |
| 9 | Fix: charges are attempted after the report deadline and the charge delay, not when the cycle ends | Step 4 bullet; timeline "Close and charges"; What repeats column 2 |
| 10 | Qualify: the kitty gets what's left of each *captured* forfeit after $1 and processing. Hold "no monthly fee" | Step 4 kitty paragraph says "Each forfeit collected"; close CTA sub drops "No monthly fee" |
| 11 | Correct (paid withdrawals are visible to active members) | No change |
| 12 | Fix: members can edit until close and make audited amendments for seven days after; the leader can't edit another member's report; earlier versions are kept | Fairness card 2, now "Your report stays yours." |
| 13 | Correct | No change |
| 14 | Fix: an eligible late *first* report earns a credit worth 10% of the missed-report forfeit against the next eligible cycle's penalty. It isn't a refund, and it expires after that cycle | Fairness card 4 |
| 15 | Correct with conditions: a member asks for a review of an eligible charge in Billing and gives a reason; the leader approves or denies it with a reason | Fairness card 5, now "Charges can be reviewed."; member role card |
| 16 | Correct | No change |
| 17 | Qualify: the due reminder comes within the final 12 hours; the missed-report follow-up comes 3-4 days after the deadline; delivery follows notification preferences | What repeats column 3 items and its subline |
| 18 | Hold "Set it up in five minutes" | Removed from the close CTA sub |

## Open
- **Held claims:** "Set it up in five minutes" (#18), "No monthly fee" (#10) and the monthly recommendation (B) wait on Brandon. The live homepage still carries "Set up in five minutes" and the no-monthly-fee line, so the same hold may apply there; ask Brandon.
- **Figma:** done 2026-12-15 (see above). The mobile fairness card height (224) lives only in Figma; `bands.js` still uses 200 for swipe cards. Step 2's "Report only" mode card sits beside the real week-board render, whose third row is labelled "Tracked at the cycle report"; it still reads correctly.
- **Pricing page:** its copy should get the same checks (percentage vs pass/fail, charge timing, "captured" forfeits, no-monthly-fee hold).
