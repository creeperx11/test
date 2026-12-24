const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:820}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage();for(const p of [dm,pa])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);await pa.fill('#pName','Aria');await dm.waitForTimeout(2500);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
// undo
r.undo=await dm.evaluate(async()=>{const w=walletOf('Aria');w.coin=100;saveRen();await new Promise(z=>setTimeout(z,2700));lg('Gave 500 coin to Aria');walletOf('Aria').coin=600;saveRen();const n=UNDO.L.length;openUndoDm();const has=/Gave 500 coin/.test(document.getElementById('ebB').textContent);UNDO.L[0]&&undoTo(0);document.getElementById('askY')&&document.getElementById('askY').click();return[n>0,has,walletOf('Aria').coin]});
// save trim
r.trim=await dm.evaluate(()=>{REN.chron=Array.from({length:900},(_, i)=>({t:'x'+i,d:Date.now()}));const x=saveTrim();return[REN.chron.length,x[2]]});
r.health=await dm.evaluate(()=>healthRows().some(x=>/Largest parts/.test(x[1])));
// dropout
r.drop=await dm.evaluate(()=>!!DROP.seen[pkey('Aria')]);
// next step on phone: give skill points
await dm.evaluate(()=>{walletOf('Aria').ren=3000;REN.stree={};saveRen();netPush(true)});await W(2000);
r.nxs=await pa.evaluate(()=>{plRender();const b=document.getElementById('nxS');return b?b.textContent:'none'});
// cloud backup hook exists
r.cloud=await dm.evaluate(()=>{openCloud();return!!document.getElementById('nightBk')});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
