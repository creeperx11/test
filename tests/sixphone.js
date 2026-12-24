// A full table: the DM, six phones and the TV, through one whole session.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
const NAMES=['Aria','Bram','Cyra','Dex','Elow','Fen'];
(async()=>{const b=await chromium.launch();const errs=[];const r={};
const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',q=>q.fulfill({body:q.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
const P=[];for(const n of NAMES){const p=await ctx.newPage();await p.setViewportSize({width:390,height:800});p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName',n);P.push(p)}
const tv=await ctx.newPage();tv.on('pageerror',e=>errs.push('tv '+e.message));await tv.goto('http://forge.test/Player.html?tv');await tv.waitForTimeout(1500);
await dm.waitForFunction(n=>players().length>=n,6,{timeout:15000}).catch(()=>{});r.joined=await dm.evaluate(()=>players().map(p=>p.presence.name).sort());
// 1. every player forges an item; the DM records it; each phone gets its own item
const t0=Date.now();r.perItem=[];
for(const n of NAMES){const ti=Date.now();await dm.evaluate(nm=>{S=fresh(Object.keys(DATA)[NAMES_I=(window.NAMES_I||0)%4]);window.NAMES_I=(window.NAMES_I||0)+1;S.owner=nm;let g=0;while(!S.done&&g++<80){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(14);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(8);else next()}else awaken(14)}try{saveArmory()}catch(e){}try{closeO('resO')}catch(e){}armGive(0,nm)},n);r.perItem.push(Date.now()-ti)}
await dm.evaluate(()=>{itemsPush();walletPush&&walletPush();netPush(true)});
const got=[];for(let i=0;i<6;i++){const ok=await P[i].waitForFunction(()=>Object.keys(MYI||{}).length>0,null,{timeout:10000}).then(()=>1).catch(()=>0);got.push(await P[i].evaluate(()=>Object.values(MYI||{}).map(x=>x.owner||'?').join('')))}
r.items=[await dm.evaluate(()=>armory().length),got];r.forgeSecs=Math.round((Date.now()-t0)/100)/10;
// 2. group roll: all six roll on their phones
await dm.evaluate(()=>{grpStart({t:'Hold the anvil steady',x:'Everyone rolls',dc:5,need:6})});
for(const p of P){await p.waitForFunction(()=>document.getElementById('grpC')&&document.getElementById('grpC').innerHTML.length>10,null,{timeout:10000}).catch(()=>{})}
r.grpBtn=[];for(const p of P){r.grpBtn.push(await p.evaluate(()=>{const b=document.querySelector('#grpC button');if(b){b.click();return 1}return 0}))}
await dm.waitForTimeout(2500);r.group=await dm.evaluate(()=>GRP?[GRP.ok+GRP.bad]:['done',(REN.chron||[]).length]);
// 3. TV shows the table
r.tv=await tv.evaluate(()=>[document.body.innerText.length>50,/Aria|Bram|Cyra|forge/i.test(document.body.innerText)]);
// 4. a phone drops out and comes back
await P[5].close();await dm.waitForTimeout(6000);const left=await dm.evaluate(()=>players().length);
const p6=await ctx.newPage();p6.on('pageerror',e=>errs.push('Fen2 '+e.message));await p6.goto('http://forge.test/?guest#player');await p6.waitForURL('**/Player.html');await p6.evaluate(()=>{SND.on=false});await p6.fill('#pName','Fen');
await dm.waitForFunction(()=>players().length>=6,null,{timeout:10000}).catch(()=>{});r.dropReturn=[left,await dm.evaluate(()=>players().length)];
// 5. end the session
r.end=await dm.evaluate(()=>{try{newSession(true)}catch(e){return 'ERR '+e.message}return sessN()});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
