const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const posts=[];await ctx.route('https://discord.com/**',r=>{const q=r.request();posts.push({url:q.url(),len:(q.postDataBuffer()||Buffer.alloc(0)).length,body:(q.postDataBuffer()||Buffer.alloc(0)).toString('latin1')});r.fulfill({status:200,body:'{"id":"1"}',contentType:'application/json',headers:{'access-control-allow-origin':'*'}})});
const errs=[];const dm=await ctx.newPage(),pl=await ctx.newPage();
for(const p of [dm,pl])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pl.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);
await pl.evaluate(()=>{try{SND.on=false}catch(e){}});try{await pl.fill('#pName','Aria')}catch(e){}await dm.waitForTimeout(1500);
const r={};
r.setup=await dm.evaluate(()=>{SND.on=false;var a=armory();var mk=(n,t,o)=>({name:n+', a test blade',date:String(Date.now()+Math.floor(Math.random()*1e6)),tier:t,owner:o,forge:'weapon',wt:'Longsword',mt:'Steel',c:{flame:3,storm:2},dom:'flame',sent:1});
  a.push(mk('Grimfang','Rare','Aria'),mk('Dawnspark','Uncommon','Bram'));localStorage.setItem(AK,JSON.stringify(a));return armory().length});
// 8 rivals
r.rivals=await dm.evaluate(()=>{REN.rivals={corvin:{w:3,l:1}};openRivalSmiths();return {g:rivGrudge('corvin'),ui:/Grudge \+2/.test(document.body.innerHTML)}});
// 10 voice
r.voice=await dm.evaluate(()=>{var said=[];window.speechSynthesis.speak=u=>said.push([u.text,u.pitch,u.rate]);armSpeak(0);return said});
// armory buttons
r.armBtns=await dm.evaluate(()=>{try{openArmory()}catch(e){}var a=armory();for(var i=0;i<a.length;i++){var e=document.getElementById('arm'+i);if(e){e.style.display='none';armView(i)}}return document.querySelectorAll('.bbx').length});
// 11 booklet
r.booklet=await dm.evaluate(()=>{var h=bookletHtml(armory());return {pages:(h.match(/class="pg"/g)||[]).length,svg:(h.match(/<svg/g)||[]).length}});
const bk=await b.newPage();await bk.setContent(await dm.evaluate(()=>bookletHtml(armory())));await bk.screenshot({path:'/tmp/claude-0/s/580385769955/scratchpad/booklet.png',fullPage:false});await bk.close();
r.bookUi=await dm.evaluate(()=>{openBooklet();return !!document.getElementById('bkWho')});
// 12/13 discord
await dm.evaluate(()=>{dcSet('url','https://discord.com/api/webhooks/123/abc-DEF');});
r.dcItem=await dm.evaluate(()=>dcItem(0).then(()=>'ok',e=>e.message));
r.dcSess=await dm.evaluate(()=>new Promise(res=>{dcSession();setTimeout(()=>res('done'),800)}));
r.bad=await dm.evaluate(()=>{dcSet('url','https://evil.example/api/webhooks/1/x');return dcSend({content:'x'}).then(()=>'sent',e=>e.message)});
r.posts=posts.map(p=>({u:p.url.replace(/webhooks\/.*/,'webhooks/…'),len:p.len,png:/image\/png/.test(p.body),txt:/session-log\.txt/.test(p.body),embed:/attachment:\/\/item\.png/.test(p.body)}));
// 14 wishes
r.wish=await dm.evaluate(()=>{gotWish({who:'Aria',sku:'weapon',e:'flame',label:'a flame longsword'});var w=wishes()[wishes().length-1];wishPlan(w.id);openWishes();var planned=/📌 Planned/.test(document.getElementById('wishB').innerHTML);return {st:w.st,planned}});
await dm.waitForTimeout(1500);
r.plWish=await pl.evaluate(()=>JSON.stringify(WAL.wish));
// fulfilment through armRecord wrapper: simulate
r.fulfil=await dm.evaluate(()=>{var n0=wishes().length;S.forge='weapon';var W=wishes(),k=W.findIndex(w=>w.who==='Aria');return {before:n0,found:k>=0}});
// 9 rep map (full edition only)
r.rep=await dm.evaluate(()=>{if(typeof REP_COL==='undefined')return 'core';try{REN.crep={};var c0=CITIES.find(function(){return true});REN.crep[c0[0]]=16;MAPX.lay=MAPX.lay||{};MAPX.lay.rep=1;openCity();return {ring:/rep<\/text>/.test(document.body.innerHTML),ctl:/⭐ Reputation/.test(document.body.innerHTML)}}catch(e){return e.message}});
// player voice toggle + speak button
r.plVoice=await pl.evaluate(()=>({fn:typeof SITE.speak,on:SITE.voiceOn()}));
console.log(JSON.stringify(r,null,1));console.log('errs',errs.filter(e=>!/peerjs/.test(e)));await b.close()})();
