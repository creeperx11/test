const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),pb=await ctx.newPage();
for(const p of [dm,pa,pb])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await pb.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await pb.fill('#pName','Bren');await dm.waitForTimeout(1500);
const r={};
await dm.evaluate(()=>{SND.on=false;var a=armory();
  a.push({name:'Sunfang, a test blade',date:'1700000000001',tier:'Legendary',owner:'Aria',forge:DATA.weapon.title,wt:'longsword',c:{flame:3},dom:'flame',xp:60,md:'## Sunfang',pw:[]});
  a.push({name:'Dawnward, test plate',date:'1700000000002',tier:'Heroic',owner:'Bren',forge:DATA.armor.title,c:{radiant:3},dom:'radiant',xp:0,md:'## Dawnward',pw:[],curse:{n:'Hunger',e:'It hungers.',lift:'Feed it.',lifted:false,ig:6,lv:3}});
  localStorage.setItem(AK,JSON.stringify(a));itemsPush()});
await dm.waitForTimeout(2000);
// hired smith
r.hire=await dm.evaluate(()=>{openHire();document.getElementById('hrW0').value='Aria';hireStart(0);const n0=armory().length;doRest('long');const mid=hireJobs().length;doRest('long');const x=armory()[0];return{jobsMid:mid,left:hireJobs().length,added:armory().length-n0,owner:x.owner,hired:x.hired,tier:x.tier}});
await dm.waitForTimeout(2000);r.ariaItems=await pa.evaluate(()=>Object.keys(MYI).length);
// reputation locks
r.lock=await dm.evaluate(()=>{const C=CITIES.slice(0,1)[0];if(!C)return'no cities (core edition)';REN.city=C[0];REN.crep={};REN.rlock=true;S=fresh('weapon');render();const st=cur(),i=st.rows.findIndex(x=>+x.roll===99);const lk=repLocked(st,st.rows[i]);pick(i);const ok=S.picks[st.id];REN.crep[C[0]]=40;const lk2=repLocked(st,st.rows[i]);pick(i);const res={lk,pickedWhileLocked:ok===i,badge:/🔒/.test(document.body.innerHTML),afterRep:lk2,picked:S.picks[st.id]===i};REN.rlock=false;return res});
// awakening odds and professions
r.odds=await dm.evaluate(()=>{const h=awOdds();const p=[...h.matchAll(/>(\d+)%</g)].map(m=>+m[1]);return{sum:p.reduce((a,b)=>a+b,0),rows:p.length}});
r.prof=await dm.evaluate(()=>{S.owner='Aria';S.forge='weapon';const b0=awakenPreview().base;profGain('Aria','weapon',.9);profGain('Aria','weapon',.9);profGain('Aria','weapon',.9);const p=profOf('Aria','weapon');return{xp:p.xp,lv:p.lv,bonus:profBonus('Aria','weapon'),diff:awakenPreview().base-b0,list:profFor('Aria').map(x=>x[4]+' '+x[0])}});
await dm.evaluate(()=>walletPush());await dm.waitForTimeout(1500);
r.prPlayer=await pa.evaluate(()=>/My crafts/.test(renHtml())+' '+JSON.stringify(PL.pf.map(p=>p[0]+p[1])));
// legendary quest
r.lq=await dm.evaluate(()=>{lqStart('1700000000001');lqStep('1700000000001');const x=armory().find(y=>y.date==='1700000000001');const mid=itemPayload(x).pw.map(p=>p[0]).filter(t=>/Legendary quest/.test(t));lqStep('1700000000001');lqStep('1700000000001');const y=armory().find(z=>z.date==='1700000000001');return{mid,done:!!y.lq.done,final:(y.pw||[]).map(p=>p.t).filter(t=>/Final Form/.test(t))}});
// corruption and synergies
r.corrupt=await dm.evaluate(()=>{const x=armory().find(y=>y.date==='1700000000002');const o=itemPayload(x);return o.name+' | '+o.pw.map(p=>p[0]).join(';')});
r.syn=await dm.evaluate(()=>synergies().map(s=>s.n+': '+s.items.map(x=>x.owner).join('+')));
// attunement
await pa.evaluate(()=>attToggle('1700000000001'));await dm.waitForTimeout(1500);
r.att=await dm.evaluate(()=>{openAttune();const t=document.getElementById('ebO').textContent;return{aria:/Aria1\/3attuned/.test(t.replace(/\s+/g,'')),names:/Sunfang/.test(t),asleep:/Not attuned/.test(t)}});
r.menus=await dm.evaluate(()=>['openHire','openProfs','openRlock','openSynergy','openAttune','openLq'].map(f=>{window[f]();return document.getElementById('ebO').classList.contains('vi')}).every(Boolean));
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
