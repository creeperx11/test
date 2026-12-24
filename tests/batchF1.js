const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage();
for(const p of [dm,pa])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await dm.waitForTimeout(1000);
await pa.fill('#pName','Aria');await dm.waitForTimeout(1500);
const r={};
await dm.evaluate(()=>{SND.on=false;var a=armory();
  a.push({name:'Sunfang, a test blade',date:'1700000000001',tier:'Legendary',owner:'Aria',forge:DATA.weapon.title,wt:'longsword',c:{flame:3},dom:'flame',xp:60,md:'## Sunfang',pw:[],mem:[{t:'a'},{t:'b'},{t:'c'}],wielders:[{n:'Old Bran',why:'retired'},{n:'Kesh',why:'gift'}],sent:1});
  localStorage.setItem(AK,JSON.stringify(a));itemsPush()});
await dm.waitForTimeout(1500);
// material quality, heat, master technique
r.forge=await dm.evaluate(()=>{S=fresh('weapon');render();const st=cur();pick(0);const q=mqOf();const b0=awakenPreview().base;const h0=heatOf();heatAdj(1);heatAdj(1);const h1=heatOf();mtTeach('rune');mtUse('rune');const row=document.getElementById('heatRow').textContent;return{q:MQ[q][0],h0,h1,zone:heatZone(h1)[0],row:/Forge heat/.test(row)&&/Rune-Quench/.test(row),known:mtKnown().join()}});
r.undoMq=await dm.evaluate(()=>{const q=S.mq;undo&&undo();undo&&undo();undo&&undo();return JSON.stringify(q)+' -> '+(S.mtech||'none')});
// record keeps technique, quality and many hands
r.rec=await dm.evaluate(()=>{S=fresh('weapon');pick(0);S.mq={i:S.picks.material,g:2};S.mtech='moon';S.credits={a:'Aria',b:'Bren'};const sel=selections();try{S.done={nat:10,total:20,tier:F().awaken[3],tIdx:3,tFrac:.5,name:'Test Blade',an:analyzeEss(),bo:analyzeBonds(),instFinal:0,state:'Serene',echoes:[],stage:S.tier,date:new Date().toISOString(),gen:1}}catch(e){return e.message}const x=armRecord();return{name:x.name,mq:x.mq,mt:x.mtech,co:(x.co||[]).join('+'),pw:(x.pw||[]).map(p=>p.t)}});
// wear, downtime, payload
r.wear=await dm.evaluate(()=>{wearAdd('1700000000001',1);wearAdd('1700000000001',1);wearAdd('1700000000001',1);const x=armory().find(y=>y.date==='1700000000001');const o=itemPayload(x);return{w:x.wear,pw:o.pw.map(p=>p[0]).filter(t=>/Worn|Heirloom/.test(t))}});
r.dt=await dm.evaluate(()=>{let tries=0;while(tries<12){dtWork('1700000000001');tries++;if((armory().find(y=>y.date==='1700000000001').dtw||[]).length)break}const x=armory().find(y=>y.date==='1700000000001');return{tries,dtw:(x.dtw||[]).map(w=>w[0]),wear:x.wear}});
// rumors, thieves, dreams
r.rumor=await dm.evaluate(()=>{openRumors();return document.getElementById('ebO').textContent.replace(/\s+/g,' ').slice(0,200)});
r.thief=await dm.evaluate(()=>{thiefStrike('1700000000001');const k=thieves().length-1;thiefSet(k,'stolen');const lost=!!armory().find(y=>y.date==='1700000000001').lost;thiefSet(k,'recovered');return{lost,back:!armory().find(y=>y.date==='1700000000001').lost}});
r.dream=await dm.evaluate(()=>{lqStart('1700000000001');doRest('long');const x=armory().find(y=>y.date==='1700000000001');return x.dream||'none'});
await dm.waitForTimeout(1500);r.player=await pa.evaluate(()=>(MYI['1700000000001'].pw||[]).map(p=>p[0]).join(' | '));
r.menus=await dm.evaluate(()=>['openMtech','openWear','openRumors','openThieves'].map(f=>{window[f]();return document.getElementById('ebO').classList.contains('vi')}).every(Boolean));
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
