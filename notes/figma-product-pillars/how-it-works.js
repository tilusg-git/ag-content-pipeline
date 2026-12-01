// /how-it-works v1 mockup data. No copy doc exists yet: this is first-draft copy written 2026-12-01 from the
// pillar brief on Asana card 1218487645120675 (§5 claims, §7 outline), for review in Figma before a Doc is made.
const D={key:'how-it-works-v1',name:'/how-it-works · v1',navOn:'How it works',x:3000,
label:'Core Product Pillar mockup, built 2026-12-01 from the How It Works brief (Asana card 1218487645120675, brief review). No copy doc yet: the copy here is a first draft written from the brief’s claims table, for review. Desktop 1440 left, band notes in the middle, mobile 375 right.',
bands:[
{t:'hero',h1:'Four acts. *Set*, *run*, *close*, *pool*.',sub:'The same rhythm every cycle, agreed before anyone starts: commitments up front, progress tracked your way, a report at the close, and missed money pooled for the group.',ctas:['Start a group','See pricing'],
 sample:'Cycle · Monthly.  At-stake · $100.  Areas · Faith, family, fitness, work, personal.',
 visual:{k:'ph',w:520,h:440,kind:'Product UI · week board',desc:'week-board render, one commitment per tracking style (product-views/examples/pillar-types-of-goals-shapes-v2.4*.json). Caption: Illustrative: sample data in the Accountability Guild app. Alternative: a persona photo of a group at a table with a "Cycle · Monthly" tag (Grant to pick).'},
 note:'BAND 1 · HERO|H1 kept from the live page, italic ember on the four verbs. Brief open item: hero media is Grant’s call (persona photo or product render); the mockup shows the render slot. Primary CTA → /create-account (needs a new "how-it-works" context value on PublicSignupCta); secondary → /pricing.'},
{t:'timeline',eyebrow:'One cycle at a glance',h2:'What happens in one cycle',intro:'Commitments are set once. Everything after that repeats on the group’s schedule, weekly through quarterly.',repeatFrom:1,steps:[
 ['Commitments set','Once, at the start. Many groups do it in January.'],
 ['Cycle opens','Weekly, every 2 weeks, every 4 weeks, monthly or quarterly.'],
 ['Progress tracked','Optional. Daily marks, a running count, or nothing until the report.'],
 ['Cycle ends','The period closes on the date the group set.'],
 ['Report window','A few days for every member to report on each commitment.'],
 ['Close and charges','Misses are charged to saved cards automatically.'],
 ['Kitty updated','Net forfeits land in the kitty. The next cycle opens.']],
 cap:'Illustrative: a monthly cycle.',
 note:'BAND 2 · CYCLE AT A GLANCE|The page’s one original diagram and its most linkable asset. Ink dot = once; ember dots = every cycle. Report window says "a few days", not a number (default 2 days, owner-adjustable).'},
{t:'split',name:'Band 3a · Act 1',eyebrow:'Act 1 · Once, at the start',h2:'Set the *standard*',alignTop:true,paras:[
 'The owner sets the rules: how often the group reports, the amount at stake each cycle, and whether reports are scored by percentage or pass/fail.',
 'Each member writes their own commitments and presents them to the group. The group talks them through, then they lock. Everyone saves a card, and nothing is charged until a cycle closes with a miss.'],
 el:{t:'ba',h:['Hard to check','Easy to check'],rows:[['Get healthier','Lift three times a week'],['Read more','Read 20 pages, five days a week'],['Be more present at home','Family dinner every Sunday, phones away']]},
 link:'How to write a commitment someone else can check',
 visual:{k:'ph',w:520,h:400,kind:'Persona photo',desc:'A group around a table, notebooks open, presenting commitments. No identifiable faces (brand §16). Gemini or Grant’s own photo.'},
 note:'BAND 3a · ACT 1|Brandon’s model: members present, the group discusses, then commitments lock; many groups set them yearly. Peer mode is still open (brief §12.1), so the copy says the owner sets the rules and the group agrees, nothing about joint settings. Link → /goal-setting.'},
{t:'split',name:'Band 3b · Act 2',eyebrow:'Act 2 · During the cycle',h2:'Run the cycle: *track progress your way*',bg:'panel',paras:[
 'Tracking in the app is optional, and each commitment tracks its own way. The report at the close is what counts.'],
 el:{t:'modes',items:[['Daily marks','Mark each day done, missed or skipped. Add a note or a photo as proof.'],['Running count','Log toward a weekly target, like three runs a week.'],['Report only','Track nothing in the app. Report the result at the close.']]},
 visual:{k:'ph',w:560,h:420,kind:'Product UI · week board',desc:'week-board render with one commitment per tracking style (reuse product-views/examples/pillar-types-of-goals-shapes*.json). Caption: Illustrative: sample data in the Accountability Guild app.'},
 note:'BAND 3b · ACT 2|Never imply members must move their daily tracking into the app. Open (brief §12.2): can every member see the group’s marks mid-cycle? The copy avoids the claim until Brandon answers.'},
{t:'split',name:'Band 3c · Act 3',eyebrow:'Act 3 · At the close',h2:'Close with a *report*',alignTop:true,paras:[
 'When the cycle ends, each member has a few days to report on every commitment, in their own words. Submitted reports are shown to the whole group, and the owner can’t edit them.'],
 el:{t:'math',items:['The amount at stake is split evenly across your commitments.','A partial result costs a partial share: 75% done on a $20 commitment costs $5.','No report costs the full amount.','Charges run automatically on the saved card.','Report late and the charge stands, but 10% of it comes off your next cycle.']},
 visual:{k:'ph',w:520,h:540,kind:'Product UI · report close',desc:'report-close render (product-views/examples/pillar-goal-setting-report.json, already used in /goal-setting 4.7). Caption: Illustrative: sample data in the Accountability Guild app.'},
 note:'BAND 3c · ACT 3|The band that differs most from the homepage: the forfeit math. Sources: reports.md, penalties.md (late credit 10%, applied next cycle). Optional ✓ KB stat on progress monitoring could go here at Content Writing.'},
{t:'split',name:'Band 3d · Act 4',eyebrow:'Act 4 · After the close',h2:'Pool the *forfeits*',bg:'panel',paras:[
 'Each forfeit, less $1 and card processing, lands in the group’s kitty: the shared pot your group decides how to use. A retreat, a dinner, a payout to the top performer, a donation.',
 'Only the owner pays it out, and every withdrawal shows its amount and reason to the whole group.'],
 link:'See where the money goes',
 visual:{k:'kitty',w:440,balance:'$186.40',sub:'Available to withdraw · updated at each close',rows:[['Spring retreat deposit','Paid by the owner · reason shown to the group','$150.00']]},cap:'Illustrative: sample data in the Accountability Guild app.',
 note:'BAND 3d · ACT 4|Same kitty card as /pricing band 6. Owner cash-out written as live, matching the Pricing copy doc; brief §12.3 asks Brandon to confirm production. No fee math here; link → /pricing.'},
{t:'ledgers',eyebrow:'Worked example',h2:'One member, one month',intro:'$100 at stake across five commitments, so each is worth $20.',cap:'Illustrative: sample data in the Accountability Guild app.',panels:[
 {tag:'Monthly cycle',t:'Three kept, one partly done, one missed',setup:'Each commitment costs only the share that was missed.',lines:[['Lift three times a week','Kept','$0'],['Read 20 pages, five days a week','Kept','$0'],['Family dinner every Sunday','Kept','$0'],['Morning prayer, daily','75%','$5'],['Two hours of deep work, four days','Missed','$20']],rows:[['Charged at the close','$25.00']],totalC:'emberT',note:'Where the $25 goes, fee by fee, is on the pricing page.'}],
 note:'BAND 4 · WORKED EXAMPLE|One panel, five commitments across the five areas. Deliberately no fee lines (they live on /pricing, Month B uses the same $25). Desktop: the panel runs full width; consider a 2-column layout with a short explainer beside it.'},
{t:'ink',h:'Run your next cycle here.',cta:'Start a group',note:'BAND 5 · MID-PAGE CTA|Draft line from the brief.'},
{t:'cols',name:'Band 6 · What repeats',eyebrow:'What repeats',h2:'Set it once, then every cycle runs the same way',cols:[
 ['Once (or once a year)',['The owner sets the cadence, the amount at stake and the scoring','Each member writes and presents their commitments','Everyone saves a card']],
 ['Every cycle',['Members track progress, if they want to','Every member reports on each commitment','Misses are charged and the kitty is updated'],true],
 ['Runs on its own',['Reminders before the report is due','The close and the charges','The kitty ledger and Billing history']]],
 foot:'Each cycle the owner reads the reports, reviews anything held at the close, and can move one period’s dates for a holiday.',
 note:'BAND 6 · WHAT REPEATS|Three columns, "Every cycle" outlined. Check "reminders before the report is due" against the app (capability inventory mentions SMS nudges; email reminders unverified).'},
{t:'cols',name:'Band 7 · Roles',eyebrow:'Roles',h2:'Owner and member',lede:'One person sets up the group. Most groups agree the terms together first.',bg:'panel',cols:[
 ['Owner',['Sets up the group and invites members','Sets the cadence, the amount at stake and the scoring','Moves one period’s dates for a holiday','Reviews close exceptions and refund requests','Pays out the kitty, with a reason the group sees']],
 ['Member',['Writes and presents their commitments','Tracks progress, if they want to','Reports at the end of every cycle','Keeps a saved card on file','Can request a refund from Billing']]],
 note:'BAND 7 · ROLES|Two roles today (manager is future). Lede reflects the open peer-mode question: "one person sets it up, the group agrees".'},
{t:'list2',name:'Band 8 · Objections',eyebrow:'Fairness',h2:'What keeps it fair',items:[
 ['You pay only for what you missed.','A partial result costs a partial share, never more than your amount at stake.'],
 ['Your report stays in your words.','The owner can’t edit a submitted report.'],
 ['No commitments, no automatic charge.','A member with none at the close goes to the owner for review.'],
 ['Late still counts for something.','A late report earns back 10% of that forfeit on the next cycle.'],
 ['Mistakes can be refunded.','Request a refund from Billing; the owner decides and gives a reason.']],
 note:'BAND 8 · OBJECTIONS|Overlaps /pricing band 8 in substance; the wording here is about fairness, not the card. Consider cutting to three if both pages ship together.'},
{t:'faq',eyebrow:'Questions',h2:'Cycle questions',link:'More answers in the FAQ',items:[
 ['Do we have to track every day?','No. Each commitment tracks its own way: daily marks, a running count, or just the report at the end of the cycle.'],
 ['How is a forfeit worked out?','The group sets one amount per cycle. It is split evenly across each member’s commitments, and each one costs only the share you missed. No report costs the full amount.'],
 ['What if someone misses the report deadline?','The forfeit stands, but a late completed report earns a credit of 10% of it on the next cycle.'],
 ['Can everyone see my report?','Yes, within the group, once you submit it. Nobody outside the group sees anything.'],
 ['Who sets the rules?','One person sets up the group as its owner. Most groups agree the terms together first.'],
 ['What happens to the money?','It goes into the group’s kitty, less $1 and card processing. The pricing page shows the math.']],
 note:'BAND 9 · QUESTIONS|Condensed from /faq, one link out. Tinted box is a review aid for the closed answers.'},
{t:'links',eyebrow:'Learn the practice',h:'New to running a group?',body:'Start with how to write goals your group can check, then the five areas most groups commit in.',links:['Goal setting','Types of personal goals'],
 note:'BAND 10 · LEARN THE PRACTICE|Links → /goal-setting, /types-of-personal-goals; add /accountability-groups (P1) once live.'},
{t:'close',h:'Start your *first cycle*.',sub:'Set it up in five minutes. No monthly fee; $1 plus card processing only when a forfeit is collected.',cta:'Start a group',links:['See pricing','Read the FAQ'],
 note:'BAND 11 · CLOSE CTA|"Set it up in five minutes" is the homepage’s confirmed line (Brandon 2026-11-09). Sibling links → /pricing, /faq; /for-groups once live.'}
]};
