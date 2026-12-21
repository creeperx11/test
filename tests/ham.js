const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);await ctx.addInitScript(()=>{window.FORGE_MG_FIXED=true});
const dm=await ctx.newPage(),pl=await ctx.newPage();for(const p of [dm,pl])p.on('pageerror',e=>errs.push(e.message));
await dm.goto('http://forge.test/');await pl.goto('http://forge.test/#player');await pl.waitForURL('**/Player.html');
for(const p of [dm,pl])await p.evaluate(()=>{SND.on=false});
await pl.fill('#pName','Aria');await dm.waitForTimeout(300);
await dm.evaluate(()=>{pick(4);confirmMaterial();pick(1)});await dm.waitForTimeout(200);
console.log('DM hint:',await dm.evaluate(()=>document.getElementById('act').innerText.includes("players' hands")));
await dm.screenshot({path:D+'h1.png'});
await dm.evaluate(()=>askRoll('check'));await pl.waitForTimeout(300);
await pl.screenshot({path:D+'h2.png'});
await pl.click('button:has-text("Play Hammer Rhythm")');
// hit as the spark crosses the band: aim using the game's own state
for(let i=0;i<5;i++){await pl.waitForFunction(()=>{const z=document.querySelector('#mgA .rz2'),m=document.querySelector('#mgA .rm');if(!z||!m)return false;const a=z.getBoundingClientRect(),b=m.getBoundingClientRect(),c=b.left+b.width/2;return c>a.left&&c<a.right},null,{timeout:8000,polling:5});await pl.keyboard.press('Space')}
await pl.waitForTimeout(1900);
await pl.screenshot({path:D+'h3.png'});
await pl.fill('#cMod','3');await pl.click('button:has-text("Roll the d20")');
await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000});
console.log('DM applied:',JSON.stringify(await dm.evaluate(()=>{const r=S.res[cur().id];return{oc:r.outcome,nat:r.nat,mod:r.mod,rb:r.rb,total:r.total}})));
console.log('feed:',await dm.evaluate(()=>{const r=NET.feed[0];return r.label+' | '+r.hits.join(',')+' rb '+r.rb}));
await dm.screenshot({path:D+'h4.png'});
console.log('errs',errs);await b.close()})();
