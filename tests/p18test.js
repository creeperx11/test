const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce',acceptDownloads:true});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('aria '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false;window.showDice=(n,cb)=>cb(20)});await a.fill('#pName','Aria');await dm.waitForTimeout(900);
// smithy rooms, season and weather at forging start
const r1=await dm.evaluate(()=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');REN.coin=500;openWorkshop();['bellowstower','dormitory','weaponhall','gemcutter','trophyhall','observatory'].forEach(buildRoom);closeO('wsO');
  cal().s='winter';cal().w='storm';S.forge='weapon';const c0=essenceCounts([]);const fp0=S.fp,cat0=S.cat;pick(0);confirmMaterial();const c1=essenceCounts();
  return{rooms:Object.keys(REN.rooms).length,coin:REN.coin,fp:S.fp-fp0,cat:S.cat-cat0,frost:S.xess.frost,storm:S.xess.storm,roomCheck:roomCheck(),btn:document.getElementById('seaBtn').textContent}});
console.log('rooms/season:',JSON.stringify(r1));
// harvest: Aria rolls a natural 20 on a CR 10 dragon
await dm.evaluate(()=>{openHarvest();document.getElementById('hv_n').value='Young Red Dragon';document.getElementById('hv_t').value='dragon';document.getElementById('hv_cr').value='10';document.getElementById('hv_to').value='Aria';hvCall()});
await a.waitForFunction(()=>/Roll the d20/.test(document.getElementById('pCall').textContent),null,{timeout:8000});await a.click('#pCall button:has-text("Roll the d20")');
await dm.waitForFunction(()=>harvestList().length>0,null,{timeout:8000});
console.log('harvest:',JSON.stringify(await dm.evaluate(()=>{const h=harvestList()[0];return{n:h.n,ess:h.ess.length,myth:h.myth,inVault:trophyCount(h.id),ach:Object.keys(walletOf('Aria').ach||{})}})));
// forge the item for Aria, then gems and the deck
const it=await dm.evaluate(()=>{S.owner='Aria';S.patron='hollis';let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])rollEvent&&rollEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}
  closeO('resO');S.xrCount=2;saveArmory();const A=armory();A[0].owner='Aria';localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));
  giveGem('ruby',1);giveGem('diamond',1);openArmory();armSocketP(0);armSocket(0,'ruby');armSocket(0,'diamond');closeO('gemO');const x=armory()[0];
  return{slots:slotsOf(x),sock:x.sock,gemPowers:x.pw.filter(p=>p.gem).map(p=>p.t),favour:favour().hollis,deck:/class="c"/.test(deckHtml())}});
console.log('item/gems/deck/favour:',JSON.stringify(it));
// player brews a potion
await dm.evaluate(()=>{const w=walletOf('Aria');w.coin=20;saveRen();walletPush()});await a.waitForTimeout(700);
await a.evaluate(()=>{ptab&&ptab('brew');window.openMG=(o)=>o.cb(3)});await a.evaluate(()=>plBrew('heal'));
await dm.waitForFunction(()=>(walletOf('Aria').cons||[]).length>0,null,{timeout:8000});
await a.waitForFunction(()=>(WAL.cons||[]).length>0,null,{timeout:8000});
const br=await a.evaluate(()=>({pack:WAL.cons,shopCard:/Brew and fletch/.test(document.getElementById('pBrew').textContent)&&!/Brew and fletch/.test(document.getElementById('pShop').textContent),achCard:/Achievements/.test(document.getElementById('pRen').textContent),ach:WAL.ach}));
await a.evaluate(()=>plConsume(0));await dm.waitForTimeout(700);
console.log('brew:',JSON.stringify(br),'after use:',JSON.stringify(await dm.evaluate(()=>walletOf('Aria').cons)));
console.log('errs',errs);await b.close()})();
