const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');
console.log(await p.evaluate(()=>{SND.on=false;S.omen=null;return'DC 12: total 11 '+resolveCheck(5,11,12,'standard')+', 15 '+resolveCheck(9,15,12,'standard')+', 16 '+resolveCheck(10,16,12,'standard')+', 19 '+resolveCheck(13,19,12,'standard')+', 20 '+resolveCheck(14,20,12,'standard')+', nat 20 '+resolveCheck(20,25,12,'standard')}));
await p.evaluate(()=>{S.xrCount=2;pick(0);confirmMaterial();S.picks[cur().id]=0;render()});console.log('preview:',await p.evaluate(()=>document.getElementById('pv').textContent));
await p.evaluate(()=>openCodex('rules'));console.log('rules:',await p.evaluate(()=>[...document.querySelectorAll('#cdxB table tr')].slice(3,6).map(r=>r.innerText.replace(/\s+/g,' ')).join(' | ')));
await p.evaluate(()=>openCodex('dcs'));console.log('dc odds:',await p.evaluate(()=>[...document.querySelectorAll('#cdxB table')][1].rows[2].innerText.replace(/\s+/g,' ')));
console.log(errs);await b.close()})();
