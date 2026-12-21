const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push(e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false});
const pl=await ctx.newPage();pl.on('pageerror',e=>errs.push(e.message));await pl.goto('http://forge.test/?guest#player');await pl.waitForURL('**/Player.html');await pl.evaluate(()=>{SND.on=false});await pl.fill('#pName','Aria');await dm.waitForTimeout(400);
// find a technique with two essences
await dm.evaluate(()=>{S.xrCount=2;pick(0);confirmMaterial();S.picks[cur().id]=0;strike(15);next();applyEvent(5);next();const st=cur();const i=st.rows.findIndex(r=>r.ess.length>1);S.picks[st.id]=i;render();askRoll('check')});
console.log('technique:',await dm.evaluate(()=>{const st=cur(),r=st.rows[S.picks[st.id]];return st.name+' / '+r.name+' '+r.ess.join('+')}));
await pl.waitForSelector('button:has-text("Skip it and roll")');const e2=await dm.evaluate(()=>{const st=cur();return st.rows[S.picks[st.id]].ess[1]});
await pl.click('#pCall .seg >> nth=1 >> button >> nth=2');await pl.click('#pCall .seg >> nth=0 >> button >> nth=0');
await pl.screenshot({path:D+'ch2.png'});await pl.click('button:has-text("Skip it and roll")');await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000});
console.log('applied:',await dm.evaluate(()=>{const r=S.res[cur().id];return JSON.stringify({ap:r.ap,ch:r.ch,oc:r.outcome})}),'(expected channel',e2+')');
console.log('errs',errs);await b.close()})();
