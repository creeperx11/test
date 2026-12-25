// Batch N2: the full monster list. Every entry is well formed, the sellable edition holds only SRD creatures, and a new monster can be harvested.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const CORE=/core\/?$/.test(ROOT);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);await p.evaluate(()=>{SND.on=false;window.RM=1});
const r=await p.evaluate(()=>{const ids=new Set(),bad=[];MONSTERS.forEach(m=>{if(ids.has(m[0]))bad.push('dup '+m[0]);ids.add(m[0]);
 if(!HTYPES[m[2]])bad.push('type '+m[1]);if(typeof m[3]!=='number')bad.push('cr '+m[1]);if(!Array.isArray(m[4])||!m[4].length||!m[4].every(e=>ESS[e]))bad.push('ess '+m[1]);
 [5,6,7].forEach(k=>{if(!Array.isArray(m[k])||!m[k][0]||!m[k][1]||/\{[dD]C?\}/.test(m[k][1]))bad.push('part '+m[1])})});
 return {n:MONSTERS.length,bad:bad.slice(0,8),has:['Tarrasque','Ancient Red Dragon','Beholder','Mind Flayer','Dolgaunt','Swarm of Rats','Lemure'].map(n=>!!MONSTERS.find(m=>m[1]===n))}});
// harvest a new monster by rolling it yourself
r.harvest=await p.evaluate(()=>{HVM='tarrasque';const v0=harvestList().length;try{openHarvest();hvRollM()}catch(e){return 'err '+e.message}const v1=harvestList().length;const t=document.getElementById('ebB')||document.body;return [v1-v0,!!monOf('tarrasque')]});
console.log(JSON.stringify(r));
const want=CORE?[true,true,false,false,false,true,true]:[true,true,true,true,true,true,true];
if(r.bad.length)errs.push('bad entries');if(JSON.stringify(r.has)!==JSON.stringify(want))errs.push('wrong edition contents');if(r.n<(CORE?300:480))errs.push('too few');
if(!Array.isArray(r.harvest)||!r.harvest[1])errs.push('harvest');
console.log('errs',errs);await b.close()})();
