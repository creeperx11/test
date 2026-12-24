const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),pb=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,pb,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);for(const p of [pa,pb])await p.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await pb.fill('#pName','Bran');await dm.waitForTimeout(1800);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false});
const forge=`S=fresh('weapon');S.tier=9;S.owner='Aria';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(19);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(20)}try{saveArmory()}catch(e){}`;
await dm.evaluate(new Function(forge));const a0=await dm.evaluate(()=>{const a=armory();a[0].owner='Aria';armSave(a);itemsPush();return a.length});
// owner's mark
r.mark=await pa.evaluate(()=>{OMSEL.g='🐉';OMSEL.c='#ff0000';omSend();return 1});await W(1800);
r.markDm=await dm.evaluate(()=>{netPush(true);return omarks().aria&&omarks().aria.g});await W(1800);
r.markArt=await pa.evaluate(()=>{const id=Object.keys(MYI)[0];return id?/#ff0000/.test(itArt(MYI[id],'100px')):'no item'});
// mythic moment
r.mm=await dm.evaluate(()=>{const a=JSON.parse(localStorage.getItem(AK));a[0].xp=60;localStorage.setItem(AK,JSON.stringify(a));armory();return 1});await W(400);
r.mmDm=await dm.evaluate(()=>[mmomList().length,!!REN.mmNow,armory()[0].mmom]);await W(1800);
r.mmTv=await tv.evaluate(()=>{plRender();const O=document.getElementById('mmnO');return O?O.textContent.slice(0,40):'none'});
await dm.evaluate(()=>{REN.mmNow=null;netPush(true)});
// ghost
r.ghost=await dm.evaluate(()=>{const k=cityId()||'_';lspots()[k]={smith:'Aria',item:'Test Blade',f:'weapon',at:Date.now()};const L=lspots()[k];window.__rndOk=1;let met=0,i=0;for(;i<40&&!met;i++){S=fresh('weapon');S.owner='Bran';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}S.picks[cur().id]=0;strike(12);if(S.ghost)met=1}window.__rndOk=0;const fp=S.fp;ghostDuel(20);return[!!L,met,S.ghost&&S.ghost.st,S.fp>=fp]});
await dm.evaluate(()=>{try{closeO('ebO')}catch(e){}});
// disaster
await dm.evaluate(()=>{S=fresh('weapon');let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}disStart(0)});await W(1800);
r.disPh=await pa.evaluate(()=>{plRender();const c=document.getElementById('disC');if(!c)return'none';const bt=c.querySelector('button');if(!bt)return'no button';bt.click();return'rolled'});
await pb.evaluate(()=>{plRender();const c=document.getElementById('disC');const bt=c&&c.querySelector('button');if(bt)bt.click()});await W(1800);
r.disTv=await tv.evaluate(()=>{plRender();const c=document.getElementById('disC');return c?c.textContent.slice(0,30):'gone'});
r.dis=await dm.evaluate(()=>{const n=DISN?Object.keys(DISN.tries).length:'ended';if(DISN)disEnd();return[n,DISN]});
// draft
await dm.evaluate(()=>{draftStart();closeO('ebO')});await W(1800);
const turn=await dm.evaluate(()=>DRAFT.order[0]);const P1=turn==='Aria'?pa:pb;
r.draftPh=await P1.evaluate(()=>{plRender();const c=document.getElementById('dftC');const bt=c&&c.querySelector('button');if(!bt)return'no pick';bt.click();return'picked'});await W(1800);
r.draft=await dm.evaluate(t=>[DRAFT&&DRAFT.i,(DRAFT&&DRAFT.picks[t.toLowerCase()]||[]).length,DRAFT&&DRAFT.order[1]],turn);
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
