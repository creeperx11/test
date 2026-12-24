const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await dm.waitForTimeout(1500);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false});
const toMethod=`let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else{S.si++}render()}const st=cur();S.picks[st.id]=0;`;
// mood + weather + second chance
r.sc=await dm.evaluate(new Function(`S=fresh('weapon');REN.shards=2;cal().w='storm';${toMethod}const mood=moodCol();strike(1);const sh0=REN.shards;const shown=!!document.getElementById('scB');const oc1=S.res[st.id].outcome;secondChance();const undone=!S.res[st.id];return[mood.length>3,document.body.classList.contains('moodon'),S.wxDone,S.nextMod,oc1,shown,undone,sh0-REN.shards,S.scUsed]`));
// masterstroke
r.ms=await dm.evaluate(new Function(`S=fresh('weapon');${toMethod}let n=0;for(let k=0;k<6&&!S.mstroke;k++){const s=cur();if(s.kind!=='method'){S.si++;render();continue}S.picks[s.id]=0;strike(20);n++;if(!S.mstroke)next()}return[S.streak,S.mstroke]`));
// rival + mood on TV, name vote from phone
await dm.evaluate(()=>{S=fresh('weapon');setRival(RIVALS[0].id);let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}render();netPush(true)});await W(1800);
r.tvRace=await tv.evaluate(()=>{plRender();const b=document.getElementById('rvB');return[!!b&&b.textContent.slice(0,40),document.body.classList.contains('moodon')]});
await dm.evaluate(()=>{S=fresh('weapon');let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}nvStart();closeO('ebO')});await W(1800);
r.phoneVote=await pa.evaluate(()=>{plRender();const c=document.getElementById('nvC');if(!c)return'no card';c.querySelectorAll('button')[1].click();return'voted'});await W(1800);
r.nv=await dm.evaluate(()=>{const o=NV.opts[1];const c=nvCount();nvEnd();const x=armFind(armory(),String(S.done.date));return[c[1],S.done.name===o,x&&x.name===o]});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
