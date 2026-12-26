// Batch N1: tripled rare content, ancient methods, material memory, hammer duet, cracked molds, forge relics, price of power.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),pb=await ctx.newPage(),pc=await ctx.newPage();
for(const p of [dm,pa,pb,pc])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);for(const p of [pa,pb,pc])await p.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await pb.fill('#pName','Bran');await pc.fill('#pName','Cass');await dm.waitForTimeout(1800);const W=ms=>dm.waitForTimeout(ms);const r={};const bad=[];
await dm.evaluate(()=>{SND.on=false;REN.begin=0;saveRen()});
// content counts
r.counts=await dm.evaluate(()=>({lg:Object.keys(LEGENDS).length,my:Object.keys(MYTHIC).map(k=>MYTHIC[k].length),anc:ANCM.length,rel:FRELICS.length,mem:Object.keys(ESS).filter(e=>!MEMFX[e]).length,
 essOk:Object.values(LEGENDS).every(L=>L.ess.every(e=>ESS[e])&&L.tech.length===9)&&Object.values(MYTHIC).every(a=>a.every(m=>m[2].every(e=>ESS[e])))&&ANCM.every(a=>a.ess.every(e=>ESS[e])&&a.o.length===6),
 ids:(()=>{const s=new Set();let d=0;Object.values(MYTHIC).forEach(a=>a.forEach(m=>{if(s.has(m[0]))d++;s.add(m[0])}));return d})()}));
if(r.counts.lg<48||r.counts.my.slice(0,10).some(n=>n<24)||r.counts.anc!==40||r.counts.rel!==60||r.counts.mem||!r.counts.essOk||r.counts.ids)bad.push('counts');
const toMethod=`{let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}}`;
// ancient method planted, injected, and a new legend row works
r.anc=await dm.evaluate(new Function(`REN.lgdChanceOff=1;S=fresh('weapon');S.tier=4;${toMethod};const ok=plantAncient('titanfold',1);const st=F().stages.find(x=>x.id===S.anc.sid);const row=st.rows.find(x=>x.ancient);
 const found=n1R().anc.titanfold;S.si=stages().findIndex(x=>x.id===S.anc.sid);S.picks[S.anc.sid]=st.rows.indexOf(row);strike(19);const R=S.res[S.anc.sid];return [ok,!!row,row&&row.name,!!found,R&&R.outcome]`));
if(!r.anc[0]||!r.anc[1]||!r.anc[3]||!r.anc[4])bad.push('ancient');
r.legend=await dm.evaluate(new Function(`S=fresh('weapon');${toMethod};callLegend('forgegod');const st=F().stages.find(x=>x.id===S.legend.sid);return [S.legend.id,!!(st&&st.rows.some(x=>x.legend==='forgegod'))]`));
if(r.legend[0]!=='forgegod'||!r.legend[1])bad.push('legend');
// chance triggers fire at roughly the right rate
r.chance=await dm.evaluate(new Function(`REN.lgdChanceOff=0;window.RM=1;let L=0,A=0;for(let i=0;i<300;i++){S=fresh('weapon');${toMethod};if(S.anc)A++;if(S.legend)L++}REN.lgdChanceOff=1;return [A,L]`));
await W(1500);r.chanceLate=await dm.evaluate(()=>0);
if(r.chance[0]<12||r.chance[0]>60)bad.push('ancient rate');
// material memory: third use wakes the property, item carries it
r.mem=await dm.evaluate(new Function(`n1R().mat={};let last;for(let i=0;i<3;i++){S=fresh('weapon');S.owner='Aria';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(18)}last=S}
 const nm=Object.keys(n1R().mat)[0];return [n1R().mat[nm],!!last.memo,(last.done.gifts||[]).some(x=>/^Memory of/.test(x.n))]`));
