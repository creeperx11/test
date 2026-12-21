const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
await dm.evaluate(()=>{SND.on=false;localStorage.removeItem('grandforge.renown');REN.npc={brannoc:2};saveRen();S=fresh('weapon');S.xrCount=2;render();pick(0)});
await dm.click('summary:has-text("The Tavern")');await dm.screenshot({path:D+'t_tav.png'});
console.log('tavern:',await dm.evaluate(()=>tavern().map(n=>n.id+'('+trustOf(n.id)+')').join(', ')));
await dm.evaluate(()=>{hireNpc('brannoc');const other=tavern().find(n=>n.id!=='brannoc').id;hireNpc(other);window.OTHER=other});
const cat0=await dm.evaluate(()=>S.cat);await dm.evaluate(()=>confirmMaterial());console.log('hired:',await dm.evaluate(()=>S.hired.join(',')),'reagents',cat0,'→',await dm.evaluate(()=>S.cat));
// Fold (hammer step): Brannoc is the specialist. Force his help roll to 19.
await dm.evaluate(()=>{S.picks[cur().id]=0;render()});await dm.screenshot({path:D+'t_help0.png'});
await dm.evaluate(()=>{window._d=d;d=function(n){return n===20?19:_d(n)};askHelp('brannoc')});await dm.waitForTimeout(300);
console.log('help:',await dm.evaluate(()=>JSON.stringify(S.help)),'| log:',await dm.evaluate(()=>document.getElementById('log').firstChild.textContent.slice(0,110)));
await dm.screenshot({path:D+'t_help1.png'});
// specialist +1 on the minigame (simulate a 1-point result)
await dm.evaluate(()=>{d=_d;const st=cur();var spb=specBonus(st);window.SPB=spb});console.log('specialist bonus on Fold:',await dm.evaluate(()=>SPB));
// roll for me with advantage: force dice 4 then 17
await dm.evaluate(()=>{var seq=[4,17],k=0;d=function(n){return n===20&&k<2?seq[k++]:_d(n)};rollStrike()});await dm.waitForTimeout(300);
console.log('check:',await dm.evaluate(()=>{const r=S.res[cur().id];d=_d;return JSON.stringify({nat:r.nat,total:r.total,oc:r.outcome})}),'| help cleared:',await dm.evaluate(()=>S.help===null));
// a fumble: next technique, force a natural 1
await dm.evaluate(()=>{next();if(cur().kind==='event'){applyEvent(5);next()}S.picks[cur().id]=0;const i0=S.inst;window.I0=i0;d=function(n){return n===20?1:_d(n)};askHelp(OTHER)});await dm.waitForTimeout(300);
console.log('fumble:',await dm.evaluate(()=>'help='+JSON.stringify(S.help)+' inst '+I0+'→'+S.inst));
await dm.evaluate(()=>{d=_d});
// a player called for a helped check gets advantage
const pl=await ctx.newPage();pl.on('pageerror',e=>errs.push('pl '+e.message));await pl.goto('http://forge.test/?guest#player');await pl.waitForURL('**/Player.html');await pl.evaluate(()=>{SND.on=false});await pl.fill('#pName','Aria');await dm.waitForTimeout(400);
await dm.evaluate(()=>{S.helpsUsed={};d=function(n){return n===20?18:_d(n)};askHelp('brannoc')});await dm.waitForTimeout(300);await dm.evaluate(()=>{d=_d;askRoll('check')});
await pl.waitForSelector('button:has-text("Skip it and roll")');console.log('player call:',await pl.evaluate(()=>document.getElementById('pCall').innerText.split('\n').slice(0,3).join(' / ')));
await pl.screenshot({path:D+'t_pl.png'});await pl.click('button:has-text("Skip it and roll")');await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000});
console.log('player roll:',await pl.evaluate(()=>{const r=PL.last;return r.mode+' '+JSON.stringify(r.res)+' nat '+r.nat}),'| DM applied nat',await dm.evaluate(()=>S.res[cur().id].nat));
// finish: trust
await dm.evaluate(()=>{let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(19);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(9);else next()}else awaken(19)}});
await dm.waitForTimeout(1200);console.log('tier',await dm.evaluate(()=>S.done.tier.tier+' frac '+S.done.tFrac.toFixed(2)),'| trust:',await dm.evaluate(()=>JSON.stringify(REN.npc)));
await dm.screenshot({path:D+'t_res.png'});
await dm.evaluate(()=>{closeO('resO');openCodex('npc')});await dm.screenshot({path:D+'t_cx.png'});
console.log('errs',errs);await b.close()})();
