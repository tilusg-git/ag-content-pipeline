# /how-it-works · Core Product Pillar · build hand-off

*Generated 2026-12-15 by `notes/figma-product-pillars/export-handoff.js` from `how-it-works-v3.js`, the data the Figma frames were built from. Don’t edit this file by hand; change the data and rerun.*

**Status:** v3, with Brandon’s product-claim answers of 2026-12-14 applied (map: [`notes/inbox-plans/2026-12-15-how-it-works-brandon-product-claims.md`](../../notes/inbox-plans/2026-12-15-how-it-works-brandon-product-claims.md)). Approved for hand-off by Grant 2026-12-15. **One open item:** the close CTA sub line waits on Brandon (see Band 10).

**Design:** Figma desktop 1440 `194:2` https://www.figma.com/design/l27WIk0vje0syTYWN2iZee?node-id=194-2 and mobile 375 `194:469` https://www.figma.com/design/l27WIk0vje0syTYWN2iZee?node-id=194-469 (band notes between them, change log `194:869`).

**Route:** `/how-it-works`, replaced in place (same URL, no redirect). It stays in the sitemap. **SEO requirements:** [`docs/marketing/how-it-works-pillar-seo-requirements-2026-12-15.md`](../../docs/marketing/how-it-works-pillar-seo-requirements-2026-12-15.md).

**Layout:** a Core Product Pillar (landing-page layout), styled like the live homepage: bone and panel bands, Newsreader headings, an *italic ember* span where marked, ink buttons, no eyebrows, no byline, no date. Text marked *like this* in a heading is the italic ember span. Every product screen carries the caption “Illustrative: sample data in the Accountability Guild app.”

---

## Band 1 · Hero

**H1:** How it works: set goals, report back, *be accountable*.

**Sub:** For anyone leading a small group. Get members to commit, set your reporting and meeting cycle, and agree on what’s at stake.

**Buttons:** “Start a group →” (`/create-account`, via `siteHref()`) as the primary button, and “See pricing →” (/pricing) as a text link.

> **Media · Persona photo (HIW-1)** (520×440 desktop / 335×283 mobile). File: [hiw-1-hero.jpg](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/site-imagery/out/hiw-1-hero.jpg). Public name: `how-it-works-hero-group-meeting.webp`. Alt: “Hands, notebooks and mugs around a wooden kitchen table during a small group meeting.” Loading: Eager, `priority` (LCP image).

## Band 2 · How a small group runs one cycle

**H2:** How a small group runs one cycle

A small group meets so each member follows through on what matters to them. Each person makes commitments: specific things they’ll do between meetings, like lifting three times a week, that the group can check.

**Timeline** (seven numbered steps in a row on desktop, a vertical list on mobile; step 1 has an ink dot, steps 2-7 ember dots):

1. **Goals and commitments set**: When the group forms. Members can add or edit goals during the year.
2. **Cycle opens**: Weekly, every 2 weeks, every 4 weeks, monthly or quarterly.
3. **Progress tracked**: Optional: check off or count, daily, weekly or monthly, or just report.
4. **Cycle ends**: The period closes on the date the group set.
5. **Reports due**: Two days after the cycle ends, by default.
6. **Close and charges**: After the deadline, misses are charged to saved cards automatically.
7. **Kitty updated**: Net forfeits land in the kitty. The next cycle opens.

**Legend:** ink dot “Once, when the group forms”, ember dot “Repeats every cycle”.

**Caption:** Illustrative: a monthly cycle.

## Band 3a · Step 1

**H2 (section intro above the step):** Start with your goals

Each member writes goals for the group and turns them into commitments they report on every cycle. Goals can be added or edited during the year; some changes apply from the next cycle.

**H3:** 1. Set individual goals

Each member decides what they want to accomplish, then breaks it into commitments: what they’ll do every cycle to get there.

Members write their commitments ahead of the meeting and present them to the group. The group leader sets the shared rules:

- How often members report
- How reports are scored: by percentage or pass/fail
- Whether everyone has the same amount at stake, or each member chooses their own

