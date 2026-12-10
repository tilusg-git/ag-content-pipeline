const {loadImage,createCanvas}=require('@napi-rs/canvas');const fs=require('fs');
const [photoP,renderP,outP]=process.argv.slice(2);
// screen corners in the photo (TL,TR,BR,BL), fitted from the blank screen
const Q=[[903.1,337.9],[1188.7,262.9],[1475.8,889.9],[1200.7,1000.5]];
function homog(src,dst){// maps src->dst
 const A=[],b=[];for(let i=0;i<4;i++){const [x,y]=src[i],[u,v]=dst[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v);}
 for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];[b[c],b[p]]=[b[p],b[c]];for(let r=0;r<8;r++)if(r!==c){const f=A[r][c]/A[c][c];for(let k=c;k<8;k++)A[r][k]-=f*A[c][k];b[r]-=f*b[c];}}
 const h=b.map((v,i)=>v/A[i][i]);h.push(1);return h;}
(async()=>{
 const ph=await loadImage(photoP),rd=await loadImage(renderP);
 const W=ph.width,H=ph.height;const pc=createCanvas(W,H),px=pc.getContext('2d');px.drawImage(ph,0,0);const pi=px.getImageData(0,0,W,H);const P=pi.data;
 // source: render with a bone band on top so nothing sits under the notch
 const pad=170,SW=rd.width,SH=rd.height+pad;const sc=createCanvas(SW,SH),sx=sc.getContext('2d');sx.fillStyle='#FAFAF7';sx.fillRect(0,0,SW,SH);sx.drawImage(rd,0,pad);const Sd=sx.getImageData(0,0,SW,SH).data;
 const h=homog(Q,[[0,0],[SW,0],[SW,SH],[0,SH]]);// photo -> source
 const xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]);const x0=Math.floor(Math.min(...xs))-2,x1=Math.ceil(Math.max(...xs))+2,y0=Math.floor(Math.min(...ys))-2,y1=Math.ceil(Math.max(...ys))+2;
 // screen mask: bright, unsaturated pixels (excludes bezel, notch and the thumb), softened
 const bw=x1-x0,bh=y1-y0,m=new Float32Array(bw*bh);let lums=[];
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const i=((y+y0)*W+(x+x0))*4,r=P[i],g=P[i+1],bb=P[i+2];const mn=Math.min(r,g,bb),mx=Math.max(r,g,bb);const a=Math.min(1,Math.max(0,(mn-150)/50))*Math.min(1,Math.max(0,(30-Math.max(0,r-bb))/14));m[y*bw+x]=a;if(a>0.99)lums.push((r+g+bb)/3);}
 lums.sort((a,b)=>a-b);const ref=lums[Math.floor(lums.length*0.9)];
 // erode by 1px then blur 3x3 so the edge is clean
 const e=new Float32Array(bw*bh);for(let y=1;y<bh-1;y++)for(let x=1;x<bw-1;x++){let mi=1;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)mi=Math.min(mi,m[(y+dy)*bw+x+dx]);e[y*bw+x]=mi;}
 const bl=new Float32Array(bw*bh);for(let y=1;y<bh-1;y++)for(let x=1;x<bw-1;x++){let s=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)s+=e[(y+dy)*bw+x+dx];bl[y*bw+x]=s/9;}
 const samp=(u,v,c)=>{const x=Math.max(0,Math.min(SW-1.001,u)),y=Math.max(0,Math.min(SH-1.001,v));const xi=x|0,yi=y|0,fx=x-xi,fy=y-yi;const i=(yi*SW+xi)*4;return (Sd[i+c]*(1-fx)+Sd[i+4+c]*fx)*(1-fy)+(Sd[i+SW*4+c]*(1-fx)+Sd[i+SW*4+4+c]*fx)*fy;};
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const a=bl[y*bw+x];if(a<=0)continue;const X=x+x0+0.5,Y=y+y0+0.5;const d=h[6]*X+h[7]*Y+1;const u=(h[0]*X+h[1]*Y+h[2])/d,v=(h[3]*X+h[4]*Y+h[5])/d;if(u<-2||v<-2||u>SW+2||v>SH+2)continue;
  const i=((y+y0)*W+(x+x0))*4;const L=(P[i]+P[i+1]+P[i+2])/3;const k=Math.min(1.0,L/ref)*0.97;// keep the photo's light falloff, a touch dimmer than paper
  for(let c=0;c<3;c++){const s=samp(u,v,c)*k;P[i+c]=Math.round(P[i+c]*(1-a)+s*a);}}
 px.putImageData(pi,0,0);fs.writeFileSync(outP,await pc.encode('jpeg',92));console.log('ok ref',ref.toFixed(1));
})();
