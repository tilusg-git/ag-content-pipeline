const PAGE_NAME='Core Product Pillars · v1';
// Core Product Pillar mockups (/pricing, /how-it-works): shared Figma Plugin API helpers.
// Self-contained (no figma.createAutoLayout, no components), so it runs from Claude in
// Chrome's javascript_tool or Scripter. assemble.js joins lib.js + bands.js + a data file.
const C={bone:'FAFAF7',panel:'FFFFFF',ink:'0F0F0E',soft:'5C5C58',line:'E5E2DA',ember:'D8512A',emberT:'B8401C',emberS:'F0A98A',tint:'F3F1EA'};
const rgb=h=>{h=C[h]||h;return{r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255}};
const P=h=>[{type:'SOLID',color:rgb(h)}];
const FONTS={serif:{family:'Newsreader',style:'Regular'},serifI:{family:'Newsreader',style:'Italic'},sans:{family:'Inter',style:'Regular'},sansM:{family:'Inter',style:'Medium'},sansB:{family:'Inter',style:'Semi Bold'},mono:{family:'JetBrains Mono',style:'Medium'},monoB:{family:'JetBrains Mono',style:'Bold'}};
await Promise.all(Object.values(FONTS).map(f=>figma.loadFontAsync(f)));
const __y=()=>typeof setTimeout==='function'?new Promise(r=>setTimeout(r,60)):Promise.resolve();
// Text. Markup: *italic ember serif span*, [[underlined link]].
function tx(parent,str,o={}){const t=figma.createText();const base=FONTS[o.f||'sans'];t.fontName=base;let s=String(str);const spans=[];let out='',i=0,m;const re=/\*(.+?)\*|\[\[(.+?)\]\]/g;while((m=re.exec(s))){out+=s.slice(i,m.index);const txt=m[1]||m[2];spans.push([out.length,out.length+txt.length,m[1]?'em':'link']);out+=txt;i=m.index+m[0].length;}out+=s.slice(i);if(o.upper)out=out.toUpperCase();t.characters=out;t.fontSize=o.size||16;t.fills=P(o.c||'ink');t.lineHeight={unit:'PERCENT',value:(o.lh||1.5)*100};if(o.ls)t.letterSpacing={unit:'PERCENT',value:o.ls*100};for(const [a,b,k] of spans){if(k==='em'){t.setRangeFontName(a,b,FONTS.serifI);t.setRangeFills(a,b,P(o.emC||'ember'));}else t.setRangeTextDecoration(a,b,'UNDERLINE');}if(o.align)t.textAlignHorizontal=o.align;parent.appendChild(t);if(o.w==='fill'){t.layoutSizingHorizontal='FILL';t.textAutoResize='HEIGHT';}else if(typeof o.w==='number'){t.resize(o.w,Math.max(1,t.height));t.textAutoResize='HEIGHT';}if(o.name)t.name=o.name;return t;}
// Auto-layout frame. dir 'H' | 'V'.
function al(parent,dir,o={}){const f=figma.createFrame();f.layoutMode=dir==='H'?'HORIZONTAL':'VERTICAL';f.primaryAxisSizingMode='AUTO';f.counterAxisSizingMode='AUTO';f.name=o.name||'Frame';f.fills=o.bg?P(o.bg):[];f.clipsContent=false;if(o.gap!=null)f.itemSpacing=o.gap;if(o.pad!=null){const p=Array.isArray(o.pad)?o.pad:[o.pad,o.pad,o.pad,o.pad];[f.paddingTop,f.paddingRight,f.paddingBottom,f.paddingLeft]=p;}if(parent)parent.appendChild(f);if(o.w==='fill')f.layoutSizingHorizontal='FILL';else if(typeof o.w==='number'){f.resize(o.w,Math.max(1,f.height));if(parent&&parent.layoutMode&&parent.layoutMode!=='NONE')f.layoutSizingHorizontal='FIXED';f.layoutSizingVertical='HUG';}if(o.grow){f.layoutGrow=1;f.layoutSizingHorizontal='FILL';}if(o.stroke){f.strokes=P(o.stroke);f.strokeWeight=o.sw||1;f.strokeAlign='INSIDE';}if(o.align)f.counterAxisAlignItems=o.align;if(o.justify)f.primaryAxisAlignItems=o.justify;return f;}
const side=(f,c,t,r,b,l)=>{f.strokes=P(c);f.strokeAlign='INSIDE';f.strokeTopWeight=t;f.strokeRightWeight=r;f.strokeBottomWeight=b;f.strokeLeftWeight=l;};
// Row that stacks on mobile.
const row=(p,S,o={})=>al(p,S.mob?'V':'H',Object.assign({w:'fill',gap:S.mob?(o.mgap||16):(o.gap||24)},o.name?{name:o.name}:{}));
const eyebrow=(p,s,c)=>tx(p,s,{f:'mono',size:10,c:c||'soft',ls:0.18,upper:true,name:'Eyebrow'});
const h2=(p,S,s,c)=>tx(p,s,{f:'serif',size:S.mob?30:44,lh:1.08,ls:-0.02,w:'fill',c:c||'ink',name:'H2'});
const lede=(p,S,s,o={})=>tx(p,s,{size:S.mob?16:18,lh:1.55,c:o.c||'soft',w:o.w||'fill',name:'Lede'});
const cap=(p,s,c)=>tx(p,s,{f:'serifI',size:14,c:c||'soft',w:'fill',name:'Caption'});
function btn(p,label,kind,onInk){const ink=kind!=='line';const bg=onInk?(ink?'bone':null):(ink?'ink':null);const fg=onInk?(ink?'ink':'bone'):(ink?'bone':'ink');const b=al(p,'H',{name:'Button · '+(ink?'primary':'secondary'),pad:[15,24,15,24],bg,stroke:onInk?'bone':'ink',sw:1.5,align:'CENTER',justify:'CENTER'});tx(b,label,{f:'sansB',size:13,ls:0.14,upper:true,c:fg,lh:1.2});return b;}
const textLink=(p,s,c)=>tx(p,'[['+s+']] →',{f:'sansM',size:14,c:c||'ink',name:'Text link'});
function band(pg,S,name,o={}){const b=al(pg,'V',{name,gap:o.gap!=null?o.gap:(S.mob?24:36),pad:[o.pt!=null?o.pt:(S.mob?56:104),S.gx,o.pb!=null?o.pb:(S.mob?56:104),S.gx],bg:o.bg||null,w:'fill'});if(o.top)side(b,'line',1,0,0,0);return b;}
// Placeholder for a render or photo, with the source spec written on it.
function ph(p,w,h,kind,desc){const f=al(p,'V',{name:'Media · '+kind,gap:8,pad:20,bg:'tint',stroke:'line',justify:'CENTER',align:'CENTER'});f.primaryAxisSizingMode='FIXED';f.counterAxisSizingMode='FIXED';f.resize(w,h);eyebrow(f,kind,'emberT');tx(f,desc,{size:12,c:'soft',lh:1.45,align:'CENTER',w:Math.min(360,(typeof w==='number'?w:360)-40)});return f;}
// Two-column ledger rows; last row emphasised.
function ledger(p,rows,o={}){const l=al(p,'V',{name:'Ledger',w:'fill'});side(l,'ink',1,0,0,0);rows.forEach((r,i)=>{const last=i===rows.length-1&&o.total!==false;const rw=al(l,'H',{name:'Row',pad:[11,0,11,0],w:'fill',justify:'SPACE_BETWEEN',gap:12});side(rw,last?'ink':'line',last?1:0,0,last?0:1,0);tx(rw,r[0],{f:last?'sansB':'sans',size:14,c:last?'ink':'soft',w:'fill'});tx(rw,r[1],{f:last?'monoB':'mono',size:14,c:last?(o.totalC||'ink'):'ink',align:'RIGHT'});});return l;}

