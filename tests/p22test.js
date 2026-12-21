const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const out={count:Object.keys(HOUSES).length,inOrder:Object.keys(HOUSES).every(k=>PATRON_ORDER.includes(k)),pledgeButtons:0,boons:{}};
  Object.keys(HOUSES).forEach(k=>{S=fresh('weapon');S.patron=k;S.inst=6;S.mom=0;pick(3);confirmMaterial();render();const html=document.getElementById('act').innerHTML;const bar=['mpre','evres','aw','mres'].map(c=>boons(c,{outcome:'fail'})).find(x=>x);
    let ok=false;try{const before=JSON.stringify([S.inst,S.cat,S.nextMod,S.mom,S.awBonus,S.phoenix,S.adv,S.whisper,REN.shards,S.ward]);const P=PATRONS[k];if(P.as==='vulkar'){out.boons[k]='needs a failed check';return}if(P.as==='cartographer'){out.boons[k]='omen reroll';return}useBoon(k,P.as==='choir'?'iron':undefined);ok=S.boonUsed&&before!==JSON.stringify([S.inst,S.cat,S.nextMod,S.mom,S.awBonus,S.phoenix,S.adv,S.whisper,REN.shards,S.ward])}catch(e){ok='ERR '+e.message}
    out.boons[k]=(bar?'bar ':'nobar ')+ok});
  S=fresh('weapon');pick(3);confirmMaterial();S.si=0;render();out.pledgeButtons=(document.getElementById('act').innerHTML.match(/House /g)||[]).length;return out});
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
