const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const CORE=/core\/?$/.test(ROOT);
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[],bad=[];const p=await b.newPage({viewport:{width:1400,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{SND.on=false;RM=true;const o={};o.n=MONSTERS.length;const ids=MONSTERS.map(m=>m[0]),nm=MONSTERS.map(m=>m[1]);o.dupId=ids.length-new Set(ids).size;o.dupName=nm.length-new Set(nm).size;
 o.badEss=MONSTERS.filter(m=>!m[4].every(e=>ESS[e])).map(m=>m[0]).slice(0,5);o.badShape=MONSTERS.filter(m=>!(m[5]&&m[6]&&m[7]&&m[5][1]&&m[7][1])).length;o.badType=MONSTERS.filter(m=>!HTYPES[m[2]]).map(m=>m[2]).slice(0,5);
 o.hasQ5=MONSTERS.some(m=>m[0]==='q5alhoon');o.hasStrahd=MONSTERS.some(m=>m[1]==='Strahd von Zarovich');
 try{HVQ='Alhoon';openHarvest();o.found=document.body.textContent.indexOf('Alhoon')>=0}catch(e){o.found='err '+e.message}
 try{const before=(REN.harv||[]).length;hvResult('undead',10,'Alhoon',20,null,'q5alhoon');o.harv=(REN.harv||[]).length>before||/Alhoon/.test(document.body.textContent)}catch(e){o.harv='err '+e.message}
 try{closeO('ebO')}catch(e){}return o});
console.log(JSON.stringify(r));const ck=(c,n)=>{if(!c)bad.push(n)};
ck(r.dupId===0,'dup ids');ck(!r.badEss.length,'bad ess '+r.badEss);ck(r.badShape===0,'shape');ck(!r.badType.length,'type '+r.badType);
if(CORE){ck(r.n===322,'core count');ck(!r.hasQ5&&!r.hasStrahd,'core leak')}else{ck(r.n>=1100,'full count '+r.n);ck(r.hasQ5&&r.hasStrahd,'new monsters');ck(r.found===true,'search');ck(r.harv===true,'harvest')}
console.log(bad.length?'FAIL '+bad.join(', '):'pass');console.log('errs',JSON.stringify(errs));await b.close()})();
