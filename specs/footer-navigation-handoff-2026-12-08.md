# Site footer: one shared footer with the pillar guides (hand-off, 2026-12-08)

**For:** Project Start (Brandon's agents). **Repo:** `accountabilityguild/www` (checked against `origin/main` at `6af5afc`, 2026-12-08).
**Status:** draft. Grant's review comes first, then it goes to Brandon.
**Design:** Figma page "Site footer · v1" in the homepage file: https://www.figma.com/design/l27WIk0vje0syTYWN2iZee?node-id=203-2 (desktop `203:6`, tablet `203:78`, phone `203:123`, notes `203:51`). Build script: `notes/figma-footer/build-footer-v1.js`.

---

## 1. Prompt to paste to the agent

> Replace the three footers on accountabilityguild.com with one shared, CMS-driven footer, and add our Topical Pillar guides to it.
>
> Right now only the homepage (`homepage-v5.tsx`, `.foot`) and the two v2 pillars (`topical-pillar.tsx`, `.pillar-footer`) have a footer, and each one is hard-coded. /pricing, /how-it-works, /faq, /resources, /blog, every blog article, the five older guides and the 404 page have no footer at all. `MarketingFooter` (`src/components/marketing-footer.tsx`, fed by the `site-nav` global) already exists, but no page uses it.
>
> Do this:
> 1. Render `MarketingFooter` once, in `src/app/(site)/layout.tsx` after `{children}`, so every public (signed-out) website page and the 404 page get it. Delete the hard-coded homepage and pillar footers and their CSS.
>    - **Scope:** the footer goes on every page of the public website: the homepage, the product pages, the guides, /faq, /resources, /blog and every article, /privacy, /terms and the 404 page.
>    - **Exclude the login page (`/login`).** Don't add this footer to it. The same goes for the rest of the app: account creation and other sign-in flows, `/app/*` and the CMS admin.
> 2. Set the `site-nav` footer content to the link map in §2 of `specs/footer-navigation-handoff-2026-12-08.md`. Do it in a migration or seed step, so staging and production both get it, and so it can still be edited in the CMS afterwards.
> 3. Restyle the footer to the light design in §3 (it replaces the old ink `hp-footer` look) and meet the code rules in §4 and the SEO rules in §5.
> 4. Check it against "Done when" (§6) at 375, 768, 1024 and 1440, and send the staging link with screenshots of the homepage, /pricing, /goal-setting and one blog article at 375 and 1440.
>
> Don't change any page content, header nav, sitemap entries or URLs. Ask before adding any link that isn't in §2.

---

## 2. Link map (CMS content for `site-nav` → `footer`)

Every URL below returned 200 on production with no redirect (checked 2026-12-08).

| Column heading | Links, in order (label → href) | App link appended |
|---|---|---|
| **Product** | How it works → `/how-it-works` · Pricing → `/pricing` · FAQ → `/faq` | `primary` (Create account / Open app) |
| **Guides** | Goal setting → `/goal-setting` · Types of personal goals → `/types-of-personal-goals` · Personal accountability → `/personal-accountability` · Behavior change → `/behavior-change` · Life planning → `/life-planning` · Personal life audit → `/personal-life-audit` · Self-improvement → `/self-improvement` · All guides → `/resources` | none |
| **More** | Field notes → `/blog` · Privacy → `/privacy` · Terms → `/terms` | `secondary` (Log in / Account) |

Other footer fields:
- `kicker`: empty, and don't render it. "Vol. 01" is retired on the site; homepage v5 dropped the masthead.
- `tagline`: "Accountability software for partners or groups. No monthly fee." (the approved homepage hero sub line)
- `copyright`: "© {current year} Accountability Guild". Compute the year on the server; don't store it in the CMS.
- `motto`: "Built for groups, on a cycle."

Rules for later changes:
- **Not yet:** `/accountability-groups`, `/commitment-contracts`, `/accountability-partners`, `/for-groups` and `/for-coaches` return 404 today. Add each one in the CMS on the day it goes live: Topical Pillars under Guides, Core Product Pillars under Product.
- **Never:** `/startup-accountability-system`. It's a blog article in the wrong place, and it's moving to `/blog/` (`specs/url-separation-handoff-2026-09-30.md`). Also never link a URL that redirects, is noindexed, or is missing from the sitemap.
- **Cap:** Guides holds at most 10 links, including "All guides". Past that, link the pillars with the most search clicks and let "All guides" cover the rest.

---

## 3. Design spec

The design extends the approved homepage v5 footer (light, quiet, small sans links) into columns. Tokens come from `docs/brand/design-system/tokens.json`. It uses no ember, no gradient and no off-token color.

**Ground and type**
- Background `bone #FAFAF7`, with a 1px `line #E5E2DA` top border. The footer follows the page; it isn't a dark band. The pillar and homepage CTA bands above it are already ink.
- Wordmark: A · Inline Lockup, the same size as the header lockup, linking to `/`.
- Tagline: Newsreader italic, 16/24, `ink soft #5C5C58`, max-width 300px.
- Column headings: JetBrains Mono, 11px, uppercase, 0.14em tracking, `ink soft`. Render them as `<p>`, not as headings (see §5).
- Links: Inter Tight, 14/20, `ink #0F0F0E`, no underline at rest. Underline on hover and `:focus-visible` (1px, 3px offset), and show a visible focus ring.
- Bottom row: the © line in mono 11px uppercase `ink soft` on the left, the motto in Newsreader italic 13px `ink soft` on the right.

**Layout**

```
≥1000 px
┌──────────────────────────────────────────────────────────────────────────┐
│ Accountability GUILD   PRODUCT        GUIDES                      MORE    │
│ Accountability         How it works   Goal setting  Life planning Field…  │
│ software for …         Pricing        Types of …    Personal …    Privacy │
│                        FAQ            Personal acc. Self-improv.  Terms   │
│                        Create account Behavior ch.  All guides    Log in  │
├──────────────────────────────────────────────────────────────────────────┤
│ © 2026 ACCOUNTABILITY GUILD                 Built for groups, on a cycle. │
└──────────────────────────────────────────────────────────────────────────┘
```

| Width | Grid | Guides list |
|---|---|---|
| ≥1000 | `minmax(0,1.3fr) minmax(0,1fr) minmax(0,2fr) minmax(0,1fr)`, gap 48px | 2 sub-columns (`columns: 2; column-gap: 32px`), flowing top to bottom |
| 600–999 | brand block full width on its own row, then 3 equal columns, gap 32px | 1 column |
| <600 | brand block, then Product and More side by side (2 columns), then Guides full width | 1 column (2 sub-columns at 375 wrap "Types of personal goals" and "Personal accountability") |

**Spacing**
- Footer padding: 56px top and 40px bottom on desktop, 48/32 on tablet, 40/32 on phone. Use the site's side gutters (`clamp(22px, 5.2vw, 88px)`).
- Heading to first link: 14px. Between links: 10px (12px on phone).
- Bottom row: 1px `line` top border, 20px padding-top, and 40px above it (32px on phone).
- Where a mobile sticky CTA bar exists (homepage, pillars), add 96px bottom padding under 760px so the bar never covers the © row. That's the current homepage behaviour.

---

## 4. Code spec

1. **One component, one place.** Render `<MarketingFooter />` in `src/app/(site)/layout.tsx` after `{children}`, outside `<main>`, so it's the page's only `contentinfo` landmark. Nothing under `(site)` renders a second `<footer>` site footer. (The `<footer>` elements inside blog and resource cards are fine.)
2. **Remove the duplicates:**
   - `homepage-v5.tsx`: the `<footer className="foot">` block and `.homepage-v5 .foot*` in `homepage-v5.css`.
   - `topical-pillar.tsx`: the `<footer className="pillar-footer">` block and `.pillar-footer*` in `topical-pillar.css`.
   - `homepage/enhancements.tsx:46` uses `'.cta, .foot'` to hide the sticky bar. Point it at the new footer (for example `.cta, .site-footer`) so the sticky bar still steps aside.
3. **Markup** (rename `hp-footer` to `site-footer` and replace the old ink CSS in `marketing.css`):
   ```html
   <footer class="site-footer">
     <div class="site-footer-top">
       <div class="site-footer-brand"><a href="/" aria-label="Accountability Guild home">…lockup…</a><p>…tagline…</p></div>
       <nav aria-labelledby="footer-product"><p id="footer-product">Product</p><ul>…<li><a href="/how-it-works">How it works</a></li>…</ul></nav>
       <nav aria-labelledby="footer-guides">…</nav>
       <nav aria-labelledby="footer-more">…</nav>
     </div>
     <div class="site-footer-bottom"><span>© 2026 Accountability Guild</span><em>Built for groups, on a cycle.</em></div>
   </footer>
   ```
   Use `<ul>`/`<li>` for each column's links. Set `aria-current="page"` on the link that matches the current path (it stays a link).
4. **Server-rendered `<a href>`.** Footer links must be in the initial HTML, not added on the client. `SmartLink` with `prefetch={false}` is fine; the app links (`AppLink`) stay as they are.
5. **CMS:**
   - Keep the `site-nav` schema. The `kicker` field can stay but isn't rendered.
   - Put the §2 content in through a Payload migration (or the seed plus a one-time update on staging and production), so nobody has to type it by hand in each environment.
   - Split a column into 2 sub-columns at ≥1000 px when it has 6 or more links (for example `data-split` set from `links.length`). Then a column added later from the CMS lays out correctly with no code change.
6. **No layout shift and nothing new to load.** No new fonts, images or client JS.
7. **Optional, only if `MarketingAnalytics` already tracks link clicks:** tag footer links so clicks report as `footer_nav` with the link label. Skip it if that needs new tracking code.

---

## 5. SEO requirements

- **Crawlable links:** plain `<a href="/slug">` with relative root paths that match each page's canonical exactly (no trailing slash, no query strings, no `#`). No `rel="nofollow"`, no `target="_blank"`, and no links built in JavaScript.
- **Every href returns 200 directly.** No redirects, no noindexed pages, and every one is in `sitemap.xml`. All 14 URLs in §2 pass today. Re-check them on staging, because staging has served old builds before (`/goal-setting` redirected there until 2026-11-23).
- **Anchor text is the pillar's topic, word for word as in §2** ("Goal setting", not "Read the guide"), so each footer link reinforces its page's main term. Keep labels short; don't add "guide" to each.
- **The headings aren't headings.** Column labels are `<p>` elements tied to their `<nav>` with `aria-labelledby`, so the footer adds no `<h2>`/`<h3>` to each page's heading outline.
- **One footer, once per page.** Removing the two hard-coded footers means no page repeats the same links twice in its template.
- **No schema changes.** Leave Organization and WebSite JSON-LD as they are, and don't add `SiteNavigationElement`.
- **Sitemap and robots:** no changes. The sitemap already lists every §2 URL.
- **Expected effect:** every public page (about 21 in the sitemap, plus the 404) gains a link to each of the seven Topical Pillars. Today /pricing, /how-it-works, /faq, /blog and every blog article link to none of them from the footer. That's the internal-link support the pillar playbook calls for (pillar skill checklist: "nav/footer updated").

---

## 6. Done when

- [ ] Every public page shows the same footer: `/`, `/how-it-works`, `/pricing`, `/faq`, `/resources`, `/blog`, a blog article, `/goal-setting`, `/types-of-personal-goals`, `/life-planning`, `/privacy`, `/terms`, and a 404 URL. Each page has exactly one `<footer class="site-footer">`.
- [ ] `/login` (and the app's other sign-in and account pages) don't show this footer.
- [ ] The links, labels and order match §2. Signed out, it shows Create account and Log in; signed in, Open app and Account.
- [ ] View-source (with no JS) shows all 14 §2 links (plus the wordmark link to `/`) as `<a href>`. Each one returns 200 with no redirect on staging.
- [ ] The layout matches §3 at 1440, 1024, 768 and 375: Guides splits into 2 sub-columns at ≥1000 only, no footer link wraps at 768 or 375, and nothing scrolls sideways at 375.
- [ ] On the homepage and the pillars at 375, the sticky CTA bar hides when the footer comes into view and never covers the © row.
- [ ] The footer adds no `h1`–`h6` to any page, and each link shows a visible focus ring when tabbed to.
- [ ] Changing a link label in the CMS shows on staging without a code change.
