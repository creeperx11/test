const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
// 1. corrupt several fields, reload: the forge repairs them and the material table still draws
await p.evaluate(()=>{const R=JSON.parse(localStorage.getItem('grandforge.renown')||'{}');R.trophies='oops';R.favs={};R.coin='12';R.setups=[1,2];R.marks=5;R.villain={n:'X'};R.home={mat:'bad'};R.city=42;localStorage.setItem('grandforge.renown',JSON.stringify(R))});
await p.reload();await p.waitForTimeout(2200);
const r1=await p.evaluate(()=>({fixed:REN_FIXED,coin:REN.coin,bad:Object.keys(REN._bad||{}),rows:document.querySelectorAll('#tbl tr.ck').length,homeMat:Array.isArray(REN.home.mat),vItems:Array.isArray(villain().items)}));
// 2. old string home still migrates to the smithy
await p.evaluate(()=>{const R=JSON.parse(localStorage.getItem('grandforge.renown'));R.home='sharn';delete R.smithy;localStorage.setItem('grandforge.renown',JSON.stringify(R))});await p.reload();await p.waitForTimeout(1800);
const r2=await p.evaluate(()=>({smithy:homeId(),homeType:typeof REN.home,rows:document.querySelectorAll('#tbl tr.ck').length}));
// 3. give from the vault and the collection
const r3=await p.evaluate(()=>{walletOf('Aria');saveRen();giveTrophy('tt_plate',2);openVault();const sel=document.querySelector('select[id^="gv_vault_tt_plate"]');const has=!!sel;if(sel){sel.value=[...sel.options].map(o=>o.value).find(v=>pkey(v)===pkey('Aria'));giveFind('tt_plate','vault',sel.id)}const v=trophyCount('tt_plate'),pl=(walletOf('Aria').tro||{}).tt_plate||0;
  openCollection();const cs=document.querySelector('select[id^="gv_coll_tt_plate"]');if(cs){cs.value=[...cs.options].map(o=>o.value).find(v=>pkey(v)===pkey('Aria'));giveFind('tt_plate','coll',cs.id)}return{has,vaultLeft:v,player:pl,afterCopy:(walletOf('Aria').tro||{}).tt_plate,vaultAfterCopy:trophyCount('tt_plate'),coll:!!cs}});
console.log(JSON.stringify({r1,r2,r3}));console.log('errs',errs);await b.close()})();
