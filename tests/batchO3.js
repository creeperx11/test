// Batch O3: patina, family tree, spectator link, holo cards, player bounties, in-character journal.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const r={};
const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'no-preference'});await ctx.route('http://forge.test/**',q=>q.fulfill({body:q.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await dm.evaluate(()=>{SND.on=false;window.askConfirm=function(t,f){f()};try{closeO('ebO')}catch(e){}});
const p=await ctx.newPage();await p.setViewportSize({width:390,height:800});p.on('pageerror',e=>errs.push('ph '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName','Aria');
await dm.waitForFunction(()=>players().length>=1,null,{timeout:15000}).catch(()=>{});
// forge two items for Aria, melt nothing, push them
await dm.evaluate(()=>{for(let k=0;k<3;k++){S=fresh('weapon');S.owner='Aria';let g=0;while(!S.done&&g++<80){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(19);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(8);else next()}else awaken(19)}saveArmory();try{closeO('resO')}catch(e){}armGive(0,'Aria',1)}
 // make the first item rare-looking for the holo test
 itemsPush();netPush(true)});
await p.waitForFunction(()=>Object.keys(MYI||{}).length>=3,null,{timeout:15000}).catch(()=>{});
// 8 patina: 5 new sessions -> Patina I on every owned item
r.patina=await dm.evaluate(()=>{for(let i=0;i<5;i++)newSession(true);const A=armory().filter(x=>x.owner==='Aria');return[A.length,A.every(x=>x.age===5),A.every(x=>(x.pw||[]).some(q=>q.t==='Patina I · Weathered')),A.some(x=>(x.pw||[]).some(q=>q.t==='Patina II · Storied'))]});
// 10 family tree: scrap two items, then the tree shows both parents
r.tree=await dm.evaluate(()=>{const A=armory();SCRAPSEL={};A.slice(0,3).forEach(x=>SCRAPSEL[String(x.date)]=true);scrapGo(1);const m=armory()[0];const T=famTree(m.date);openFamily(m.date);const t=document.body.innerText;return[T.parents.length,/Melted down to make it/.test(t),/Item family tree/.test(t)]});
// 14 player bounties: phone posts, DM approves, phone sees it, DM marks it done
await p.evaluate(()=>{plRender();document.getElementById('pbT').value='Bring me a wyvern scale';document.getElementById('pbG').value='50';pbtyPost()});
await dm.waitForFunction(()=>o3R().pb.length>0,null,{timeout:10000}).catch(()=>{});r.bounty=await dm.evaluate(()=>{const b=o3R().pb[0];if(!b)return null;pbtySet(b.id,'open');netPush(true);return[b.who,b.t,b.gp,b.st,/wyvern scale/.test(document.body.innerText)]});
await p.waitForFunction(()=>{const s=f3St();return s&&Array.isArray(s.pbt)&&s.pbt.length>0},null,{timeout:10000}).catch(()=>{});
r.bountyPhone=await p.evaluate(()=>{plRender();return/Bring me a wyvern scale/.test(itemsHtml())&&/50 gp/.test(itemsHtml())});
r.bountyDone=await dm.evaluate(()=>{const b=o3R().pb[0];pbtySet(b.id,'done','Aria');return o3R().pb[0].st==='done'&&o3R().pb[0].by==='Aria'});
// 15 journal: items received were logged; writing adds an entry; survives reload
r.journal=await p.evaluate(()=>{const auto=CJRN.filter(e=>e.a).length;plRender();const h=itemsHtml();let ta=document.getElementById('jrnT');if(!ta){ta=document.createElement('textarea');ta.id='jrnT';document.body.appendChild(ta)}ta.value='The blade hums when Bram lies.';jrnWrite();return[auto>=3,/journal/.test(h),CJRN[0].t]});
await p.reload();await p.waitForTimeout(1500);r.journalKept=await p.evaluate(()=>CJRN.some(e=>e.t==='The blade hums when Bram lies.'));
// 13 holo: rare+ items get the shimmer class and the tilt moves it
r.holo=await p.evaluate(()=>{const id=Object.keys(MYI)[0];MYI[id].rar='legendary';if(typeof plTab==='function')try{plTab('items')}catch(e){}plRender();document.body.insertAdjacentHTML('beforeend','<div id="__t">'+itemsHtml()+'</div>');plRender();const el=document.querySelector('.myi[data-id="'+id+'"]');o3Holo(10,90);return[!!el&&el.classList.contains('holo'),!!el&&el.classList.contains('h-legendary'),getComputedStyle(document.documentElement).getPropertyValue('--hx').trim()]});
// 11 spectator: link, watcher joins as 'watch' (not a player), reactions reach the DM, the count reaches the TV
r.link=await dm.evaluate(()=>specLink());
const w=await ctx.newPage();w.on('pageerror',e=>errs.push('watch '+e.message));await w.goto('http://forge.test/Player.html?tv&watch');await w.waitForTimeout(2500);
r.watchUi=await w.evaluate(()=>[WATCH,!!document.getElementById('wbar'),document.querySelector('.ptag').textContent]);
await w.evaluate(()=>watchReact('🐉'));
await dm.waitForFunction(()=>NET.watchers>=1&&RX.some(x=>x[0]==='🐉'),null,{timeout:10000}).catch(()=>{});
r.watchDm=await dm.evaluate(()=>[NET.watchers,RX.some(x=>x[0]==='🐉'),players().length,players().every(x=>x.presence.name!=='Spectator')]);
await dm.evaluate(()=>netPush(true));await w.waitForTimeout(1500);r.watchCount=await w.evaluate(()=>{plRender();const e=document.getElementById('wcnt');return e?e.textContent:''});
console.log(JSON.stringify(r));
if(JSON.stringify(r.patina)!=='[3,true,true,false]')errs.push('patina');
if(JSON.stringify(r.tree)!=='[3,true,true]')errs.push('tree');
if(!r.bounty||r.bounty[0]!=='Aria'||r.bounty[2]!==50||r.bounty[3]!=='open'||!r.bountyPhone||!r.bountyDone)errs.push('bounty');
if(!r.journal[0]||!r.journal[1]||!r.journalKept)errs.push('journal');
if(!r.holo[0]||!r.holo[1]||r.holo[2]!=='10%')errs.push('holo');
if(!/tv&watch/.test(r.link||''))errs.push('link');
if(!r.watchUi[0]||!r.watchUi[1]||r.watchUi[2]!=='Watching'||r.watchDm[0]!==1||!r.watchDm[1]||r.watchDm[2]!==1||!r.watchDm[3]||!/1 watching/.test(r.watchCount))errs.push('spectator');
console.log('errs',errs);await b.close()})();
