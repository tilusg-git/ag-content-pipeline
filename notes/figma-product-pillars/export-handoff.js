// node export-handoff.js → content/pillars/how-it-works.md
// Builds the /how-it-works build hand-off from how-it-works-v3.js, the data the Figma frames were built from.
// Don't edit the output by hand: change the data or the config below and rerun.
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'how-it-works-v3.js'),'utf8');
const D=new Function(src+';return D;')();

const RAW='https://raw.githubusercontent.com/tilusg-git/ag-content-pipeline/main/';
// Link text → target route.
const LINKS={
 'Start a group':'`/create-account`, via `siteHref()`',
 'See pricing':'/pricing',
 'How to set goals your group can check':'/goal-setting',
 'See where the money goes':'/pricing',
 'Where a forfeit goes, fee by fee':'/pricing',
 'More answers in the FAQ':'/faq',
 'Read the FAQ':'/faq',
};
// Media per band (keyed by band name or type).
const IMG=(f)=>`[${path.basename(f)}](${RAW}${f})`;
const MEDIA={
 hero:{kind:'Persona photo (HIW-1)',file:'docs/brand/assets/site-imagery/out/hiw-1-hero.jpg',size:'520×440 desktop / 335×283 mobile',pub:'how-it-works-hero-group-meeting.webp',alt:'Hands, notebooks and mugs around a wooden kitchen table during a small group meeting.',load:'Eager, `priority` (LCP image)'},
 'Band 3a · Step 1':{kind:'Persona photo (HIW-2)',file:'docs/brand/assets/site-imagery/out/hiw-2-step1.jpg',size:'520×440 / 335×283',pub:'how-it-works-presenting-goals.webp',alt:'A member reads a short list of goals from a notebook to two people across a folding table.',load:'Lazy'},
 'Band 3b · Step 2':{kind:'Product screen: week board',file:'docs/brand/assets/product-views/out/pillar-how-it-works-week-2000x1200-bare.png',size:'560 wide desktop / full width mobile',pub:'how-it-works-week-board.webp',alt:'The Accountability Guild week board with three commitments: morning prayer marked daily, lifting counted toward three a week, and family dinner tracked at the cycle report.',load:'Lazy',spec:'docs/brand/assets/product-views/examples/pillar-how-it-works-week.json'},
 'Band 3c · Step 3':{kind:'Product screen: cycle report',file:'docs/brand/assets/product-views/out/pillar-how-it-works-report-1080x1240-bare.png',size:'520 wide desktop / full width mobile',pub:'how-it-works-cycle-report.webp',alt:'A cycle report with $25 at stake: four commitments kept, one missed, and a $5 forfeit ready to file.',load:'Lazy',spec:'docs/brand/assets/product-views/examples/pillar-how-it-works-report.json'},
};
const PEOPLE_MEDIA=[
 {kind:'Persona photo (HIW-3)',file:'docs/brand/assets/site-imagery/out/hiw-3-leader.jpg',size:'576×357 / 335×208',pub:'how-it-works-group-leader.webp',alt:'A group leader leans on an open notebook at the end of a table while members write.',load:'Lazy'},
 {kind:'Persona photo with the real report screen composited on the phone (HIW-4), captioned "Illustrative: sample data in the Accountability Guild app."',file:'docs/brand/assets/site-imagery/out/hiw-4-member.jpg',size:'576×357 / 335×208',pub:'how-it-works-member-report.webp',alt:'A member holds a phone showing the Accountability Guild report screen, ready to submit.',load:'Lazy'},
];
// Claims Brandon is still confirming (2026-12-15).
const HOLD_CLOSE='Set it up in five minutes. No monthly fee; $1 plus card processing only when a forfeit is collected.';

const md=s=>String(s).replace(/\*([^*]+)\*/g,'*$1*').replace(/\[\[([^\]]+)\]\]/g,'$1');
const link=t=>`“${t} →” (${LINKS[t]||'TODO'})`;
const media=m=>`> **Media · ${m.kind}** (${m.size}). File: ${IMG(m.file)}. Public name: \`${m.pub}\`. Alt: “${m.alt}” Loading: ${m.load}.`+(m.spec?` Render spec: \`${m.spec}\`.`:'');
const out=[];const p=s=>out.push(s);
const hn=b=>b.h3?'H3':'H2';

