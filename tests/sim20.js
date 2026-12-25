// A whole campaign in one run: 20 sessions, 4 players, 4 forgings per session (80 items), with scrapping, pairing,
// spirit bargains, bounties and patina along the way. Then the page is reloaded and everything must still be there.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3000);await p.evaluate(()=>{SND.on=false;window.RM=1;window.askConfirm=function(t,f){f()};localStorage.removeItem(AK)});
const t0=Date.now();
const r=await p.evaluate(async()=>{const NM=['Aria','Bram','Cyra','Dex'],FK=Object.keys(DATA),log=[];let forged=0,scrapped=0,paired=0,maxKB=0,slow=0;
 const one=(fk,owner,extra)=>{const s0=performance.now();S=null;S=fresh(fk);S.owner=owner;S.mod=3+Math.floor(Math.random()*5);extra&&extra();let g=0;while(!S.done&&g++<90){const st=cur();if(st.kind==='material'){S.picks[st.id]=Math.floor(Math.random()*st.rows.length);confirmMaterial()}else if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=Math.floor(Math.random()*st.rows.length);if(!S.res[st.id]){UI.approach=['careful','standard','reckless'][Math.floor(Math.random()*3)];strike(d(20))}else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(d(10));else next()}else awaken(d(20))}
  saveArmory();try{closeO('resO')}catch(e){}armGive(0,owner,1);forged++;const ms=performance.now()-s0;if(ms>3000)slow++};
 for(let s=1;s<=20;s++){newSession(true);
  NM.forEach((n,k)=>{const fk=FK[(s+k)%FK.length];if(s%5===0&&k===0){const A=armory().filter(x=>x.owner===n&&!x.pair);if(A.length){one(fk,n,()=>pairSet(String(A[A.length-1].date)));paired++;return}}if(s%7===0&&k===1){one(fk,n,()=>spBargain(ESS_ORDER[s%ESS_ORDER.length]));return}one(fk,n)});
  if(s%6===0){const A=armory().filter(x=>x.owner==='Cyra').slice(-3);if(A.length===3){SCRAPSEL={};A.forEach(x=>SCRAPSEL[String(x.date)]=true);scrapGo(1);scrapped++}}
  if(s%4===0){gotPbty({id:'b'+s,who:'Dex',label:'Bounty of session '+s,gp:10*s});pbtySet('b'+s,'open');if(s%8===0)pbtySet('b'+s,'done','Aria')}
  let kb=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);kb+=(k.length+(Storage.prototype.getItem.call(localStorage,k)||'').length)*2/1024}maxKB=Math.max(maxKB,kb);
  await new Promise(z=>setTimeout(z,0))}
 newSession(true);const T=armory().findIndex(x=>x.forge==='Tattoo'&&x.owner);let tat=null;if(T>=0){const was=armory()[T].owner;armGive(T,was==='Bram'?'Aria':'Bram',1);tat=armory()[T].owner===was}
 const A=armory();GFS.flush();
 return{forged,scrapped,paired,items:A.length,owned:A.filter(x=>x.owner).length,patinaIII:A.filter(x=>(x.pw||[]).some(q=>/^Patina III/.test(q.t))).length,patinaI:A.filter(x=>(x.pw||[]).some(q=>/^Patina I ·/.test(q.t))).length,pairs:A.filter(x=>x.pair).length,scraps:A.filter(x=>x.tier==='Scrap').length,
  sess:o4R().sessN,bounties:o3R().pb.length,maxKB:Math.round(maxKB),slow,ciph:A.filter(x=>x.ciph).length,tattooStays:tat}});
r.ms=Date.now()-t0;
await p.reload();await p.waitForTimeout(3000);r.afterReload=await p.evaluate(()=>[armory().length,o4R().sessN,o3R().pb.length]);
console.log(JSON.stringify(r));
if(r.forged!==80)errs.push('forged '+r.forged);
if(r.items!==80-r.scrapped*2)errs.push('items '+r.items);
if(r.patinaIII<1||r.patinaI<20)errs.push('patina');
if(r.owned!==r.items||r.tattooStays!==true)errs.push('owners');
if(r.pairs<8||r.scraps<1||r.scraps>r.scrapped||r.sess<21||r.bounties!==5)errs.push('systems');
if(r.maxKB>4000)errs.push('storage '+r.maxKB+' KB');
if(r.slow>2)errs.push(r.slow+' slow forgings');
if(r.afterReload[0]!==r.items||r.afterReload[1]!==r.sess||r.afterReload[2]!==r.bounties)errs.push('reload lost data');
console.log('errs',errs.slice(0,8));await b.close()})();
