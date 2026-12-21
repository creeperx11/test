const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const r={};
r.setup=await p.evaluate(()=>{openSetup();document.getElementById('wzCity').value='sharn';document.getElementById('wzP').value='Aria, Korth, 12\nBram';setupDone();return{city:cityId(),home:REN.home,aria:walletOf('Aria').coin}});
await p.evaluate(()=>{CSEL='sharn';openCity()});await p.waitForTimeout(400);
r.layers=await p.evaluate(()=>({reg:document.querySelectorAll('g[data-m=reg]').length,riv:document.querySelectorAll('g[data-m=riv]').length,shield:[...document.querySelectorAll('text.mks')].some(t=>t.textContent==='🛡'),legend:!!document.body.innerHTML.match(/Local legend/),job:!!document.body.innerHTML.match(/Job board/)}));
// region popup
const rp=await p.evaluate(()=>{var t=document.querySelector('g[data-m=reg] text').getBoundingClientRect();return[t.x+t.width/2,t.y+t.height/2]});await p.mouse.click(rp[0],rp[1]);await p.waitForTimeout(200);
r.regPop=await p.evaluate(()=>document.getElementById('cmapPop').textContent.slice(0,60));
// pin
await p.evaluate(()=>{MAPX.popk=null;MAPX.pin=true;openCity()});const W=await p.locator('#cmapW').boundingBox();await p.mouse.click(W.x+W.width*.08,W.y+W.height*.85);await p.waitForTimeout(300);
await p.fill('#pnT','Dragon lair');await p.fill('#pnN','Something big sleeps here');await p.check('#pnS');await p.click('#cmapPop button:has-text("Save")');await p.waitForTimeout(200);
r.pin=await p.evaluate(()=>({n:pins().length,p:pins()[0]&&[pins()[0].t,pins()[0].sh],pop:document.getElementById('cmapPop').textContent.slice(0,40)}));
// legend + quest
r.buy=await p.evaluate(()=>{REN.coin=40;clBuy();clBuy();var m=CITYMATS.find(x=>x.city==='sharn');return{m:m.n,ess:m.ess,have:trophyCount(m.id),coin:REN.coin}});
r.quest=await p.evaluate(()=>{questTake('sharn');var c0=REN.coin;questDone('sharn');return{st:REN.quests.sharn.st,gain:REN.coin-c0,rep:REN.crep.sharn}});
// travel x5
r.travel=await p.evaluate(()=>{var out=[];for(var i=0;i<6;i++){var n=routesFrom(cityId());cityTravel(n[0].to);out.push(cityId())}return{trail:trail().length,lastLog:document.querySelector('#log')?document.querySelector('#log').textContent.slice(0,0):'',riv:rivPos()}});
r.logs=await p.evaluate(()=>{var L=(typeof LOG!=='undefined'?LOG:[]);return Array.isArray(L)?L.slice(-3).map(x=>(x.t||x[0]||'').slice(0,160)):''});
r.net=await p.evaluate(()=>{var o=null;NET.room={emit:(t,d)=>{if(t==='map')o=d;return Promise.resolve()}};window.isDM=()=>true;mapPushNet(true);return o&&{c:o.c,tr:o.tr.length,pins:o.pins.length,size:JSON.stringify(o).length,obj:o}});
await p.evaluate(()=>{MAPX.lay.nat=1;openCity()});await p.locator('#cmapW').screenshot({path:__P.join(__dirname,'out','p27.png')});
// player
const q=await b.newPage({viewport:{width:900,height:900}});q.on('pageerror',e=>errs.push('P:'+e.message));await q.goto('file://'+ROOT+'Player.html');await q.waitForTimeout(1200);
r.player=await q.evaluate((o)=>{gotMap({data:o});openPMap();return{svg:!!document.querySelector('#pmapB svg image'),txt:document.querySelector('#pmapB p').textContent.slice(0,60),pins:document.querySelectorAll('#pmapB text[onclick]').length}},r.net.obj);
await q.screenshot({path:__P.join(__dirname,'out','p27p.png')});
delete r.net.obj;console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