| Hard to check | Easy to check |
|---|---|
| Get healthier | Lift three times a week |
| Read more | Read 20 pages, five days a week |
| Be more present at home | Family dinner every Sunday, phones away |

**Link:** “How to set goals your group can check →” (/goal-setting)

> **Media · Persona photo (HIW-2)** (520×440 / 335×283). File: [hiw-2-step1.jpg](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/site-imagery/out/hiw-2-step1.jpg). Public name: `how-it-works-presenting-goals.webp`. Alt: “A member reads a short list of goals from a notebook to two people across a folding table.” Loading: Lazy.

## Band 3b · Step 2

**H2 (section intro above the step):** Then every cycle runs the same way

Whether your group reports weekly, monthly or quarterly, each cycle has the same three steps: track progress, report back, and close the cycle.

**H3:** 2. Track progress your way

How you track is up to you, and each commitment can work differently. Tracking as you go makes the report quick to write: when the cycle ends, the record your group will read is already there.

**Tracking modes** (three labelled rows):

- **Check**: Mark it done each day, week or month. Add a note or a proof photo if you like.
- **Count**: Log a number toward a target, like three lifts a week.
- **Report only**: Record no marks and report the result at the close.

> **Media · Product screen: week board** (560 wide desktop / full width mobile). File: [pillar-how-it-works-week-2000x1200-bare.png](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/product-views/out/pillar-how-it-works-week-2000x1200-bare.png). Public name: `how-it-works-week-board.webp`. Alt: “The Accountability Guild week board with three commitments: morning prayer marked daily, lifting counted toward three a week, and family dinner tracked at the cycle report.” Loading: Lazy. Render spec: `docs/brand/assets/product-views/examples/pillar-how-it-works-week.json`.

## Band 3c · Step 3

**H3:** 3. Report back each cycle

The group leader picks a cycle that matches how often the group meets. Each member reports on every commitment in their own words. Reports are due two days after the cycle ends by default, and the timing can be changed. Submitted reports are shared with your group.

**Cycle options** (a ruled list, none highlighted):

| Cycle | Fits |
|---|---|
| Weekly | Short training blocks or sprints. |
| Every 2 weeks | Groups that meet twice a month. |
| Every 4 weeks | A steady rhythm that ignores month lengths. |
| Monthly | One report for each monthly meeting. |
| Quarterly | Long projects with fewer check-ins. |

If you meet soon after a cycle ends, set the deadline so every report is in before the meeting.

> **Media · Product screen: cycle report** (520 wide desktop / full width mobile). File: [pillar-how-it-works-report-1080x1240-bare.png](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/product-views/out/pillar-how-it-works-report-1080x1240-bare.png). Public name: `how-it-works-cycle-report.webp`. Alt: “A cycle report with $25 at stake: four commitments kept, one missed, and a $5 forfeit ready to file.” Loading: Lazy. Render spec: `docs/brand/assets/product-views/examples/pillar-how-it-works-report.json`.

## Band 3d · Step 4

**H3:** 4. Review the reports and close the cycle

Your group exists so each member does what they said they would, and the reports show the progress everyone made. As the leader, you read them, and the cycle closes on its own.

The amount at stake backs it up. Agreed before the first cycle, it makes the expectation plain: do what you said, or pay for the part you didn’t.

- The amount at stake is split evenly across your commitments.
- With percentage scoring, a partial result costs a partial share: half done on a $5 commitment costs $2.50. With pass/fail, a miss costs the full share.
- No report costs the full amount, and nobody pays more than their amount at stake.
- After the report deadline, charges run automatically on the saved card.

Each forfeit collected, less $1 and card processing, goes to your group’s kitty, the shared pot your group decides how to use: a retreat, a dinner, a donation. Only the group leader pays it out, and every withdrawal shows its amount and reason to the group.

**Link:** “See where the money goes →” (/pricing)

> **Media · kitty card**, built as HTML (not an image). Label “GROUP KITTY”, balance **$86.40**, sub line “Available to withdraw · updated at each close”, then a “WITHDRAWALS” list: “Holiday dinner deposit” (Paid by the group leader · reason shown to the group) $60.00. Caption: “Illustrative: sample data in the Accountability Guild app.”

