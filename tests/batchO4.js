// Batch O4: campaign arc planner, Foundry journal and CSV exports, D&D Beyond item import, session zero (phone to DM).
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const r={};
const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce',acceptDownloads:true});await ctx.route('http://forge.test/**',q=>q.fulfill({body:q.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await dm.evaluate(()=>{SND.on=false;window.askConfirm=function(t,f){f()};try{closeO('ebO')}catch(e){}});
// 16 arc planner
r.arc=await dm.evaluate(()=>{arcAdd(1);const A=o4R().arc;arcSet(1,'done',true);arcSet(0,'done',true);for(let i=0;i<12;i++)newSession(true);openArc();const t=document.getElementById('ebB').innerText;arcAdd();arcSet(5,'t','The last stand');arcSet(5,'up');return[A.length,arcNow(),o4R().sessN,/Session 12 of about 18/.test(t),/running 2 over/.test(t),o4R().arc[4].t]});
// 18 import: plain D&D Beyond text, then the forge's own export text reads back
r.imp=await dm.evaluate(()=>{const n0=armory().length;openImport();const ta=document.getElementById('impT');ta.value='Flame Tongue\nWeapon (any sword), rare (requires attunement)\nYou can take a Bonus Action to toggle flames on or off.\nFlames. While the flames are on, the weapon deals an extra 2d6 Fire damage on a hit.';impPreview();const prev=document.getElementById('impP').innerText;impSave();const x=armory()[0];const R=rarityOf(x);
 const back=impParse(ddbOf(x));openArmory&&openArmory();return[armory().length-n0,x.name,x.forge===DATA.weapon.title,R.r,R.att,x.pw.map(p=>p.t).join('|'),/requires attunement/.test(prev),back.name,back.rar,back.att]});
// 17 exports: CSV download and the Foundry journal macro
r.exp=await dm.evaluate(()=>{openExport(null);const B=document.getElementById('ebB').innerText;const csv=csvOf(armory());const mac=fJournalMacro(armory());let ok=true;try{new Function('JournalEntry','ui','return '+mac.replace(/^\/\/.*\n/,''))}catch(e){ok=String(e)}return[/Foundry VTT journal/.test(B),/Spreadsheet \(CSV\)/.test(B),csv.split('\n')[0],/Flame Tongue,Weapon \(any sword\),Rare,Yes/.test(csv),ok,/pages:\[\{"name":"Flame Tongue"/.test(mac)]});
const [dl]=await Promise.all([dm.waitForEvent('download',{timeout:8000}).catch(()=>null),dm.evaluate(()=>exGo('csv',null))]);r.csvFile=dl?dl.suggestedFilename():null;
// 19 session zero: DM turns it on, the phone answers, the DM sees answers and switches veiled features off
const p=await ctx.newPage();await p.setViewportSize({width:390,height:800});p.on('pageerror',e=>errs.push('ph '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName','Bram');
await dm.waitForFunction(()=>players().length>=1,null,{timeout:15000}).catch(()=>{});
await dm.evaluate(()=>{REN.disOff=0;REN.ghostOff=0;saveRen();szToggle(true);netPush(true)});
await p.waitForFunction(()=>{const s=f3St();return s&&Array.isArray(s.sz)},null,{timeout:10000}).catch(()=>{});
r.szPhone=await p.evaluate(()=>{const h=itemsHtml();const d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d);document.getElementById('szA0').value='My grandmother, a dwarf smith';document.getElementById('szA2').value='Anything with chains';document.getElementById('szV1').checked=true;document.getElementById('szV2').checked=true;szSend();d.remove();return[/Session zero/.test(h),/Ghost smiths|ghosts/i.test(h),/\(sent\)/.test(itemsHtml())]});
await dm.waitForFunction(()=>{const z=o4R().sz.Bram;return z&&z.a[2]&&z.v.length===2},null,{timeout:10000}).catch(()=>{});
r.szDm=await dm.evaluate(()=>{const z=o4R().sz.Bram||{a:{},v:[]};openSessionZero();const t=document.getElementById('ebB').innerText;szApply();return[z.a[0],z.a[2],z.v.join(','),/2 veiled|1 veiled/.test(t),REN.disOff,REN.ghostOff]});
r.impPhone=await (async()=>{await dm.evaluate(()=>{const i=armory().findIndex(x=>x.imp);armGive(i,'Bram',1);itemsPush();netPush(true)});await p.waitForFunction(()=>Object.values(MYI||{}).some(x=>x.name==='Flame Tongue'),null,{timeout:10000}).catch(()=>{});return p.evaluate(()=>{const it=Object.values(MYI).find(x=>x.name==='Flame Tongue');plRender();return it?[it.rar,it.att,/Flames/.test(itemsHtml())]:null})})();
console.log(JSON.stringify(r));
if(JSON.stringify(r.arc)!=='[6,2,12,true,true,"The last stand"]')errs.push('arc');
if(JSON.stringify(r.imp)!=='[1,"Flame Tongue",true,"rare",true,"Description|Flames",true,"Flame Tongue","rare",true]')errs.push('import');
if(!r.exp[0]||!r.exp[1]||r.exp[2]!=='Name,Type,Rarity,Attunement,Tier,Forge,Owner,Powers,Flaws'||!r.exp[3]||r.exp[4]!==true||!r.exp[5]||!/\.csv$/.test(r.csvFile||''))errs.push('export');
if(!r.szPhone[0]||!r.szPhone[1]||!r.szPhone[2])errs.push('sz phone');
if(JSON.stringify(r.impPhone)!=='["rare",true,true]')errs.push('import to phone');
if(JSON.stringify(r.szDm)!=='["My grandmother, a dwarf smith","Anything with chains","1,2",true,1,1]')errs.push('sz dm');
console.log('errs',errs);await b.close()})();