// Band renderers for Core Product Pillar mockups (pillar-page-structure skill, Part A2).
// Each renderer takes (pg, S, b): page frame, size set (desktop or mobile), band data.
function visual(p,S,v){
 if(!v)return null;
 if(v.k==='price'){const c=al(p,'V',{name:'Price block',gap:14,pad:S.mob?24:36,bg:'panel',stroke:'ink',sw:1.5,w:S.mob?'fill':400});eyebrow(c,v.label);const r=al(c,'H',{gap:10,align:'MAX'});tx(r,v.price,{f:'serif',size:S.mob?64:88,lh:1,ls:-0.03});tx(r,v.per,{f:'serif',size:22,c:'soft',lh:1.6});const m=al(c,'V',{gap:8,pad:[16,0,0,0],w:'fill'});side(m,'line',1,0,0,0);v.meta.forEach(s=>tx(m,s,{f:'mono',size:11,ls:0.1,upper:true,c:'soft',w:'fill'}));return c;}
 if(v.k==='kitty'){const c=al(p,'V',{name:'Kitty card (illustrative)',gap:0,bg:'panel',stroke:'ink',sw:1.5,w:S.mob?'fill':440});const hd=al(c,'V',{gap:6,pad:[22,24,20,24],w:'fill'});side(hd,'line',0,0,1,0);eyebrow(hd,'Group kitty');tx(hd,v.balance,{f:'serif',size:44,lh:1.05});tx(hd,v.sub,{size:13,c:'soft'});const ls=al(c,'V',{gap:0,pad:[8,24,16,24],w:'fill'});eyebrow(ls,'Withdrawals');v.rows.forEach(r=>{const rw=al(ls,'H',{gap:12,pad:[12,0,12,0],w:'fill',justify:'SPACE_BETWEEN'});side(rw,'line',0,0,1,0);const l=al(rw,'V',{gap:2,grow:true});tx(l,r[0],{f:'sansM',size:14,w:'fill'});tx(l,r[1],{size:12,c:'soft',w:'fill'});tx(rw,r[2],{f:'mono',size:14});});return c;}
 if(v.k==='img'){const H=(typeof window!=='undefined'&&window._imgHash||{})[v.key];if(!H)return ph(p,S.mob?S.cw:(v.w||520),S.mob?Math.round((v.h||420)*S.cw/(v.w||520)):(v.h||420),'Product UI',v.key+' (image missing)');const w=S.mob?S.cw:(v.w||520);const h=Math.round(w*H.h/H.w);const r=figma.createRectangle();r.name='Image · '+v.key;r.resize(w,h);r.fills=[{type:'IMAGE',imageHash:H.hash,scaleMode:'FILL'}];r.strokes=P('line');r.strokeWeight=1;r.strokeAlign='INSIDE';p.appendChild(r);return r;}
 if(v.k==='ph')return ph(p,S.mob?S.cw:(v.w||520),S.mob?Math.round((v.h||420)*S.cw/(v.w||520)):(v.h||420),v.kind,v.desc);
}
const R={
 hero(pg,S,b){const h=band(pg,S,'Band 1 · Hero',{pt:S.mob?48:96,pb:S.mob?56:96});const r=row(h,S,{gap:80,mgap:36});r.counterAxisAlignItems=S.mob?'MIN':'CENTER';const l=al(r,'V',{name:'Hero text',gap:S.mob?20:28,grow:!S.mob,w:S.mob?'fill':undefined});if(b.eyebrow)eyebrow(l,b.eyebrow,'emberT');tx(l,b.h1,{f:'serif',size:S.mob?42:68,lh:1.02,ls:-0.025,w:'fill',name:'H1'});tx(l,b.sub,{size:S.mob?17:19,lh:1.5,c:'soft',w:'fill',name:'Sub'});const cr=al(l,S.mob?'V':'H',{name:'CTAs',gap:S.mob?12:20,align:S.mob?'MIN':'CENTER',w:S.mob?'fill':undefined});const p1=btn(cr,b.ctas[0]+' →');if(S.mob)p1.layoutSizingHorizontal='FILL';if(b.ctas[1])textLink(cr,b.ctas[1]);if(b.sample)tx(l,b.sample,{f:'mono',size:11,ls:0.08,c:'soft',w:'fill',name:'Sample line'});{const vc=al(r,'V',{name:'Visual',gap:10,w:S.mob?'fill':undefined});visual(vc,S,b.visual);if(b.visCap)cap(vc,b.visCap);}return h;},
 facts(pg,S,b){const h=band(pg,S,'Band 2 · '+b.tag,{bg:'panel',top:true});if(b.eyebrow)eyebrow(h,b.eyebrow);h2(h,S,b.h2);const r=row(h,S,{gap:24});b.cards.forEach((c,i)=>{const k=al(r,'V',{name:'Fact card',gap:12,pad:S.mob?[20,0,20,0]:[28,28,28,0],grow:!S.mob,w:S.mob?'fill':undefined});side(k,'ink',2,0,0,0);tx(k,String(i+1).padStart(2,'0'),{f:'mono',size:12,c:'emberT',ls:0.1});tx(k,c[0],{f:'serif',size:S.mob?22:26,lh:1.2,w:'fill'});tx(k,c[1],{size:15,c:'soft',lh:1.55,w:'fill'});});return h;},
 timeline(pg,S,b){const h=band(pg,S,'Band 2 · Cycle at a glance',{bg:'panel',top:true});if(b.eyebrow)eyebrow(h,b.eyebrow);h2(h,S,b.h2);if(b.intro)lede(h,S,b.intro,{w:S.mob?'fill':760});const wrap=al(h,'V',{name:'Timeline diagram (original)',gap:14,w:'fill'});const r=al(wrap,S.mob?'V':'H',{gap:0,w:'fill'});b.steps.forEach((s,i)=>{const rep=i>=b.repeatFrom;const c=al(r,S.mob?'H':'V',{name:'Step '+(i+1),gap:S.mob?16:14,pad:S.mob?[0,0,18,0]:[0,14,0,0],grow:!S.mob,w:S.mob?'fill':undefined});const dotCol=al(c,S.mob?'V':'H',{gap:0,align:'CENTER',w:S.mob?undefined:'fill'});if(S.mob)dotCol.layoutSizingVertical='FILL';const d=figma.createEllipse();d.resize(14,14);d.fills=rep?P('ember'):P('ink');dotCol.appendChild(d);const ln=figma.createRectangle();ln.fills=P('line');dotCol.appendChild(ln);if(S.mob){ln.resize(2,40);ln.layoutSizingVertical='FILL';}else{ln.resize(40,2);ln.layoutSizingHorizontal='FILL';}const t=al(c,'V',{gap:6,grow:S.mob,w:S.mob?undefined:'fill'});tx(t,String(i+1).padStart(2,'0'),{f:'mono',size:10,c:rep?'emberT':'soft',ls:0.12});tx(t,s[0],{f:'serif',size:20,lh:1.2,w:'fill'});tx(t,s[1],{size:13,c:'soft',lh:1.5,w:'fill'});});const lg=al(wrap,S.mob?'V':'H',{gap:S.mob?8:20,pad:[14,0,0,0],w:'fill'});side(lg,'line',1,0,0,0);[['ink','Once, at the start (or once a year)'],['ember','Repeats every cycle']].forEach(([c,s])=>{const it=al(lg,'H',{gap:8,align:'CENTER'});const d=figma.createEllipse();d.resize(10,10);d.fills=P(c);it.appendChild(d);tx(it,s,{size:13,c:'soft'});});cap(h,b.cap);return h;},
 plan(pg,S,b){const h=band(pg,S,'Band 3 · The plan',{top:true});const r=row(h,S,{gap:80,mgap:28});const l=al(r,'V',{gap:20,w:S.mob?'fill':420});eyebrow(l,b.eyebrow);h2(l,S,b.h2);lede(l,S,b.lede);const card=al(r,'V',{name:'Plan card',gap:0,bg:'panel',stroke:'ink',sw:1.5,grow:!S.mob,w:S.mob?'fill':undefined});const hd=al(card,'H',{pad:[20,28,20,28],w:'fill',justify:'SPACE_BETWEEN',align:'CENTER'});side(hd,'line',0,0,1,0);tx(hd,b.label,{f:'monoB',size:12,ls:0.14,upper:true});tx(hd,b.price,{f:'serif',size:22});const ls=al(card,'V',{gap:0,pad:[8,28,8,28],w:'fill'});b.items.forEach((s,i)=>{const it=al(ls,'H',{gap:14,pad:[13,0,13,0],w:'fill'});if(i<b.items.length-1)side(it,'line',0,0,1,0);tx(it,'✓',{f:'monoB',size:12,c:'ember',lh:1.6});tx(it,s,{size:15,w:'fill',lh:1.5});});const ft=al(card,'V',{pad:[8,28,28,28],w:'fill'});const bb=btn(ft,b.cta+' →');if(S.mob)bb.layoutSizingHorizontal='FILL';return h;},
 ledgers(pg,S,b){const h=band(pg,S,'Band 4 · Worked example',{top:true});let tc=h,r;if(b.split){r=row(h,S,{gap:72,mgap:28});tc=al(r,'V',{name:'Explainer',gap:20,w:S.mob?'fill':440});}if(b.eyebrow)eyebrow(tc,b.eyebrow);h2(tc,S,b.h2);lede(tc,S,b.intro,{w:(b.split||S.mob)?'fill':760});(b.paras||[]).forEach(p=>tx(tc,p,{size:S.mob?16:17,c:'soft',lh:1.6,w:'fill'}));if(b.link)textLink(tc,b.link);if(!b.split)r=row(h,S,{gap:24});b.panels.forEach(pn=>{const c=al(r,'V',{name:'Ledger panel',gap:14,pad:S.mob?22:28,bg:'panel',stroke:'line',grow:!S.mob,w:S.mob?'fill':undefined});eyebrow(c,pn.tag,'emberT');tx(c,pn.t,{f:'serif',size:22,lh:1.2,w:'fill'});tx(c,pn.setup,{size:14,c:'soft',lh:1.5,w:'fill'});if(pn.lines){const ln=al(c,'V',{name:'Commitment lines',gap:0,w:'fill'});pn.lines.forEach(x=>{const rw=al(ln,'H',{gap:10,pad:[9,0,9,0],w:'fill'});side(rw,'line',0,0,1,0);tx(rw,x[0],{size:13,w:'fill'});tx(rw,x[1],{f:'mono',size:11,c:x[1]==='Kept'?'soft':'emberT',ls:0.06,upper:true});tx(rw,x[2],{f:'mono',size:13,w:52,align:'RIGHT'});});}ledger(c,pn.rows,{totalC:pn.totalC});if(pn.note)tx(c,pn.note,{size:13,c:'soft',lh:1.5,w:'fill'});if(b.split&&b.cap){const rc=r;const col=al(rc,'V',{name:'Panel + caption',gap:10,grow:!S.mob,w:S.mob?'fill':undefined});col.appendChild(c);c.layoutGrow=0;c.layoutSizingHorizontal='FILL';c.layoutSizingVertical='HUG';cap(col,b.cap);}});if(!b.split)cap(h,b.cap);return h;},
 ink(pg,S,b){const h=band(pg,S,'Band 5 · Mid-page CTA',{bg:'ink',pt:S.mob?48:72,pb:S.mob?48:72});const r=row(h,S,{gap:40,mgap:24});r.counterAxisAlignItems=S.mob?'MIN':'CENTER';tx(r,b.h,{f:'serif',size:S.mob?30:42,lh:1.1,ls:-0.02,c:'bone',w:'fill',name:'Line'});const ca=al(r,S.mob?'V':'H',{name:'CTAs',gap:S.mob?14:28,align:S.mob?'MIN':'CENTER',w:S.mob?'fill':undefined});const bb=btn(ca,b.cta+' →','ink',true);if(S.mob)bb.layoutSizingHorizontal='FILL';if(b.link)textLink(ca,b.link,'bone');return h;},
 split(pg,S,b){const h=band(pg,S,b.name,{top:true,bg:b.bg});const r=row(h,S,{gap:72,mgap:28});if(!S.mob)r.counterAxisAlignItems=b.alignTop?'MIN':'CENTER';const l=al(r,'V',{gap:20,grow:!S.mob,w:S.mob?'fill':undefined});if(b.eyebrow)eyebrow(l,b.eyebrow,'emberT');h2(l,S,b.h2);(b.paras||[]).forEach(s=>tx(l,s,{size:S.mob?16:17,c:'soft',lh:1.6,w:'fill'}));(b.body||[]).forEach(x=>typeof x==='string'?tx(l,x,{size:S.mob?16:17,c:'soft',lh:1.6,w:'fill'}):EL[x.t](l,S,x));if(b.el)EL[b.el.t](l,S,b.el);(b.after||[]).forEach(s=>tx(l,s,{size:S.mob?16:17,c:'soft',lh:1.6,w:'fill'}));if(b.sample)tx(l,b.sample,{f:'mono',size:11,ls:0.08,c:'soft',w:'fill',name:'Sample line'});if(b.link)textLink(l,b.link);const vc=al(r,'V',{name:'Visual',gap:10,w:S.mob?'fill':(b.visual&&b.visual.w)||520});if(b.visual){const v=visual(vc,S,b.visual);if(v&&!S.mob&&v.layoutSizingHorizontal!=='FILL'&&b.visual.k!=='ph'&&b.visual.k!=='img')v.layoutSizingHorizontal='FILL';}if(b.cap)cap(vc,b.cap);return h;},
 compare(pg,S,b){const h=band(pg,S,'Band 7 · Comparison',{top:true,bg:'panel'});eyebrow(h,b.eyebrow);h2(h,S,b.h2);lede(h,S,b.intro,{w:S.mob?'fill':760});if(S.mob){b.rows.forEach((r,i)=>{const c=al(h,'V',{name:'Option card',gap:10,pad:20,stroke:i===0?'ink':'line',sw:i===0?1.5:1,bg:i===0?'bone':'panel',w:'fill'});tx(c,r[0],{f:'serif',size:22,w:'fill'});b.cols.slice(1).forEach((col,j)=>{const it=al(c,'V',{gap:2,w:'fill'});eyebrow(it,col[0]);tx(it,r[j+1],{size:14,c:'ink',w:'fill'});});});}else{const tb=al(h,'V',{name:'Comparison table',w:'fill'});const tot=b.cols.reduce((a,c)=>a+c[1],0);const W=b.cols.map(c=>Math.floor(S.cw*c[1]/tot));const hr=al(tb,'H',{name:'Header',w:'fill'});side(hr,'ink',0,0,1,0);b.cols.forEach((c,i)=>{const cell=al(hr,'V',{w:W[i],pad:[0,16,12,i?0:16]});eyebrow(cell,c[0]);});b.rows.forEach((r,ri)=>{const rw=al(tb,'H',{name:ri?'Row':'Row · Accountability Guild',w:'fill',bg:ri?null:'bone'});side(rw,'line',0,0,1,0);r.forEach((v,i)=>{const cell=al(rw,'V',{w:W[i],pad:[16,16,16,i?0:16]});tx(cell,i===0&&ri?'[['+v+']]':v,i===0?{f:'serif',size:19,lh:1.3,w:'fill'}:{size:14,c:ri?'soft':'ink',w:'fill',lh:1.5});});});}cap(h,b.cap);return h;},
 list2(pg,S,b){const h=band(pg,S,b.name,{top:true,bg:b.bg});if(b.eyebrow)eyebrow(h,b.eyebrow);h2(h,S,b.h2);const g=al(h,'H',{name:'List',gap:0,w:'fill'});g.layoutWrap=S.mob?'NO_WRAP':'WRAP';if(S.mob)g.layoutMode='VERTICAL';g.counterAxisSpacing=0;const cw=S.mob?S.cw:Math.floor((S.cw-48)/2);if(!S.mob)g.itemSpacing=48;b.items.forEach(it=>{const c=al(g,'V',{name:'Item',gap:6,pad:[18,0,18,0],w:cw});side(c,'line',1,0,0,0);tx(c,it[0],{f:'sansB',size:16,w:'fill'});tx(c,it[1],{size:15,c:'soft',lh:1.55,w:'fill'});});return h;},
 cols(pg,S,b){const h=band(pg,S,b.name,{top:true,bg:b.bg});if(b.eyebrow)eyebrow(h,b.eyebrow);h2(h,S,b.h2);if(b.lede)lede(h,S,b.lede,{w:S.mob?'fill':760});const r=row(h,S,{gap:24});b.cols.forEach(([t,items,acc,sub])=>{const c=al(r,'V',{name:'Column · '+t,gap:0,pad:S.mob?22:30,bg:'panel',stroke:acc?'ink':'line',sw:acc?1.5:1,grow:!S.mob,w:S.mob?'fill':undefined});const hd=al(c,'V',{gap:4,pad:[0,0,14,0],w:'fill'});side(hd,'line',0,0,1,0);tx(hd,t,{f:'serif',size:24,lh:1.2,w:'fill'});if(sub)tx(hd,sub,{size:14,c:'soft',lh:1.5,w:'fill'});items.forEach(s=>{const it=al(c,'H',{gap:12,pad:[12,0,12,0],w:'fill'});side(it,'line',0,0,1,0);tx(it,'–',{f:'mono',size:14,c:'ember'});tx(it,s,{size:15,w:'fill',lh:1.5});});});if(b.foot)tx(h,b.foot,{size:15,c:'soft',lh:1.55,w:S.mob?'fill':760});return h;},
 people(pg,S,b){const h=band(pg,S,b.name,{top:true,bg:b.bg});if(b.eyebrow)eyebrow(h,b.eyebrow);h2(h,S,b.h2);if(b.lede)lede(h,S,b.lede,{w:S.mob?'fill':760});const r=row(h,S,{gap:48,mgap:40});b.people.forEach(p=>{const c=al(r,'V',{name:'Role · '+p.t,gap:18,grow:!S.mob,w:S.mob?'fill':undefined});const w=S.mob?S.cw:Math.floor((S.cw-48)/2);ph(c,w,Math.round(w*0.62),p.kind||'Persona photo',p.photo);tx(c,p.t,{f:'serif',size:S.mob?24:30,lh:1.15,w:'fill'});p.paras.forEach(s=>tx(c,s,{size:S.mob?16:17,c:'soft',lh:1.6,w:'fill'}));});return h;},
 cards(pg,S,b){const h=band(pg,S,b.name,{top:true,bg:b.bg});if(b.eyebrow)eyebrow(h,b.eyebrow);h2(h,S,b.h2);if(b.lede)lede(h,S,b.lede,{w:S.mob?'fill':760});const g=al(h,S.mob?'V':'H',{name:'Card grid',gap:S.mob?12:24,w:'fill'});if(!S.mob){g.layoutWrap='WRAP';g.counterAxisSpacing=24;}const n=b.perRow||3;const cw=S.mob?S.cw:Math.floor((S.cw-24*(n-1))/n);b.items.forEach((it,i)=>{const c=al(g,'V',{name:'Card',gap:10,pad:S.mob?22:28,bg:'panel',stroke:'line',w:cw});tx(c,String(i+1).padStart(2,'0'),{f:'mono',size:11,c:'emberT',ls:0.12});tx(c,it[0],{f:'serif',size:S.mob?21:23,lh:1.25,w:'fill'});tx(c,it[1],{size:15,c:'soft',lh:1.55,w:'fill'});});return h;},
 faq(pg,S,b){const h=band(pg,S,'Band 9 · Questions',{top:true});const r=row(h,S,{gap:80,mgap:24});const l=al(r,'V',{gap:16,w:S.mob?'fill':340});if(b.eyebrow)eyebrow(l,b.eyebrow);h2(l,S,b.h2);textLink(l,b.link);const acc=al(r,'V',{name:'Accordion',gap:0,grow:!S.mob,w:S.mob?'fill':undefined});side(acc,'ink',1,0,0,0);b.items.forEach((q,i)=>{const it=al(acc,'V',{name:'Item',gap:10,pad:[20,0,20,0],w:'fill'});side(it,'line',0,0,1,0);const qr=al(it,'H',{gap:16,w:'fill',justify:'SPACE_BETWEEN'});tx(qr,q[0],{f:'serif',size:S.mob?19:22,lh:1.3,w:'fill'});tx(qr,i===0?'–':'+',{f:'mono',size:18,c:'ember',lh:1.2});if(i===0)tx(it,q[1],{size:15,c:'soft',lh:1.6,w:'fill',name:'Answer (open state)'});});const hid=al(h,'V',{name:'Answers (closed in the build)',gap:10,pad:[20,20,20,20],bg:'tint',w:'fill'});{const e=eyebrow(hid,'Review aid: answers behind the closed toggles');e.layoutSizingHorizontal='FILL';e.textAutoResize='HEIGHT';}b.items.slice(1).forEach(q=>tx(hid,'*'+q[0]+'* '+q[1],{size:13,c:'soft',lh:1.55,w:'fill',emC:'ink'}));return h;},
 links(pg,S,b){const h=band(pg,S,'Band 10 · Learn the practice',{top:true,pt:S.mob?40:64,pb:S.mob?40:64,gap:14});if(b.eyebrow)eyebrow(h,b.eyebrow);tx(h,b.h,{f:'serif',size:S.mob?24:30,lh:1.2,w:'fill'});tx(h,b.body,{size:S.mob?16:17,c:'soft',lh:1.6,w:S.mob?'fill':760});if(b.links){const r=al(h,S.mob?'V':'H',{gap:S.mob?10:32,pad:[6,0,0,0]});b.links.forEach(s=>textLink(r,s));}return h;},
 close(pg,S,b){const h=band(pg,S,'Band 11 · Close CTA',{bg:'ink',gap:S.mob?20:28});tx(h,b.h,{f:'serif',size:S.mob?36:60,lh:1.05,ls:-0.02,c:'bone',w:S.mob?'fill':900,emC:'emberS'});tx(h,b.sub,{size:S.mob?16:18,c:'line',lh:1.55,w:S.mob?'fill':640});const bb=btn(h,b.cta+' →','ink',true);if(S.mob)bb.layoutSizingHorizontal='FILL';const r=al(h,S.mob?'V':'H',{gap:S.mob?10:28});b.links.forEach(s=>textLink(r,s,'bone'));return h;}
};
// Elements that sit inside a split band's text column.
const EL={
 ba(p,S,el){const t=al(p,'V',{name:'Weak → strong examples',gap:0,w:'fill'});const hr=al(t,'H',{gap:16,pad:[0,0,10,0],w:'fill'});side(hr,'ink',0,0,1,0);const a=tx(hr,el.h[0],{f:'mono',size:10,c:'soft',ls:0.16,upper:true});a.layoutGrow=1;tx(hr,el.h[1],{f:'mono',size:10,c:'soft',ls:0.16,upper:true}).layoutGrow=1;el.rows.forEach(r=>{const rw=al(t,'H',{gap:16,pad:[12,0,12,0],w:'fill',align:'CENTER'});side(rw,'line',0,0,1,0);const x=tx(rw,r[0],{size:14,c:'soft'});x.layoutGrow=1;x.textAutoResize='HEIGHT';tx(rw,'→',{f:'serif',size:18,c:'ember',lh:1});const y=tx(rw,r[1],{f:'serif',size:17,lh:1.35});y.layoutGrow=1;y.textAutoResize='HEIGHT';});},
 modes(p,S,el){const r=al(p,'V',{name:'Tracking styles',gap:0,w:'fill'});side(r,'ink',1,0,0,0);el.items.forEach(([t,s])=>{const it=al(r,'H',{gap:16,pad:[14,0,14,0],w:'fill'});side(it,'line',0,0,1,0);if(S.mob){it.layoutMode='VERTICAL';it.itemSpacing=6;}tx(it,t,{f:'monoB',size:11,ls:0.12,upper:true,w:S.mob?'fill':150,lh:1.7});tx(it,s,{size:15,w:'fill',lh:1.5});});},
 bullets(p,S,el){const c=al(p,'V',{name:'Bullets',gap:10,w:'fill'});el.items.forEach(s=>{const it=al(c,'H',{gap:12,w:'fill'});tx(it,'•',{size:16,c:'ember',lh:1.5});tx(it,s,{size:S.mob?16:17,lh:1.55,w:'fill'});});},
 opts(p,S,el){const c=al(p,'V',{name:'Cycle options',gap:0,w:'fill'});side(c,'ink',1,0,0,0);el.items.forEach(([t,s,rec])=>{const it=al(c,S.mob?'V':'H',{gap:S.mob?4:16,pad:[12,rec?14:0,12,rec?14:0],w:'fill',bg:rec?'panel':null});side(it,rec?'ink':'line',rec?1.5:0,rec?1.5:0,rec?1.5:1,rec?1.5:0);const hd=al(it,'H',{gap:8,align:'CENTER',w:S.mob?'fill':150});tx(hd,t,{f:'sansB',size:15});if(rec)tx(hd,'Recommended',{f:'mono',size:9,ls:0.14,upper:true,c:'emberT'});tx(it,s,{size:15,c:'soft',w:'fill',lh:1.5});});},
 math(p,S,el){const c=al(p,'V',{name:'Forfeit math',gap:0,pad:[4,20,4,20],bg:'panel',stroke:'line',w:'fill'});el.items.forEach((s,i)=>{const it=al(c,'H',{gap:14,pad:[13,0,13,0],w:'fill'});if(i<el.items.length-1)side(it,'line',0,0,1,0);tx(it,String(i+1),{f:'monoB',size:12,c:'ember',lh:1.6});tx(it,s,{size:15,w:'fill',lh:1.5});});}
};
// Build one page (desktop or mobile) from data D.
async function buildPage(D,S,x){const pg=al(null,'V',{name:D.name+(S.mob?' · mobile 375':' · desktop 1440'),bg:'bone',gap:0});figma.currentPage.appendChild(pg);pg.resize(S.W,100);pg.counterAxisSizingMode='FIXED';pg.x=x;pg.y=0;pg.clipsContent=true;
 // Nav
 const nv=al(pg,'H',{name:'Nav',pad:[S.mob?16:22,S.gx,S.mob?16:22,S.gx],w:'fill',align:'CENTER',gap:S.mob?16:40,bg:'bone'});side(nv,'line',0,0,1,0);const lk=al(nv,'H',{name:'Lockup',gap:8,align:'CENTER'});tx(lk,'Accountability',{f:'serifI',size:22,lh:1.2});tx(lk,'GUILD',{f:'sansB',size:12.8,ls:0.34,lh:1.2});if(S.mob){const sp=al(nv,'H',{grow:true});tx(nv,'Log in',{f:'sansM',size:14});tx(nv,'☰',{size:20});}else{const ln=al(nv,'H',{gap:40,grow:true});['How it works','Pricing','Guides','FAQ'].forEach(s=>tx(ln,s,{f:s===D.navOn?'sansB':'sansM',size:14,c:s===D.navOn?'ink':'soft'}));tx(nv,'Log in',{f:'sansM',size:14});const nb=btn(nv,'Start a group');nb.paddingTop=nb.paddingBottom=10;nb.paddingLeft=nb.paddingRight=18;}
 const nodes=[];for(const b of D.bands){await __y();nodes.push(R[b.t](pg,S,b));}
 const ft=al(pg,'V',{name:'Footer',gap:16,pad:[40,S.gx,40,S.gx],w:'fill',bg:'bone'});side(ft,'line',1,0,0,0);const fr=al(ft,S.mob?'V':'H',{gap:S.mob?12:32,w:'fill'});tx(fr,'Accountability Guild',{f:'serifI',size:18});['How it works','Pricing','Guides','FAQ','Privacy','Terms'].forEach(s=>tx(fr,s,{size:13,c:'soft'}));
 return {pg,nodes};}
