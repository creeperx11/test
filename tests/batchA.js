const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),tv=await ctx.newPage(),pl=await ctx.newPage();
for(const p of [dm,tv,pl])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
dm.on('dialog',d=>d.accept(d.message().startsWith('Max')?'30':'12'));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);
await tv.goto('http://forge.test/Player.html?tv');await pl.goto('http://forge.test/Player.html');await dm.waitForTimeout(1500);
for(const p of [tv,pl])await p.evaluate(()=>{try{SND.on=false}catch(e){}});
try{await pl.fill('#pName','Aria')}catch(e){}await dm.waitForTimeout(1500);
const r={};
// Items: one owned by Aria with a curse, one finished-time item
r.setup=await dm.evaluate(()=>{SND.on=false;var a=armory();var base=a[0]||null;
  var mk=(n,t,o)=>Object.assign({},base||{},{name:n+', a test blade',date:String(Date.now()+Math.random()),tier:t,owner:o});
  var c=mk('Grimfang','Rare','Aria');c.curse={n:'Bloodthirst',e:'It hungers.',lift:'Pray'};var f=mk('Dawnspark','Rare','Aria');
  a.push(c,f);localStorage.setItem(AK,JSON.stringify(a));return {n:armory().length,hasBase:!!base}});
// 6. finishing times
r.fin=await dm.evaluate(()=>{finCfg().on=true;var a=armory(),x=a[a.length-1];x.ready=eday()+3;localStorage.setItem(AK,JSON.stringify(a));
  var w=itemPayload(armory()[a.length-1]).wip;openFinish();var open=!!document.body.innerHTML.match(/In the works/);calAdv(3,'test');return {wip:w,open,left:finLeft(armory()[a.length-1])}});
// 7. curses
r.curse=await dm.evaluate(()=>{for(var i=0;i<4;i++)curseTick();var a=armory(),x=a[a.length-2];return {lv:x.curse.lv,txt:(itemPayload(x).curse||[])[0]}});
// 1. combat
r.combat=await dm.evaluate(()=>{ENC.init=[{n:'Aria',v:15},{n:'Goblin',v:12,npc:1}];ENC.turn=0;cbHp(1,-1);cbCond(0,'Prone');render();
  return {hp:ENC.init[1].hp+'/'+ENC.init[1].mx,st:cbStatus(ENC.init[1]),cd:ENC.init[0].cd,ui:!!document.body.innerHTML.match(/Combat details/),items:cbItems('Aria').length}});
await dm.waitForTimeout(1500);
r.plInit=await pl.evaluate(()=>{var e=document.getElementById('pInit');return e?e.textContent.slice(0,200):null});
// 5. stash item
r.stash=await dm.evaluate(()=>{var a=armory(),i=a.length-2;gotStash({sku:'item',nat:1,label:a[i].date,who:'Aria'});var x=armory()[i];var s1=!!x.stash&&!x.owner;
  var it=stashSummary().it.length;gotStash({sku:'item',nat:2,label:a[i].date,who:'Aria'});x=armory()[i];return {deposited:s1,listed:it,back:!x.stash&&x.owner}});
// 3. music
r.music=await dm.evaluate(()=>{fmusSet(true);fmusSet(false);openSound();return !!document.body.innerHTML.match(/grandforge|fmusSet/)});
// 4. TV dice
r.dice=await tv.evaluate(()=>{tvDice({ro:['nat20','stage1:20:27:0:Aria']});tvDice({ro:['great','stage2:17:22:0:Aria']});var o=document.getElementById('tvDice');return o?o.style.display+' '+o.textContent.slice(0,40):null});
await tv.waitForTimeout(1800);r.dice2=await tv.evaluate(()=>document.getElementById('tvDice').textContent);
console.log(JSON.stringify(r,null,1));console.log('errs',errs.filter(e=>!/peerjs/.test(e)));await b.close()})();
