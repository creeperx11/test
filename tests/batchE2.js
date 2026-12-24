const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),pb=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,pb,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await pb.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await pb.fill('#pName','Bren');await dm.waitForTimeout(1500);
const r={};
await dm.evaluate(()=>{SND.on=false;var a=armory();
  a.push({name:'Sunfang, a test blade',date:'1700000000001',tier:'Legendary',owner:'Aria',forge:DATA.weapon.title,wt:'longsword',c:{flame:3},dom:'flame',xp:4,md:'## Sunfang',pw:[{t:'Flare',e:'1/long rest: 2d6 fire.'}]});
  a.push({name:'Loot Ring, spare',date:'1700000000003',tier:'Heroic',owner:'',forge:DATA.arcane.title,c:{frost:2},dom:'frost',xp:0,md:'## Ring',pw:[]});
  localStorage.setItem(AK,JSON.stringify(a));itemsPush()});
await dm.waitForTimeout(2000);
// journal
r.jnForm=await pa.evaluate(()=>/What did it do this session/.test(itemsHtml()));
await pa.evaluate(()=>{document.getElementById('ijn1700000000001')||document.body.insertAdjacentHTML('beforeend',ijnHtml(MYI['1700000000001']));document.getElementById('ijn1700000000001').value='It cut the ogre chief down.';plIjn('1700000000001')});
await dm.waitForTimeout(2000);
r.jnDm=await dm.evaluate(()=>{const x=armory().find(y=>y.date==='1700000000001');return(x.jn||[]).map(j=>j.by+': '+j.t)});
r.jnTwice=await dm.evaluate(()=>{gotIjn({item:'1700000000001',who:'Aria',label:'Second line today'});gotIjn({item:'1700000000001',who:'Bren',label:'Not mine'});return armory().find(y=>y.date==='1700000000001').jn.length});
await dm.waitForTimeout(1500);r.jnPlayer=await pa.evaluate(()=>(MYI['1700000000001'].jn||[]).join('|'));
// dream items
await pa.evaluate(()=>{WF.f='weapon';WF.e='flame';WF.t='rare';document.body.insertAdjacentHTML('beforeend','<input id="wfN">');document.getElementById('wfN').value='A blade of living fire';plWish()});
await dm.waitForTimeout(2000);
r.goal=await dm.evaluate(()=>{const w=wishes().slice(-1)[0];const P=goalProg(w);walletPush();return{t:w.t,prog:P.n+'/'+P.of,won:!!w.won}});
await dm.waitForTimeout(1500);r.goalPlayer=await pa.evaluate(()=>(WAL.wish||[]).map(w=>w[3]).join('|'));
// loot vote
r.lv=await dm.evaluate(()=>{openLvote();document.querySelector('.lvC[value="1700000000003"]').checked=true;lvStart();return!!REN.lvote});
await dm.waitForTimeout(1500);r.lvPlayer=await pb.evaluate(()=>/Loot vote/.test(itemsHtml()));
await pa.evaluate(()=>plLv('1700000000003','Bren'));await pb.evaluate(()=>plLv('1700000000003','Bren'));await dm.waitForTimeout(2000);
r.lvClose=await dm.evaluate(()=>{const t=lvTally('1700000000003');lvClose();return{tally:t,owner:armory().find(y=>y.date==='1700000000003').owner}});
// charges
await pa.evaluate(()=>{const id='1700000000001';const L=chargesOf(MYI[id]);if(L.length)chgTick(id,L[0].k,1)});await dm.waitForTimeout(1500);
r.chg=await dm.evaluate(()=>{openChg();return document.getElementById('ebO').textContent.replace(/\s+/g,' ').match(/Aria.{0,60}/)[0]});
// TV initiative and timer
await dm.evaluate(()=>{ENC.init=[{n:'Aria',t:18},{n:'Ogre',t:12,npc:true}];ENC.turn=1;ENC.round=2;netPush(true)});await dm.waitForTimeout(1800);
r.ini=await tv.evaluate(()=>{plRender();const b=document.getElementById('tvIni');return b&&b.style.display!=='none'?b.textContent:'none'});
await dm.evaluate(()=>{REN.tmr=30;askRoll?0:0;NET.req={id:'rqT1',kind:'check',label:'Test roll',die:20,dc:10,to:'Aria',stage:''};netPush(true)});await dm.waitForTimeout(1800);
r.tmrTv=await tv.evaluate(()=>{tmrTick();const b=document.getElementById('tvTmr');return b?b.textContent:'none'});
r.tmrNudge=await pa.evaluate(()=>{TMRP.st['rqT1']=Date.now()-40000;let buzzed=null;const ob=buzz;buzz=p=>{buzzed=p};tmrTick();buzz=ob;return{warned:!!TMRP.warn['rqT1'],buzzed}});
// haptics and cinematic
r.hap=await pa.evaluate(()=>{let got=[];HAP=true;const nv=navigator.vibrate;navigator.vibrate=p=>{got.push(p);return true};plFx(20,20);plFx(20,1);plFx(20,9);navigator.vibrate=nv;return got.map(p=>JSON.stringify(p)).join(' ')+' box:'+!!document.getElementById('hapC')});
r.cine=await tv.evaluate(async()=>{tvCut({name:'Sunfang',tier:'Legendary',frac:.9,date:'1',rar:'legendary'});const pre=document.getElementById('tvPre').style.display;await new Promise(z=>setTimeout(z,3000));const c=document.getElementById('tvCutO');return pre+' then '+(c&&c.style.display)+' '+(c?c.textContent.slice(0,20):'')});
r.menus=await dm.evaluate(()=>['openTmr','openChg','openLvote','openGoals'].map(f=>{window[f]();return document.getElementById('ebO').classList.contains('vi')}).every(Boolean));
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
