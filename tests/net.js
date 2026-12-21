const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
// Test-only: two pages (DM + player) share a mock room via BroadcastChannel,
// standing in for the hosted room capability. Pages are served via route interception.
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');
const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));
await ctx.addInitScript(mock);await ctx.addInitScript(()=>{window.FORGE_MG_FIXED=true});
const errs=[];const dm=await ctx.newPage(),pl=await ctx.newPage();
for(const p of [dm,pl]){p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())})}
await dm.goto('http://forge.test/');await pl.goto('http://forge.test/#player');
await pl.waitForURL('**/Player.html');await dm.evaluate(()=>{SND.on=false});await pl.evaluate(()=>{SND.on=false});
await pl.fill('#pName','Aria');
await dm.evaluate(()=>{pick(4);confirmMaterial();pick(1)});
await dm.waitForTimeout(300);await dm.screenshot({path:D+'t1.png'});
await dm.evaluate(()=>askRoll('check'));
await pl.waitForTimeout(300);await pl.fill('#cMod','5');await pl.screenshot({path:D+'t2.png'});
await pl.click('text=Roll the d20');await dm.waitForTimeout(800);
console.log('check:',JSON.stringify(await dm.evaluate(()=>{const r=S.res[cur().id];return r&&{oc:r.outcome,nat:r.nat,mod:r.mod,total:r.total}})));
await dm.evaluate(()=>{next();if(cur().kind==='event')askRoll('event')});
await pl.waitForTimeout(300);await pl.click('text=Roll the d10');await dm.waitForTimeout(800);
console.log('event:',JSON.stringify(await dm.evaluate(()=>{const r=S.res[cur().id];return r&&{eff:r.eff,fm:r.fm}})));
await dm.evaluate(()=>{next();pick(0);askRoll('rhythm')});
await pl.waitForTimeout(300);await pl.click('#pCall button.gd');
for(let i=0;i<3;i++){await pl.waitForTimeout(250);await pl.keyboard.press('Space')}
await pl.waitForTimeout(1500);
console.log('rhythm:',JSON.stringify(await dm.evaluate(()=>UI.rh)));
await pl.evaluate(()=>{plDie(6)});await pl.fill('#pCount','3');await pl.fill('#pLabel','Fireball damage');await pl.evaluate(()=>{plSet();plRoll()});
await pl.waitForTimeout(600);
await dm.screenshot({path:D+'t3.png'});await pl.screenshot({path:D+'t4.png'});
console.log('feed:',await dm.evaluate(()=>NET.feed.map(r=>r.who+' / '+r.label+' / '+r.total).join(' | ')));
console.log('errs',errs);await b.close()})();