async function buildAll(D){const pageNode=figma.root.children.find(p=>p.name===PAGE_NAME)||(()=>{const p=figma.createPage();p.name=PAGE_NAME;return p;})();await figma.setCurrentPageAsync(pageNode);
 const old=pageNode.children.filter(n=>n.x>=D.x-50&&n.x<D.x+2600);old.forEach(n=>n.remove());
 const DS={W:1440,gx:120,cw:1200,mob:false},MS={W:375,gx:20,cw:335,mob:true};
 const d=await buildPage(D,DS,D.x);d.pg;
 // Notes column beside the desktop frame, one per band, aligned to the band's y.
 const NX=D.x+1440+40;let last=-1e9;let nn=0;for(let i=0;i<D.bands.length;i++){const b=D.bands[i];if(!b.note)continue;await __y();const node=d.nodes[i];const y0=Math.max(node.absoluteBoundingBox.y,last+12);const k=b.note.indexOf('|');const hd=b.note.slice(0,k),bd=b.note.slice(k+1);const n=al(null,'H',{name:'Note · '+hd,bg:'panel',stroke:'line'});pageNode.appendChild(n);n.resize(320,10);n.layoutSizingVertical='HUG';const er=figma.createRectangle();er.fills=P('ember');n.appendChild(er);er.resize(3,10);er.layoutSizingVertical='FILL';const c=al(n,'V',{gap:6,pad:[12,14,12,14],grow:true});tx(c,hd,{f:'mono',size:10,c:'emberT',ls:0.14,w:'fill'});tx(c,bd,{size:12,c:'soft',lh:1.45,w:'fill'});n.x=NX;n.y=y0;last=y0+n.height;n;nn++;}
 const m=await buildPage(D,MS,NX+360);m.pg;
 // Header label above the frames.
 const lb=al(null,'V',{name:'Label · '+D.name,gap:6});pageNode.appendChild(lb);tx(lb,D.name,{f:'serif',size:40,lh:1.1});tx(lb,D.label,{size:15,c:'soft',w:1400});lb.x=D.x;lb.y=-lb.height-40;lb;
 // Change log beside the mobile frame (v2+): one row per review comment.
 let cl=null;if(D.changelog){cl=al(null,'V',{name:'Change log · '+D.name,gap:0,bg:'panel',stroke:'line',pad:[24,24,24,24]});pageNode.appendChild(cl);cl.resize(520,10);cl.layoutSizingVertical='HUG';tx(cl,D.changelog.title,{f:'serif',size:26,lh:1.2,w:'fill'});tx(cl,D.changelog.intro,{size:13,c:'soft',lh:1.5,w:'fill'});D.changelog.items.forEach(([n,c,ch])=>{const r=al(cl,'V',{gap:4,pad:[12,0,12,0],w:'fill'});side(r,'line',0,0,1,0);tx(r,n+' · '+c,{f:'mono',size:10,c:'emberT',ls:0.06,w:'fill',lh:1.5});tx(r,ch,{size:13,lh:1.5,w:'fill'});});cl.x=NX+360+375+60;cl.y=0;}
 return {page:pageNode.id,desktop:d.pg.id,dh:Math.round(d.pg.height),mobile:m.pg.id,mh:Math.round(m.pg.height),notes:nn,changelog:cl&&cl.id};}