## Band 4 · Worked example

**H2:** Example: one member’s monthly report

This group set $25 at stake per monthly cycle. The member below reported on five commitments, so each was worth $5.

Four were kept and one was missed, so the forfeit was $5. The other $20 stayed with the member.

**Link:** “Where a forfeit goes, fee by fee →” (/pricing)

> **Media · ledger panel**, built as HTML. Tag “MONTHLY REPORT”, title “Four kept, one missed”, setup line “Each commitment costs only the share that was missed.”. Rows:
> - Lift three times a week · Kept · $0
> - Read 20 pages, five days a week · Kept · $0
> - Family dinner every Sunday · Kept · $0
> - Morning prayer, every day · Kept · $0
> - Two hours of deep work, four days · Missed · $5
> - **Forfeit at the close** · **$5.00** (ember)
>
> Caption under the panel: “Illustrative: sample data in the Accountability Guild app.”

## Band 5 · Mid-page CTA (ink band)

**H2:** Run your next cycle here.

**Button:** “Start a group →” (`/create-account`, via `siteHref()`) (light filled button on the ink band), plus “See pricing →” (/pricing).

## Band 6 · Roles

**H2:** A leader who keeps it running, members who follow through

Whether you’re bringing an existing group or forming a new one, every group has one leader and its members.

**H3:** The group leader

The leader sets up the group, invites members and agrees the rules with them: how often you report, how reports are scored, and whether everyone has the same amount at stake. Each cycle they read the reports, handle anything held at the close, and can move one period’s dates for a holiday.

They also look after the kitty. Only the leader can pay it out, and the group sees the amount and reason for every withdrawal. Leading usually falls to whoever already runs the meetings: a coach, a small-group leader, the friend who sends the calendar invite.

> **Media · Persona photo (HIW-3)** (576×357 / 335×208). File: [hiw-3-leader.jpg](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/site-imagery/out/hiw-3-leader.jpg). Public name: `how-it-works-group-leader.webp`. Alt: “A group leader leans on an open notebook at the end of a table while members write.” Loading: Lazy.

**H3:** Members

Members write their own commitments, present them to the group and report back each cycle. How they track along the way is up to them.

The group is why it works: the people you see every month read your report. A saved card covers misses, and any member can ask for a charge to be reviewed from Billing.

> **Media · Persona photo with the real report screen composited on the phone (HIW-4), captioned "Illustrative: sample data in the Accountability Guild app."** (576×357 / 335×208). File: [hiw-4-member.jpg](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/site-imagery/out/hiw-4-member.jpg). Public name: `how-it-works-member-report.webp`. Alt: “A member holds a phone showing the Accountability Guild report screen, ready to submit.” Loading: Lazy.


## Band 7 · What repeats

**H2:** You set up your group once. Every cycle follows the same steps.

Bring a group you already meet with, or start a new one with a few friends.

**Three columns** (the middle one has an ink outline):

**You, once**
- Invite your members
- Choose the cycle, the scoring and how stakes are set
- Each member writes and presents their commitments
- Everyone saves a card

**Every cycle**
- Members track progress the way each commitment needs
- Every member reports on each commitment
- After the deadline, misses are charged and the kitty is updated

**Reminders, every cycle** (sub line: “Sent by email, following each member’s notification settings.”)
- An email when the report window opens
- A reminder in the last 12 hours before reports are due, to anyone who hasn’t reported
- A follow-up a few days after the deadline if a report was missed

**Footnote:** Each cycle the group leader reads the reports, reviews anything held at the close, and can move one period’s dates for a holiday.

## Band 8 · Fairness

**H2:** Why there’s money at stake, and how it stays fair

A set amount at stake gives every commitment weight: a miss costs something real, not just an awkward moment at the meeting. These rules keep it fair.

**Six numbered cards** (3×2 on desktop; a swipe row on mobile with dots and “Swipe for more”). Card titles are H3.

