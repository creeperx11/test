const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('aria '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');await dm.waitForTimeout(900);
await dm.evaluate(()=>{SND.on=false;RM=true;S.owner='Aria';const w=walletOf('Aria');w.name='Aria';w.coin=12;saveRen();walletPush();render()});await a.waitForTimeout(800);
await a.evaluate(()=>{ptab&&ptab('shop')});await a.waitForFunction(()=>/Hire ·/.test(document.getElementById('pShop').textContent),null,{timeout:8000});
await a.click('#pShop button:has-text("Hire ·")');await dm.waitForFunction(()=>(S.hired||[]).length===1,null,{timeout:8000});
const r1=await dm.evaluate(()=>({hired:S.hired,coin:walletOf('Aria').coin,cost:handCost(S.hired[0])}));
await a.waitForFunction(()=>/Hired/.test(document.getElementById('pShop').textContent),null,{timeout:8000});
// the DM removes the hand: refund
const r2=await dm.evaluate(()=>{hireNpc(S.hired[0]);return{hired:(S.hired||[]).length,coin:walletOf('Aria').coin}});
// not her forging: refused
const r3=await dm.evaluate(()=>{S.owner='Bram';gotHire({who:'Aria',sku:'pip',kind:'hire'});return{hired:(S.hired||[]).length}});
// forging already begun: refused
const r4=await dm.evaluate(()=>{S.owner='Aria';pick(0);confirmMaterial();gotHire({who:'Aria',sku:'pip',kind:'hire'});return{hired:(S.hired||[]).length,closed:true}});
await a.waitForTimeout(800);const shut=await a.evaluate(()=>/when a forging for you is at its first step/.test(document.getElementById('pShop').textContent));
console.log(JSON.stringify({hire:r1,refund:r2,othersForge:r3,afterStart:r4,playerSeesClosed:shut}));console.log('errs',errs);await b.close()})();
