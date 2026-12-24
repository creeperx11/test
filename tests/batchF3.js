const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),pb=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,pb,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await pb.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await pb.fill('#pName','Bren');await dm.waitForTimeout(1500);
const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;walletOf('Aria').coin=50;saveRen();var a=armory();a.push({name:'Sunfang',date:'1700000000001',tier:'Legendary',owner:'Aria',forge:DATA.weapon.title,c:{flame:3},dom:'flame',xp:60,md:'## S',pw:[],lq:{s:2,done:1}});localStorage.setItem(AK,JSON.stringify(a));itemsPush();walletPush();netPush(true)});
await W(1500);
// smithy bought from the phone
r.smithy=await pa.evaluate(()=>{plRender();renHtml&&0;plPsm('anvil');return WAL.coin});await W(1500);
r.smithyDm=await dm.evaluate(()=>{S=fresh('weapon');S.owner='Aria';const P=awakenPreview();return{lv:psmLv('Aria','anvil'),coin:walletOf('Aria').coin,psm:P.psm}});
// apprentice work
r.appr=await dm.evaluate(()=>{apprTake('Aria','flame');apprs()[pkey('Aria')].xp=999;const r0=Math.random;Math.random=()=>0.01;let m;try{m=apprWork()}finally{Math.random=r0}return m.map(x=>x.name+' for '+x.owner+' by '+x.appr)});
// titles, collection, weather, awards
await dm.evaluate(()=>{pbookAdd(['Aria'],'fus',Object.keys(FUSION)[0],'Test fusion','e','Sunfang');wxSet('t','night');wxSet('w','rain');awStart();netPush(true)});await W(1800);
r.ttl=await dm.evaluate(()=>JSON.stringify(tableState().ptl));
r.tvTtl=await tv.evaluate(()=>{plRender();const t=document.getElementById('tvTtl');return t?t.textContent:'none'});
r.tvWx=await tv.evaluate(()=>{const w=document.getElementById('tvWx');return w?w.dataset.k:'none'});
r.crafts=await pa.evaluate(()=>{const h=renHtml();return['My smithy','Collection','Dice and music'].map(k=>h.indexOf(k)>=0)});
r.awCard=await pa.evaluate(()=>{plRender();const c=document.getElementById('awCard');if(!c)return'none';const bt=[...c.querySelectorAll('button')].find(x=>x.textContent==='Bren');if(bt)bt.click();return c.querySelectorAll('button').length});
await pb.evaluate(()=>{plRender();const c=document.getElementById('awCard');[...c.querySelectorAll('button')].filter(x=>x.textContent==='Aria').forEach(x=>x.click())});
await W(1500);r.awTv1=await tv.evaluate(()=>{plRender();const o=document.getElementById('tvAw');return o?o.textContent.slice(0,40):'none'});
r.awRes=await dm.evaluate(()=>{awClose();return REN.awv.res.map(x=>x.join(':')).join(' | ')});await W(1500);
r.awTv2=await tv.evaluate(()=>{plRender();const o=document.getElementById('tvAw');return o?o.textContent.replace(/\s+/g,' ').slice(0,120):'none'});
await dm.evaluate(()=>{awEnd()});
// contract alert
await pa.evaluate(()=>{plRender()});r.cm0=await pa.evaluate(()=>(CMSEEN||[]).length);await dm.evaluate(()=>{cmDaily()});await W(1500);r.cm1=await pa.evaluate(()=>{plRender();return(CMSEEN||[]).length+' '+(document.querySelector('.toast,#toast')||{}).textContent});
// dice skin, camera, music theme, crowd
await pa.evaluate(()=>{dskSet('ember');mthSet('fey')});await W(1500);
r.dice=await tv.evaluate(()=>{TVD.k=null;tvDice({ro:['great','s1:12:15::Aria']});tvDice({ro:['great','s2:20:25::Aria']});const sv=document.getElementById('tvdS');const pg=sv&&sv.querySelector('polygon');const el=document.getElementById('pAnvil')||document.body;return{fill:pg&&pg.getAttribute('fill'),cam:el.style.animation.split(' ')[0]}});
r.music=await tv.evaluate(()=>{let got='';const ms=musStart;musStart=function(p){got=p};MUS.on=true;MUS.pack='';const st=Object.assign({},f3St(),{bench:[1,1,'Aria'],mus:'forge'});musTick(st);musStart=ms;MUS.on=false;return got});
r.crowd=await tv.evaluate(async()=>{for(let i=0;i<4;i++)floatEmoji('🔥');await new Promise(z=>setTimeout(z,300));return[...document.querySelectorAll('div')].some(d=>/crowd goes wild/.test(d.textContent)&&d.children.length===0)});
r.rx=await pa.evaluate(()=>RX_OK?RX_OK.length:0).catch(()=>'n/a');
r.menus=await dm.evaluate(()=>['openSmithy','openAwards','openTvwx'].map(f=>{window[f]();return document.getElementById('ebO').classList.contains('vi')}).every(Boolean));
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
