const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false;REN.wallet={};saveRen()});
const pl=await ctx.newPage();pl.on('pageerror',e=>errs.push('pl '+e.message));await pl.goto('http://forge.test/?guest#player');await pl.waitForURL('**/Player.html');await pl.evaluate(()=>{SND.on=false});await pl.fill('#pName','Aria');
await dm.waitForTimeout(600);
// DM gives 30 coin
await dm.selectOption('#gcTo','Aria');await dm.fill('#gcN','30');await dm.click('button:has-text("Give coin")');
await pl.waitForFunction(()=>WAL.coin===30,null,{timeout:8000});console.log('player coin:',await pl.evaluate(()=>WAL.coin));
// buy a whetstone, a charm, an insight scroll and an ember flask
for(const id of ['whet','charm','insight','flask']){await pl.evaluate(id=>plBuy(id),id);await pl.waitForTimeout(500)}
await pl.waitForFunction(()=>WAL.coin===30-['whet','charm','insight','flask'].reduce((t,k)=>t+mkt(k).p,0),null,{timeout:8000});console.log('after buying:',await pl.evaluate(()=>WAL.coin+' coin, '+JSON.stringify(WAL.inv)));
// not enough coin is refused
await dm.evaluate(()=>{walletOf('Aria').coin=2;saveRen();walletPush()});await pl.waitForTimeout(400);await pl.evaluate(()=>{WAL.coin=50;plBuy('trophy')});await pl.waitForTimeout(700);console.log('overspend refused:',await dm.evaluate(()=>walletOf('Aria').coin===2&&!(walletOf('Aria').inv.trophy)));
await dm.evaluate(()=>{walletOf('Aria').coin=12;saveRen();walletPush()});
// start a forging, use the flask and insight from the player page
await dm.evaluate(()=>{S.xrCount=2;pick(4);confirmMaterial();render()});await pl.waitForTimeout(400);
const cat0=await dm.evaluate(()=>S.cat);await pl.evaluate(()=>plUseSupply('flask'));await pl.waitForTimeout(500);console.log('flask: reagents',cat0,'→',await dm.evaluate(()=>S.cat));
await pl.evaluate(()=>plUseSupply('insight'));await pl.waitForFunction(()=>INS!==null,null,{timeout:8000});console.log('insight on player:',await pl.evaluate(()=>INS.stage+' → '+INS.list.map(x=>x[0]+' ('+x[1].slice(0,50)+')').join(' | ')));
console.log('insight tags on DM table:',await dm.evaluate(()=>document.querySelectorAll('#tbl .easy').length+' tags incl. easiest'),await dm.evaluate(()=>[...document.querySelectorAll('#tbl td.nm')].filter(t=>/INSIGHT/.test(t.textContent)).length));
await pl.evaluate(()=>document.getElementById('pShop').scrollIntoView());await pl.screenshot({path:D+'sh_pl.png'});await dm.screenshot({path:D+'sh_dm.png'});
// a called check with the whetstone and charm: force a low roll so the charm fires
await dm.evaluate(()=>{S.picks[cur().id]=0;render();askRoll('check')});await pl.waitForSelector('button:has-text("Skip it and roll")');
await pl.check('text=Whetstone');await pl.check('text=Reroll Charm');await pl.screenshot({path:D+'sh_call.png'});
await pl.evaluate(()=>{window._d=d;let k=0;d=function(n){return n===20?(k++===0?2:17):_d(n)}});const nm0=await dm.evaluate(()=>S.nextMod||0);
await pl.click('button:has-text("Skip it and roll")');await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000});
console.log('check:',await dm.evaluate(()=>{const r=S.res[cur().id];return JSON.stringify({nat:r.nat,total:r.total,oc:r.outcome})}),'| player inv:',await pl.evaluate(()=>JSON.stringify(WAL.inv)),'| DM ledger:',await dm.evaluate(()=>JSON.stringify(walletOf('Aria').inv)));
// DM market
await dm.evaluate(()=>{REN.coin=20;saveRen();openWorkshop()});await dm.evaluate(()=>dmBuy('salts'));await dm.waitForTimeout(200);const i0=await dm.evaluate(()=>S.inst);await dm.evaluate(()=>{S.inst=6;render()});await dm.click('button:has-text("Use (1)")');console.log('DM salts: inst 6 →',await dm.evaluate(()=>S.inst),'coin',await dm.evaluate(()=>REN.coin));
await dm.screenshot({path:D+'sh_ws.png'});
console.log('errs',errs);await b.close()})();
