const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),tv=await ctx.newPage(),pl=await ctx.newPage();
for(const p of [dm,tv,pl])p.on('pageerror',e=>errs.push(e.message));
await dm.goto('http://forge.test/');await dm.waitForTimeout(800);
const link=await dm.evaluate(()=>{SND.on=false;return location.href});
await tv.goto('http://forge.test/#tv');await tv.waitForTimeout(800);console.log('tv page',tv.url(),await tv.evaluate(()=>document.body.classList.contains('tv')));await pl.goto('http://forge.test/Player.html');
await dm.waitForTimeout(1500);
for(const p of [tv,pl])await p.evaluate(()=>{try{SND.on=false}catch(e){}});
try{await pl.fill('#pName','Aria')}catch(e){}try{await tv.fill('#pName','TV')}catch(e){}
await dm.waitForTimeout(1500);
const r=await dm.evaluate(()=>({players:players().map(p=>p.presence.name||'(no name)'),peers:NET.peers.map(p=>[p.presence&&p.presence.role,p.presence&&p.presence.name,p.presence&&p.presence.tv])}));
console.log(JSON.stringify(r));console.log('errs',errs.filter(e=>!/peerjs/.test(e)));await b.close()})();
