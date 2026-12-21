const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false});
const mk=async(n)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName',n);return p};
const aria=await mk('Aria'),bram=await mk('Bram');await dm.waitForTimeout(800);
// Bench 1: Aria, call her check, then switch away
await dm.evaluate(()=>{benchWho('Aria');S.xrCount=2;pick(3);confirmMaterial();pick(1);render();askRoll('check')});
await dm.evaluate(()=>{benchNew('Bram')});
const r={};r.benches=await dm.evaluate(()=>BENCH.list.length+' cur '+BENCH.cur+' owner '+S.owner);
// Aria still gets her call while the DM is on Bram's bench
await aria.waitForSelector('#pCall button:has-text("Skip it and roll")',{timeout:8000});r.ariaCall=true;
r.ariaSeesOwn=await aria.waitForFunction(()=>/your own forging/i.test(document.getElementById('pAnvil').textContent),null,{timeout:8000}).then(()=>true,()=>false);
await aria.click('#pCall button:has-text("Skip it and roll")');
await dm.waitForFunction(()=>BENCH.list[0].inc,null,{timeout:8000});r.waiting=await dm.evaluate(()=>document.getElementById('benchB').textContent.includes('rolled'));
// Bram on auto: material choice, then it should keep going by itself
await dm.evaluate(()=>{S.xrCount=2;S.auto=1;render()});
for(let k=0;k<6;k++){
  const hasCall=await bram.waitForSelector('#pCall .callrow button, #pCall .matl button',{timeout:9000}).then(()=>true,()=>false);if(!hasCall)break;
  const t=await bram.evaluate(()=>document.getElementById('pCall').textContent.slice(0,60));
  const btn=await bram.$('#pCall .matl button')||await bram.$('#pCall button:has-text("Skip it and roll")')||await bram.$('#pCall .callrow button');await btn.click();await bram.waitForTimeout(2600);
  (r.bram=r.bram||[]).push(t.replace(/\s+/g,' ').slice(0,40)+' → step '+(await dm.evaluate(()=>S.si)));
}
// go back to Aria's bench: her roll applies
await dm.evaluate(()=>benchGo(0));await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000}).catch(()=>{});
r.ariaApplied=await dm.evaluate(()=>S.owner+' res '+!!S.res[cur().id]+' by '+(S.credits&&Object.values(S.credits).join(',')));
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
