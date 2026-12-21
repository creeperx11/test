const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false});
const mk=async(n,tv)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');if(tv){await p.goto(p.url().split('#')[0]+'?tv'+'#'+(p.url().split('#')[1]||''))}await p.evaluate(()=>{SND.on=false});if(!tv)await p.fill('#pName',n);return p};
const aria=await mk('Aria'),bram=await mk('Bram');await dm.waitForTimeout(900);const r={};
// helper: run a forging to the end with fixed results
const run=async(opts)=>dm.evaluate((o)=>{let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null){const j=o.lost?s.rows.findIndex(x=>x.lost):-1;S.picks[s.id]=j>=0?j:0}if(!S.res[s.id])strike(o.nat||14);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;save();awaken(o.aw||12)}else next()}closeO('resO');closeO('stormO');return S.done?{name:S.done.name,tier:S.done.tier.tier,curse:S.done.curse&&S.done.curse.n,gifts:(S.done.gifts||[]).map(x=>x.n)}:null},opts||{});
// 1. Instability penalties
r.inst=await dm.evaluate(()=>{S=fresh('weapon');pick(3);confirmMaterial();const out=[];[0,6,9,13].forEach(v=>{S.inst=v;out.push(stateFor(v).n+':'+instPen())});S.fscar=[];S.inst=4;addInst(3);out.push('scars after Volatile '+(S.fscar||[]).length);addInst(6);out.push('after Critical '+(S.fscar||[]).length);return out.join(' ')});
// 2. Spirit
r.spirit=await dm.evaluate(()=>{REN.spirit=7;renderSpirit();S=fresh('weapon');pick(3);confirmMaterial();const j=[S.fp,S.awBonus];REN.spirit=-8;S=fresh('weapon');pick(3);confirmMaterial();return{joy:j,furious:[S.inst,S.spSab],btn:document.getElementById('spBtn').textContent}});
await dm.evaluate(()=>{REN.spirit=0});
// 3. Storm + lost technique + duo (Aria's bench, Bram duo)
await dm.evaluate(()=>{REN.trophies={};giveTrophy('lt_starsplit',1);S=fresh('weapon');S.owner='Aria';S.duo='Bram';S.xrCount=2;pick(3);confirmMaterial();render()});
r.lostRow=await dm.evaluate(()=>cur().rows.filter(x=>x.lost).map(x=>x.name).join(','));
await dm.evaluate(()=>{const s=cur();S.picks[s.id]=s.rows.findIndex(x=>x.lost);render();askRoll('check')});
await bram.waitForFunction(()=>/Duo forging/.test(document.getElementById('pDuoC').textContent),null,{timeout:8000}).then(()=>r.duoCard=true,()=>r.duoCard=false);
await bram.evaluate(()=>{window.openMG=o=>setTimeout(()=>o.cb(3,[],false,10),10);plDuo()});await dm.waitForFunction(()=>(S.nextMod||0)>=2,null,{timeout:8000}).then(()=>r.duoBonus=true,()=>r.duoBonus=false);
await dm.evaluate(()=>{NET.req=null;stormAsk(cur());stormGo(1)});const x0=await dm.evaluate(()=>JSON.stringify(S.xess||{}));
await dm.evaluate(()=>{strike(19);next()});r.storm={before:x0,after:await dm.evaluate(()=>JSON.stringify(S.xess||{}))};r.lostUsed=await dm.evaluate(()=>JSON.stringify(S.lostUsed)+' pw '+JSON.stringify(S.lostPw)+' scroll left '+trophyCount('lt_starsplit'));
// 4. Bram bets on Aria's forging, then the forging finishes
await bram.waitForFunction(()=>/Place a bet/.test(document.getElementById('pAnvil').textContent),null,{timeout:8000}).then(()=>r.betForm=true,()=>r.betForm=false);
await dm.evaluate(()=>{walletOf('Bram').coin=20;saveRen();walletPush()});await bram.waitForTimeout(500);await bram.evaluate(()=>plBet(3));await dm.waitForFunction(()=>S.bets&&Object.keys(S.bets).length,null,{timeout:8000});
const f1=await run({nat:16,aw:18});r.forge1=f1;r.bramCoin=await dm.evaluate(()=>walletOf('Bram').coin);
await dm.evaluate(()=>{saveArmory()});
// 5. Hidden curse via hand-out
r.hidden=await dm.evaluate(()=>{HOTO='';openHandout();document.getElementById('hoTo').value='';document.getElementById('hoCur').checked=true;hoGive('x_'+REGIONS[0].m[0][0]);closeO('hoO');return cursedN('','x_'+REGIONS[0].m[0][0])});
await dm.evaluate(()=>{S=fresh('weapon');S.owner='';syncTrophyRows();const st=F().stages[0];pick(st.rows.findIndex(x=>x.trophy==='x_'+REGIONS[0].m[0][0]));confirmMaterial()});r.hiddenFlag=await dm.evaluate(()=>!!S.hiddenCurse);
r.forge2=await run({nat:14,aw:12});
// 6. Cursed artefact cleansing
await dm.evaluate(()=>{giveTrophy('ca_frozenheart',1);S=fresh('weapon');syncTrophyRows();const st=F().stages[0];pick(st.rows.findIndex(x=>x.trophy==='ca_frozenheart'));confirmMaterial()});
r.cleanse=await dm.evaluate(()=>({flag:S.cleanse,dcDelta:(()=>{const s=F().stages[1],row=s.rows[0];const a=dcOf(row);S.cleanse=null;const b0=dcOf(row);S.cleanse='ca_frozenheart';return a-b0})()}));
r.forge3=await dm.evaluate(()=>{S.inst=0;return 1});r.forge3=await run({nat:18,aw:12});
// 7. Lineage: melt the first armory item, forge from its remnant
await dm.evaluate(()=>{const a=armory();armMelt(0,true);const rem=harvestList().find(t=>t.fromN);S=fresh('weapon');syncTrophyRows();const st=F().stages[0];pick(st.rows.findIndex(x=>x.trophy===rem.id));confirmMaterial()});await run({nat:14,aw:12});await dm.evaluate(()=>saveArmory());
r.lineage=await dm.evaluate(()=>{openLineage();return document.getElementById('linB').innerText.slice(0,200)});
// 8. Undo
r.undo=await dm.evaluate(()=>{S=fresh('weapon');pick(3);confirmMaterial();const s0=S.si;document.dispatchEvent(new KeyboardEvent('keydown',{key:'z',ctrlKey:true}));return s0+' -> '+S.si});
// 9. TV ceremony
const tv=await ctx.newPage();tv.on('pageerror',e=>errs.push('tv '+e.message));await tv.goto('http://forge.test/?guest#player');await tv.waitForURL('**/Player.html');await tv.goto(tv.url().replace('Player.html','Player.html?tv'));await tv.waitForTimeout(1200);
await dm.evaluate(()=>{S=fresh('weapon');pick(3);confirmMaterial()});await dm.waitForTimeout(600);await run({nat:15,aw:15});
await tv.waitForFunction(()=>document.getElementById('cerO').classList.contains('vi'),null,{timeout:8000}).then(()=>r.ceremony=true,()=>r.ceremony=false);await tv.waitForTimeout(3500);await tv.screenshot({path:D+'ceremony.png'});
// 10. Three random hands for players, rerolled on each what-are-we-making call
await dm.evaluate(()=>{S=fresh('weapon');S.owner='Aria';render();askRoll('wtype')});await aria.waitForTimeout(900);
const h1=await aria.evaluate(()=>[...document.querySelectorAll('#pShop .mkt')][0]?[...document.querySelectorAll('#pShop .mkt')][0].querySelectorAll(':scope>div').length:0);const o1=await dm.evaluate(()=>S.hoff.join(','));
await dm.evaluate(()=>{NET.req=null;askRoll('wtype')});const o2=await dm.evaluate(()=>S.hoff.join(','));
r.hands={shown:h1,first:o1,second:o2,refused:await dm.evaluate(()=>{const other=NPCS.find(n=>S.hoff.indexOf(n.id)<0);gotHire({who:'Aria',sku:other.id});return !(S.hired||[]).includes(other.id)})};
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
