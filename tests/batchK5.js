const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:820}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage();for(const p of [dm,pa])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await pa.setViewportSize({width:400,height:900});
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);await pa.fill('#pName','Aria');await dm.waitForTimeout(1800);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
r.shape=await dm.evaluate(()=>[STREE.length,STREE.every(B=>B[2].length===10),new Set(STREE.flatMap(B=>B[2].map(n=>n[0]))).size]);
// refund: a removed trade skill no longer counts or costs
r.refund=await dm.evaluate(()=>{const w=walletOf('Aria');w.ren=3000;REN.stree={aria:['t1','t2','h1']};saveRen();return[stOwn('Aria').join(','),stHas('Aria','t1')]});
// phone: learn by tapping a star
await dm.evaluate(()=>netPush(true));await W(1500);
r.sky=await pa.evaluate(()=>{PL.tab='ren';plRender();const s=document.querySelectorAll('.stS').length;stPick(0,1);const d=document.getElementById('stDet');const b=d&&d.querySelector('button');if(b)b.click();return[s,!!b]});await W(1800);
r.learned=await dm.evaluate(()=>stHas('Aria','h2'));
await dm.evaluate(()=>{REN.stree.aria=['h1','h2','h3','l1','l9','l10','f1','f2','a1','a3','w1','w2','c1','c2'];saveRen();netPush(true)});await W(1800);
await pa.evaluate(()=>{ptab('ren');plRender();stPick(4,2);const e=document.querySelector('.stS');if(e)e.scrollIntoView()});await W(400);
const vis=await pa.evaluate(()=>{const v=document.querySelector('svg[viewBox="0 0 100 100"]');if(!v)return'none';const D=v.closest('details');if(D)D.open=true;let e=v;while(e&&e!==document.body){if(getComputedStyle(e).display==='none')return'hidden by '+(e.id||e.className||e.tagName);e=e.parentElement}v.closest('details').scrollIntoView();return'ok'});r.vis=vis;
if(vis==='ok'){const h=await pa.$('svg[viewBox="0 0 100 100"]');const d=await h.evaluateHandle(e=>e.closest('details'));await d.asElement().screenshot({path:'/tmp/claude-0/s/580385769955/scratchpad/sky.png'})}
// effects
r.fx=await dm.evaluate(()=>{REN.stree.aria=['h1','h2','h3','h9'];S=fresh('weapon');S.owner='Aria';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}S.picks[cur().id]=0;const first=fskNow();REN.stree.aria=['h1','h2','h3'];const without=fskNow();REN.stree.aria=['w1','w2','w3','w9','w4','w5','w6','w7','w10'];S.inst=9;const ls=fskNow();S.inst=0;const ls0=fskNow();return[first-without,ls-ls0]});
r.awk=await dm.evaluate(()=>{REN.stree.aria=['f1','f2','f3','f9','f4','f5','f7','f6','f10'];S.inst=0;const a=awakenPreview().base;REN.stree.aria=['f1','f2','f3','f9','f4','f5','f7','f6'];const b2=awakenPreview().base;return a-b2});
r.reroll=await dm.evaluate(()=>{REN.stree.aria=['l1','l9','l10','l3','l5','l11','l7','l12','l6','l13'];S=fresh('weapon');S.owner='Aria';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}S.picks[cur().id]=0;strike(2);return!!S.l13});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