if(r.mem[0]<3||!r.mem[1]||!r.mem[2])bad.push('memory');
// relics: equip the first hammer lowers DC; bellows adds a point
r.relic=await dm.evaluate(new Function(`const N=n1R();N.rel=['firsthammer','bellows'];N.relOn='';S=fresh('weapon');${toMethod};const st=cur(),row=st.rows[0];const a=dcOf(row,4);N.relOn='firsthammer';const c=dcOf(row,4);N.relOn='bellows';S=fresh('weapon');const f0=S.fp||0;${toMethod};const f1=S.fp;N.relOn='';openRelics();const h=document.getElementById('ebB').textContent;closeO('ebO');return [typeof a==='number'?a-c:a,f1-f0,/Hammer of the First Smith/.test(h)&&/equipped|Equip/.test(h)]`));
if(r.relic[0]!==1||r.relic[1]<1||!r.relic[2])bad.push('relics');
// price of power: off by default; on, a legendary result asks, refusing drops to great
r.pop=await dm.evaluate(new Function(`const off=!REN.popOn;REN.popOn=1;window.RM=1;S=fresh('weapon');${toMethod};S.picks[cur().id]=0;const sid=cur().id;strike(20);const pend=!!S.popPend;popAsk();const shown=document.getElementById('ebB').textContent.includes('Refuse');popRefuse();const o1=S.res[sid]&&S.res[sid].outcome;
 S=fresh('weapon');${toMethod};S.picks[cur().id]=0;strike(20);popAsk();const t=SACR[0];popPay(t);REN.popOn=0;return [off,pend,shown,o1,S.pops&&S.pops.length]`));
await W(900);await dm.evaluate(()=>{try{closeO('ebO')}catch(e){}});
if(!r.pop[0]||!r.pop[1]||!r.pop[2]||r.pop[3]!=='great'||r.pop[4]!==1)bad.push('price');
// cracked mold choices
r.mold=await dm.evaluate(new Function(`S=fresh('weapon');${toMethod};S.mold={to:'scythe'};moldAsk();const shown=/scythe/.test(document.getElementById('ebB').textContent);const a0=S.awBonus||0;moldGo(1);return [shown,(S.awBonus||0)-a0,S.mold.done]`));
if(!r.mold[0]||r.mold[1]!==2||r.mold[2]!==1)bad.push('mold');
// hammer duet across phones: only the pair sees it
await dm.evaluate(new Function(`NET.req=null;S=fresh('weapon');${toMethod};window.__fp0=S.fp||0;callDuet('Aria','Bran')`));await W(2200);
r.duetSee=await Promise.all([pa,pb,pc].map(p=>p.evaluate(()=>{plRender();return /Hammer duet/.test(document.body.innerText)})));
r.duetPhone=await Promise.all([pa,pb].map(p=>p.evaluate(()=>{const q=myReq(dmPeer());if(!q)return 'no req';PL.answered[q.id]=1;plSend({kind:'chorus',g:'hammer',label:'x',die:2,res:[],nat:0,mod:0,total:3,bonus:3,hits:3,sc:3,fl:0,reqId:q.id});return 'sent'})));
await W(2500);r.duet=await dm.evaluate(()=>[(S.fp||0)-window.__fp0,!!S.duetDone,NET.req&&NET.req.kind]);
if(r.duetSee[0]!==true||r.duetSee[1]!==true||r.duetSee[2]!==false||r.duet[0]!==3||!r.duet[1])bad.push('duet');
// settings and menu buttons
r.ui=await dm.evaluate(()=>[SETS.filter(s=>/Price of power|ancient methods appear|Cracked molds/.test(s[1])).length,['openDuet()','openAncM()','openRelics()'].every(f=>document.querySelector('.mdrop button[onclick="'+f+'"]'))]);
if(r.ui[0]!==3||!r.ui[1])bad.push('ui');
const openAncChk=await dm.evaluate(()=>{openAncM();const t=document.getElementById('ebB').textContent;closeO('ebO');return /Found: \d+ of 40/.test(t)});if(!openAncChk)bad.push('ancient panel');
console.log(JSON.stringify(r));if(bad.length)errs.push('bad: '+bad.join(', '));console.log('errs',errs);await b.close()})();
