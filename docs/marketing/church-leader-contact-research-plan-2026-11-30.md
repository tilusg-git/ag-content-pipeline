# Church leader contact research plan (2026-11-30)

**Goal:** build a small, accurate list of church leaders who run or oversee groups (small groups, discipleship, men's and women's ministry) for **manual, personal outreach** about Accountability Guild. This plan covers finding and qualifying contacts only. Message copy and sending come later.

**Status:** Pilot: Dakota County, MN, sent by Grant from personal Gmail (§5, §6). Batch 1 researched 2026-11-30 by hand (web search plus church sites, no Places API yet): 21 churches with an email in the sheet, assigned to Days 1–3 (4 without a published email were dropped, per the list rules in §1). Days 4–5 still need about 15–20 more churches (Eagan, Apple Valley, Inver Grove Heights, West St. Paul, Mendota Heights and Farmington are thin so far). Templates for tracks A, B, C, W and the follow-up approved by Grant 2026-11-30 (Templates tab): a local intro from Jordan, "my brother and I built an app" (Brandon not named), goals called commitments, a $25-a-month stake example, no monthly subscription, $1 fee plus card processing per forfeit, and an ask for an honest read. All 21 Days 1–3 emails are drafted in the sheet, awaiting Grant's per-row OK. **Day 1 sent 2026-11-30** (8 emails). **Days 4–5 researched and drafted 2026-11-30** from the surrounding counties (Grant's call): 18 churches in Scott (Jordan, Prior Lake, Shakopee), Rice (Northfield), Washington (Cottage Grove) and Goodhue (Cannon Falls), found via web search and each church's own site; churches with no published email were dropped. Every draft body carries the full signature, opt-out line, and the bold/link formatting Grant set from Day 1 (see the Templates tab).

> **Where the data lives:** this repo is public. Contact lists (names, emails, phone numbers) go in a private Google Sheet in Drive, never in this repo. This doc holds method only.

---

## 1. Who we're looking for

Churches differ by size, and so does who to contact:

| Church size (weekly attendance) | Who usually owns groups | Who to contact first | Fallback |
|---|---|---|---|
| Large (1,000+) | A dedicated small groups, community or discipleship pastor, often with staff | Small groups / groups / community / discipleship pastor or director | Men's ministry director, executive pastor |
| Mid (250–1,000) | An associate pastor wearing 2–3 hats (groups + adults + outreach) | Associate pastor whose title or bio mentions groups, adults or discipleship | Executive pastor, church administrator |
| Small (under 250) | The senior pastor, or a volunteer lay leader | Senior / lead pastor | The general office email, asking to be pointed to whoever leads groups |

**Title keywords to match on staff pages:** small groups, groups, life groups, community groups, connect groups, home groups, discipleship, spiritual formation, adult ministries, men's ministry, women's ministry, care, connections, executive pastor, associate pastor.

**List rules (Grant, 2026-11-30):**
- **Multi-campus churches get one row and one contact** across all their campuses, including campuses outside Dakota County (for example Hosanna: Lakeville, Rosemount, Shakopee, Northfield; River Valley: Apple Valley, Eagan, Lakeville and more). Prefer a church-wide groups or adult ministries lead over a campus pastor, and list the other campus contacts in the row's Next step column as alternates only.
- **Churches Grant or Brandon attend are warm (track W), not cold.** Grant attends Hosanna's Shakopee campus.
- **No published email, no row.** If a church's site gives only a contact form or phone number, leave it off the list.

**Best-fit signals** (rank these churches higher):
- A men's ministry or accountability-group program is listed (closest fit to how AG is used today: faith goals, recurring reporting).
- Groups meet on a set cycle (weekly or monthly).
- A "groups" page with a sign-up or group finder (they already run groups at scale).
- A New Year / goal-setting / "spiritual disciplines" series or campaign (fits yearly goal setting, see the P4 and P7 pillars).

---

## 2. Where to find churches (the seed list)

Ranked by usefulness for us. Check each source's terms of use before collecting from it; several denominational directories allow public lookup but not bulk or commercial use, so use them to find churches, then get contacts from each church's own website.

### A. Lists of larger churches (best for the "small groups pastor" segment)
- **Hartford Institute for Religion Research, megachurch database:** US churches with 2,000+ attendance, with city and website. A ready-made list of the churches most likely to have a dedicated groups pastor.
- **Outreach 100** (largest and fastest-growing churches, published yearly by Outreach Magazine).
- **Small-group ministry networks and conferences:** speaker and attendee churches for groups-focused events and communities (for example the Small Group Network and church-groups conferences). Their speakers are exactly our title. Use them to pick churches, not to copy attendee lists.

