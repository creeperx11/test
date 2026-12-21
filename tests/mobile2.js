const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium,devices}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({...devices['iPhone 13'],reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);await ctx.addInitScript(()=>{window.FORGE_MG_FIXED=true});
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false});
const pl=await ctx.newPage();pl.on('pageerror',e=>errs.push('pl '+e.message));await pl.goto('http://forge.test/?guest#player');await pl.waitForURL('**/Player.html');await pl.evaluate(()=>{SND.on=false});
await pl.fill('#pName','Aria');await dm.waitForTimeout(400);
console.log('small targets:',await pl.evaluate(()=>[...document.querySelectorAll('button,input,select')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.height<38||r.width<38)}).map(e=>(e.textContent||e.id).trim().slice(0,14)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)).join(' | ')||'none'));
await pl.evaluate(()=>document.querySelector('.pcard h3').scrollIntoView());await pl.evaluate(()=>window.scrollBy(0,-20));
await pl.screenshot({path:D+'m2_tray.png'});
// a called check with a helper, on the phone
await dm.evaluate(()=>{S.xrCount=2;pick(4);confirmMaterial();S.picks[cur().id]=0;S.hired=['brannoc'];S.help={sid:cur().id,id:'brannoc',plus:0};askRoll('check')});
await pl.waitForSelector('button:has-text("Skip it and roll")',{timeout:8000});await pl.evaluate(()=>window.scrollTo(0,0));await pl.screenshot({path:D+'m2_call.png'});
await pl.click('button:has-text("Play Hammer Rhythm")');for(let i=0;i<5;i++){await pl.waitForFunction(()=>{const z=document.querySelector('#mgA .rz'),m=document.querySelector('#mgA .rm');if(!z||!m)return false;const a=z.getBoundingClientRect(),c=m.getBoundingClientRect();const x=c.left+c.width/2;return x>a.left&&x<a.right},null,{polling:'raf',timeout:20000});await pl.tap('#mgA .rbar')}
await pl.waitForTimeout(1900);await pl.tap('button:has-text("Roll the d20")');await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000});
console.log('check from phone:',await dm.evaluate(()=>{const r=S.res[cur().id];return JSON.stringify({oc:r.outcome,nat:r.nat,rb:r.rb})}),'| player rolled',await pl.evaluate(()=>PL.last.mode+' '+JSON.stringify(PL.last.res)));
// a crossroads vote on the phone
await dm.evaluate(()=>{Math._r=Math.random;Math.random=()=>0.1;S.xrCount=0;next();Math.random=Math._r;voteCrossroads()});await pl.waitForSelector('#pCall .callrow button',{timeout:8000});await pl.evaluate(()=>window.scrollTo(0,0));await pl.screenshot({path:D+'m2_vote.png'});
// the DM forge on the phone
await dm.evaluate(()=>{XR=null;closeO('xrO');S=fresh('weapon');render()});await dm.screenshot({path:D+'m2_dm.png'});
console.log('dm widths',JSON.stringify(await dm.evaluate(()=>({vw:innerWidth,sw:document.documentElement.scrollWidth,nav:Math.round(document.querySelector('nav').getBoundingClientRect().height)}))));
await dm.evaluate(()=>{pick(4);confirmMaterial();S.picks[cur().id]=0;render();document.getElementById('act').scrollIntoView()});await dm.screenshot({path:D+'m2_dm2.png'});
console.log('errs',errs);await b.close()})();
