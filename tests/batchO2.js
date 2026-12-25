// Batch O2: paired items, the scrap pile, essence spirits, the rune cipher, the twelve moons and dragonshard grading (full forge).
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const CORE=/core\/?$/.test(ROOT);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);await p.evaluate(()=>{SND.on=false;window.RM=1;window.askConfirm=function(t,f){f()};localStorage.removeItem(AK)});
// helper: run a whole forging and save it to the Armory
const forge=async(fk)=>p.evaluate(fk=>{S=null;S=fresh(fk);S.mod=4;window.__hook&&window.__hook();let g=0;while(!S.done&&g++<90){const st=cur();if(st.kind==='material'){S.picks[st.id]=0;confirmMaterial()}else if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=0;if(!S.res[st.id]){UI.approach='standard';strike(18)}else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(5);else next()}else awaken(15)}saveArmory();return S.done.date},fk);
const d1=await forge('weapon');
// paired: the next forging pairs with the first item
await p.evaluate(d=>{window.__hook=()=>{pairSet(String(d))}},d1);const d2=await forge('weapon');await p.evaluate(()=>{window.__hook=null});
const r=await p.evaluate(([d1,d2])=>{const o={};const A=armory();const x1=A.find(x=>x.date===d1),x2=A.find(x=>x.date===d2);
 o.pair=[!!x1.pair,!!x2.pair,x1.pair&&x1.pair.d===d2,(x2.pw||[]).some(q=>/^Pair: /.test(q.t))];
 o.ciph=[!!x1.ciph,x1.ciph&&x1.ciph.length];
 openPairs();o.pairUi=/Paired items/.test(document.getElementById('ebB').innerText+document.body.innerText);
 return o},[d1,d2]);
const d3=await forge('armor');
r.scrap=await p.evaluate(([a,b,c])=>{const n0=armory().length;SCRAPSEL={};[a,b,c].forEach(k=>SCRAPSEL[String(k)]=true);scrapGo(1);const A=armory();const m=A[0];return[n0-A.length,m.tier,(m.scrap||[]).length,(m.pw||[]).some(q=>q.t==='Wild scrap'),!A.some(x=>x.date===a)]},[d1,d2,d3]);
// spirits: bargain gives +2 now and costs 2 at the Awakening while unpaid
r.spirit=await p.evaluate(()=>{S=null;S=fresh('weapon');S.owner='Ana';const m0=S.nextMod||0;spBargain('flame');const m1=S.nextMod;const P1=awakenPreview().base;spPaid(0);const P2=awakenPreview().base;return[m1-m0,P2-P1,o2R().debts.length]});
// cipher: learning all three runes of an item wakes its hidden powers
r.cipher=await p.evaluate(()=>{const A=armory();const x=A.find(z=>z.ciph);if(!x)return'none';o2R().ciph=[];x.ciph.forEach(k=>ciphLearn(k,1));const y=armory().find(z=>z.date===x.date);openCipher();return[!!y.ciphDone,(y.pw||[]).filter(q=>/^Rune /.test(q.t)).length,/Rune cipher|rune cipher/.test(document.getElementById('ebB').innerText+document.body.innerText)]});
if(!CORE)r.moons=await p.evaluate(()=>{const N=o2R();let tries=0;while(!moonsFull().length&&tries++<200)moonAdvance(1);const m=moonsFull()[0];const e=m[3][0];const row={ess:[e],name:'t'};const c=essenceCounts([{row:row,outcome:'basic'}]);
 S=null;S=fresh('weapon');S.si=1;const x0=(S.xess||{})['aether']||0;dshardUse(0,23);const x1=(S.xess||{})['aether'];openMoons();return[c[e],x1-x0,tries<200]});
else r.moons=await p.evaluate(()=>[typeof openMoons,typeof openDShards]);
console.log(JSON.stringify(r));
if(JSON.stringify(r.pair)!=='[true,true,true,true]'||!r.ciph[0]||r.ciph[1]!==3||!r.pairUi)errs.push('pairs');
if(JSON.stringify(r.scrap)!=='[2,"Scrap",3,true,true]')errs.push('scrap');
if(JSON.stringify(r.spirit)!=='[2,2,0]')errs.push('spirits');
if(!Array.isArray(r.cipher)||!r.cipher[0]||r.cipher[1]!==3||!r.cipher[2])errs.push('cipher');
if(CORE?JSON.stringify(r.moons)!=='["undefined","undefined"]':JSON.stringify(r.moons)!=='[2,3,true]')errs.push('moons/shards');
console.log('errs',errs);await b.close()})();
