const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');
console.log(await p.evaluate(()=>{SND.on=false;RM=true;const out=[];
 for(const xp of [0,60,180,400,800,1500]){REN.xp=xp;saveRen();S=fresh('weapon');S.xrCount=2;pick(4);confirmMaterial();const st=cur();S.picks[st.id]=0;const row=st.rows[0];
  const dc=dcOf(row),mom=S.mom;window._d=d;let k=0;d=function(n){return n===20?(k++===0?1:15):_d(n)};strike(10);d=_d;const r=S.res[st.id];
  const pv=awakenPreview();
  out.push(RANKS[rankOf(xp)][1].padEnd(20)+' DC '+dc+' | start momentum '+mom+' | strike(10)+0 total '+r.total+' | natural-1 ward left '+S.rankWard+' | base awaken '+pv.base+' inst '+pv.instFinal)}
 return out.join('\n')}));
// master's touch: roll for me, first roll fails
console.log(await p.evaluate(()=>{REN.xp=400;S=fresh('weapon');S.xrCount=2;pick(4);confirmMaterial();const st=cur();S.picks[st.id]=0;let k=0;window._d=d;d=function(n){return n===20?(k++===0?2:18):_d(n)};rollStrike();d=_d;return"Master's Touch: rolled 2 → "+S.res[st.id].nat+' '+S.res[st.id].outcome}));
await p.evaluate(()=>{REN.xp=1500;saveRen();renderRenB();render();openRenown()});await p.screenshot({path:OUT+'rank.png'});
console.log('top bar',await p.textContent('#dcR'),'| tooltip',await p.getAttribute('#renB','title'));
await p.evaluate(()=>{REN.xp=0;saveRen()});console.log(errs);await b.close()})();
