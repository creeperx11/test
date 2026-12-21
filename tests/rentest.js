const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false;localStorage.removeItem('grandforge.renown');REN.wallet={};saveRen()});
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('pl '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');await dm.waitForTimeout(800);
console.log('renown card (new player):',await a.evaluate(()=>document.getElementById('pRen').textContent.slice(0,60)));
// make Aria an Artisan (230)
await dm.evaluate(()=>{const w=walletOf('Aria');w.name='Aria';w.ren=230;w.coin=20;saveRen();walletPush()});
await a.waitForFunction(()=>WAL.ren===230,null,{timeout:8000});console.log('player rank:',await a.evaluate(()=>PRANKS[prankOf(WAL.ren)][1]),'| whetstone price shown:',await a.evaluate(()=>[...document.querySelectorAll('#pShop button')].map(b=>b.textContent).find(t=>/Buy/.test(t))));
// hire two hands, begin, call Aria
await dm.evaluate(()=>{const tv=tavern();hireNpc(tv[0].id);hireNpc(tv[1].id);benchWho('Aria');S.xrCount=2;pick(2);confirmMaterial();pick(1);askRoll('check')});
await a.waitForSelector('#pCall button:has-text("to help")',{timeout:8000});console.log('hands offered to Aria:',await a.$$eval('#pCall button',x=>x.map(e=>e.textContent).filter(t=>/to help/.test(t)).join(' | ')));
await a.click('#pCall button:has-text("to help") >> nth=0');
await dm.waitForFunction(()=>(S.helpLog||[]).length>0,null,{timeout:10000});
const hl=await dm.evaluate(()=>S.helpLog[0]);console.log('hand rolled on the forge:',JSON.stringify(hl),'| log has Artisan +2:',await dm.evaluate(()=>/works gladly beside Aria/.test(document.getElementById('log').textContent)));
await a.waitForTimeout(800);console.log('Aria sees:',await a.evaluate(()=>{const t=document.getElementById('pCall').textContent;return /is helping you/.test(t)?'helping, advantage':/could not help/.test(t)?'could not help':'?'}));
const r0=await dm.evaluate(()=>walletOf('Aria').ren);
await a.fill('#cMod','2');await a.click('#pCall button:has-text("Skip it and roll"), #pCall button:has-text("Roll the d20")');
await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:10000});
const res=await dm.evaluate(()=>{const r=S.res[cur().id];return{oc:r.outcome,mod:r.mod}});console.log('check:',JSON.stringify(res),'(mod 2 + Journeyman 1 = 3) | renown',r0,'→',await dm.evaluate(()=>walletOf('Aria').ren));
await a.waitForFunction(r0=>WAL.ren>r0,r0,{timeout:8000});console.log('player sees renown:',await a.evaluate(()=>WAL.ren));
// buying uses the discount
const c0=await dm.evaluate(()=>walletOf('Aria').coin);await a.evaluate(()=>plBuy('whet'));await dm.waitForFunction(c0=>walletOf('Aria').coin<c0,c0,{timeout:8000});console.log('whetstone cost:',c0-await dm.evaluate(()=>walletOf('Aria').coin),'(list 4)');
// a rank-up splash
await dm.evaluate(()=>addPRen('Aria',200,'test'));await dm.waitForTimeout(400);console.log('DM log rank-up:',await dm.evaluate(()=>/rises to Master/.test(document.getElementById('log').textContent)));
await a.evaluate(()=>document.getElementById('pRen').scrollIntoView());await a.waitForTimeout(500);await a.screenshot({path:D+'ren_pl.png'});
await dm.evaluate(()=>{DM_OK=true;openDmTools()});await dm.screenshot({path:D+'ren_dm.png'});
console.log('errs',errs);await b.close()})();
