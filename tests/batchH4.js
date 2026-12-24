const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await dm.waitForTimeout(1500);
const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;walletOf('Aria').coin=100;var a=armory();a.push({name:'Sunfang, Blade of Dawn',date:'1700000000001',tier:'Legendary',owner:'Aria',forge:DATA.weapon.title,c:{flame:3},dom:'flame',pw:[{t:'Dawnfire',e:'Deals 1d6 extra fire damage.'}],total:30});localStorage.setItem(AK,JSON.stringify(a));saveRen();itemsPush();walletPush();netPush(true)});await W(1500);
// 19 prep
r.prep=await dm.evaluate(()=>{openAutoPrep();prepRun();const P=REN.prep;return[P.out.map(o=>o[0].split(' ')[0]),prepText().length>40,document.getElementById('ebT').textContent]});
// 22 approvals
r.appr=await dm.evaluate(()=>{NET.asks=[{id:'q1',who:'Aria',sku:'deed',item:'1700000000001',name:'Sunfang · “slew a troll”',k:0,t:'slew a troll'},{id:'q2',who:'Aria',sku:'deed',item:'1700000000001',name:'x',k:0,t:'y'}];renderNet();const b=document.getElementById('apprB');const shown=b&&b.style.display!=='none'&&b.textContent;openApprovals();const n=document.querySelectorAll('#ebO .inc').length;apprAll(0);return[shown,n,(NET.asks||[]).length,document.getElementById('apprB').style.display]});
// 27 spoken reveal
r.p1=await dm.evaluate(()=>{S=fresh('weapon');S.done={name:'Sunfang',date:'1700000000001',tier:{tier:'Legendary'},tFrac:.9};const o=tableState();S=fresh('weapon');return o.item&&o.item.p1});
r.speak=await tv.evaluate(async()=>{let said=null;SITE.speak=function(t){said=t;return true};tvCut({name:'Sunfang, Blade of Dawn',tier:'Legendary',frac:.9,date:'1',p1:'Dawnfire: Deals 1d6 extra fire damage.'});await new Promise(r=>setTimeout(r,2600));return said});
// 26 share card
r.card=await pa.evaluate(async()=>{plRender();const ids=Object.keys(MYI);if(!ids.length)return'no item';let got=null;const co=cardOut;cardOut=function(b,name,title){got=[b.size>5000,name,title]};const pic=cardPic(MYI[ids[0]]).length>200;plCard(ids[0]);await new Promise(r=>setTimeout(r,1500));cardOut=co;const btn=itemsHtml().indexOf('plCard(')>=0;return[pic,got,btn]});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
