const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),a=await ctx.newPage(),g=await ctx.newPage();
for(const p of [dm,a,g]){p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())})}
await dm.goto('http://forge.test/');await a.goto('http://forge.test/#player');await g.goto('http://forge.test/?guest');
for(const p of [dm,a,g])await p.evaluate(()=>{SND.on=false});
await g.waitForTimeout(300);
await g.waitForTimeout(400);console.log('guest url:',g.url(),'aria url:',a.url());for(const p of [a,g])await p.evaluate(()=>{SND.on=false});
await a.fill('#pName','Aria');await g.fill('#pName','Bram');
await dm.waitForTimeout(300);
await dm.evaluate(()=>callGroup('init'));await a.waitForTimeout(300);
await a.fill('#gMod','3');await a.click('button:has-text("Roll the d20")');
await g.fill('#gMod','1');await g.click('button:has-text("Roll the d20")');
await dm.waitForTimeout(500);
await dm.fill('#npcN','Goblin Boss');await dm.fill('#npcT','14');await dm.evaluate(()=>addNpc());
console.log('init:',await dm.evaluate(()=>JSON.stringify(ENC.init)));
// advance until Aria's turn
await dm.evaluate(()=>{while(ENC.init[ENC.turn].n!=='Aria')nextTurn()});
await a.waitForTimeout(400);
console.log('aria call:',await a.evaluate(()=>document.getElementById('pCall').textContent.slice(0,60)));
// saved roll
await a.fill('#mName','Longsword');await a.fill('#mExpr','1d8+3');await a.evaluate(()=>macAdd());
await a.fill('#mName','Sneak');await a.fill('#mExpr','2d6+1d4+2');await a.evaluate(()=>macAdd());
await a.evaluate(()=>macRoll(1));await dm.waitForTimeout(400);
console.log('feed:',await dm.evaluate(()=>NET.feed.slice(0,3).map(r=>r.who+'/'+r.label+'/'+r.total+'/'+r.e+'/'+r.res).join(' | ')));
console.log('bad expr:',await a.evaluate(()=>[parseExpr('1d8+3'),parseExpr('2d6+1d4-1'),parseExpr('hello'),parseExpr('999d6')].map(x=>JSON.stringify(x))));
await dm.evaluate(()=>{callGroup('check')});await g.waitForTimeout(300);
await dm.screenshot({path:D+'u1.png',fullPage:false});
await dm.evaluate(()=>document.getElementById('netC').scrollIntoView());await dm.screenshot({path:D+'u2.png'});
await a.screenshot({path:D+'u3.png'});await g.screenshot({path:D+'u4.png'});
console.log('errs',errs);await b.close()})();
