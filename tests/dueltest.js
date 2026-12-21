const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const mk=async(n,score)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(s=>{SND.on=false;window.openMG=o=>setTimeout(()=>o.cb(s>=.96?3:s>=.9?2:s>=.7?1:0,['t'],false,s*100,s),50)},score);await p.fill('#pName',n);return p};
const a=await mk('Aria',.95),c=await mk('Bram',.6);await dm.waitForTimeout(900);
await dm.evaluate(()=>{SND.on=false;RM=true;['Aria','Bram'].forEach(n=>{const w=walletOf(n);w.name=n;w.coin=20});saveRen();walletPush();openDuel();document.getElementById('du_a').value='Aria';document.getElementById('du_b').value='Bram';document.getElementById('du_s').value='5';duelStart()});
const play=async()=>{for(let k=0;k<6;k++){for(const p of [a,c]){await p.waitForTimeout(400);await p.evaluate(()=>{const b=document.querySelector('#pDuel button.gd');if(b)b.click()})}await dm.waitForTimeout(2800);if(await dm.evaluate(()=>!DUEL||!!DUEL.done))break}};
await play();
console.log('pvp:',JSON.stringify(await dm.evaluate(()=>({done:DUEL&&DUEL.done,score:DUEL&&DUEL.wins,aria:walletOf('Aria').coin,bram:walletOf('Bram').coin,ach:Object.keys(walletOf('Aria').ach||{})}))));
const shown=await a.evaluate(()=>document.getElementById('pDuel').textContent.slice(0,60));console.log('player card:',shown);
// against an NPC smith (Aria plays well, the Grandmaster is strong)
await dm.evaluate(()=>{DUEL=null;openDuel();document.getElementById('du_a').value='Aria';document.getElementById('du_b').value='npc:brunna';document.getElementById('du_s').value='3';duelStart()});
for(let k=0;k<6;k++){await a.waitForTimeout(500);await a.evaluate(()=>{const b=document.querySelector('#pDuel button.gd');if(b)b.click()});await dm.waitForTimeout(2800);if(await dm.evaluate(()=>!DUEL||!!DUEL.done))break}
console.log('npc:',JSON.stringify(await dm.evaluate(()=>({done:DUEL&&DUEL.done,score:DUEL&&DUEL.wins,prize:trophyCount('x_deepiron'),log:DUEL&&DUEL.log.length}))));
// trading: Aria offers her item to Bram, Bram accepts, the DM approves
await dm.evaluate(()=>{const A=[{name:'Aria Blade',forge:DATA.weapon.title,tier:DATA.weapon.awaken[3].tier,date:'2026-02-02T00:00:00.000Z',owner:'Aria',dom:'flame',pw:[],ech:[]}];localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));itemsPush()});
await a.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:8000});const id=await a.evaluate(()=>Object.keys(MYI)[0]);
await a.evaluate(id=>{document.querySelector('#pItems details')&&(document.querySelector('#pItems details').open=true);plRender();document.getElementById('to_'+id).value='Bram';plOffer(id)},id);
await c.waitForFunction(()=>/offers you/.test(document.getElementById('pItems').textContent),null,{timeout:8000});await c.click('#pItems button:has-text("Accept")');
await dm.waitForFunction(()=>(NET.asks||[]).some(q=>q.sku==='trade'),null,{timeout:8000});await dm.evaluate(()=>askDo(NET.asks.find(q=>q.sku==='trade').id));
await c.waitForFunction(()=>Object.values(MYI).some(i=>/Aria Blade/.test(i.name)),null,{timeout:8000});
console.log('trade:',JSON.stringify({owner:await dm.evaluate(()=>armory()[0].owner),bramHas:true,ariaLost:await a.evaluate(()=>!Object.values(MYI).some(i=>/Aria Blade/.test(i.name)))}));
console.log('errs',errs);await b.close()})();
