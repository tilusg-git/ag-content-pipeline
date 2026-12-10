const {loadImage,createCanvas}=require('@napi-rs/canvas');const fs=require('fs');const S=process.argv[2],O=process.argv[3];
// [source, out name, crop x,y,w (full-res px), out w,h]
const J=[
 ['Gemini_Generated_Image_gle8fqgle8fqgle8.jpeg','hiw-1-hero',560,925,1100,1040,880],
 ['Gemini_Generated_Image_707fdc707fdc707f.jpeg','hiw-2-step1',18,0,2190,1040,880],
 ['Gemini_Generated_Image_jwt2aijwt2aijwt2.jpeg','hiw-3-leader',420,880,1150,1152,720],
 ['hiw4-composite.jpg','hiw-4-member',520,120,1620,1152,720]];
(async()=>{for(const [f,n,x,y,w,ow,oh] of J){const im=await loadImage(S+'/'+f);const h=Math.round(w*oh/ow);const c=createCanvas(ow,oh);c.getContext('2d').drawImage(im,x,y,w,h,0,0,ow,oh);const b=await c.encode('jpeg',84);fs.writeFileSync(O+'/'+n+'.jpg',b);console.log(n,x,y,w,h,'src',im.width,im.height,(b.length/1024|0)+'KB');}})();
