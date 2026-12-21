const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+ROOT+'GrandForge.html');
const r=await p.evaluate(()=>{SND.on=false;RM=true;REN.trophies={};REN.expDeb=[];REN.coin=20;REN.shards=3;const out={};
  // every roll on a new region
  const got=[];for(let n=1;n<=20;n++){const c0=REN.coin,s0=REN.shards,d0=(REN.expDeb||[]).length,t0=JSON.stringify(REN.trophies);expResult('temple',n,'Aria');got.push(n+':'+(REN.coin!==c0?'coin':JSON.stringify(REN.trophies)!==t0?'mat':(REN.expDeb||[]).length!==d0||REN.shards!==s0||REN.coin<c0?'debuff':'nothing'))}
  out.table=got.join(' ');out.trophies=Object.keys(REN.trophies).length;closeO('expO');
  // force a forging debuff and start a forging
  REN.expDeb=['inst','fp','cat'];saveRen();S.inst=0;const fp0=S.fp,cat0=S.cat;pick(0);confirmMaterial();out.after={inst:S.inst,fp:S.fp-fp0,cat:S.cat-cat0,cleared:(REN.expDeb||[]).length===0};
  openExpeditions();out.window=/Players roll|roll it yourself/.test(document.getElementById('expB').textContent)&&document.querySelectorAll('#expB .mkt>div').length;return out});
console.log(JSON.stringify(r));console.log('errs',errs);await b.close()})();
