// Site footer v1 mockup: builds page "Site footer · v1" in the homepage Figma file
// (l27WIk0vje0syTYWN2iZee). Spec: specs/footer-navigation-handoff-2026-12-08.md.
// Run as-is in Claude in Chrome javascript_tool on the open file tab (figma global).
// Result is stored on window._footerBuild. Re-running removes the old page first.
(async () => {
const C = { bone:'#FAFAF7', panel:'#FFFFFF', ink:'#0F0F0E', soft:'#5C5C58', line:'#E5E2DA', ember:'#D8512A', emberSoft:'#F0A98A' };
const rgb = h => ({ r:parseInt(h.slice(1,3),16)/255, g:parseInt(h.slice(3,5),16)/255, b:parseInt(h.slice(5,7),16)/255 });
const fill = h => [{ type:'SOLID', color:rgb(h) }];
const F = { serif:{family:'Newsreader',style:'Regular'}, serifI:{family:'Newsreader',style:'Italic'}, sans:{family:'Inter',style:'Regular'}, sansM:{family:'Inter',style:'Medium'}, sansB:{family:'Inter',style:'Semi Bold'}, mono:{family:'JetBrains Mono',style:'Medium'}, monoB:{family:'JetBrains Mono',style:'Bold'} };
await Promise.all(Object.values(F).map(f => figma.loadFontAsync(f)));

const PAGE = 'Site footer · v1';
const old = figma.root.children.find(p => p.name === PAGE);
if (old) old.remove();
const page = figma.createPage(); page.name = PAGE;
await figma.setCurrentPageAsync(page);

// ---------- helpers ----------
function al(parent, dir, o = {}) {
  const f = figma.createFrame();
  f.name = o.name || (dir === 'H' ? 'Row' : 'Stack');
  f.layoutMode = dir === 'H' ? 'HORIZONTAL' : 'VERTICAL';
  f.itemSpacing = o.gap || 0;
  const p = Array.isArray(o.pad) ? o.pad : [o.pad || 0, o.pad || 0, o.pad || 0, o.pad || 0];
  [f.paddingTop, f.paddingRight, f.paddingBottom, f.paddingLeft] = p;
  f.fills = o.bg ? fill(C[o.bg] || o.bg) : [];
  f.primaryAxisAlignItems = o.justify || 'MIN';
  f.counterAxisAlignItems = o.align || 'MIN';
  f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO';
  f.clipsContent = false;
  if (parent) parent.appendChild(f);
  if (typeof o.w === 'number') { f.resize(o.w, f.height || 10); if (dir === 'H') f.primaryAxisSizingMode = 'FIXED'; else f.counterAxisSizingMode = 'FIXED'; }
  if (o.w === 'fill' && parent) f.layoutSizingHorizontal = 'FILL';
  if (o.stroke) { f.strokes = fill(C[o.stroke]); f.strokeWeight = o.sw || 1; }
  return f;
}
function side(f, color, t, r, b, l) { f.strokes = fill(C[color]); f.strokeTopWeight = t; f.strokeRightWeight = r; f.strokeBottomWeight = b; f.strokeLeftWeight = l; f.strokeAlign = 'INSIDE'; }
function tx(parent, s, o = {}) {
  const t = figma.createText();
  t.fontName = F[o.f || 'sans'];
  t.characters = o.upper ? s.toUpperCase() : s;
  t.fontSize = o.size || 14;
  t.fills = fill(C[o.c || 'ink']);
  if (o.lh) t.lineHeight = { unit:'PIXELS', value:o.lh };
  if (o.ls) t.letterSpacing = { unit:'PERCENT', value:o.ls };
  if (o.u) t.textDecoration = 'UNDERLINE';
  parent.appendChild(t);
  if (typeof o.w === 'number') { t.textAutoResize = 'HEIGHT'; t.resize(o.w, t.height); }
  else if (o.w === 'fill') { t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; }
  else t.textAutoResize = 'WIDTH_AND_HEIGHT';
  if (o.name) t.name = o.name;
  return t;
}
function wordmark(parent, scale = 1) {
  const r = al(parent, 'H', { name:'A · Inline Lockup → /', gap:7 * scale, align:'BASELINE' });
  tx(r, 'Accountability', { f:'serifI', size:24 * scale, lh:28 * scale });
  tx(r, 'GUILD', { f:'sansB', size:11 * scale, ls:22 });
  return r;
}

// ---------- content (spec §2) ----------
const COLS = [
  { h:'Product', links:['How it works','Pricing','FAQ','Create account'], app:[3] },
  { h:'Guides', links:['Goal setting','Types of personal goals','Personal accountability','Behavior change','Life planning','Personal life audit','Self-improvement','All guides'] },
  { h:'More', links:['Field notes','Privacy','Terms','Log in'], app:[3] },
];
const TAGLINE = 'Accountability software for partners or groups. No monthly fee.';

function column(parent, col, o) {
  const nav = al(parent, 'V', { name:'nav · ' + col.h, gap:14, w:o.w });
  tx(nav, col.h, { f:'mono', size:11, ls:14, upper:true, c:'soft', lh:16, name:'Column label (<p>, not a heading)' });
  const split = o.split && col.links.length >= 6;
  const list = al(nav, 'H', { name:split ? 'ul (2 sub-columns)' : 'ul', gap:o.subGap || 32, w:o.w });
  const per = split ? Math.ceil(col.links.length / 2) : col.links.length;
  const groups = split ? [col.links.slice(0, per), col.links.slice(per)] : [col.links];
  const subW = split ? (o.w - (o.subGap || 32)) / 2 : o.w;
  groups.forEach(g => {
    const st = al(list, 'V', { gap:o.linkGap, w:subW });
    g.forEach(l => {
      const t = tx(st, l, { size:14, lh:20, w:subW, u:o.current === l, name:(col.app && col.links.indexOf(l) === col.app[0]) ? 'a · app link (auth-aware)' : 'a' });
    });
  });
  return nav;
}
function brand(parent, w) {
  const b = al(parent, 'V', { name:'Brand', gap:16, w });
  wordmark(b);
  tx(b, TAGLINE, { f:'serifI', size:16, lh:24, c:'soft', w:Math.min(300, w) });
  return b;
}
function bottom(parent, stacked, gapAbove) {
  const r = al(parent, stacked ? 'V' : 'H', { name:'Bottom row', gap:stacked ? 8 : 12, pad:[20,0,0,0], w:'fill', justify:stacked ? 'MIN' : 'SPACE_BETWEEN', align:stacked ? 'MIN' : 'CENTER' });
  side(r, 'line', 1, 0, 0, 0);
  tx(r, '© 2026 Accountability Guild', { f:'mono', size:11, ls:14, upper:true, c:'soft', lh:16 });
  tx(r, 'Built for groups, on a cycle.', { f:'serifI', size:13, c:'soft', lh:18 });
  return r;
}
function ctaStub(parent, W, gx, mob) {
  const s = al(parent, 'V', { name:'Page above (context): ink CTA band', gap:16, pad:[mob ? 48 : 64, gx, mob ? 48 : 64, gx], bg:'ink', w:W });
  tx(s, '… end of page content', { f:'mono', size:11, ls:14, upper:true, c:'emberSoft' });
  tx(s, 'Help your group be more accountable.', { f:'serif', size:mob ? 30 : 44, c:'bone', lh:mob ? 34 : 48, w:W - 2 * gx });
  const b = al(s, 'H', { pad:[14,22,14,22], bg:'bone' });
  tx(b, 'Start a group  →', { f:'sansB', size:15 });
  return s;
}

// ---------- breakpoints (spec §3) ----------
function build(kind) {
  const B = {
    desktop:{ W:1440, gx:75, pad:[56,40], gap:48, linkGap:10, label:'Desktop · 1440' },
    tablet:{ W:768, gx:40, pad:[48,32], gap:32, linkGap:10, label:'Tablet · 768' },
    phone:{ W:375, gx:22, pad:[40,32], gap:24, linkGap:12, label:'Phone · 375' },
  }[kind];
  const cw = B.W - 2 * B.gx;
  const frame = al(null, 'V', { name:'Footer v1 · ' + B.label, w:B.W, bg:'bone' });
  page.appendChild(frame);
  ctaStub(frame, B.W, B.gx, kind === 'phone');
  const foot = al(frame, 'V', { name:'footer.site-footer', gap:kind === 'phone' ? 32 : 40, pad:[B.pad[0], B.gx, B.pad[1], B.gx], bg:'bone', w:B.W });
  side(foot, 'line', 1, 0, 0, 0);
  const cur = kind === 'desktop' ? 'Goal setting' : null; // shows aria-current on /goal-setting
  if (kind === 'desktop') {
    const top = al(foot, 'H', { name:'site-footer-top · 1.3fr 1fr 2fr 1fr', gap:48, w:cw });
    const unit = (cw - 3 * 48) / 5.3;
    brand(top, Math.round(1.3 * unit));
    column(top, COLS[0], { w:Math.round(unit), linkGap:B.linkGap });
    column(top, COLS[1], { w:Math.round(2 * unit), linkGap:B.linkGap, split:true, subGap:32, current:cur });
    column(top, COLS[2], { w:Math.round(unit), linkGap:B.linkGap });
  } else if (kind === 'tablet') {
    const top = al(foot, 'V', { name:'site-footer-top', gap:40, w:cw });
    brand(top, cw);
    const cols = al(top, 'H', { name:'3 equal columns', gap:32, w:cw });
    const w = (cw - 64) / 3;
    COLS.forEach(c => column(cols, c, { w, linkGap:B.linkGap }));
  } else {
    const top = al(foot, 'V', { name:'site-footer-top', gap:32, w:cw });
    brand(top, cw);
    const pair = al(top, 'H', { name:'Product + More', gap:24, w:cw });
    const w = (cw - 24) / 2;
    column(pair, COLS[0], { w, linkGap:B.linkGap });
    column(pair, COLS[2], { w, linkGap:B.linkGap });
    column(top, COLS[1], { w:cw, linkGap:B.linkGap }); // one column: 2 sub-columns wrap labels at 375
  }
  bottom(foot, kind === 'phone');
  return frame;
}

// ---------- notes + states ----------
function notes(x, y) {
  const n = al(null, 'V', { name:'Notes · footer v1', gap:14, pad:32, bg:'panel', stroke:'line', w:520 });
  page.appendChild(n); n.x = x; n.y = y;
  tx(n, 'Footer v1 · notes', { f:'serif', size:28, lh:32 });
  [
    '1. One shared footer on every public page (homepage, pillars, /pricing, /how-it-works, /faq, /blog, articles, 404). Today most of these have none.',
    '2. Light bone ground with a 1px line top border; it follows the ink CTA band. No ember, no "Vol. 01".',
    '3. Guides = the 7 live Topical Pillars + "All guides" (/resources). Planned pillars are added in the CMS on the day they go live.',
    '4. Create account and Log in are app links: signed in, they read Open app and Account.',
    '5. Column labels are <p> tied to each <nav> with aria-labelledby, so the footer adds no headings.',
    '6. Guides splits into 2 sub-columns at ≥1000 px (any column with 6+ links). Tablet and phone list it in one column, so no label wraps.',
    '7. Desktop frame shows /goal-setting: its link carries aria-current="page" (underlined).',
    '8. Under 760 px, pages with a sticky CTA bar add 96 px bottom padding; the bar hides once the footer is in view.',
    'Spec: specs/footer-navigation-handoff-2026-12-08.md',
  ].forEach(s => tx(n, s, { size:15, lh:22, w:456, c:s.startsWith('Spec') ? 'soft' : 'ink' }));
  // Link states
  const st = al(n, 'V', { name:'Link states', gap:12, pad:[16,0,0,0], w:456 });
  side(st, 'line', 1, 0, 0, 0);
  tx(st, 'Link states', { f:'mono', size:11, ls:14, upper:true, c:'soft' });
  const row = al(st, 'H', { gap:28, align:'CENTER' });
  const cell = (label, fn) => { const c = al(row, 'V', { gap:6 }); fn(c); tx(c, label, { f:'mono', size:10, ls:10, upper:true, c:'soft' }); };
  cell('Rest', c => tx(c, 'Pricing', { size:14, lh:20 }));
  cell('Hover', c => tx(c, 'Pricing', { size:14, lh:20, u:true }));
  cell('Focus', c => { const r = al(c, 'H', { pad:[2,4,2,4], stroke:'ink', sw:2 }); r.cornerRadius = 2; tx(r, 'Pricing', { size:14, lh:20, u:true }); });
  cell('Current page', c => tx(c, 'Goal setting', { size:14, lh:20, u:true }));
  return n;
}

// ---------- place ----------
const label = al(null, 'V', { name:'Label · Site footer v1', gap:6 });
page.appendChild(label);
tx(label, 'Site footer · v1', { f:'serif', size:40, lh:44 });
tx(label, 'One shared footer with the pillar guides. Built 2026-12-09 from specs/footer-navigation-handoff-2026-12-08.md. Desktop, tablet, phone.', { size:15, c:'soft', w:1400 });
label.x = 0; label.y = -150;

const d = build('desktop'); d.x = 0; d.y = 0;
const n = notes(1520, 0);
const t = build('tablet'); t.x = 0; t.y = d.height + 120;
const p = build('phone'); p.x = 868; p.y = d.height + 120;
figma.viewport.scrollAndZoomIntoView([label, d, n, t, p]);
window._footerBuild = { page:page.id, desktop:d.id, tablet:t.id, phone:p.id, notes:n.id, h:[d.height, t.height, p.height].map(Math.round) };
return window._footerBuild;
})();
