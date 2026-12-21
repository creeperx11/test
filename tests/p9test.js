const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium,devices}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('pl '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');await dm.waitForTimeout(800);
// previews
const pv=await dm.evaluate(()=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');S.xrCount=2;benchWho('Aria');pick(5);confirmMaterial();S.xess={flame:2,iron:1};render();const st=cur();return{tags:st.rows.map((r,i)=>previewTags(st,i).map(x=>x[1]).join('; ')).filter(Boolean).slice(0,4),shown:document.querySelectorAll('#tbl td.nm span[style*="display:block"]').length}});
console.log('previews:',JSON.stringify(pv));
await dm.screenshot({path:D+'p9prev.png'});
// forge to the end, give to Aria
await dm.evaluate(()=>{let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(17);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(7);else next()}else awaken(16)}});
await dm.waitForTimeout(1200);await dm.evaluate(()=>{closeO('resO');resGive()});
console.log('stats rows:',await dm.evaluate(()=>(REN.stats||[]).length),'| recipes:',await dm.evaluate(()=>Object.keys(REN.recipes||{}).length));
await a.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:8000});
// anvil live progress: start a new forging with essences
await dm.evaluate(()=>{newForge();S.xrCount=2;pick(5);confirmMaterial();S.xess={flame:4,iron:3};render()});
await a.waitForFunction(()=>/Taking shape/.test(document.getElementById('pAnvil').textContent),null,{timeout:8000});console.log('anvil shows:',await a.$$eval('#pAnvil .chl span',x=>x.map(e=>e.textContent).slice(-4).join(' | ')));
// rename + note survive an update
const id=await a.evaluate(()=>Object.keys(MYI)[0]);await a.evaluate(id=>{plNick(id,'Old Faithful');plNote(id,'Found in the ruins')},id);
await dm.evaluate(()=>{armXp(0,1)});await a.waitForTimeout(600);console.log('name kept after update:',await a.evaluate(id=>MYI[id].nick+' / '+MYI[id].note,id));
// trial report → DM confirms
const hasEcho=await a.evaluate(id=>MYI[id].ech.some(e=>!e[3]),id);
if(hasEcho){await a.evaluate(id=>{document.querySelector('#pItems details').open=true;const k=MYI[id].ech.findIndex(e=>!e[3]);plTrial(id,k)},id);await dm.waitForFunction(()=>(NET.asks||[]).some(q=>q.sku==='trial'),null,{timeout:8000});await dm.evaluate(()=>askDo(NET.asks.find(q=>q.sku==='trial').id));await a.waitForTimeout(700);console.log('echo woken by trial:',await a.evaluate(id=>MYI[id].ech.filter(e=>e[3]).length,id))}else console.log('item has no echoes to test');
// salvage request
const c0=await dm.evaluate(()=>walletOf('Aria').coin);await a.evaluate(id=>plAsk(id,'salvage'),id);await dm.waitForFunction(()=>(NET.asks||[]).some(q=>q.sku==='salvage'),null,{timeout:8000});await dm.evaluate(()=>askDo(NET.asks.find(q=>q.sku==='salvage').id));await a.waitForTimeout(700);
console.log('salvaged: coin',c0,'→',await dm.evaluate(()=>walletOf('Aria').coin),'| player items',await a.evaluate(()=>Object.keys(MYI).length),'| armory',await dm.evaluate(()=>armory().length));
console.log('upgrades:',await dm.evaluate(()=>UPGRADES.filter(u=>u.mg).length));
await dm.evaluate(()=>openRecap());await dm.screenshot({path:D+'p9stats.png'});
// phone tabs
const ph=await b.newContext({...devices['iPhone 13']});await ph.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ph.addInitScript(mock);const q=await ph.newPage();q.on('pageerror',e=>errs.push('ph '+e.message));await q.goto('http://forge.test/Player.html');await q.waitForTimeout(600);
const vis=async()=>q.evaluate(()=>['pItems','pRen','pStar','pShop'].filter(i=>getComputedStyle(document.getElementById(i)).display!=='none').join(','));
console.log('phone default:',await vis());await q.click('#pTabs button:has-text("Shop")');console.log('phone shop tab:',await vis());
await q.evaluate(()=>document.getElementById('pTabs').scrollIntoView());await q.screenshot({path:D+'p9tabs.png'});
console.log('errs',errs);await b.close()})();
