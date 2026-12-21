const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
// quick forge
const q=await dm.evaluate(()=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');const full=stages().length;setQuick(true);const quick=stages().length;pick(5);confirmMaterial();let g=0,steps=0;while(!S.done&&g++<60){steps++;const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(15);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(6);else next()}else awaken(12)}return{full:full,quick:quick,bonus:quickBonus(),done:!!S.done,tier:S.done&&S.done.tier.tier}});
console.log('quick forge:',JSON.stringify(q));
// kindred: two players, two items with the same dominant essence
const mk=async n=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName',n);return p};
const a=await mk('Aria'),c=await mk('Bram');await dm.waitForTimeout(900);
await dm.evaluate(()=>{closeO('resO');S.done.rec.dom='flame';saveArmory();let A=armory();A[0].dom='flame';A[0].owner='Aria';A.unshift(Object.assign({},A[0],{date:new Date(Date.now()+5).toISOString(),name:'Second Flame Brand',owner:'Bram'}));localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));itemsPush()});
await a.waitForFunction(()=>Object.values(MYI).some(i=>i.kin),null,{timeout:8000});
console.log('Aria sees kindred:',await a.evaluate(()=>{const i=Object.values(MYI).find(x=>x.kin);return i.kin.slice(0,3).join(' | ')}));
console.log('Armory kindred:',await dm.evaluate(()=>{openArmory();return document.getElementById('armB').textContent.match(/Kindred Flame[^.]*/)[0]}));
// data protection
const dp=await dm.evaluate(()=>{closeO('armO');localStorage.removeItem('grandforge.lastbackup');renderBackupNag();const shown=document.getElementById('bkN').style.display!=='none';snapshot('test');return{nag:shown,snaps:snaps().length,inBackup:Object.keys(backupData().data).includes('grandforge.snaps')}});
console.log('data:',JSON.stringify(dp));
await dm.screenshot({path:D+'p10dm.png'});
// TV view
const tv=await ctx.newPage();tv.on('pageerror',e=>errs.push('tv '+e.message));await tv.goto('http://forge.test/Player.html?tv');await tv.waitForTimeout(1000);
await dm.evaluate(()=>{newForge();S.xrCount=2;pick(4);confirmMaterial();S.xess={flame:4,iron:3};render()});await tv.waitForTimeout(800);
console.log('tv:',JSON.stringify(await tv.evaluate(()=>({tv:document.body.classList.contains('tv'),callHidden:getComputedStyle(document.getElementById('pCall')).display==='none',anvil:/Taking shape/.test(document.getElementById('pAnvil').textContent)}))),'| DM counts players:',await dm.evaluate(()=>players().length));
await tv.screenshot({path:D+'p10tv.png'});
console.log('errs',errs);await b.close()})();
