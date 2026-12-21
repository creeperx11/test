const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pl=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pl,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pl.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
for(const p of [pl,tv])await p.evaluate(()=>{try{SND.on=false}catch(e){}});
try{await pl.fill('#pName','Aria')}catch(e){}await dm.waitForTimeout(1500);
const r={};
await dm.evaluate(()=>{SND.on=false;var a=armory();a.push({name:'Grimfang, a test blade',date:'1700000000001',tier:'Legendary',owner:'Aria',forge:'weapon',wt:'Longsword',mt:'Steel',c:{flame:3},dom:'flame',xp:4});localStorage.setItem(AK,JSON.stringify(a));walletOf('Aria').name='Aria';saveRen();itemsPush();walletPush()});
await dm.waitForTimeout(1200);
// 24 gathering
r.gt=await pl.evaluate(()=>WAL.gt);
r.gHtml=await pl.evaluate(()=>/Gathering \(once a day\)/.test(gatherHtml()));
await pl.evaluate(()=>{gatherStart('mine');});await pl.waitForTimeout(300);
for(let i=0;i<3;i++){await pl.evaluate(()=>{GA.x=(GA.z[0]+GA.z[1])/2;document.getElementById('gaB').onclick()});}
await dm.waitForTimeout(2500);
r.gather=await pl.evaluate(()=>({gt:WAL.gt,gr:WAL.gr,tro:(WAL.tro||[]).length}));
r.gatherAgain=await dm.evaluate(()=>{gotGather({who:'Aria',sku:'mine',sc:99});return gathState('Aria')});
// 25 monster parts
r.mp=await dm.evaluate(()=>{var M=MONSTERS[5],id='h_'+M[0]+'_p';REN.harv=REN.harv||[];if(!REN.harv.some(h=>h.id===id))REN.harv.push({id:id,n:M[1]+' prime part',ess:M[4].slice(0,2),p:'x'});giveTrophy(id,1);var price=mpPrice(id),sp=mmSellPrice(id);var c0=REN.coin||0;openMonMkt();var ui=/Wanted today/.test(document.getElementById('ebB').innerHTML);mmSell(id,'');return {price,sp,ui,gain:(REN.coin||0)-c0,wanted:mpWanted().length}});
// 26 haggling: start a bench for Aria with fees on
r.fee=await dm.evaluate(()=>{try{feeCfg().on=true;S.owner='Aria';var f=feeNow();return f?f.gp:null}catch(e){return 'err '+e.message}});
await dm.evaluate(()=>{try{netPush(true)}catch(e){}});await dm.waitForTimeout(1500);
r.hgBtn=await pl.evaluate(()=>{var d=dmPeer(),st=d&&d.presence.st;return st?{fee:st.fee,btn:/Haggle/.test(plHaggleBtn(st))}:null});
r.hg=await dm.evaluate(()=>{var f0=feeNow();if(!f0)return null;gotHaggle({who:'Aria',sc:30});var f1=feeNow();gotHaggle({who:'Aria',sc:10});return {before:f0.gp,after:f1.gp,again:feeNow().gp}});
// 27 titles
r.titles=await dm.evaluate(()=>{ptCheck();openPTitles();return {got:Object.keys(ptGot().got),worn:ptWorn(),coin:walletOf('Aria').coin}});
await dm.evaluate(()=>{try{netPush(true)}catch(e){}});await dm.waitForTimeout(1500);
r.plTitle=await pl.evaluate(()=>{plRender();var b=document.getElementById('ptTitle');return b?b.textContent:null});
// 28 lore
r.lore=await dm.evaluate(()=>{var i=armory().length-1;armXp(i,1);armXp(i,3);var x=armory()[i];return {n:(x.lore2||[]).length,first:(x.lore2||[[0,'']])[0][1],story:storyOf(x).some(p=>p[0]==='Its chronicle'),pay:(itemPayload(x).lor||[]).length}});
await dm.evaluate(()=>itemsPush());await dm.waitForTimeout(1500);
r.plLore=await pl.evaluate(()=>{var it=MYI['1700000000001'];return it?{n:(it.lor||[]).length,ui:/Its chronicle/.test(askRow('1700000000001',it))}:null});
// 30 stats
r.stats=await dm.evaluate(()=>{REN.rollStats={aria:{name:'Aria',n:4,sum:50,n20:1,n1:0,best:27}};openStatsPage();var h=document.getElementById('ebB').innerHTML;return {luck:/luckiest/.test(h),mat:/Most used materials/.test(h)}});
// roll stats counted from player rolls
await pl.evaluate(()=>{plSend({kind:'check',sku:'',label:'test',die:20,res:[20],nat:20,mod:2,total:22})});await dm.waitForTimeout(1500);
r.rollStats=await dm.evaluate(()=>REN.rollStats.aria);
console.log(JSON.stringify(r,null,1));console.log('errs',errs.filter(e=>!/peerjs/.test(e)));await b.close()})();
