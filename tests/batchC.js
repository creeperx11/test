const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pl=await ctx.newPage(),co=await ctx.newPage();
for(const p of [dm,pl,co])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pl.goto('http://forge.test/Player.html');await co.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);
for(const p of [pl,co])await p.evaluate(()=>{try{SND.on=false}catch(e){}});
try{await pl.fill('#pName','Aria')}catch(e){}try{await co.fill('#pName','Cora')}catch(e){}await dm.waitForTimeout(1500);
const r={};
await dm.evaluate(()=>{SND.on=false;var a=armory();a.push({name:'Grimfang, a test blade',date:'1700000000001',tier:'Rare',owner:'Aria',forge:'weapon',wt:'Longsword',mt:'Steel',c:{flame:3,storm:2},dom:'flame',xp:31});localStorage.setItem(AK,JSON.stringify(a));walletOf('Aria').coin=20;walletOf('Aria').name='Aria';saveRen();itemsPush();walletPush()});
// 15 loot
r.loot=await dm.evaluate(()=>{LOOT.lv=12;LOOT.k='lair';lootRoll();var L=LOOT.res;var n0=Object.keys(REN.trophies||{}).length;lootGive('');return {gp:L.gp,mats:L.mats.length,gems:L.gems.length,vault:Object.keys(REN.trophies||{}).length>n0||L.mats.length===0,txt:lootText().split('\n').length}});
// 16 paths & 23 enchant (DM side)
r.paths=await dm.evaluate(()=>{var i=armory().length-1,x=armory()[i];var open=pathOpen(x);var o=itemPayload(x);return {lv:levelOf(x.xp),open,pth:o.pth.length,ens:o.ens}});
await dm.waitForTimeout(1500);
r.plItem=await pl.evaluate(()=>{var it=MYI['1700000000001'];return it?{pth:it.pth.length,ens:it.ens,ui:/choose its path/.test(askRow('1700000000001',it)),enc:/Enchantment slot free/.test(askRow('1700000000001',it))}:null});
// player asks for a path and an enchantment
await pl.evaluate(()=>{plPath('1700000000001',3,1)});await dm.waitForTimeout(1500);
await pl.evaluate(()=>{plRender();var s=document.getElementById('pe_1700000000001');if(!s){var d=document.createElement('select');d.id='pe_1700000000001';d.innerHTML='<option value="0">x</option>';document.body.appendChild(d)}document.getElementById('pe_1700000000001').value=String(SITE.ENCH.findIndex(e=>e.id==='keen'));plEnc('1700000000001')});await dm.waitForTimeout(1500);
r.asks=await dm.evaluate(()=>(NET.asks||[]).map(q=>[q.sku,q.k,q.label]));
r.apply=await dm.evaluate(()=>{(NET.asks||[]).slice().forEach(q=>{if(q.sku==='path'||q.sku==='enc')askDo(q.id)});var x=armory()[armory().length-1];return {path:x.path,enc:x.enc,coin:walletOf('Aria').coin,pw:itemPayload(x).pw.map(p=>p[0]).filter(n=>/⑂|✦/.test(n))}});
r.armUi=await dm.evaluate(()=>{try{openArmory()}catch(e){}var i=armory().length-1,e=document.getElementById('arm'+i);if(!e)return 'no el';e.style.display='none';armView(i);return /Enchantment slots/.test(e.innerHTML)});
// 17 seasons
r.season=await dm.evaluate(()=>{cal().s='winter';openSeason();var m=EXMATS.filter(x=>x.sea==='winter');seaClaim(m[0].id,'');var again=seaGot().ids.length;seaClaim(m[0].id,'');cal().s='spring';var off=seaGot().ids.length;return {n:m.length,ui:/Seasonal materials/.test(document.getElementById('seaB').innerHTML),got:again,afterTurn:off,vault:trophyCount(m[0].id)}});
// 18 co-DM
r.code=await dm.evaluate(()=>{codmNew();return codmCfg().code});
await co.evaluate(c=>{openCodmP();document.getElementById('cdCode').value=c;codmJoin()},r.code);await dm.waitForTimeout(7000);
r.codm=await co.evaluate(()=>({has:!!CODM.d,items:CODM.d&&CODM.d.items.length,ui:/Signed in as co-DM/.test(document.getElementById('codmB').innerHTML)}));
r.dmSaw=await dm.evaluate(()=>Object.keys(NET.codm||{}));
await co.evaluate(()=>{codmSend('coin',{label:'Aria',nat:5});codmSend('note',{label:'Hello from the co-DM'});codmSend('ixp',{item:'1700000000001',nat:1})});await dm.waitForTimeout(2000);
r.coAct=await dm.evaluate(()=>({coin:walletOf('Aria').coin,xp:armory()[armory().length-1].xp,log:/Hello from the co-DM/.test(document.getElementById('log').textContent)}));
// a player without the code cannot act
await pl.evaluate(()=>{plSend({kind:'codm',sku:'coin',g:'WRONG1',label:'Aria',nat:50,die:2,res:[],nat2:0,mod:0,total:0})});await dm.waitForTimeout(1500);
r.noCode=await dm.evaluate(()=>walletOf('Aria').coin);
// 22 tutorial
r.tut=await dm.evaluate(()=>{openTut();return {ui:/Chapter 1/.test(document.getElementById('ebB').innerHTML),done:Object.keys(tutDone()).length}});
console.log(JSON.stringify(r,null,1));console.log('errs',errs.filter(e=>!/peerjs/.test(e)));await b.close()})();