### B. Denominational "find a church" directories (good for coverage by area and size)
Most have a public church locator with name, address, website and sometimes pastor name:
- Southern Baptist Convention (church search), United Methodist Church (Find-a-Church), Assemblies of God, Presbyterian Church in America, Evangelical Free Church, Anglican Church in North America, Christian & Missionary Alliance, ELCA, Church of the Nazarene, Vineyard USA, Acts 29 (church network).
- Non-denominational churches aren't in these, so pair with source C.

### C. Map search by area (good for small and non-denominational churches)
- **Google Places API** (Text Search for "church" in a city or ZIP): returns name, address, phone, website and rating count. Use the official API, not scraping Google Maps (its terms forbid scraping). Rating count is a rough size proxy.
- Pick a pilot metro first (see §5) rather than going national.

### D. People-first sources (find the person, then the church)
- **LinkedIn search** by title ("small groups pastor", "discipleship pastor", "groups director", "men's ministry director"). Good for finding names at large churches; use it for manual research only, since LinkedIn's terms forbid automated scraping.
- **Church job boards** (ChurchStaffing.com, Vanderbloemen, denominational job boards): a church hiring a groups pastor is investing in groups right now, a strong timing signal.
- **Podcasts, blogs and books on small-group ministry:** hosts and authors are groups pastors and may share AG with their network.

### E. Warm paths (highest reply rate, do these first)
- Brandon's own group and church contacts, and anyone in the beta who attends a church with groups.
- Ask each warm contact for one introduction to the person who runs groups at their church.

### F. Paid data (optional, later)
- Business data vendors (Data Axle / InfoUSA and similar) sell church lists by NAICS code 813110 (religious organizations) with size and contact fields. Expensive and often stale; only worth it if the pilot works and we want volume.
- Email finders (Hunter, Apollo) can guess staff email patterns (firstname@church.org). Always verify before sending.

---

## 3. Where the contact details come from

For each church in the seed list, the church's **own website** is the main source. Most churches publish staff names, titles and often emails, because they want to be contacted. Pages to check, in order:
1. `/staff`, `/our-staff`, `/team`, `/leadership`, `/about/staff`, `/who-we-are`
2. `/groups`, `/small-groups`, `/community`, `/connect`, `/mens`, `/men`
3. `/contact` (general office email as a fallback)
4. The site footer, and staff bio pages

Many church sites run on a few platforms (Squarespace, Wix, WordPress, Church Plant Media, Clover, Nucleus, Ekklesia 360), so page paths are fairly predictable.

If no email is listed, use (in order): a contact form addressed to the person by name, the general office email asking to be pointed to whoever leads groups, or a verified pattern guess.

---

## 4. Automated research pipeline (proposed)

A small Node script set (Node, not Python, to match the other tooling here), run in batches of ~50 churches, writing to the private Google Sheet. Every row gets a human check before any outreach.

