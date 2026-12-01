// node assemble.js <pricing|how-it-works> → out/<name>.js, an async function body.
// Run in the Figma tab: await new Function('figma', 'return (async()=>{'+src+'})()')(figma)
const fs=require('fs'),path=require('path');const n=process.argv[2];
const r=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const src="const PAGE_NAME='Core Product Pillars · v1';\n"+r('lib.js')+'\n'+r('bands.js')+'\n'+r(n+'.js')+'\nreturn await buildAll(D);\n';
new (Object.getPrototypeOf(async function(){}).constructor)('figma',src);// syntax check
fs.mkdirSync(path.join(__dirname,'out'),{recursive:true});fs.writeFileSync(path.join(__dirname,'out',n+'.js'),src);console.log(n,src.length,'chars');