p('# /how-it-works · Core Product Pillar · build hand-off');
p('');
p('*Generated '+new Date().toISOString().slice(0,10)+' by `notes/figma-product-pillars/export-handoff.js` from `how-it-works-v3.js`, the data the Figma frames were built from. Don’t edit this file by hand; change the data and rerun.*');
p('');
p('**Status:** v3, with Brandon’s product-claim answers of 2026-12-14 applied (map: [`notes/inbox-plans/2026-12-15-how-it-works-brandon-product-claims.md`](../../notes/inbox-plans/2026-12-15-how-it-works-brandon-product-claims.md)). Approved for hand-off by Grant 2026-12-15. **One open item:** the close CTA sub line waits on Brandon (see Band 10).');
p('');
p('**Design:** Figma desktop 1440 `194:2` https://www.figma.com/design/l27WIk0vje0syTYWN2iZee?node-id=194-2 and mobile 375 `194:469` https://www.figma.com/design/l27WIk0vje0syTYWN2iZee?node-id=194-469 (band notes between them, change log `194:869`).');
p('');
p('**Route:** `/how-it-works`, replaced in place (same URL, no redirect). It stays in the sitemap. **SEO requirements:** [`docs/marketing/how-it-works-pillar-seo-requirements-2026-12-15.md`](../../docs/marketing/how-it-works-pillar-seo-requirements-2026-12-15.md).');
p('');
p('**Layout:** a Core Product Pillar (landing-page layout), styled like the live homepage: bone and panel bands, Newsreader headings, an *italic ember* span where marked, ink buttons, no eyebrows, no byline, no date. Text marked *like this* in a heading is the italic ember span. Every product screen carries the caption “Illustrative: sample data in the Accountability Guild app.”');
p('');
p('---');
let n=0;
for(const b of D.bands){
 n++;
 if(b.t==='hero'){
  p('');p('## Band 1 · Hero');p('');
  p('**H1:** '+md(b.h1));p('');p('**Sub:** '+b.sub);p('');
  p('**Buttons:** '+link(b.ctas[0])+' as the primary button, and '+link(b.ctas[1])+' as a text link.');p('');
  p(media(MEDIA.hero));
 } else if(b.t==='timeline'){
  p('');p('## Band 2 · '+b.h2);p('');
  p('**H2:** '+b.h2);p('');p(b.intro);p('');
  p('**Timeline** (seven numbered steps in a row on desktop, a vertical list on mobile; step 1 has an ink dot, steps 2-7 ember dots):');p('');
  b.steps.forEach((s,i)=>p(`${i+1}. **${s[0]}**: ${s[1]}`));p('');
  p('**Legend:** ink dot “'+(b.onceLabel||'Once')+'”, ember dot “Repeats every cycle”.');p('');
  p('**Caption:** '+b.cap);
 } else if(b.t==='split'){
  p('');p('## '+b.name);p('');
  if(b.intro){p('**H2 (section intro above the step):** '+b.intro.h2);p('');p(b.intro.lede);p('');}
  p('**'+hn(b)+':** '+md(b.h2));p('');
  const body=b.body||b.paras||[];
  for(const x of body){
   if(typeof x==='string'){p(md(x));p('')}
   else if(x.t==='bullets'){x.items.forEach(i=>p('- '+i));p('')}
   else if(x.t==='ba'){p(`| ${x.h[0]} | ${x.h[1]} |`);p('|---|---|');x.rows.forEach(r=>p(`| ${r[0]} | ${r[1]} |`));p('')}
  }
  if(b.el&&b.el.t==='modes'){p('**Tracking modes** (three labelled rows):');p('');b.el.items.forEach(i=>p(`- **${i[0]}**: ${i[1]}`));p('')}
  if(b.el&&b.el.t==='opts'){p('**Cycle options** (a ruled list, none highlighted):');p('');p('| Cycle | Fits |');p('|---|---|');b.el.items.forEach(i=>p(`| ${i[0]} | ${i[1]} |`));p('')}
  (b.after||[]).forEach(a=>{p(a);p('')});
  if(b.link){p('**Link:** '+link(b.link));p('')}
  if(MEDIA[b.name])p(media(MEDIA[b.name]));
  else if(b.visual&&b.visual.k==='kitty'){
   p('> **Media · kitty card**, built as HTML (not an image). Label “GROUP KITTY”, balance **'+b.visual.balance+'**, sub line “'+b.visual.sub+'”, then a “WITHDRAWALS” list: '+b.visual.rows.map(r=>`“${r[0]}” (${r[1]}) ${r[2]}`).join('; ')+'. Caption: “'+b.cap+'”');
  }
 } else if(b.t==='ledgers'){
  p('');p('## Band 4 · Worked example');p('');
  p('**H2:** '+b.h2);p('');p(b.intro);p('');b.paras.forEach(x=>{p(x);p('')});
  p('**Link:** '+link(b.link));p('');
  const L=b.panels[0];
  p('> **Media · ledger panel**, built as HTML. Tag “'+L.tag.toUpperCase()+'”, title “'+L.t+'”, setup line “'+L.setup+'”. Rows:');
  L.lines.forEach(l=>p(`> - ${l[0]} · ${l[1]} · ${l[2]}`));
  L.rows.forEach(r=>p(`> - **${r[0]}** · **${r[1]}** (ember)`));
  p('>');p('> Caption under the panel: “'+b.cap+'”');
 } else if(b.t==='ink'){
  p('');p('## Band 5 · Mid-page CTA (ink band)');p('');
  p('**H2:** '+b.h);p('');p('**Button:** '+link(b.cta)+' (light filled button on the ink band), plus '+link(b.link)+'.');
 } else if(b.t==='people'){
  p('');p('## '+b.name.replace(/Band \d+/,'Band 6'));p('');
  p('**H2:** '+b.h2);p('');p(b.lede);p('');
  b.people.forEach((x,i)=>{p('**H3:** '+x.t);p('');x.paras.forEach(q=>{p(q);p('')});p(media(PEOPLE_MEDIA[i]));p('')});
 } else if(b.t==='cols'){
  p('');p('## Band 7 · What repeats');p('');
  p('**H2:** '+b.h2);p('');p(b.lede);p('');
  p('**Three columns** (the middle one has an ink outline):');p('');
  b.cols.forEach(c=>{p('**'+c[0]+'**'+(c[3]?` (sub line: “${c[3]}”)`:''));c[1].forEach(i=>p('- '+i));p('')});
  p('**Footnote:** '+b.foot);
 } else if(b.t==='cards'){
  p('');p('## Band 8 · Fairness');p('');
  p('**H2:** '+b.h2);p('');p(b.lede);p('');
  p('**Six numbered cards** (3×2 on desktop; a swipe row on mobile with dots and “Swipe for more”). Card titles are H3.');p('');
  b.items.forEach((c,i)=>p(`${String(i+1).padStart(2,'0')}. **${c[0]}** ${c[1]}`));
 } else if(b.t==='faq'){
  p('');p('## Band 9 · Frequently asked questions');p('');
  p('**H2:** '+b.h2);p('');p('Questions are H3; answers are visible on load (no accordion that hides them from the HTML).');p('');
  b.items.forEach(q=>{p('**'+q[0]+'**');p(q[1]);p('')});
  p('**Link:** '+link(b.link));
 } else if(b.t==='close'){
  p('');p('## Band 10 · Close CTA');p('');
  p('**H2:** '+md(b.h));p('');
  p('**Sub:** '+b.sub);p('');
  p('> **Waiting on Brandon (2026-12-15).** If he confirms both “Set it up in five minutes” and “No monthly fee”, the sub becomes: “'+HOLD_CLOSE+'” If he confirms only one, drop the other sentence. Until he answers, ship the line above.');p('');
  p('**Button:** '+link(b.cta)+', plus text links '+b.links.map(link).join(' and ')+'.');
 }
}
p('');p('---');p('');
p('## Link map');p('');
p('| Link text | Target |');p('|---|---|');
Object.entries(LINKS).forEach(([k,v])=>p(`| ${k} | ${v} |`));
p('');p('Tag each “Start a group” placement (hero, mid-page band, close) with its own `PublicSignupCta` context.');
p('');p('## Media list');p('');
p('| Slot | Kind | File | Public name |');p('|---|---|---|---|');
const all=[['Hero',MEDIA.hero],['Step 1',MEDIA['Band 3a · Step 1']],['Step 2',MEDIA['Band 3b · Step 2']],['Step 3',MEDIA['Band 3c · Step 3']],['Roles · leader',PEOPLE_MEDIA[0]],['Roles · members',PEOPLE_MEDIA[1]]];
all.forEach(([s,m])=>p(`| ${s} | ${m.kind.split(' (')[0]} | ${IMG(m.file)} | \`${m.pub}\` |`));
p('');p('The kitty card (Step 4) and the ledger panel (worked example) are HTML, not images. Persona photos are AI-generated (Gemini) with no in-focus faces; sources and crops are logged in `docs/brand/assets/site-imagery/manifest.md`. Each photo is one crop; use `object-fit: cover` for the mobile size.');
fs.writeFileSync(path.join(__dirname,'..','..','content','pillars','how-it-works.md'),out.join('\n')+'\n');
console.log('wrote content/pillars/how-it-works.md',out.length,'lines');
