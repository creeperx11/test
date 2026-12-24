const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:820}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);await pa.fill('#pName','Aria');await dm.waitForTimeout(1800);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
const full=`{S=fresh('weapon');S.owner='Aria';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(20);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}try{saveArmory()}catch(e){}const a=armory();a[0].owner='Aria';armSave(a);}`;
// amb + forge cam
await dm.evaluate(()=>{REN.amb=1;REN.fcam=1;saveRen();S=fresh('weapon');netPush(true)});await W(1500);
r.tvAmb=await tv.evaluate(()=>{plRender();return[!!document.getElementById('ambB'),!!document.getElementById('fcamC')]});
const n0=await dm.evaluate(()=>FCAM.n);
await dm.evaluate(new Function(full));await W(1500);
r.cam=await dm.evaluate(n0=>FCAM.n>n0,n0);r.tvCam=await tv.evaluate(()=>{plRender();return FCV.n>0});
// ticker
r.tick=await tv.evaluate(()=>{plRender();const t=document.getElementById('tickI');return t?t.textContent.length>5:false});
// finale
await dm.evaluate(()=>{REN.finT=0;finStart();netPush(true)});await W(1500);
r.finPh=await pa.evaluate(()=>{plRender();const f=document.getElementById('finC');if(!f)return'none';const bt=f.querySelector('button');if(bt)bt.click();return f.textContent.slice(0,30)});await W(1800);
r.fin=await dm.evaluate(()=>{const v=Object.keys(FIN.votes).length;finNext();return[v,FIN.st,FIN.res.length]});
r.finTv=await tv.evaluate(()=>{plRender();const f=document.getElementById('finC');return f?/🏆/.test(f.textContent):false});
await dm.evaluate(()=>finEnd());
// festival
r.fest=await dm.evaluate(()=>{festStart();festGuest('Aria');const b=fskNow;return[!!REN.fest,!!REN.festNext.aria||!!REN.festNext[pkey('Aria')]]});
r.festWin=await dm.evaluate(()=>{REN.fest.d=0;festContest();return!!REN.fest.won});
// caravan
r.cv=await dm.evaluate(()=>{closeO('ebO');walletOf('Aria').coin=300;cvNew('the River Port');return cvs()[0].id});await W(1500);
r.cvPh=await pa.evaluate(()=>!!document.getElementById('k4N')&&/caravan/.test(document.getElementById('k4N').textContent));
await pa.evaluate(id=>{window.prompt=()=> '80';cvGive(id)},r.cv);await W(1800);
r.cvRet=await dm.evaluate(()=>{const C=cvs()[0];const f=Object.keys(C.fund).length;cvSend(C.id);for(let i=0;i<6;i++)mmNewDay();return[f,C.tot,!!C.st]});
// heist
r.heist=await dm.evaluate(()=>{heistNew();for(let i=0;i<3;i++)GRPF.heist(true);return heist().done});
// lost forges
r.lost=await dm.evaluate(()=>{const before=hb().m.length;lfDiscover(LFORGE[0][0]);return[hb().m.length===before+1,!!lfs()[LFORGE[0][0]],LFORGE.length]});
await dm.evaluate(()=>{try{closeO('ebO')}catch(e){}});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
