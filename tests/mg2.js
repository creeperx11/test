const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);await ctx.addInitScript(()=>{window.FORGE_MG_FIXED=true});
const dm=await ctx.newPage(),pl=await ctx.newPage();for(const p of [dm,pl])p.on('pageerror',e=>errs.push(e.message));
await dm.goto('http://forge.test/');await pl.goto('http://forge.test/#player');await pl.waitForURL('**/Player.html');for(const p of [dm,pl])await p.evaluate(()=>{SND.on=false});
await pl.fill('#pName','Aria');await dm.waitForTimeout(300);
await dm.evaluate(()=>{S=fresh('armor');S.xrCount=2;render();pick(3);confirmMaterial();S.picks[cur().id]=0;strike(15);next();applyEvent(5);next();pick(2);askRoll('check')});
await pl.waitForTimeout(400);console.log('stage:',await dm.evaluate(()=>cur().name),'| player sees:',await pl.evaluate(()=>document.getElementById('pCall').innerText.split('\n').slice(0,3).join(' / ')));
await pl.click('button:has-text("Play Rivets")');await pl.waitForTimeout(200);await pl.screenshot({path:D+'m2.png'});
await pl.waitForSelector('.riv');await pl.waitForTimeout(500);const n=await pl.evaluate(()=>document.querySelectorAll('.riv').length);for(let i=0;i<n;i++){const c=await pl.evaluate(i=>{const r=document.querySelector('.riv[data-i="'+i+'"]').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},i);await pl.mouse.click(c[0],c[1])}
await pl.waitForTimeout(1500);await pl.click('button:has-text("Roll the d20")');await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000});
console.log('DM applied:',JSON.stringify(await dm.evaluate(()=>{const r=S.res[cur().id];return{oc:r.outcome,rb:r.rb}})),'| log:',await dm.evaluate(()=>document.getElementById('log').firstChild.nextSibling.textContent.slice(0,90)));
console.log('errs',errs);await b.close()})();
