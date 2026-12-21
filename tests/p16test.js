const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('aria '+e.message));await a.addInitScript(()=>{window.FORCE_D20=20});await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false;window.d=n=>n===20?20:Math.ceil(Math.random()*n);const sd=window.showDice;window.showDice=(n,cb)=>cb(n===20?20:Math.ceil(Math.random()*n))});await a.fill('#pName','Aria');await dm.waitForTimeout(900);
console.log('counts:',await dm.evaluate(()=>JSON.stringify({mythic:EXMATS.filter(x=>x.myth).length,perRegion:REGIONS.map(R=>(MYTHIC[R.id]||[]).length).join(',')})));
// the DM calls Aria to roll for the Sky Ruins
await dm.evaluate(()=>{window.__R=Math.random;Math.random=()=>0.97;SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');REN.trophies={};openExpeditions();document.getElementById('expTo').value='Aria';expCall('skyruins')});
await a.waitForFunction(()=>/Roll the d20/.test(document.getElementById('pCall').textContent),null,{timeout:8000});await a.click('#pCall button:has-text("Roll the d20")');
await dm.waitForFunction(()=>Object.keys((walletOf('Aria')||{}).tro||{}).some(k=>k.startsWith('m_')),null,{timeout:8000});await dm.evaluate(()=>{Math.random=window.__R});
const found=await dm.evaluate(()=>{const k=Object.keys(walletOf('Aria').tro).find(k=>k.startsWith('m_'));return{k,log:EXL[0]}});console.log('player roll:',JSON.stringify(found));
// forge with it: strength, bonds, no flaws, alloy refused
const r=await dm.evaluate(()=>{S.owner='Aria';syncTrophyRows();const st=F().stages[0],i=st.rows.findIndex(x=>x.myth);const row=st.rows[i];const base=essenceCounts([]);pick(i);confirmMaterial();const c=essenceCounts();
  REN.shards=20;openAltar();const opts=[...document.getElementById('dmStarAlloy').options].map(o=>st.rows[+o.value]).filter(x=>x&&x.myth).length;closeO('altO');
  let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null){const j=s.rows.findIndex(x=>x.ess.some(e=>row.ess.includes(e)));S.picks[s.id]=j>=0?j:1}if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])rollEvent&&rollEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}
  closeO('resO');const bo=S.done.bo.live;return{row:row.name,ess:row.ess.length,perEss:row.ess.map(e=>c[e]-base[e]),mythicBonds:bo.filter(L=>L.b.myth).length,activePts:bo.filter(L=>L.b.myth&&L.s.st==='active').map(L=>L.s.pts),flaws:bo.filter(L=>L.b.t==='risk'&&(L.A.row.myth||L.B.row.myth)).length,core:rawPowers(S.done).some(p=>/Mythic Core/.test(p.t)),alloyOffersMythic:opts}});
console.log('mythic forging:',JSON.stringify(r));
console.log('errs',errs);await b.close()})();
