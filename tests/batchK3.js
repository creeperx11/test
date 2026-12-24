const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:820}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);await pa.fill('#pName','Aria');await dm.waitForTimeout(1800);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
const full=`{S=fresh('weapon');S.owner='Aria';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}try{saveArmory()}catch(e){}const a=armory();a[0].owner='Aria';armSave(a);}`;
// director
r.dir=await dm.evaluate(()=>{dqAdd('ann','The bells toll!');dqAdd('mkt');REN.dirBar=1;renderDirBar();const bar=!!document.getElementById('dirBar');const id=dq()[0].id;dqFire(id);return[bar,dq().length,!!REN.ann]});await W(1800);
r.annTv=await tv.evaluate(()=>{plRender();const o=document.getElementById('annO');return o?o.textContent:'none'});
await dm.evaluate(()=>{try{closeO('ebO')}catch(e){}});
// shop
r.shop=await dm.evaluate(()=>{shopGen();closeO('ebO');walletOf('Aria').coin=500;return shops()[cityId()||'_'].inv.length});await W(1800);
r.shopPh=await pa.evaluate(()=>{const h=mmHtml();if(!/Haggle/.test(h))return'no shop';const m=h.match(/sbBuy\('([^']+)',1\)/);sbBuy(m[1],1);return m[1]});await W(1800);
r.shopBuy=await dm.evaluate(id=>[walletOf('Aria').coin<500,(ptroOf('Aria')||{})[id]||0],r.shopPh);
// surge
await dm.evaluate(new Function(full));
r.surge=await dm.evaluate(()=>{const Q=surgeMake();surgeApply();return[!!Q,!!REN.surgeNow]});await W(1800);
r.surgeTv=await tv.evaluate(()=>{plRender();const o=document.getElementById('srgO');return o?o.textContent.slice(0,20):'none'});
// cards and wiki
r.cards=await dm.evaluate(()=>{const h=tcardsHtml('weapon');return[(h.match(/class="c"/g)||[]).length,/DC \d+/.test(h)]});
r.wiki=await dm.evaluate(()=>{const h=wikiHtml();return[/The smiths/.test(h),/Aria/.test(h),h.length>800]});
// pacing
r.pace=await dm.evaluate(()=>{S=fresh('weapon');S.t0=Date.now()-40*60000;REN.paceT=600;paceTick();const b=!!document.getElementById('paceB');REN.paceT=0;return[b,pace().length>0]});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
