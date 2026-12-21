const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false});
const aria=await ctx.newPage();aria.on('pageerror',e=>errs.push('aria '+e.message));await aria.goto('http://forge.test/?guest#player');await aria.waitForURL('**/Player.html');await aria.evaluate(()=>{SND.on=false});await aria.fill('#pName','Aria');await dm.waitForTimeout(900);
const r={};
// 1. DM brews for Aria (free), stub the game as Perfect
await dm.evaluate(()=>{window.openMG=o=>setTimeout(()=>o.cb(3,[],false,10),10);BRDM.to='Aria';BRDM.free=true;brewDM('heal')});await dm.waitForTimeout(600);
r.ariaPack=await dm.evaluate(()=>JSON.stringify(walletOf('Aria').cons));
// 2. City: Renowned in Ironhold -> discount 2
await dm.evaluate(()=>{REN.city='sharn';REN.crep={sharn:30};saveRen();renderCity();walletOf('Aria').coin=40;saveRen();walletPush()});
await aria.waitForFunction(()=>WAL.cd===2,null,{timeout:8000});r.price=await aria.evaluate(()=>{const m=MARKET.find(x=>x.id==='whet');return m.p+' -> '+pPrice(m,0)});r.cityBtn=await dm.evaluate(()=>document.getElementById('cityBtn').textContent);
// 3. Market: Aria buys one, then sells it
await aria.waitForFunction(()=>(WAL.mm||[]).length>0,null,{timeout:8000});const first=await aria.evaluate(()=>WAL.mm[0]);
await aria.evaluate(id=>plMM(id,1),first[0]);await dm.waitForFunction(id=>((walletOf('Aria').tro||{})[id]||0)>0,first[0],{timeout:8000});r.bought=first[1]+' for '+first[2]+', coin now '+await dm.evaluate(()=>walletOf('Aria').coin);
await aria.waitForFunction(()=>(WAL.ms||[]).length>0,null,{timeout:8000});await aria.evaluate(id=>plMM(id,2),first[0]);await dm.waitForFunction(id=>!((walletOf('Aria').tro||{})[id]>0),first[0],{timeout:8000});r.sold='coin now '+await dm.evaluate(()=>walletOf('Aria').coin);
// 4. Forge an item for Aria with a natural 20; Masterwork moment
const mw=await dm.evaluate(()=>{S=fresh('weapon');S.owner='Aria';S.xrCount=2;pick(3);confirmMaterial();let g=0;while(cur().kind!=='awaken'&&g++<60){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(12);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else next()}
  save();awaken(20);closeO('resO');const t0=S.done.tier.tier,show=(showResult(),document.getElementById('resB')?document.getElementById('resB').innerHTML.includes('Masterwork'):document.body.innerHTML.includes('Strike the masterwork'));mwPlay();return{t0,show}});
await dm.waitForTimeout(1500);r.masterwork=JSON.stringify(mw)+' -> '+await dm.evaluate(()=>S.done.tier.tier+' mwUp '+S.mwUp);
// keep it for Aria
await dm.evaluate(()=>{closeO('resO');saveArmory()});await dm.waitForTimeout(300);
r.armory=await dm.evaluate(()=>armory().length);
// 5. Melt the item
const before=await dm.evaluate(()=>Object.keys(walletOf('Aria').tro||{}).length);await dm.evaluate(()=>{const a=armory();a[a.length-1].owner='Aria';localStorage.setItem(AK,JSON.stringify(a));armMelt(a.length-1,true)});
r.melt=await dm.evaluate(()=>{const T=walletOf('Aria').tro||{};const id=Object.keys(T).find(k=>k.startsWith('h_melt_'));const t=allTrophies().find(x=>x.id===id);return t?t.n+' ['+t.ess.join(',')+'] myth '+t.myth:'none'});
// 6. Charges + attunement on the player's page: give Aria a test item with a rest power
await aria.evaluate(()=>{MYI['t1']=parseItem({name:'Test Blade',tier:'Rare',forge:'Weapon',pw:[['Flame Burst','Once per long rest, 3d6 fire.',0],['Quick Step','1/short rest, dash as a bonus action.',0]]},'t1');plRender()});
r.charges=await aria.evaluate(()=>chargesOf(MYI.t1).map(c=>c.n+':'+c.rest).join(', '));
await aria.evaluate(()=>{chgTick('t1',0,1);chgTick('t1',1,1);attToggle('t1')});
r.ticked=await aria.evaluate(()=>JSON.stringify(CHG.t1));
await dm.waitForFunction(()=>/✦1\/3/.test(document.body.innerHTML),null,{timeout:8000}).then(()=>r.dmSeesAtt=true,()=>r.dmSeesAtt=false);
await dm.evaluate(()=>doRest('short'));await aria.waitForTimeout(800);r.afterShort=await aria.evaluate(()=>JSON.stringify(CHG.t1));
await dm.evaluate(()=>doRest('long'));await aria.waitForTimeout(800);r.afterLong=await aria.evaluate(()=>JSON.stringify(CHG.t1));
// 7. Windows open
await dm.evaluate(()=>{openBrewDM();openMM();openCity()});r.windows=await dm.evaluate(()=>['brdO','mmO','cityO'].every(i=>document.getElementById(i).classList.contains('vi')));
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
