const fs=require('fs');const W=2560,H=1600;const M=fs.readFileSync(process.argv[2]);const on=(x,y)=>M[y*W+x]===1;
// fit a line a=p+q*k through boundary points, rejecting points pulled inward (notch, thumb); sgn=+1 when inward means larger a
function fit(pts,sgn){let P=pts.slice();for(let it=0;it<8;it++){let n=P.length,sk=0,sa=0,skk=0,ska=0;for(const [k,a] of P){sk+=k;sa+=a;skk+=k*k;ska+=k*a}const q=(n*ska-sk*sa)/(n*skk-sk*sk),p=(sa-q*sk)/n;const N=P.filter(([k,a])=>sgn*(a-(p+q*k))<1.5);if(N.length===P.length||N.length<20)return {p,q,n};P=N;}let n=P.length,sk=0,sa=0,skk=0,ska=0;for(const [k,a] of P){sk+=k;sa+=a;skk+=k*k;ska+=k*a}const q=(n*ska-sk*sa)/(n*skk-sk*sk);return {p:(sa-q*sk)/n,q,n};}
const y0=200,y1=1100,x0=800,x1=1600;const L=[],R=[],T=[],B=[];
for(let y=y0;y<=y1;y++){let a=-1,b=-1;for(let x=x0;x<=x1;x++)if(on(x,y)){if(a<0)a=x;b=x}if(a>=0){L.push([y,a]);R.push([y,b])}}
for(let x=x0;x<=x1;x++){let a=-1,b=-1;for(let y=y0;y<=y1;y++)if(on(x,y)){if(a<0)a=y;b=y}if(a>=0){T.push([x,a]);B.push([x,b])}}
// keep only the straight middle of each side: left/right edges = rows where the extreme is on that long edge
const mid=(A,f0,f1)=>A.slice(Math.floor(A.length*f0),Math.floor(A.length*f1));
// long edges run between the rounded corners; the short edges occupy the top/bottom ~25% of rows
const rg=(A,a,b)=>A.filter(([k])=>k>=a&&k<=b);const l=fit(rg(L,400,940),1),r=fit(rg(R,340,840),-1),t=fit(rg(T,925,1175),1),b=fit(rg(B,1240,1430),-1);
// x=l.p+l.q*y ; y=t.p+t.q*x
const X=(v,h)=>{const x=(v.p+v.q*h.p)/(1-v.q*h.q);return [Math.round(x*10)/10,Math.round((h.p+h.q*x)*10)/10]};
const Q=[X(l,t),X(r,t),X(r,b),X(l,b)];console.log(JSON.stringify(Q),[l.n,r.n,t.n,b.n]);
