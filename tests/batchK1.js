const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:820}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);await pa.fill('#pName','Aria');await dm.waitForTimeout(1800);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
const toMethod=`S=fresh('weapon');S.owner='Aria';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}S.picks[cur().id]=0;`;
const full=`S=fresh('weapon');S.owner='Aria';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}try{saveArmory()}catch(e){}const a=armory();a[0].owner='Aria';armSave(a);`;
// signature
r.sig=await dm.evaluate(new Function(toMethod+`const rn=curRowName();tuse().aria={};tuse().aria[rn]=5;const ok=sigSet('Aria',rn,'Thunder Fold');const b=fskNow();sigs().aria.row='x';const c=fskNow();sigs().aria.row=rn;return[ok,b-c]`));
await dm.evaluate(()=>netPush(true));await W(1800);
r.sigPh=await pa.evaluate(()=>/Thunder Fold/.test(renHtml()));
// ascension
r.asc=await dm.evaluate(new Function(full+`const A=armory();A[0].xp=60;localStorage.setItem(AK,JSON.stringify(A));ascRoll(0,20);ascRoll(0,20);ascRoll(0,20);const x=armory()[0];return[!!(x.asc&&x.asc.done),/^Ascended/.test(x.name),x.pw.some(p=>p.t==='Ascended')]`));
await dm.evaluate(()=>{try{closeO('ebO')}catch(e){}});
// alloy
r.alloy=await dm.evaluate(()=>{const m=EXMATS.filter(x=>!x.myth);const ok=alloyMake(m[0].id,m[1].id,'Test Steel','Aria','weapon');const row=DATA.weapon.stages[0].rows.find(x=>x.name==='Test Steel');return[ok,!!row,alloys().length,alloyMake(m[0].id,m[1].id,'Again','Aria','weapon')]});
// reforge
r.reforge=await dm.evaluate(new Function(`pieces().push({n:'Old Blade',e:'flame',c:'#f00',d:Date.now()});const n0=pieces().length;`+toMethod+`reforgeSet(n0-1);let g2=0;while(!S.done&&g2++<60){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}saveArmory();return[armory()[0].pw.some(p=>/Reforged from Old Blade/.test(p.t)),pieces().length===n0-1]`));
// cleansing with group roll
r.cl=await dm.evaluate(()=>{const a=armory();a[0].curse={n:'Hunger',lifted:false};localStorage.setItem(AK,JSON.stringify(a));cleanseStart(0);return!!GRP});await W(1800);
r.clPh=await pa.evaluate(()=>{plRender();const c=document.getElementById('grpC');if(!c)return'none';const bt=c.querySelector('button');if(!bt)return'nobtn';bt.click();return'rolled'});await W(1800);
r.clTv=await tv.evaluate(()=>!!document.getElementById('grpC')||'gone');
r.clEnd=await dm.evaluate(()=>{if(GRP){GRP.ok=GRP.need;grpEnd()}const x=armory()[0];return[x.curse.lifted,x.curse.n]});
// divine trial
r.dtr=await dm.evaluate(new Function(`const e=DATA.weapon.stages[0].rows[0].ess;dtrNew('vulkar',e[0],e[1]||ESS_ORDER.find(x=>x!==e[0]));`+full+`return[dtrials()[0].st,armory()[0].pw.some(p=>/^Blessed by/.test(p.t))]`));
r.nmDebt=await dm.evaluate(new Function(`REN.nmCurse={aria:1};`+full+`return armory()[0].pw.some(p=>p.t==='Night Market Debt')`));
r.dtrFail=await dm.evaluate(()=>{dtrNew('vulkar','flame','frost');for(let i=0;i<4;i++)newSession(true);const g=REN.grudge;S=fresh('weapon');const P=awakenPreview();return[dtrials()[0].st,g,P.grudge]});
await dm.evaluate(()=>{try{closeO('ebO')}catch(e){}});
// secret commission
await dm.evaluate(()=>{vcNew('Lord Grim','weapon','flame',400);closeO('ebO')});await W(1800);
r.vcPh=await pa.evaluate(()=>{plRender();const n=document.getElementById('k1N');return n?/400 gp/.test(n.textContent):false});
r.vc=await dm.evaluate(()=>{const s0=stash().coin||0;const n=armory().length;vcEnd('sabotage',0);return[stash().coin-s0,armory().length===n-1,REN.vcmLog[0].st]});
// tree
r.tree=await dm.evaluate(()=>{const w=walletOf('Aria');w.ren=100000;REN.stree={aria:['w1','w2','w3','w4','w5','w6','w7','w8','c1','c2','c3']};S=fresh('weapon');S.owner='Aria';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}S.picks[cur().id]=0;strike(15);const i0=S.inst;addInst(1);addInst(1);addInst(1);const i1=S.inst-i0;return[STREE.length,STREE.every(b=>b[2].length===10),i1,stBuy('Aria','c5')]});
r.phTree=await pa.evaluate(()=>[PSTREE.length,/The Guild/.test(renHtml())]);
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
