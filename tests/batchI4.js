const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800},acceptDownloads:true});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await dm.waitForTimeout(1500);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false});
const forge=`S=fresh('weapon');S.owner='Aria';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(18);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(18)}try{saveArmory()}catch(e){}`;
// smith roster
r.smith=await dm.evaluate(()=>{stash().coin=100;const id=NPCS[0].id,rv=RIVALS[0].id;openSmiths();const t=document.getElementById('ebO').textContent;smGift(id);smGift(id);smGift(id);smGift(rv);return[/Smith roster|Smiths for hire/.test(t),trustOf(id)>=3||smFriend(id),rfr()[rv],stash().coin]});
// guild + season pass + guild war
r.season=await dm.evaluate(new Function(`gJoin('Aria',GUILDS[0][0]);closeO('ebO');${forge}const P=spass(),k='aria';return[P.xp[k]>0,REN.gw.pts[GUILDS[0][0]]>0,spLv(P.xp[k])]`));
r.levels=await dm.evaluate(()=>{const w0=walletOf('Aria').coin;spPassAdd('Aria',600);return[spLv(spass().xp.aria),walletOf('Aria').coin-w0>0,(REN.titles||{}).aria]});
r.gwFlip=await dm.evaluate(()=>{REN.gw.m='2000-01';const G=gw();return[G.fav===GUILDS[0][0],G.hist.length]});
r.gwBonus=await dm.evaluate(new Function(`S=fresh('weapon');S.owner='Aria';let g=0;while(cur().kind!=='awaken'&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(12);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else break}return awakenPreview().gwf`));
await dm.evaluate(()=>netPush(true));await W(1800);
r.phoneCards=await pa.evaluate(()=>{const h=renHtml();return[/Season pass/.test(h),/Guild war/.test(h)]});
// player material
r.pmatUI=await pa.evaluate(()=>{PL.tab='items';plRender();const h=itemsHtml();if(!/Design a material/.test(h))return'no form';document.body.insertAdjacentHTML('beforeend',pmHtml());document.getElementById('pmN').value='Stormglass Ingot';document.getElementById('pmD').value='Found where lightning strikes sand';PMF.a='storm';PMF.f='weapon';pmSend();return'sent'});await W(1800);
r.pmat=await dm.evaluate(()=>{const L=apprList().filter(x=>x.k==='pmat');if(!L.length)return'none';apprDo(L[0].id,true);const ok=DATA.weapon.stages.some(st=>(st.rows||[]).some(x=>x.name==='Stormglass Ingot'));return[L[0].d.slice(0,40),ok,pmats().length]});
// encounter loot
r.loot=await dm.evaluate(()=>{const c0=stash().coin;ELM=MONSTERS.find(m=>m[3]>=5)[0];elRoll();const t=document.getElementById('ebO').textContent;closeO('ebO');return[stash().coin>c0,/gp/.test(t)]});
// timeline
r.tl=await dm.evaluate(()=>{openCampTl();const n=document.querySelectorAll('#tlBody > div').length;closeO('ebO');return n});
// retirement ceremony
r.retire=await dm.evaluate(()=>{const a=armory(),n=a.length;armRetire(0);return[armory().length===n-1,!!REN.cer,REN.cer&&REN.cer.t.length>20]});await W(1800);
r.cerTv=await tv.evaluate(()=>{plRender();const O=document.getElementById('retO');return O?O.textContent.slice(0,60):'none'});
// sandbox
r.sbx=await dm.evaluate(new Function(`const n=armory().length;sbStart();${forge}return[SBX,armory().length>n,!!document.getElementById('sbxB'),n]`));
const n0=r.sbx[3];
await Promise.all([dm.waitForNavigation({timeout:15000}).catch(()=>null),dm.evaluate(()=>sbEnd())]);await W(2500);
r.sbxEnd=await dm.evaluate(n=>[armory().length===n,typeof SBX!=='undefined'&&SBX,!sessionStorage.getItem('gf.sbx')],n0);
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
