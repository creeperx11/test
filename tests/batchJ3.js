const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await dm.waitForTimeout(1800);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
// skill tree
r.pts=await dm.evaluate(()=>{const w=walletOf('Aria');w.ren=700;netPush(true);return stPts('Aria')});await W(1800);
r.learn=await pa.evaluate(()=>{PL.tab='ren';const h=renHtml();if(!/Skill tree/.test(h))return'no tree';stLearn('h1');return'sent'});await W(1800);
r.tree=await dm.evaluate(()=>{const a=stOwn('Aria');const bad=stBuy('Aria','h3');S=fresh('weapon');S.owner='Aria';return[a,bad,stPts('Aria'),fskNow()]});
r.f4=await dm.evaluate(()=>{stBuy('Aria','f1');stBuy('Aria','f2');S=fresh('weapon');S.owner='Aria';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}S.picks[cur().id]=0;const fp=S.fp;strike(12);return[S.trI,stOwn('Aria'),/Bright Core/.test(document.getElementById('log').textContent)]});
// gazette
r.gz=await dm.evaluate(()=>{const I=gzIssue();gzPublish();return[I.h.length>0,REN.gzNo]});await W(1800);
r.gzTv=await tv.evaluate(()=>{plRender();const o=document.getElementById('gzO');return o?o.textContent.slice(0,40):'none'});
r.gzPh=await pa.evaluate(()=>/Anvil Gazette/.test(renHtml()));
// rival party
r.rival=await dm.evaluate(()=>{const R=rpty();for(let i=0;i<8;i++)mmNewDay(true);const n=R.news.length;S=fresh('weapon');S.owner='Aria';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}try{saveArmory()}catch(e){}const a=armory();a[0].owner='Aria';armSave(a);rpChallenge();return[R.n,n>0,R.won+R.lost]});
// night market
await dm.evaluate(()=>{try{closeO('ebO')}catch(e){}REN.nmOn=Date.now();saveRen();netPush(true)});await W(1800);
r.nmPh=await pa.evaluate(()=>{window.confirm=()=>true;plRender();const c=document.getElementById('nmC');if(!c)return'none';c.querySelector('details').open=true;const bt=[...c.querySelectorAll('button')].find(b=>/Strike/.test(b.textContent));bt.click();return'took'});await W(1800);
r.nm=await dm.evaluate(()=>[Object.keys(REN.nmCurse||{}),Object.keys(REN.nmUsed||{}).length]);
r.ledger=await dm.evaluate(()=>{const w=walletOf('Aria');const c0=w.coin;nmDeal('Aria','ledger');const c1=w.coin;doRest('long');return[c1-c0,w.coin,(REN.debts||[]).length]});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