// /how-it-works v3 (hi-fi draft for Brandon), built 2026-12-08 from Grant's 27 Figma comments on v2 desktop 182:2.
// Product screens are real renders (docs/brand/assets/product-views/examples/pillar-how-it-works-{week,report}.json),
// placed as images via window._imgHash. Photo slots carry the Gemini prompts in
// docs/marketing/how-it-works-media-prompts-2026-12-08.md (HIW-1 to HIW-4).
const D={key:'how-it-works-v3',name:'/how-it-works · v3',navOn:'How it works',x:9000,
label:'v3, built 2026-12-08 from Grant’s 27 comments on v2 (182:2): the hi-fi draft for Brandon. Product screens are real app renders; the four photo slots wait on Gemini (prompts HIW-1 to HIW-4). Desktop 1440 left, band notes in the middle, mobile 375, then the change log.',
bands:[
{t:'hero',h1:'How it works: set goals, report back, *be accountable*.',
 sub:'For anyone leading a small group. Get members to commit, set your reporting and meeting cycle, and agree on what’s at stake.',
 ctas:['Start a group','See pricing'],
 visual:{k:'ph',w:520,h:440,kind:'Persona photo · HIW-1',desc:'Small group around a table mid-meeting, one person leading with a notebook. Gemini prompt HIW-1.'},
 note:'BAND 1 · HERO|H1 and sub from Grant’s wording (comments 1, 3). The hero is now a persona photo (prompt HIW-1, comment 2) instead of a product render; the product appears in Steps 2 and 3.'},
{t:'timeline',h2:'How a small group runs one cycle',intro:'A small group meets so each member follows through on what matters to them. Each person makes commitments: specific things they’ll do between meetings, like lifting three times a week, that the group can check.',repeatFrom:1,steps:[
 ['Goals and commitments set','At the start of the year or when the group forms.'],
 ['Cycle opens','Weekly, every 2 weeks, every 4 weeks, monthly or quarterly.'],
 ['Progress tracked','Your call: daily marks, a running count, or just the report.'],
 ['Cycle ends','The period closes on the date the group set.'],
 ['Report window','Two days by default, before the group meets.'],
 ['Close and charges','Misses are charged to saved cards automatically.'],
 ['Kitty updated','Net forfeits land in the kitty. The next cycle opens.']],
 cap:'Illustrative: a monthly cycle.',
 note:'BAND 2 · ONE CYCLE|"Small group" in the headline (comment 4). The intro is about the group’s purpose, not the cycle steps below it (comment 5).'},
{t:'split',name:'Band 3a · Step 1',h2:'1. Set individual goals',alignTop:true,body:[
 'Most groups set goals at the start of the year or when a new group is forming. Each member decides what they want to accomplish, then breaks it into commitments: what they’ll do every cycle to get there.',
 'Members write their commitments ahead of the meeting and present them to the group. The group leader sets the shared rules:',
 {t:'bullets',items:['How often members report','The amount at stake each cycle','How reports are scored: by percentage or pass/fail']},
 {t:'ba',h:['Hard to check','Easy to check'],rows:[['Get healthier','Lift three times a week'],['Read more','Read 20 pages, five days a week'],['Be more present at home','Family dinner every Sunday, phones away']]}],
 link:'How to set goals your group can check',
 visual:{k:'ph',w:520,h:440,kind:'Persona photo · HIW-2',desc:'A member presenting commitments from a notebook at a meeting table. Gemini prompt HIW-2.'},
 note:'BAND 3a · STEP 1|"Set individual goals" (comment 6). Timing line from Grant (7), half-marathon line cut (8). Members prepare ahead and present (10); "talks them through, then they lock" and the saved-card sentence removed (11, 13); the three rules are bullets (12). Photo prompt HIW-2 (9).'},
{t:'split',name:'Band 3b · Step 2',h2:'2. Track progress your way',bg:'panel',paras:[
 'How you track is up to you, and each commitment can work differently. Tracking as you go makes the report quick to write: when the cycle ends, the record your group will read is already there.'],
 el:{t:'modes',items:[['Daily marks','Mark each day done, missed or skipped. Add a note or a photo as proof.'],['Running count','Log toward a weekly target, like three lifts a week.'],['Report only','Keep your own records and report the result at the close.']]},
 visual:{k:'img',key:'week',w:560},cap:'Illustrative: sample data in the Accountability Guild app.',
 note:'BAND 3b · STEP 2|Real week-board render, one commitment per tracking style, using the page’s own examples (comment 14). Spec: product-views/examples/pillar-how-it-works-week.json.'},
{t:'split',name:'Band 3c · Step 3',h2:'3. Report back before each group meeting',alignTop:true,paras:[
 'The group leader picks a cycle that matches how often the group meets. When it ends, each member has a short window, two days by default, to report on every commitment in their own words. Submitted reports are shown to the whole group.'],
 el:{t:'opts',items:[['Weekly','Short training blocks or sprints.'],['Every 2 weeks','Groups that meet twice a month.'],['Every 4 weeks','A steady rhythm that ignores month lengths.'],['Monthly','One report before each monthly meeting. Where most groups start.',true],['Quarterly','Long projects with fewer check-ins.']]},
 after:['Set the report to close a day or two before you meet, so the meeting starts from what everyone reported.'],
 visual:{k:'img',key:'report',w:520},cap:'Illustrative: sample data in the Accountability Guild app.',
 note:'BAND 3c · STEP 3|"Before each group meeting" in the headline (comment 15). Real report-close render with the same five commitments and $25 stake as the worked example (comment 16). Spec: product-views/examples/pillar-how-it-works-report.json.'},
{t:'split',name:'Band 3d · Step 4',h2:'4. Review the reports and close the cycle',bg:'panel',alignTop:true,body:[
 'Your group exists so each member does what they said they would, and the reports show the progress everyone made. As the leader, you read them before the meeting, and the cycle closes on its own.',
 'The amount at stake backs it up. Agreed before the first cycle, it makes the expectation plain: do what you said, or pay for the part you didn’t.',
 {t:'bullets',items:['The amount at stake is split evenly across your commitments.','A partial result costs a partial share: half done on a $5 commitment costs $2.50.','No report costs the full amount.','Charges run on the saved card when the cycle closes.']},
 'Each forfeit, less $1 and card processing, goes to your group’s kitty, the shared pot your group decides how to use: a retreat, a dinner, a donation. Only the group leader pays it out, and every withdrawal shows its amount and reason to the group.'],
 link:'See where the money goes',
 visual:{k:'kitty',w:440,balance:'$86.40',sub:'Available to withdraw · updated at each close',rows:[['Holiday dinner deposit','Paid by the group leader · reason shown to the group','$60.00']]},cap:'Illustrative: sample data in the Accountability Guild app.',
 note:'BAND 3d · STEP 4|Headline is descriptive and speaks to the leader (comment 17). Opens with the group’s purpose and reporting on progress, then the stake (18). Partial-result example and kitty sample scaled down to match the $25 stake (19).'},
{t:'ledgers',split:true,h2:'Example: one member’s monthly report',intro:'This group set $25 at stake per monthly cycle. The member below reported on five commitments, so each was worth $5.',
 paras:['Four were kept and one was missed, so the close charged $5. The other $20 stayed with the member.'],
 link:'Where a forfeit goes, fee by fee',
 cap:'Illustrative: sample data in the Accountability Guild app.',panels:[
 {tag:'Monthly report',t:'Four kept, one missed',setup:'Each commitment costs only the share that was missed.',lines:[['Lift three times a week','Kept','$0'],['Read 20 pages, five days a week','Kept','$0'],['Family dinner every Sunday','Kept','$0'],['Morning prayer, every day','Kept','$0'],['Two hours of deep work, four days','Missed','$5']],rows:[['Charged at the close','$5.00']],totalC:'emberT'}],
 note:'BAND 4 · WORKED EXAMPLE|$25 stake, $5 forfeit (comment 19 and its reply), with the copy and panel updated to match; it matches the Step 3 report render. Caption sits under the panel (20). The /pricing worked example still uses $25 forfeits; the link text no longer names an amount.'},
{t:'ink',h:'Run your next cycle here.',cta:'Start a group',link:'See pricing',note:'BAND 5 · MID-PAGE CTA|Unchanged.'},
{t:'cols',name:'Band 6 · What repeats',h2:'You set up your group once. Every cycle follows the same steps.',
 lede:'Bring a group you already meet with, or start a new one with a few friends.',cols:[
 ['You, once (or once a year)',['Invite your members','Choose the cycle, the amount at stake and the scoring','Each member writes and presents their commitments','Everyone saves a card']],
 ['Every cycle',['Members track progress the way each commitment needs','Every member reports on each commitment','Misses are charged and the kitty is updated'],true],
 ['Before your next meeting',['An email when the report window opens','A reminder 12 hours before reports are due, to anyone who hasn’t reported','A follow-up 3 days after the deadline if a report was missed'],false,'So the group arrives with every report in.']],
 foot:'Each cycle the group leader reads the reports, reviews anything held at the close, and can move one period’s dates for a holiday.',
 note:'BAND 6 · WHAT REPEATS|"The app" removed from the headline (comment 21); the page now never says "the app" in body copy.'},
{t:'people',name:'Band 7 · Roles',h2:'A leader who keeps it running, members who follow through',bg:'panel',
 lede:'Whether you’re bringing an existing group or forming a new one, every group has one leader and its members.',people:[
 {t:'The group leader',kind:'Persona photo · HIW-3',photo:'The leader at the head of a table, notebook open, talking with a small group. Gemini prompt HIW-3.',paras:[
  'The leader sets up the group, invites members and agrees the rules with them: how often you report, the amount at stake and how reports are scored. Each cycle they read the reports, handle anything held at the close, and can move one period’s dates for a holiday.',
  'They also look after the kitty. Only the leader can pay it out, and the group sees the amount and reason for every withdrawal. Leading usually falls to whoever already runs the meetings: a coach, a small-group leader, the friend who sends the calendar invite.']},
 {t:'Members',kind:'Persona photo · HIW-4',photo:'A member at home writing their report in a notebook beside a phone. Gemini prompt HIW-4.',paras:[
  'Members write their own commitments, present them to the group and report back each cycle. How they track along the way is up to them.',
  'The group is why it works: the people you see every month read your report. A saved card covers misses, and any member can request a refund from Billing if a charge was a mistake.']}],
 note:'BAND 7 · ROLES|Headline carries the value of each role (comment 22). Photos HIW-3 and HIW-4.'},
{t:'cards',name:'Band 8 · Fairness',h2:'Why there’s money at stake, and how it stays fair',
 lede:'A set amount at stake gives every commitment weight: a miss costs something real, not just an awkward moment at the meeting. These rules keep it fair.',items:[
 ['You pay only for what you missed.','A partial result costs a partial share, never more than your amount at stake.'],
 ['Your report stays in your words.','Nobody can edit a report after you submit it, including the group leader.'],
 ['No commitments, no automatic charge.','A member with none at the close goes to the group leader for review.'],
 ['Late still counts for something.','A late report earns back 10% of that forfeit on the next cycle.'],
 ['Mistakes can be refunded.','Request a refund from Billing. The group leader decides and gives a reason.'],
 ['Every payout is visible.','Each kitty withdrawal shows its amount and reason to the whole group.']],
 note:'BAND 8 · FAIRNESS|Headline and lede say why the stake and forfeits exist (comment 23).'},
{t:'faq',h2:'Frequently asked questions',link:'More answers in the FAQ',items:[
 ['Do we have to track every day?','No. Each commitment tracks its own way: daily marks, a running count, or just the report at the end of the cycle.'],
 ['How is a forfeit worked out?','The group sets one amount per cycle. It is split evenly across each member’s commitments, and each one costs only the share you missed. No report costs the full amount.'],
 ['Can everyone see my report?','Yes, within the group, once you submit it. Nobody outside the group sees anything.'],
 ['Who sets the rules?','The group leader sets up the group. Most groups agree the terms together first.'],
 ['What happens to the money?','It goes into the group’s kitty, less $1 and card processing. The pricing page shows the math.']],
 note:'BAND 9 · FAQ|Renamed "Frequently asked questions" (comment 24); the missed-deadline question removed (25). The late credit still appears in the fairness cards.'},
{t:'close',h:'Help your group *be more accountable*.',sub:'Set it up in five minutes. No monthly fee; $1 plus card processing only when a forfeit is collected.',cta:'Start a group',links:['See pricing','Read the FAQ'],
 note:'BAND 10 · CLOSE CTA|Headline from Grant’s wording (comment 26).'}],
changelog:{title:'v3 change log',intro:'Grant’s comments on v2 desktop (182:2), top to bottom. Applied to desktop and mobile. v2 keeps the comments.',items:[
 ['1','Hero H1','"Set goals, report back, be accountable."'],
 ['2','Hero image','Persona photo slot, Gemini prompt HIW-1.'],
 ['3','Hero sub','Small-group leader: commit, set cycles, agree the stakes.'],
 ['4','Cycle H2','"How a small group runs one cycle".'],
 ['5','Cycle intro','About the group’s purpose, not the steps.'],
 ['6','Step 1 H2','"1. Set individual goals".'],
 ['7','Step 1 timing','Start of the year or when a group forms.'],
 ['8','Half marathon line','Cut.'],
 ['9','Step 1 photo','Gemini prompt HIW-2.'],
 ['10','Step 1 para 2','Members prepare ahead and present.'],
 ['11','"Talks them through…"','Removed.'],
 ['12','Three rules','Now bullets.'],
 ['13','Saved-card sentence','Removed.'],
 ['14','Step 2 image','Real week-board render placed.'],
 ['15','Step 3 H2','"…before each group meeting".'],
 ['16','Step 3 image','Real report-close render placed ($25 stake, $5 forfeit).'],
 ['17','Step 4 H2','"4. Review the reports and close the cycle".'],
 ['18','Step 4 copy','Leads with the group’s purpose and reporting progress.'],
 ['19','Example amounts','$25 stake, $5 forfeit; Step 4 and kitty samples scaled to match.'],
 ['20','Example copy (reply)','Whole section and panel updated to the new amounts.'],
 ['21','Example caption','Under the panel.'],
 ['22','"The app"','Removed from the What repeats headline.'],
 ['23','Roles H2','Carries the value of each role.'],
 ['24','Fairness','Headline and lede explain why the stake exists.'],
 ['25','FAQ H2','"Frequently asked questions".'],
 ['26','Missed-deadline FAQ','Removed.'],
 ['27','Close CTA','"Help your group be more accountable."']]}
};

return await buildAll(D);