| Step | What it does | Tool |
|---|---|---|
| 1. Seed | Pull churches for one metro (Places API) or import a list (megachurch database, a denomination's locator results). Fields: church name, city, state, website, phone, source. | Places API / CSV import |
| 2. Dedupe | Merge by website domain. | Script |
| 3. Fetch | For each website, fetch the homepage and the likely staff/groups pages from §3 (respect robots.txt, 1 request every few seconds, identify the client generically). | Script |
| 4. Extract | Have Claude read each page's text and return: staff names, titles, emails, phone; whether the church has small groups, men's ministry, a groups finder; meeting cadence if stated; size hints (number of campuses, service times, staff count). | Claude API, structured output |
| 5. Classify | Size tier (large / mid / small, from staff count and campuses), best contact (per §1 table), fit score (per §1 signals), and which message track they'll get later (dedicated groups pastor vs. multi-hat pastor). | Script rules + Claude |
| 6. Verify | Check emails with a verification service (for example ZeroBounce or NeverBounce) before any send; mark pattern-guessed emails as "guessed". | Verification API |
| 7. Review | Grant or Brandon spot-checks each batch in the Sheet and marks rows "ready", "skip" or "warm intro instead". | Google Sheet |

**What the script never does:** send email, fill in contact forms, or collect from sites whose terms forbid it.

---

## 4a. Tracking sheet (private Google Sheet)

**Created 2026-11-30** in Grant's personal Drive (private, not shared): "AG church outreach, Dakota County pilot", https://docs.google.com/spreadsheets/d/1xID8ylDaZ689BajbjrTxBN--QRHRptzMX2yVnrHd8a0/edit. Dropdowns on Send day, Status, Email source, Message track, Size tier, yes/no fields and fit score. Rows turn green at "approved" and red at "do not contact"; Follow-up due fills itself from the sent date (days set in Templates!B1) and highlights once due. Don't type in the Follow-up due column; one formula in O2 fills it.

One row per contact, laid out so Grant can work left to right on send day: who, what to send, then what happened. Research columns sit at the far right, out of the way.

**Tab "Outreach" (the working tab):**

| # | Column | Filled by | Notes |
|---|---|---|---|
| 1 | Send day | Claude | Day 1–5 of the send week (§5), so each day's batch is a filter away. |
| 2 | Status | Claude, then Grant | researched → drafted → approved → sent → follow-up sent → replied / no reply / not interested / **do not contact** |
| 3 | Church | Claude | |
| 4 | City | Claude | |
| 5 | Contact name | Claude | |
| 6 | Title | Claude | As written on the church's site. |
| 7 | Email | Claude | |
| 8 | Email source | Claude | site / office / guessed (guessed only if verified) |
| 9 | Message track | Claude | **A** dedicated groups pastor · **B** multi-hat pastor (senior / associate) · **C** men's or women's ministry lead · **W** warm intro |
| 10 | Personal hook | Claude | The one specific detail the email opens with, with its source URL (for example "Men's ministry meets first Saturday monthly, per /men"). Grant can check it in one click. |
| 11 | Subject | Claude | Draft subject line. |
| 12 | Email body | Claude | Full draft, ready to paste: greeting, body, full signature (name, Accountability Guild, postal address) and the opt-out line. Since 2026-11-30 the whole signature, address included, is part of each body in this private sheet (Grant's call), so Gmail's own signature stays off for these sends. The address still never goes in this public repo. |
| 13 | Grant's edits / OK | Grant | "OK", or notes for Claude to revise. |
| 14 | Sent date | Grant | |
| 15 | Follow-up due | Formula | Sent date + 7 days. |
| 16 | Follow-up body | Claude | Short second email, drafted only for rows with no reply. Also carries the opt-out line. |
| 17 | Reply / outcome | Grant | Paste or summarize the reply. |
| 18 | Next step | Grant / Claude | For example "call", "demo", "intro to groups director". |
| 19–28 | Research | Claude | Website, denomination, size tier, groups program (y/n), men's ministry (y/n), meeting cadence, fit score, source, date found, verified (y/n). |

**Tab "Do not contact":** name, email, church, date, reason. Never edited down. Check it before any batch, any new list and any new sending address.

**Tab "Templates":** the approved base copy for each message track (A, B, C, W) and the follow-up, so each row's draft is a personalized version of an approved template, not written from scratch.

---

## 5. Pilot: Dakota County, Minnesota (decided 2026-11-30)

A small local test first. Being local makes follow-up easier (coffee, a visit to a group night) and keeps the volume low enough for personal sends from Gmail (§6).

1. **Warm first:** list warm contacts and intros from Brandon's and Grant's networks, Dakota County churches first.
2. **Seed Dakota County:** run Places API text searches for "church" in each Dakota County city (for example Apple Valley, Burnsville, Eagan, Farmington, Hastings, Inver Grove Heights, Lakeville, Mendota Heights, Rosemount, South St. Paul, West St. Paul), then dedupe by website. Add any county churches found in the denominational locators or the megachurch database (multi-site churches with a county campus count; note the campus).
3. **Research ~50 churches before Day 1**, mixing sizes, so every message track gets tested: the few large churches with a dedicated groups pastor and the many small ones where the senior pastor wears every hat. Assign each contact a send day.
4. **Send 5–10 a day for 5 days** (25–50 emails), by hand, one at a time, using the workflow below.
5. **Measure:** share of churches where we found a named, role-matched contact with an email; time per church (automated vs. manual); share of guessed emails that verify; reply rate and replies by track.
6. Decide whether to expand to the rest of the Twin Cities metro, change sources, or stay manual.

### Drafting and send workflow

Claude drafts, Grant reviews and sends. Claude never sends. (The Gmail connector here is a different account from Grant's personal Gmail, so drafts live in the sheet, not as Gmail drafts.)

| When | Who | What |
|---|---|---|
| Before the week | Claude → Grant | Draft the track templates (A, B, C, W, follow-up) in the Templates tab. Grant approves them once. |
| Before the week | Claude | Research the ~50 contacts, fill columns 1–12 and the research columns, set status "drafted", spread rows across Days 1–5 (warm and best-fit first). |
| Evening before each send day | Grant | Read that day's 5–10 drafts. Mark "OK" or leave notes in column 13. |
| As needed | Claude | Revise rows with notes; set status "approved". |
| Send day | Grant | For each approved row: copy subject and body into personal Gmail (signature with address and opt-out already set), send, fill in the sent date, status "sent". |
| Ongoing | Grant | Log replies in column 17. Any opt-out → status "do not contact" and a row in the Do not contact tab, the same day. |
| Day 7 after each send | Claude → Grant | Draft one follow-up for rows with no reply; same review and send steps. No third email. |
| End of week 2 | Claude → Grant → Brandon | Pilot readout from the sheet (§5 step 5 measures). Grant sends Brandon the readout plus the replies received (Brandon asked 2026-12-02). The pilot started 2026-11-30, so week 2 ends about 2026-12-13. |

At 5–10 a day the pilot stays well under the ~20–30 a day point where §6 says to move off personal Gmail.

---

## 6. Rules for when we do send (for the messaging phase)

Noted now so the list is built to fit them.

**Sending setup (decided 2026-11-30):** Grant sends from his personal Gmail, one email at a time, at pilot volume. Spam-report risk to the personal account is accepted for now.

**CAN-SPAM checklist.** It applies to these emails: a one-to-one pitch for a product is commercial even when it goes to a church. Every email needs:
- **Honest identity:** Grant's real name and a clear tie to Accountability Guild in the signature (for example "Grant Tilus, Accountability Guild"). Use a subject line that matches the email; no fake "Re:" or "Fwd:".
- **Reply-to-opt-out line** near the signature, for example: *If this isn't relevant, just reply "no thanks" and I won't email you again.* A reply has to be enough (no form or login), the inbox has to keep working for at least 30 days after the send, and opt-outs are honored within 10 business days (in practice, the same day).
- **Physical postal address** in the signature. For the pilot this is Grant's personal address. It sits in the signature at the end of every draft body in the private sheet (decided 2026-11-30), never in this public repo or in any shared doc. A PO box or virtual mailbox can replace it later.

**Opt-out handling:**
- On any opt-out reply, set the row's status to "do not contact" in the private Sheet the same day, and never remove it. Check the column before every batch, including future lists or a new sending address.
- A Gmail label (for example "AG opt-out") keeps those replies easy to find.

**When to move off personal Gmail:** if sends pass roughly 20–30 a day, or the outreach grows past the pilot, switch to a separate address or domain (not the accountabilityguild.com address used for transactional mail). Gmail's bulk-sender rules (one-click unsubscribe, domain authentication) start at 5,000 a day to Gmail users, far above this pilot.
- **Two message tracks** (to write later): a dedicated groups pastor (scale: many groups, visibility for leaders, the kitty as optional) and a multi-hat senior or associate pastor (time: setup in five minutes, the group runs itself, can be handed to a lay leader).
- **Voice:** follow `docs/brand/voice-and-tone.md`. No invented social proof. Money framing per the pillars (never "$0" or "optional stakes" lines).
- **Faith fit:** the P7 pillar's faith goals (`/types-of-personal-goals`) are a natural link to include.

---

## 7. Open questions for Grant / Brandon

Answered 2026-11-30: pilot area is Dakota County, MN; Grant sends from his personal Gmail with his personal address in the signature.

Still open:
1. Denomination focus, or all Christian churches? (Brandon's group context may suggest a starting tradition.)
2. Budget for the Places API (small; it has a monthly free credit) and an email verification service (roughly a cent per address)?
3. Who reviews batches: Grant, Brandon, or both?
4. ~~Does Brandon want to know about, or be named in, the emails?~~ Answered 2026-12-02 (Brandon's reply to Grant's 2026-12-01 pilot update): Grant may name him as "Brandon" in future emails, and the templates' product and pricing description matches the site. Whether to change the approved templates (which say "my brother and I built an app" without naming him) is Grant's call; sent and already-drafted rows stay as they are unless Grant says otherwise.
