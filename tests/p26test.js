const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{require('fs').mkdirSync(__P.join(__dirname,'out'),{recursive:true});require('fs').copyFileSync(__P.join(__dirname,'mapt.png'),__P.join(__dirname,'out','mapt.png'));const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
await p.evaluate(()=>openCity());await p.waitForTimeout(300);
await p.setInputFiles('#cityB input[type=file]',__P.join(__dirname,'out','mapt.png'));await p.waitForTimeout(1500);
const r1=await p.evaluate(()=>({img:!!document.querySelector('#cityB svg image'),vb:document.querySelector('#cityB svg').getAttribute('viewBox'),move:MAPX.move,ar:REN.mapAR}));
await p.evaluate(()=>{CSEL='sharn';openCity()});
const box=await p.locator('#cityB svg').boundingBox();
await p.mouse.click(box.x+box.width*0.3,box.y+box.height*0.4);await p.waitForTimeout(300);
const r2=await p.evaluate(()=>({sharn:REN.cpos.sharn,c:CITIES.find(c=>c[0]==='sharn').slice(5,7)}));

await p.reload();await p.waitForTimeout(1500);
const r3=await p.evaluate(()=>{openCity();return{sharn:CITIES.find(c=>c[0]==='sharn').slice(5,7),img:!!document.querySelector('#cityB svg image')}});
await p.evaluate(()=>cposReset(true));const r4=await p.evaluate(()=>CITIES.find(c=>c[0]==='sharn').slice(5,7));
console.log(JSON.stringify({r1,r2,r3,r4}));console.log('errs',errs);await b.close()})();
