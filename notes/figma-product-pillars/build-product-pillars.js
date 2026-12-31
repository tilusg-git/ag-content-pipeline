// Product Pillar v1 Figma build: /pricing and /how-it-works, desktop 1440.
// Copy matches the 2026-11-30 copy docs (Drive: Pricing 1FJi94cRp4WE4VsSqBzixbFostGRy24il2JhkNARlY6Q,
// How it works 1kDWhee8cAJGNTezzLByWrKpiynVvqa8UvFESkFXWIas). Runs with the Plugin API `figma` global
// (Claude in Chrome javascript_tool on the file tab, or Scripter). No figma.createAutoLayout (MCP-only).
// Creates a new page "Product pillars · v1" in the homepage file and clones the nav and footer from homepage v5 (77:2).
(async () => {
const C={bone:'FAFAF7',panel:'FFFFFF',ink:'0F0F0E',soft:'5C5C58',line:'E5E2DA',ember:'D8512A',emberSoft:'F0A98A',emberText:'B8401C'};
const rgb=h=>{h=C[h]||h;return{r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255}};
const P=h=>[{type:'SOLID',color:rgb(h)}];
const F={serif:{family:'Newsreader',style:'Regular'},serifI:{family:'Newsreader',style:'Italic'},sans:{family:'Inter',style:'Regular'},sansM:{family:'Inter',style:'Medium'},sansB:{family:'Inter',style:'Semi Bold'},mono:{family:'JetBrains Mono',style:'Medium'},monoB:{family:'JetBrains Mono',style:'Bold'}};
await Promise.all(Object.values(F).map(f=>figma.loadFontAsync(f)));
const y=()=>new Promise(r=>setTimeout(r,40));

// Text with inline markup: [[link]] underline, **bold** (Semi Bold sans or same family), _italic_ (Newsreader Italic).
function tx(parent,str,o={}){
  const t=figma.createText();t.fontName=F[o.f||'sans'];
  let s=String(str),out='',i=0,m;const runs=[];const re=/\[\[(.+?)\]\]|\*\*(.+?)\*\*|_(.+?)_/g;
  while((m=re.exec(s))){out+=s.slice(i,m.index);const v=m[1]||m[2]||m[3];runs.push([out.length,out.length+v.length,m[1]?'u':m[2]?'b':'i']);out+=v;i=m.index+m[0].length;}
  out+=s.slice(i);if(o.upper)out=out.toUpperCase();t.characters=out;
  t.fontSize=o.size||16;t.fills=P(o.c||'ink');t.lineHeight={unit:'PERCENT',value:(o.lh||1.5)*100};
  if(o.ls)t.letterSpacing={unit:'PERCENT',value:o.ls*100};
  for(const [a,b,k] of runs){if(k==='u')t.setRangeTextDecoration(a,b,'UNDERLINE');if(k==='b')t.setRangeFontName(a,b,(o.f||'sans').startsWith('serif')?F.serif:F.sansB);if(k==='i'){t.setRangeFontName(a,b,F.serifI);if(o.iEmber)t.setRangeFills(a,b,P('ember'));}}
  if(o.align)t.textAlignHorizontal=o.align;parent.appendChild(t);
  if(o.w==='fill'){t.layoutSizingHorizontal='FILL';t.textAutoResize='HEIGHT';}
  else if(typeof o.w==='number'){t.resize(o.w,Math.max(1,t.height));t.textAutoResize='HEIGHT';}
  if(o.name)t.name=o.name;return t;}
function al(parent,dir,o={}){
  const f=figma.createFrame();f.layoutMode=dir==='H'?'HORIZONTAL':'VERTICAL';f.primaryAxisSizingMode='AUTO';f.counterAxisSizingMode='AUTO';
  f.name=o.name||'Frame';f.fills=o.bg?P(o.bg):[];f.clipsContent=false;if(o.gap!=null)f.itemSpacing=o.gap;
  if(o.pad!=null){const p=Array.isArray(o.pad)?o.pad:[o.pad,o.pad,o.pad,o.pad];[f.paddingTop,f.paddingRight,f.paddingBottom,f.paddingLeft]=p;}
  if(parent)parent.appendChild(f);
  if(o.w==='fill')f.layoutSizingHorizontal='FILL';
  else if(typeof o.w==='number'){f.resize(o.w,Math.max(1,f.height));f.layoutSizingHorizontal='FIXED';f.layoutSizingVertical='HUG';}
  if(o.stroke){f.strokes=P(o.stroke);f.strokeWeight=o.sw||1;f.strokeAlign='INSIDE';}
  if(o.align)f.counterAxisAlignItems=o.align;if(o.between)f.primaryAxisAlignItems='SPACE_BETWEEN';if(o.center)f.primaryAxisAlignItems='CENTER';
  if(o.wrap){f.layoutWrap='WRAP';f.counterAxisSpacing=o.gap||0;}return f;}
const side=(f,c,t,r,b,l)=>{f.strokes=P(c);f.strokeAlign='INSIDE';f.strokeTopWeight=t;f.strokeRightWeight=r;f.strokeBottomWeight=b;f.strokeLeftWeight=l;};
const kick=(p,s,c)=>tx(p,s,{f:'mono',size:11,c:c||'soft',ls:0.18,upper:true,name:'Kicker'});
const h2=(p,s,o={})=>tx(p,s,{f:'serif',size:o.size||46,lh:1.08,ls:-0.02,w:o.w||860,c:o.c,name:'H2'});
const body=(p,s,o={})=>tx(p,s,{f:'serif',size:o.size||19,lh:1.5,c:o.c||'ink',w:o.w||'fill',name:o.name||'Body'});
const cap=(p,s)=>tx(p,s,{f:'serifI',size:14,c:'soft',name:'Caption'});
function btn(p,s,kind){const b=al(p,'H',{name:'Button · '+(kind||'primary'),pad:[15,24,15,24],bg:kind==='secondary'?null:kind==='light'?'bone':'ink',stroke:kind==='secondary'?'ink':null,align:'CENTER'});tx(b,s,{f:'sansB',size:13,ls:0.1,upper:true,c:kind==='light'?'ink':kind==='secondary'?'ink':'bone'});return b;}
function ph(p,w,h,label,desc){const f=al(p,'V',{name:'Media · '+label,bg:'bone',stroke:'soft',gap:10,pad:28,center:true,align:'CENTER'});f.dashPattern=[6,6];f.resize(w,h);f.primaryAxisSizingMode='FIXED';f.counterAxisSizingMode='FIXED';f.layoutSizingHorizontal='FIXED';f.layoutSizingVertical='FIXED';tx(f,label,{f:'mono',size:11,c:'ember',ls:0.16,upper:true,align:'CENTER',w:w-56});tx(f,desc,{size:13,c:'soft',lh:1.45,align:'CENTER',w:w-56});return f;}
function band(pg,name,o={}){return al(pg,'V',{name,w:'fill',pad:o.pad||[104,120,104,120],gap:o.gap||40,bg:o.bg||null});}
function row(p,o={}){return al(p,'H',{name:o.name||'Row',gap:o.gap!=null?o.gap:80,w:'fill',align:o.align});}
function ledger(p,title,setup,rows,w){const c=al(p,'V',{name:'Ledger · '+title,bg:'panel',stroke:'line',pad:28,gap:16,w});tx(c,title,{f:'serif',size:22,lh:1.25,w:'fill'});if(setup)tx(c,setup,{size:14,c:'soft',w:'fill'});const t=al(c,'V',{name:'Rows',w:'fill'});side(t,'ink',1,0,0,0);rows.forEach((r,i)=>{const last=i===rows.length-1;const rw=al(t,'H',{name:'Row',w:'fill',pad:[11,0,11,0],between:true,align:'CENTER'});if(!last)side(rw,'line',0,0,1,0);else side(rw,'ink',1,0,0,0);tx(rw,r[0],{f:last?'sansB':'sans',size:14,c:last?'ink':'soft'});tx(rw,r[1],{f:last?'monoB':'mono',size:14,c:last?'emberText':'ink'});});return c;}
function kitty(p,w){const c=al(p,'V',{name:'Kitty card (render slot)',bg:'panel',stroke:'line',pad:32,gap:18,w});kick(c,'Group kitty');tx(c,'$318.40',{f:'serif',size:60,lh:1});tx(c,'Available to withdraw',{size:13,c:'soft'});const r=al(c,'V',{name:'Paid withdrawal',gap:6,pad:[16,0,0,0],w:'fill'});side(r,'line',1,0,0,0);const top=al(r,'H',{w:'fill',between:true});tx(top,'$150.00',{f:'monoB',size:15});tx(top,'PAID',{f:'mono',size:11,c:'emberText',ls:0.16});tx(r,'Reason: Spring retreat deposit',{f:'serif',size:17,w:'fill'});tx(r,'Requested by the owner · shown to every member',{size:12,c:'soft',w:'fill'});return c;}
function accordion(p,qs){const a=al(p,'V',{name:'Accordion',w:860});side(a,'ink',1,0,0,0);qs.forEach((q,i)=>{const it=al(a,'V',{name:'Item',w:'fill',pad:[20,0,20,0],gap:10});side(it,'line',0,0,1,0);const h=al(it,'H',{w:'fill',between:true,align:'CENTER'});tx(h,q[0],{f:'serif',size:21,lh:1.3});tx(h,i===0?'–':'+',{f:'mono',size:18,c:'ember'});if(i===0)tx(it,q[1],{size:16,c:'soft',lh:1.55,w:760});});return a;}
function note(page,frame,lines){const n=al(null,'V',{name:'Note · '+frame.name,bg:'panel',stroke:'line',pad:20,gap:8});page.appendChild(n);n.resize(360,10);n.layoutSizingHorizontal='FIXED';n.layoutSizingVertical='HUG';side(n,'ember',0,0,0,3);lines.forEach((l,i)=>tx(n,l,i===0?{f:'mono',size:11,c:'ember',ls:0.14,w:'fill'}:{size:13,c:'soft',lh:1.45,w:'fill'}));n.x=frame.x+1480;n.y=frame.y;return n;}

// Page, nav and footer
let page=figma.root.children.find(p=>p.name==='Product pillars · v1');
if(!page){page=figma.createPage();page.name='Product pillars · v1';}
await figma.setCurrentPageAsync(page);
const v5=await figma.getNodeByIdAsync('77:2');
const navSrc=v5.children[0],footSrc=v5.children[v5.children.length-1];
async function frame(name,x){const pg=al(null,'V',{name,bg:'bone'});page.appendChild(pg);pg.resize(1440,100);pg.layoutSizingHorizontal='FIXED';pg.layoutSizingVertical='HUG';pg.x=x;pg.y=0;pg.clipsContent=true;const nav=navSrc.clone();pg.appendChild(nav);nav.layoutSizingHorizontal='FILL';nav.name='00 Nav (from homepage v5)';return pg;}
function foot(pg){const f=footSrc.clone();pg.appendChild(f);f.layoutSizingHorizontal='FILL';f.name='99 Footer (from homepage v5)';}

// ============ /pricing ============
const pr=await frame('/pricing · desktop 1440 · v1 (2026-11-30)',0);
{ // 1 Hero
const b=band(pr,'01 Hero',{pad:[96,120,96,120]});const r=row(b,{align:'CENTER'});
const l=al(r,'V',{name:'Hero text',gap:28,w:700});const rule=figma.createRectangle();rule.fills=P('ink');l.appendChild(rule);rule.resize(700,2);rule.layoutSizingHorizontal='FILL';
tx(l,'One plan. _No monthly fee._',{f:'serif',size:76,lh:1.02,ls:-0.025,w:'fill',name:'H1'});
body(l,'Accountability Guild charges only when a forfeit is collected: $1 plus card processing, taken out of the forfeit. Everything else stays with your group.',{size:22,c:'soft'});
const bt=al(l,'H',{gap:24,align:'CENTER'});btn(bt,'Start a group →');tx(bt,'[[See how a cycle works]]',{f:'sansM',size:15});
const pb=al(r,'V',{name:'Price block',bg:'panel',stroke:'ink',pad:40,gap:18,w:420});kick(pb,'Standard group');const pn=al(pb,'H',{gap:12,align:'BASELINE'});tx(pn,'$0',{f:'serif',size:128,lh:1});tx(pn,'/ month',{f:'mono',size:16,c:'soft'});
const meta=al(pb,'V',{gap:8,pad:[18,0,0,0],w:'fill'});side(meta,'line',1,0,0,0);['No subscription','$1 per forfeit charged','Card processing at cost'].forEach(s=>tx(meta,'· '+s,{f:'mono',size:12,ls:0.12,upper:true}));
}await y();
{ // 2 Core answer
const b=band(pr,'02 Core answer',{pad:[24,120,104,120]});kick(b,'The money, at a glance');h2(b,'Three things to know about the money');
const g=row(b,{gap:40});[['No monthly or seat fee.','Running a group costs nothing, and adding members costs nothing.'],['Charged only at the end of a cycle.','A forfeit is what a member owes for a missed commitment. Cards are charged after the report window closes, and only for what was missed.'],['The rest goes to your kitty.','$1 and card processing come out of each forfeit. What is left goes into the kitty, the shared pot your group decides how to use.']].forEach((c,i)=>{const k=al(g,'V',{name:'Card '+(i+1),gap:14,pad:32,bg:'panel',stroke:'line',w:373});tx(k,'0'+(i+1),{f:'mono',size:13,c:'ember',ls:0.14});tx(k,c[0],{f:'serif',size:25,lh:1.2,w:'fill'});tx(k,c[1],{size:16,c:'soft',lh:1.55,w:'fill'});});
}await y();
{ // 3 Plan
const b=band(pr,'03 The plan',{bg:'panel'});side(b,'line',1,0,1,0);const r=row(b);
const l=al(r,'V',{gap:20,w:440});kick(l,'One plan');h2(l,'Standard group: one plan for every group',{w:'fill'});
const card=al(r,'V',{name:'Plan card',bg:'bone',stroke:'ink',pad:40,gap:22,w:680});kick(card,'Standard group · $0 / month','ink');
const li=al(card,'V',{gap:0,w:'fill'});side(li,'ink',1,0,0,0);['Cycles weekly, every 2 weeks, every 4 weeks, monthly or quarterly','One amount at-stake for everyone, or each member chooses their own','Commitments written by each member, tracked with daily marks, a running count, or only at the report','A report from every member at the end of each cycle, scored by percentage or pass/fail','Forfeits charged automatically to a saved card','A group kitty, with every withdrawal shown to the group','A Billing history that breaks each charge down by commitment, exportable as CSV','Refund requests, reviewed by the group owner'].forEach(s=>{const it=al(li,'H',{gap:14,pad:[12,0,12,0],w:'fill'});side(it,'line',0,0,1,0);tx(it,'✓',{f:'monoB',size:13,c:'ember'});tx(it,s,{size:16,w:'fill'});});
btn(card,'Start a group →');
}await y();
{ // 4 Worked examples
const b=band(pr,'04 Worked examples');kick(b,'Worked examples');h2(b,'What a month costs, worked out');body(b,'Three sample months. The arithmetic is exact; card processing is the card network’s fee and varies slightly by card, so it is shown as an estimate.',{w:760,c:'soft'});
const g=row(b,{gap:40});
ledger(g,'Month A: everyone keeps their commitments','Nobody is charged, and nothing is owed to Accountability Guild.',[['Forfeits charged','$0.00'],['Card processing','$0.00'],['Platform fee','$0.00'],['To the kitty','$0.00']],373);
ledger(g,'Month B: one member misses part of a month','$100 at-stake across 5 commitments, $20 each. One finished at 75% costs $5. One missed entirely costs $20.',[['Charged to the member','$25.00'],['Card processing','about $1.03'],['Platform fee','$1.00'],['To the kitty','$22.97']],373);
ledger(g,'Month C: two members miss in the same month','A group of five, $20 at-stake each. Elena reports 75% and owes $5. Sam files no report, which costs the full $20.',[['Charged (2 charges)','$25.00'],['Card processing','about $1.33'],['Platform fees ($1 each)','$2.00'],['To the kitty','$21.67']],373);
cap(b,'Illustrative: sample data in the Accountability Guild app.');
}await y();
{ // 5 Mid CTA
const b=band(pr,'05 Mid-page CTA',{bg:'ink',pad:[72,120,72,120],gap:28});const r=row(b,{align:'CENTER'});r.primaryAxisAlignItems='SPACE_BETWEEN';tx(r,'Pay for misses, _not for the software._',{f:'serif',size:44,lh:1.1,c:'bone',iEmber:true});btn(r,'Start a group →','light');
}await y();
{ // 6 Kitty
const b=band(pr,'06 Where the money goes');const r=row(b,{align:'CENTER'});const l=al(r,'V',{gap:22,w:600});kick(l,'Where the money goes');h2(l,'The kitty is never our revenue',{w:'fill'});
body(l,'After fees, every forfeit lands in your group’s kitty. The group agrees what it is for: a retreat, a dinner, a payout to the top performer, a donation. Accountability Guild does not decide, and does not keep it.');
body(l,'Only the group owner can withdraw, and every withdrawal needs an amount and a reason. Paid withdrawals are shown to every member, with what was paid and why. There is no payout fee. See [[how the kitty fits into a cycle]].');
const rc=al(r,'V',{gap:12,w:520});kitty(rc,'fill');cap(rc,'Illustrative: sample data in the Accountability Guild app.');
}await y();
{ // 7 Comparison
const b=band(pr,'07 Comparison',{bg:'panel'});side(b,'line',1,0,1,0);kick(b,'Compared');h2(b,'How missed money works elsewhere');body(b,'Accountability Guild is built for a group that already meets. Here is how the money works in the tools people usually compare it with.',{w:760,c:'soft'});
const W=[210,250,230,300,210];const t=al(b,'V',{name:'Comparison table',w:'fill'});const hr=al(t,'H',{name:'Header',w:'fill'});side(hr,'ink',0,0,1,0);['Option','Built for','Monthly fee','Where missed money goes','Group reports'].forEach((h,i)=>{const c=al(hr,'V',{w:W[i],pad:[0,20,12,0]});tx(c,h,{f:'mono',size:10,c:'soft',ls:0.16,upper:true,w:'fill'});});
[['Accountability Guild','Groups that meet on a schedule','None','The group’s kitty, less $1 and card processing','Every cycle, from every member'],['[[Beeminder]]','Individuals tracking data-driven goals','Free core plan; paid plans $8 to $81','Charged by Beeminder; the lowest charge is $5','Individual goals only'],['[[stickK]]','Individual commitment contracts; group campaigns for organizations','Free for individuals; campaign plans up to $99','A charity, an anti-charity or a person you name','A referee per contract'],['[[Coach.me]]','Habit and leadership coaching','Free self-coaching; habit coaching $87','No money at stake','Check-ins with a paid coach'],['Group chat plus a payment app','Any group','None','Whoever collects it, if anyone does','Whatever someone remembers to post']].forEach((rw,ri)=>{const r=al(t,'H',{name:'Row',w:'fill',bg:ri===0?'bone':null});side(r,ri===0?'ember':'line',0,0,1,ri===0?3:0);rw.forEach((v,i)=>{const c=al(r,'V',{w:W[i]-(ri===0&&i===0?3:0),pad:[16,20,16,ri===0&&i===0?14:0]});tx(c,v,i===0?{f:'serif',size:19,lh:1.3,w:'fill'}:{size:15,c:ri===0?'ink':'soft',w:'fill'});});});
cap(b,'Prices from each company’s own pages, checked 30 November 2026. stickK as listed in May 2026.');
}await y();
{ // 8 Card
const b=band(pr,'08 What happens to your card');kick(b,'Trust');h2(b,'What happens to your card');const g=al(b,'H',{name:'Two-column list',gap:40,w:'fill',wrap:true});g.counterAxisSpacing=0;
[['Saving a card moves no money.','Stripe holds the card. The app shows only its brand, last four digits and expiry.'],['Charges run at the close.','Only after the report window ends, and only for what was missed.'],['A forfeit has a ceiling.','No member pays more in a cycle than their amount at-stake.'],['Your report is yours.','The owner can’t edit what you submit.'],['No commitments, no automatic charge.','If a member has none at the close, the owner reviews it instead.'],['A late report still earns something back.','File it after the close and 10% of that forfeit comes off your next cycle.'],['Mistakes can be refunded.','Request a refund from Billing; the owner approves or declines it with a reason.']].forEach(it=>{const c=al(g,'V',{gap:6,pad:[20,0,20,0],w:580});side(c,'line',1,0,0,0);tx(c,it[0],{f:'serif',size:21,lh:1.3,w:'fill'});tx(c,it[1],{size:16,c:'soft',w:'fill'});});
}await y();
{ // 9 Questions
const b=band(pr,'09 Money questions',{bg:'panel'});side(b,'line',1,0,1,0);kick(b,'Questions');h2(b,'Money questions');
accordion(b,[['When is my card charged?','At the end of each cycle, after the report window, and only if you missed something. Saving the card charges nothing.'],['Where does the money go?'],['Who can take money out of the kitty?'],['What if my card is declined?'],['Can I get a refund?'],['What does Accountability Guild keep?']]);
tx(b,'[[More answers in the FAQ]] →',{f:'sansM',size:15});
}await y();
{ // 10 Learn
const b=band(pr,'10 Learn the practice',{pad:[56,120,56,120],gap:10});kick(b,'New to putting something at stake?');body(b,'Money only helps when the commitment is clear. Read [[how to write a commitment someone else can check]].',{size:22,w:900});
}await y();
{ // 11 Close
const b=band(pr,'11 Close CTA',{bg:'ink',gap:28});tx(b,'Start a group. _Pay only for misses._',{f:'serif',size:60,lh:1.05,ls:-0.02,c:'bone',iEmber:true,w:900});const r=al(b,'H',{gap:28,align:'CENTER'});btn(r,'Start a group →','light');tx(r,'[[See how a cycle works]]  ·  [[Read the FAQ]]',{f:'sansM',size:15,c:'bone'});
}
foot(pr);await y();

// ============ /how-it-works ============
const hw=await frame('/how-it-works · desktop 1440 · v1 (2026-11-30)',2200);
{ // 1 Hero
const b=band(hw,'01 Hero',{pad:[96,120,96,120]});const r=row(b,{align:'CENTER'});const l=al(r,'V',{name:'Hero text',gap:28,w:660});const rule=figma.createRectangle();rule.fills=P('ink');l.appendChild(rule);rule.resize(660,2);rule.layoutSizingHorizontal='FILL';
tx(l,'Four acts. _Set_, _run_, _close_, _pool_.',{f:'serif',size:72,lh:1.04,ls:-0.025,w:'fill',name:'H1'});
body(l,'The same rhythm every cycle, agreed before anyone starts: commitments up front, progress tracked your way, a report at the close, and missed money pooled for the group.',{size:22,c:'soft'});
const bt=al(l,'H',{gap:24,align:'CENTER'});btn(bt,'Start a group →');tx(bt,'[[See pricing]]',{f:'sansM',size:15});
const m=al(r,'V',{gap:0,w:460});const fr=figma.createFrame();fr.name='Hero media + tag';fr.fills=[];fr.clipsContent=false;m.appendChild(fr);fr.resize(460,440);const p=ph(fr,460,440,'Hero photo (Grant to pick)','A small group around a kitchen table with notebooks and phones, seen from behind or at the shoulders. No identifiable faces. Alternative: the week-board render.');p.x=0;p.y=0;
const tag=al(null,'V',{name:'Goal tag',bg:'panel',stroke:'ink',pad:[12,16,12,16],gap:4});fr.appendChild(tag);tx(tag,'Cycle · Monthly',{f:'mono',size:11,c:'ember',ls:0.16,upper:true});tx(tag,'Report the first Thursday',{f:'serif',size:16});tag.x=24;tag.y=360;
}await y();
{ // 2 Timeline
const b=band(hw,'02 One cycle at a glance',{pad:[24,120,104,120]});kick(b,'The cycle');h2(b,'One cycle at a glance');
const d=al(b,'H',{name:'Diagram · cycle timeline',gap:20,w:'fill',align:'MIN'});
const s1=al(d,'V',{name:'Step 1 (once)',gap:10,pad:20,bg:'panel',stroke:'ink',w:170});tx(s1,'01 · Once',{f:'mono',size:11,c:'ember',ls:0.14,upper:true});tx(s1,'Set commitments',{f:'serif',size:18,lh:1.25,w:'fill'});tx(s1,'Many groups do it each January',{size:12,c:'soft',w:'fill'});
tx(d,'→',{f:'serif',size:28,c:'ember',lh:3});
const loop=al(d,'V',{name:'Loop (steps 2 to 8)',gap:14,w:'fill'});const ls=al(loop,'H',{gap:8,w:'fill'});
[['The cycle opens',''],['Track progress your way','Optional'],['The cycle ends',''],['Report window','A few days to report'],['Close: forfeits charged',''],['Kitty updated',''],['The next cycle opens','']].forEach((s,i)=>{const c=al(ls,'V',{name:'Step '+(i+2),gap:8,pad:16,bg:'panel',stroke:'line',w:128});c.layoutSizingVertical='FILL';tx(c,'0'+(i+2),{f:'mono',size:11,c:'ember',ls:0.14});tx(c,s[0],{f:'serif',size:16,lh:1.25,w:'fill'});if(s[1])tx(c,s[1],{size:12,c:'soft',w:'fill'});});
const lb=al(loop,'H',{name:'Repeat bar',gap:10,pad:[12,16,12,16],w:'fill',align:'CENTER'});side(lb,'ember',2,0,0,0);tx(lb,'↺',{f:'serif',size:20,c:'ember',lh:1});tx(lb,'Steps 2 to 8 repeat every cycle',{f:'mono',size:12,c:'emberText',ls:0.12,upper:true});
cap(b,'An illustrative monthly cycle. Original diagram (SVG in the build); alt text in the copy doc.');
}await y();
function act(pg,name,k,h,paras,right,bg){const b=band(pg,name,{bg});if(bg)side(b,'line',1,0,1,0);const r=row(b);const l=al(r,'V',{name:'Act text',gap:20,w:520});kick(l,k,'ember');h2(l,h,{w:'fill',size:42});paras(l);const rc=al(r,'V',{name:'Act visual',gap:14,w:600});right(rc);return b;}
act(hw,'03a Act 1','Once, at the start','Act 1: Set the standard',l=>{body(l,'The owner, the person who sets up the group, chooses the ground rules: how often the group reports, how much each member has at-stake per cycle, whether reports are scored by percentage or pass/fail, and which areas count. The amount can be the same for everyone, or each member can choose their own.');body(l,'Then each member writes their commitments, presents them to the group, and the group talks them through before anyone starts. Each member saves a card. Nothing is charged until a cycle closes with a miss.');},rc=>{const s=al(rc,'V',{name:'Sample line',bg:'panel',stroke:'line',pad:[18,22,18,22],w:'fill'});tx(s,'Cadence · Monthly. At-stake · $100 per cycle. Areas · Faith, family, fitness, work, personal.',{f:'mono',size:13,ls:0.04,lh:1.6,w:'fill'});const li=al(rc,'V',{name:'Example list · rewrites',w:'fill'});side(li,'ink',1,0,0,0);[['Get fit','Walk 30 minutes three times a week'],['Read more','Read 20 pages before bed on weeknights']].forEach(e=>{const it=al(li,'H',{gap:14,pad:[16,0,16,0],w:'fill'});side(it,'line',0,0,1,0);tx(it,'→',{f:'serif',size:20,c:'ember',lh:1.3});const c=al(it,'V',{gap:4});c.layoutSizingHorizontal='FILL';tx(c,'Instead of “'+e[0]+'”',{size:13,c:'soft',w:'fill'});tx(c,e[1],{f:'serif',size:20,lh:1.35,w:'fill'});});tx(rc,'Need help with the wording? Read [[how to write a commitment someone else can check]].',{size:15,c:'soft',w:'fill'});});
await y();
act(hw,'03b Act 2','During the cycle','Act 2: Run the cycle and track progress your way',l=>{body(l,'Tracking in the app is optional. The report at the end is what counts, so each commitment is tracked the way it suits.');const g=al(l,'V',{name:'Tracking styles',gap:10,w:'fill'});[['Daily marks','Mark each day done, missed or skipped.','“Pray 10 minutes each morning”'],['A running count','Log a number toward a target.','“Run three times a week”'],['At the report','Nothing to log. Say how it went at the end.','“Plan one date night a month”']].forEach(t=>{const c=al(g,'V',{gap:4,pad:[14,18,14,18],bg:'panel',stroke:'line',w:'fill'});tx(c,t[0],{f:'mono',size:11,c:'ember',ls:0.14,upper:true});tx(c,t[1],{size:15,w:'fill'});tx(c,t[2],{f:'serifI',size:15,c:'soft',w:'fill'});});body(l,'Any mark can carry a short note or a photo, and they sit beside you when you write your report. If you already keep a tracker you like, keep it.',{size:17,c:'soft'});},rc=>{ph(rc,600,460,'Product UI · week-board render','One commitment per tracking style. Spec: product-views/examples/pillar-types-of-goals-shapes*.json, demo-clock tokens.');cap(rc,'Illustrative: sample data in the Accountability Guild app.');},'panel');
await y();
act(hw,'03c Act 3','At the end of each cycle','Act 3: Close with a report',l=>{body(l,'When the cycle ends, each member has a few days to report on every commitment: a score and a few lines in their own words. The group reads the reports. The owner can’t edit them.');const st=al(l,'V',{name:'Steps',w:'fill'});side(st,'ink',1,0,0,0);['The amount at-stake is split evenly across your commitments: $100 across five is $20 each.','Each commitment costs only the share you missed: 75% done on a $20 commitment costs $5.','No report costs the full amount at-stake.','When the report window ends, the cycle closes and forfeits are charged to the saved card automatically.'].forEach((s,i)=>{const r=al(st,'H',{gap:18,pad:[14,0,14,0],w:'fill'});side(r,'line',0,0,1,0);tx(r,String(i+1),{f:'serif',size:28,c:'ember',lh:1,w:26});tx(r,s,{size:16,w:'fill'});});body(l,'Report late and the charge stands, but 10% of it comes off your next cycle.',{size:17,c:'soft'});},rc=>{ph(rc,600,540,'Product UI · report-close render','Spec: product-views/examples/pillar-goal-setting-report.json, demo-clock tokens.');cap(rc,'Illustrative: sample data in the Accountability Guild app.');});
await y();
act(hw,'03d Act 4','After every close','Act 4: Pool the forfeits',l=>{body(l,'Each forfeit, less $1 and card processing, goes into the group’s kitty: a shared pot that grows cycle by cycle. The group agrees what it is for, such as a retreat, a dinner, a reward for the top performer or a donation.');body(l,'The owner pays it out, and every withdrawal is shown to the group with the amount and the reason. See [[where each dollar goes]].');},rc=>{kitty(rc,'fill');cap(rc,'Illustrative: sample data in the Accountability Guild app.');},'panel');
await y();
{ // 4 Worked example
const b=band(hw,'04 Worked example');kick(b,'Worked example');h2(b,'One member, one month, worked through');body(b,'$100 at-stake across five commitments, $20 each.',{c:'soft',w:760});
const W=[520,160,120];const t=al(b,'V',{name:'Ledger table',w:800});const hr=al(t,'H',{w:'fill'});side(hr,'ink',0,0,1,0);['Commitment','Result','Forfeit'].forEach((h,i)=>{const c=al(hr,'V',{w:W[i],pad:[0,16,12,0]});tx(c,h,{f:'mono',size:10,c:'soft',ls:0.16,upper:true});});
[['Pray 10 minutes each morning','Kept','$0'],['Family dinner, phones away, twice a week','Kept','$0'],['Run three times a week','75%','$5'],['Send one client proposal a week','Kept','$0'],['Read 20 pages before bed on weeknights','Missed','$20'],['Charged at the close','','$25']].forEach((rw,ri)=>{const last=ri===5;const r=al(t,'H',{w:'fill'});side(r,last?'ink':'line',last?1:0,0,last?0:1,0);rw.forEach((v,i)=>{const c=al(r,'V',{w:W[i],pad:[14,16,14,0]});tx(c,v,i===0?{f:last?'sansB':'serif',size:last?15:18,lh:1.35,w:'fill'}:{f:last||i===2?'monoB':'mono',size:14,c:last?'emberText':(v==='Missed'?'emberText':'ink')});});});
tx(b,'_Illustrative example._ The fees and the kitty share are on the [[pricing page]].',{size:15,c:'soft'});
}await y();
{ const b=band(hw,'05 Mid-page CTA',{bg:'ink',pad:[72,120,72,120]});const r=row(b,{align:'CENTER'});r.primaryAxisAlignItems='SPACE_BETWEEN';tx(r,'Run your next cycle _here._',{f:'serif',size:44,lh:1.1,c:'bone',iEmber:true});btn(r,'Start a group →','light'); }
await y();
{ // 6 What repeats
const b=band(hw,'06 What repeats');kick(b,'Your time');h2(b,'Set it up once, then every cycle runs the same way');const r=row(b,{gap:40});
[['Once, or once a year',['The owner sets the ground rules and invites members.','Members write their commitments and present them to the group.','Members save a card.']],['Every cycle',['Members track progress, if they want to.','Members report when the cycle ends; reminders go out by email.','The close and the charges run on their own.','The kitty updates.','The owner can move one cycle’s dates for a holiday, or change the cadence going forward.']]].forEach(c=>{const col=al(r,'V',{gap:0,w:580});kick(col,c[0],'ember');const li=al(col,'V',{w:'fill',pad:[14,0,0,0]});c[1].forEach(s=>{const it=al(li,'H',{gap:12,pad:[12,0,12,0],w:'fill'});side(it,'line',1,0,0,0);tx(it,'–',{f:'mono',size:15,c:'ember'});tx(it,s,{size:16,w:'fill'});});});
}await y();
{ // 7 Roles
const b=band(hw,'07 Roles',{bg:'panel'});side(b,'line',1,0,1,0);kick(b,'Roles');h2(b,'Owner and member');const t=al(b,'V',{name:'Roles table',w:1000});const hr=al(t,'H',{w:'fill'});side(hr,'ink',0,0,1,0);['The owner','Every member'].forEach(h=>{const c=al(hr,'V',{w:500,pad:[0,24,12,0]});tx(c,h,{f:'mono',size:10,c:'soft',ls:0.16,upper:true});});
[['Sets the cadence, amount, scoring and areas','Writes and presents their commitments'],['Invites members','Tracks progress, if they choose'],['Moves a cycle’s dates or changes the cadence','Submits a report every cycle'],['Decides refund requests and no-commitment cases','Saves a card and can request a refund'],['Withdraws from the kitty, with a reason','Sees the reports and paid withdrawals']].forEach(rw=>{const r=al(t,'H',{w:'fill'});side(r,'line',0,0,1,0);rw.forEach(v=>{const c=al(r,'V',{w:500,pad:[14,24,14,0]});tx(c,v,{f:'serif',size:18,lh:1.35,w:'fill'});});});
body(b,'The owner is a member too, with their own commitments and reports. Many groups agree the ground rules together first; the owner then enters them.',{size:17,c:'soft',w:760});
}await y();
{ // 8 Fair
const b=band(hw,'08 What keeps it fair');kick(b,'Fairness');h2(b,'What keeps it fair');const li=al(b,'V',{w:860});['You pay only for what you missed, never more than your amount at-stake.','Your report is yours. The owner can’t edit it.','No commitments at the close means an owner review, not an automatic charge.','A late report still earns a 10% credit on the next cycle.','A wrong charge can be refunded through Billing.'].forEach(s=>{const it=al(li,'H',{gap:14,pad:[16,0,16,0],w:'fill'});side(it,'line',1,0,0,0);tx(it,'–',{f:'mono',size:16,c:'ember'});tx(it,s,{f:'serif',size:20,lh:1.4,w:'fill'});});
}await y();
{ const b=band(hw,'09 Questions',{bg:'panel'});side(b,'line',1,0,1,0);kick(b,'Questions');h2(b,'Common questions');accordion(b,[['Do we have to track every day?','No. Tracking is optional and set per commitment. The report at the end of the cycle is what counts.'],['What if someone misses the report deadline?'],['How is a forfeit calculated?'],['Can members see each other’s reports?'],['Who sets the rules?']]);tx(b,'[[More answers in the FAQ]] →',{f:'sansM',size:15}); }
await y();
{ const b=band(hw,'10 Learn the practice',{pad:[56,120,56,120],gap:10});kick(b,'New to running a group?');body(b,'Start with [[the guide to goal setting]], then see [[the types of personal goals people commit to]].',{size:22,w:960}); }
{ const b=band(hw,'11 Close CTA',{bg:'ink',gap:28});tx(b,'Start a group. _Run the first cycle._',{f:'serif',size:60,lh:1.05,ls:-0.02,c:'bone',iEmber:true,w:900});const r=al(b,'H',{gap:28,align:'CENTER'});btn(r,'Start a group →','light');tx(r,'[[See pricing]]  ·  [[Read the FAQ]]',{f:'sansM',size:15,c:'bone'}); }
foot(hw);await y();

// Notes beside each frame
note(page,pr,['/pricing v1 · 2026-11-30','Desktop 1440 only; mobile 375 comes after review. Copy is word for word from the copy doc (Asana card "[Product Pillar] Pricing").','Open: Stripe rate ("about" stays until confirmed), owner cash-out live in production (band 6), stickK row unverified (band 7), keep or move the comparison band (Grant).','Ledgers and the kitty card are drawn here; the build uses product-view renders with the same numbers.']);
note(page,hw,['/how-it-works v1 · 2026-11-30','Desktop 1440 only; mobile 375 comes after review. Copy is word for word from the copy doc (Asana card "[Product Pillar] How It Works").','Open: hero media (photo or render, Grant), peer-mode wording, mid-cycle visibility (no claim made), owner cash-out live in production.','Dashed boxes are media slots: week-board and report-close renders from the product-view renderer.']);
figma.viewport.scrollAndZoomIntoView([pr,hw]);
window.__BUILD={page:page.id,pricing:pr.id,prH:Math.round(pr.height),how:hw.id,hwH:Math.round(hw.height)};
console.log('BUILDRESULT '+JSON.stringify(window.__BUILD));
})().catch(e=>{window.__BUILD={error:String(e&&e.stack||e)};console.log('BUILDERROR '+String(e&&e.stack||e));});
