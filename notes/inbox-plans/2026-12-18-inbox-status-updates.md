# Inbox replies 2026-12-18: CLAUDE.md status lines to apply

The inbox-replies routine (2026-12-18 PM run) found two status changes for `CLAUDE.md`, but
`CLAUDE.md` has uncommitted edits from another session (the 2026-12-15 "Sent to Brandon" line
on /how-it-works), so the routine did not edit it. Commit or discard that edit, then apply these.

## 1. /how-it-works is live (Brandon's email, 2026-12-16)

Thread "/how-it-works draft: please check the product claims", reply from claude@projectstart.co
(Brandon cc'd), 2026-12-16.

- The new /how-it-works page is live at https://accountabilityguild.com/how-it-works.
- Brandon confirmed both held claims, "Set it up in five minutes" and "No monthly fee". Both are
  in the closing line.
- Project Start asks Grant to review the live page on desktop and mobile against the hand-off:
  layout, spacing, typography, images, product examples, buttons, and the fairness-card swipe on
  mobile. Fixes go back with screenshots.

Proposed replacement for the end of the Core Product Pillar paragraph ("Next: his answer on those
two, then QA of the build."):

> **Live 2026-12-16** (Project Start's email): Brandon confirmed both held claims, and the close CTA
> sub line ships with them. Next: Grant's desktop/mobile QA of the live page against
> `content/pillars/how-it-works.md` (layout, spacing, type, images, product examples, buttons,
> fairness-card swipe on mobile), fixes back with screenshots.

Also stale: `content/pillars/how-it-works.md` and the v3 page data still say the close CTA sub line
ships without the two claims. Regenerate the hand-off with the confirmed line ("Set it up in five
minutes. No monthly fee; $1 plus card processing only when a forfeit is collected.") if the archive
copy should match production.

## 2. Site footer hand-off sent (Grant's email, 2026-12-10)

Thread "Site footer: one shared footer with links to the guides", to Brandon, 2026-12-10. Spec:
`specs/footer-navigation-handoff-2026-12-08.md` (commit 185ca81). No reply as of 2026-12-18; the
routine drafted a nudge in that thread.

Proposed line (Content Pipeline or homepage section):

> **Site footer (2026-12-10):** most public pages had no footer, so a shared three-column footer
> (Product, Guides, More) for every signed-out page and the 404 went to Project Start as
> `specs/footer-navigation-handoff-2026-12-08.md`. It replaces the single-row homepage footer and
> swaps the tagline for the approved hero sub line. Waiting on Brandon's approval and a staging link.

## 3. Church outreach (Brandon's email, 2026-12-02): already handled, one open item

Recorded already: PM log decision line 2026-12-02 and the plan doc §7 edit (uncommitted, in
`docs/marketing/church-leader-contact-research-plan-2026-11-30.md`). Still open: Brandon asked for
the replies and a readout after pilot week two (about 2026-12-13). No readout has been sent.

## 4. /goal-setting is live (Project Start's email, 2026-12-03; added 2026-12-22)

Found late: Grant had moved this thread to Trash, and the routine's searches skip Trash.
Thread "/goal-setting on staging: still showing the old article".

- 2026-12-02: Project Start redeployed staging with the QA fixes. Grant rechecked it the same day and
  cleared it for publishing.
- 2026-12-03: live at https://accountabilityguild.com/goal-setting. Article schema `dateModified` is
  December 3, 2026. Project Start reports that its live desktop and mobile checks passed (signup
  button, mobile menu, link underlines, sample report label).

Proposed replacement for the end of the P4 v2.4 "Sent to Brandon" bullet ("Next: recheck staging once
they send the redeployed link."):

> Fixes redeployed 2026-12-02; Grant rechecked and cleared it the same day. **Live 2026-12-03** at
> https://accountabilityguild.com/goal-setting (Project Start's email; `dateModified` 2026-12-03).

## 5. Blog hero layout fix is deployed (Project Start's email, 2026-12-02; added 2026-12-22)

Also in Trash. Thread "Blog hero images: add a heroImage slot + first 3 articles". Project Start
reports the two-column desktop header is live on all three articles, checked at desktop, tablet and
phone widths, and asked Grant to take a look. No reply from Grant is in the thread.

Proposed addition after "Fix sent to Project Start 2026-12-01 (...)" in the hero images paragraph:

> **Deployed 2026-12-02** (Project Start's email), on all three live articles.

## 6. The site footer is approved and merged (www PRs #20 and #21, 2026-12-14; added 2026-12-28)

This replaces section 2: Grant isn't waiting on Brandon any more. The email thread is in Gmail Spam
and the routine can't read it, so this comes from GitHub.

- https://github.com/accountabilityguild/www/pull/20 (merged 2026-12-14): one shared footer on every
  public page and the public 404. Its description says Brandon approved the 2026-12-08 hand-off on
  2026-12-14, with review corrections: Privacy, Terms and the login links don't have to be in the
  sitemap, and link labels may wrap on phones.
- https://github.com/accountabilityguild/www/pull/21 (merged 2026-12-14): adds the footer to 404 pages
  for multi-segment paths, after a check of production found it missing there.
- Not confirmed: the routine couldn't load the live pages (HTTP 403), and Grant's own check at phone,
  tablet and desktop widths isn't recorded.

Use this line instead of the one proposed in section 2:

> **Site footer (2026-12-14):** shared three-column footer on every public page and the 404, built from
> `specs/footer-navigation-handoff-2026-12-08.md`. Approved by Brandon and merged 2026-12-14 (www PRs
> #20 and #21). Grant's check at phone, tablet and desktop widths is still open.
