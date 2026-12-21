const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pl=await ctx.newPage();
for(const p of [dm,pl])p.on('pageerror',e=>errs.push(e.message));
await dm.goto('http://forge.test/');await dm.waitForTimeout(800);await dm.evaluate(()=>{SND.on=false});
await pl.goto('http://forge.test/Player.html');await dm.waitForTimeout(1500);
try{await pl.fill('#pName','Aria')}catch(e){}
await dm.waitForTimeout(2500);
await pl.evaluate(()=>plSend({kind:'feepaid',gp:200,who:PL.name||'Aria'}));
await dm.waitForTimeout(3000);
const r=await dm.evaluate(()=>{var f=S.fee||{};return{paid:!!f.paid,gp:f.gp,who:f.who,benches:BENCH.list.length}});
console.log(JSON.stringify(r));if(!r.paid||r.gp!==200)console.log('FAIL not marked paid');
console.log('errs',errs.filter(e=>!/peerjs/.test(e)));await b.close()})();
