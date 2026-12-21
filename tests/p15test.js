const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('aria '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');await dm.waitForTimeout(800);
// a mythic find, used as the material
const my=await dm.evaluate(()=>new Promise(r=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');const sd=window.showDice;window.showDice=(n,cb)=>cb(20);expRoll('abyss');window.showDice=sd;syncTrophyRows();closeO('expO');const st=F().stages[0],i=st.rows.findIndex(x=>x.myth);
  const before=JSON.stringify(essenceCounts([]));pick(i);confirmMaterial();const c=essenceCounts();r({row:st.rows[i]&&st.rows[i].name,ess:st.rows[i].ess.length,counts:st.rows[i].ess.map(e=>c[e])})}));
console.log('mythic:',JSON.stringify(my));
// star alloy with a second material
const al=await dm.evaluate(()=>{REN.shards=20;openAltar();const sel=document.getElementById('dmStarAlloy');const second=sel.options[3].value;const ess=F().stages[0].rows[+second].ess;const c0=essenceCounts();sel.value=second;dmStar('starAlloy');const c1=essenceCounts();const again=(()=>{openAltar();document.getElementById('dmStarAlloy').value=document.getElementById('dmStarAlloy').options[1].value;const s0=REN.shards;dmStar('starAlloy');return REN.shards===s0})();closeO('altO');
  return{alloy:S.alloy&&S.alloy.n,gain:ess.map(e=>c1[e]-c0[e]),shards:REN.shards,secondRefused:again}});
console.log('alloy:',JSON.stringify(al));
// generic supplies, from the DM and from a player
const sp=await dm.evaluate(()=>{REN.dmInv={masterplan:1,deepsalts:1,goldflux:1};S.inst=8;const fp0=S.fp;dmUse('masterplan');dmUse('deepsalts');dmUse('goldflux');closeO('wsO');return{nextMod:S.nextMod,inst:S.inst,fp:S.fp-fp0}});console.log('supplies:',JSON.stringify(sp));
await dm.evaluate(()=>{const w=walletOf('Aria');w.coin=50;w.inv={};saveRen();walletPush()});await a.waitForTimeout(600);
const shopHas=await a.evaluate(()=>/Waking Chime/.test(document.getElementById('pShop').textContent));
await a.evaluate(()=>plBuy('wakechime'));await dm.waitForTimeout(700);await a.waitForTimeout(500);
await a.waitForFunction(()=>WAL.inv.wakechime>0,null,{timeout:8000});await a.evaluate(()=>plUseSupply('wakechime'));await dm.waitForTimeout(800);
console.log('player supply:',JSON.stringify({shopHas,aw:await dm.evaluate(()=>S.awBonus||0)}));
// a new legend, and the alloy power on the finished item
const lg2=await dm.evaluate(()=>{callLegend('bloodmoon');let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])rollEvent&&rollEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}closeO('resO');return{legends:Object.keys(LEGENDS).length,pw:rawPowers(S.done).map(p=>p.t).filter(t=>/Alloy|Legendary/.test(t)),md:/### Alloy/.test(toMd())}});
console.log('legend/alloy item:',JSON.stringify(lg2));
console.log('errs',errs);await b.close()})();
