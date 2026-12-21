const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{CSEL='';openCity()});await p.waitForTimeout(400);
const W=await p.locator('#cmapW').boundingBox();
const v0=await p.evaluate(()=>document.getElementById('cmap').getAttribute('viewBox'));
await p.mouse.move(W.x+W.width*0.45,W.y+W.height*0.6);for(let i=0;i<4;i++){await p.mouse.wheel(0,-200);await p.waitForTimeout(80)}
const v1=await p.evaluate(()=>document.getElementById('cmap').getAttribute('viewBox'));
await p.mouse.move(W.x+500,W.y+300);await p.mouse.down();await p.mouse.move(W.x+600,W.y+350,{steps:6});await p.mouse.up();await p.waitForTimeout(100);
const v2=await p.evaluate(()=>({vb:document.getElementById('cmap').getAttribute('viewBox'),sel:CSEL}));
await p.fill('#cmapQ','Sharn');await p.press('#cmapQ','Enter');await p.waitForTimeout(400);
const v3=await p.evaluate(()=>({sel:CSEL,pop:document.getElementById('cmapPop').style.display,txt:document.getElementById('cmapPop').textContent.slice(0,60),vb:document.getElementById('cmap').getAttribute('viewBox')}));

// click a town dot
await p.evaluate(()=>{MAPV=null;openCity()});const pos=await p.evaluate(()=>{var g=document.querySelector('g[data-c="korth"] circle').getBoundingClientRect();return[g.x+g.width/2,g.y+g.height/2]});await p.mouse.click(pos[0],pos[1]);await p.waitForTimeout(300);
const v4=await p.evaluate(()=>({sel:CSEL,pop:document.getElementById('cmapPop').style.display}));
// layer off
await p.evaluate(()=>{MAPX.lay.rail=0;openCity()});const v5=await p.evaluate(()=>[...document.querySelectorAll('line.crl[data-k=rail]')].every(l=>l.getAttribute('display')==='none'));
await p.evaluate(()=>{MAPX.lay.rail=1});
// move town still works while zoomed
await p.evaluate(()=>{MAPX.move=true;CSEL='atur';mapCenter(cityOf('atur'),30);openCity()});const W2=await p.locator('#cmapW').boundingBox();await p.mouse.click(W2.x+40,W2.y+W2.height-40);await p.waitForTimeout(200);
const v6=await p.evaluate(()=>({atur:cityOf('atur').slice(5,7),vb:document.getElementById('cmap').getAttribute('viewBox')}));
console.log(JSON.stringify({v0,v1,v2,v3,v4,v5,v6}));console.log('errs',JSON.stringify(errs));await b.close()})();
