const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const mk=async n=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName',n);return p};
const a=await mk('Aria'),c=await mk('Bram');await dm.waitForTimeout(900);
// bench 1 for Aria, bench 2 for Bram (current)
await dm.evaluate(()=>{SND.on=false;RM=true;S.owner='Aria';pick(3);confirmMaterial();benchNew('Bram');S.owner='Bram';pick(5);confirmMaterial();render();netPush(true)});await a.waitForTimeout(900);
const ar=await a.evaluate(()=>{const t=document.getElementById('pAnvil').textContent;return{locked:/working on Bram/.test(t),seesOwn:/Your forging/.test(t),hidesChoices:!/Choices at this step/.test(t)}});
const br=await c.evaluate(()=>{const t=document.getElementById('pAnvil').textContent;return{full:!/working on/.test(t)&&/Step/.test(t)}});
// Aria tries to act on Bram's forging: refused
const refused=await dm.evaluate(()=>{const fp0=S.fp,c0=(S.hired||[]).length;dmGotRoll({kind:'hire',who:'Aria',sku:'pip'});dmGotRoll({kind:'use',who:'Aria',sku:'hardcoal'});return{hired:(S.hired||[]).length===c0,fp:S.fp===fp0}});
// Bram can
const ok=await dm.evaluate(()=>{const w=walletOf('Bram');w.coin=20;w.inv={hardcoal:1};saveRen();const fp0=S.fp;dmGotRoll({kind:'use',who:'Bram',sku:'hardcoal'});return{fp:S.fp-fp0}});
// unlocked bench: anyone
const un=await dm.evaluate(()=>{benchLock(false);const w=walletOf('Aria');w.inv={hardcoal:1};saveRen();const fp0=S.fp;dmGotRoll({kind:'use',who:'Aria',sku:'hardcoal'});return{fp:S.fp-fp0}});
console.log(JSON.stringify({aria:ar,bram:br,ariaRefused:refused,bramAllowed:ok,unlockedAllowsAria:un}));console.log('errs',errs);await b.close()})();