01. **You pay only for what you missed.** With percentage scoring, a partial result costs a partial share. Nobody pays more than their amount at stake.
02. **Your report stays yours.** Edit it until the close and amend it for seven days after. The leader can’t edit it, and earlier versions are kept.
03. **No commitments, no automatic charge.** A member with none at the close goes to the group leader for review.
04. **Late still counts for something.** A late first report earns a credit of 10% of the missed-report forfeit, used against your next cycle’s charge.
05. **Charges can be reviewed.** Ask for a review of a charge from Billing and give a reason. The group leader approves or declines, with a reason.
06. **Every payout is visible.** Each kitty withdrawal shows its amount and reason to the whole group.

## Band 9 · Frequently asked questions

**H2:** Frequently asked questions

Questions are H3; answers are visible on load (no accordion that hides them from the HTML).

**Do we have to track every day?**
No. Tracking is optional. A commitment can be checked off or counted, daily, weekly or monthly, or you can just report at the end of the cycle.

**How is a forfeit worked out?**
Your amount at stake is split evenly across your commitments. With percentage scoring each one costs only the share you missed; with pass/fail a miss costs the full share. No report costs the full amount.

**Can everyone see my report?**
Submitted reports are shared with your group.

**Who sets the rules?**
The group leader sets the cycle and how reports are scored. The group can use one amount at stake for everyone, or let each member choose their own.

**What happens to the money?**
It goes into the group’s kitty, less $1 and card processing. The pricing page shows the math.

**Link:** “More answers in the FAQ →” (/faq)

## Band 10 · Close CTA

**H2:** Help your group *be more accountable*.

**Sub:** $1 plus card processing, only when a forfeit is collected.

> **Waiting on Brandon (2026-12-15).** If he confirms both “Set it up in five minutes” and “No monthly fee”, the sub becomes: “Set it up in five minutes. No monthly fee; $1 plus card processing only when a forfeit is collected.” If he confirms only one, drop the other sentence. Until he answers, ship the line above.

**Button:** “Start a group →” (`/create-account`, via `siteHref()`), plus text links “See pricing →” (/pricing) and “Read the FAQ →” (/faq).

---

## Link map

| Link text | Target |
|---|---|
| Start a group | `/create-account`, via `siteHref()` |
| See pricing | /pricing |
| How to set goals your group can check | /goal-setting |
| See where the money goes | /pricing |
| Where a forfeit goes, fee by fee | /pricing |
| More answers in the FAQ | /faq |
| Read the FAQ | /faq |

Tag each “Start a group” placement (hero, mid-page band, close) with its own `PublicSignupCta` context.

## Media list

| Slot | Kind | File | Public name |
|---|---|---|---|
| Hero | Persona photo | [hiw-1-hero.jpg](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/site-imagery/out/hiw-1-hero.jpg) | `how-it-works-hero-group-meeting.webp` |
| Step 1 | Persona photo | [hiw-2-step1.jpg](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/site-imagery/out/hiw-2-step1.jpg) | `how-it-works-presenting-goals.webp` |
| Step 2 | Product screen: week board | [pillar-how-it-works-week-2000x1200-bare.png](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/product-views/out/pillar-how-it-works-week-2000x1200-bare.png) | `how-it-works-week-board.webp` |
| Step 3 | Product screen: cycle report | [pillar-how-it-works-report-1080x1240-bare.png](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/product-views/out/pillar-how-it-works-report-1080x1240-bare.png) | `how-it-works-cycle-report.webp` |
| Roles · leader | Persona photo | [hiw-3-leader.jpg](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/site-imagery/out/hiw-3-leader.jpg) | `how-it-works-group-leader.webp` |
| Roles · members | Persona photo with the real report screen composited on the phone | [hiw-4-member.jpg](https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/docs/brand/assets/site-imagery/out/hiw-4-member.jpg) | `how-it-works-member-report.webp` |

The kitty card (Step 4) and the ledger panel (worked example) are HTML, not images. Persona photos are AI-generated (Gemini) with no in-focus faces; sources and crops are logged in `docs/brand/assets/site-imagery/manifest.md`. Each photo is one crop; use `object-fit: cover` for the mobile size.
