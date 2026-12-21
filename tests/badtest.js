const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');
console.log(await p.evaluate(()=>{SND.on=false;return [1,2,3,4,5].map(i=>CAMPAIGN[i].n+': '+scaleBad('Clunky. -1 Hit. Burn 1d6. Crit 19-20. -5ft Speed. DC 12. +1 AC',i)).join('\n')}));
const forge=t=>p.evaluate(t=>{let k=0;window._d=window._d||d;d=function(n){return 1+((k++*7+3)%n)};S=fresh('weapon');S.tier=t;S.xrCount=2;pick(9);confirmMaterial();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=1;if(!S.res[st.id])strike(2);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(2);else next()}else awaken(14)}d=_d;return collect().debuffs.map(x=>x.eff).slice(0,5)},t);
console.log('APPRENTICE',JSON.stringify(await forge(1)));console.log('MYTHIC    ',JSON.stringify(await forge(5)));
await p.waitForTimeout(1200);await p.evaluate(()=>{closeO('resO');saveArmory();openArmory()});await p.waitForTimeout(900);await p.screenshot({path:OUT+'bad_arm.png'});
console.log('armory bad lines:',await p.evaluate(()=>armory()[0].pw.filter(x=>x.bad).length));
console.log('errs',errs);await b.close()})();
