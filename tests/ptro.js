const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(800);
const r=await p.evaluate(()=>{
 // pretend Aria and Bram are connected
 window.players=()=>[{presence:{name:'Aria',role:'player'}},{presence:{name:'Bram',role:'player'}}];
 const R=REGIONS[0];expResult(R.id,12,'Aria');expResult(R.id,19,'Aria');expResult(R.id,8,'Bram');expResult(R.id,2,'Bram');
 hvResult('dragon',10,'Young Red Dragon',18,'Bram','');
 const out={aria:JSON.stringify(walletOf('Aria').tro),bramCoin:walletOf('Bram').coin,bramDeb:JSON.stringify(walletOf('Bram').deb||[]),bramTro:Object.keys(walletOf('Bram').tro||{}).length,vault:JSON.stringify(REN.trophies||{})};
 // Aria's bench: her finds show; Bram's do not
 S.owner='Aria';syncTrophyRows();out.ariaRows=stages()[0].rows.filter(r=>r.trophy).map(r=>r.name);
 S.owner='Bram';syncTrophyRows();out.bramRows=stages()[0].rows.filter(r=>r.trophy).map(r=>r.name);
 // use one of Bram's
 const st=stages()[0];const i=st.rows.findIndex(r=>r.trophy);S.picks.material=i;const before=Object.values(walletOf('Bram').tro).reduce((a,b)=>a+b,0);const dl=(walletOf('Bram').deb||[]).length;confirmMaterial();out.bramUsed=before-Object.values(walletOf('Bram').tro||{}).reduce((a,b)=>a+b,0);out.debApplied=dl>0&&!(walletOf('Bram').deb||[]).length;
 // DM testing: no players
 window.players=()=>[];newForge&&0;S=fresh('weapon');S.owner='';syncTrophyRows();out.testRows=stages()[0].rows.filter(r=>r.trophy).length;window.players=()=>[{presence:{name:'Aria',role:'player'}}];syncTrophyRows();out.dmAnyTime=stages()[0].rows.filter(r=>r.trophy).length;S.owner='Aria';askRoll('mat');out.ariaChoices=NET.reqMi.filter(i=>stages()[0].rows[i].trophy).length;NET.req=null;
 openVault();out.vault2=document.getElementById('vaultB').textContent.includes("Aria's finds");
 return out});
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
