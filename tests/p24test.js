const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1400,height:900},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.waitForTimeout(900);await dm.evaluate(()=>{SND.on=false;REN.setupDone=1;var x=document.getElementById('wizBan');x&&x.remove()});
const aria=await ctx.newPage();aria.on('pageerror',e=>errs.push('aria '+e.message));await aria.goto('http://forge.test/?guest#player');await aria.waitForURL('**/Player.html');await aria.evaluate(()=>{SND.on=false});await aria.fill('#pName','Aria');await dm.waitForTimeout(900);
const r={};
// guides
r.dmGuide=await dm.evaluate(()=>{openGuide();const n=document.querySelectorAll('#gdB details').length;GDQ='curse';openGuide();return n+' topics, search "curse": '+document.querySelectorAll('#gdB details').length});
r.playerRules=await aria.evaluate(()=>{openRules();const n=document.querySelectorAll('#rulesB details').length;GPQ='instability';openRules();return n+' topics, search: '+document.querySelectorAll('#rulesB details').length});
// session mode
r.sessStart=await dm.evaluate(()=>{const c0=cmList().length;sessStart();return 'commissions +'+(cmList().length-c0)+', weather '+cal().w+', market day '+REN.mm.day});
await dm.evaluate(()=>sessEnd());await aria.waitForFunction(()=>document.getElementById('recapPO').classList.contains('vi'),null,{timeout:8000}).then(()=>r.recapOnPlayer=true,()=>r.recapOnPlayer=false);
await aria.evaluate(()=>closeO('recapPO'));
// an item to tell the story of
r.story=await dm.evaluate(()=>{closeO('rcO');S=fresh('weapon');S.owner='Aria';S.xrCount=2;pick(3);confirmMaterial();let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(14);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;save();awaken(12)}else next()}closeO('resO');saveArmory();armStory(0);return document.getElementById('stoB').innerText.slice(0,160).replace(/\n+/g,' | ')});
// party stash
await dm.evaluate(()=>{const w=walletOf('Aria');w.coin=30;w.cons=[{id:'heal',q:'Fine',n:2}];givePTro('Aria','x_'+REGIONS[0].m[0][0],1);saveRen();walletPush()});
await aria.waitForFunction(()=>(WAL.troIds||[]).length>0&&WAL.coin===30,null,{timeout:8000});
await aria.evaluate(()=>{document.getElementById('pInv')&&0;plStash('coin',1,'')});await dm.waitForFunction(()=>stash().coin>0,null,{timeout:8000});
await aria.evaluate(()=>plStashTroDirect=0);await aria.evaluate(()=>plStash('tro',1,WAL.troIds[0]));await dm.waitForFunction(()=>Object.values(stash().tro).some(n=>n>0),null,{timeout:8000});
await aria.evaluate(()=>plStash('cons',1,'heal|Fine'));await dm.waitForFunction(()=>stash().cons.some(c=>c.n>0),null,{timeout:8000});
r.stash=await dm.evaluate(()=>JSON.stringify(stashSummary())+' | Aria coin '+walletOf('Aria').coin);
r.stashInForging=await dm.evaluate(()=>{S=fresh('weapon');S.owner='Bram';syncTrophyRows();const st=F().stages[0];return st.rows.filter(x=>x.trophy).map(x=>x.name).join(', ')});
await aria.evaluate(()=>plStash('coin',2,''));await dm.waitForTimeout(800);r.withdraw=await dm.evaluate(()=>'stash coin '+stash().coin+', Aria coin '+walletOf('Aria').coin);
// player cloud save with an in-memory store
r.playerCloud=await aria.evaluate(async()=>{const store={};PCL.db={collection:p=>({doc:id=>({set:async d=>{store[p+'/'+id]=JSON.parse(JSON.stringify(d))},get:async()=>({exists:!!store[p+'/'+id],data:()=>store[p+'/'+id]})})})};PCL.uid='p1';PCL.ready=true;pcSave();await new Promise(r=>setTimeout(r,500));return Object.keys(store).length+' docs'});
// tablet layout
const tab=await ctx.newPage();await tab.setViewportSize({width:820,height:1180});tab.on('pageerror',e=>errs.push('tab '+e.message));await tab.goto('http://forge.test/');await tab.waitForTimeout(900);
r.tablet=await tab.evaluate(()=>{REN.setupDone=1;var x=document.getElementById('wizBan');x&&x.remove();const nav=document.querySelector('.navr');const menus=[...document.querySelectorAll('.navr .menu')];const vis=menus.every(m=>{const b=m.getBoundingClientRect();return b.right<=innerWidth&&b.width>0});return 'page '+document.documentElement.scrollWidth+'px wide, menus on screen '+vis+', jump button '+getComputedStyle(document.getElementById('lpJump')).display});
await tab.click('text=🎒 Items ▾');r.tabletMenu=await tab.evaluate(()=>{const d=document.querySelector('.menu.open .mdrop').getBoundingClientRect();return 'menu '+Math.round(d.left)+'..'+Math.round(d.right)+' of '+innerWidth});
await tab.screenshot({path:D+'tablet2.png'});
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
