// Batch O5: favorites bar (10 pins, order, recently used) and the phone's two-minute tour.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const r={};
const dm=await b.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('file://'+ROOT+'GrandForge.html');await dm.waitForTimeout(3000);await dm.evaluate(()=>{SND.on=false;REN.favs=[];REN.recent=[];saveRen();renderFavs()});
r.fav=await dm.evaluate(()=>{const L=allMenuBtns();for(let i=0;i<11;i++)favToggle(L[i].f);const n=REN.favs.length;const first=REN.favs[0];favMove(0,1);const moved=REN.favs[1]===first;openFavs();const t=document.getElementById('ebB').innerText;
 const bar=document.getElementById('favBar');return[L.length>20,n,moved,/Pin up to 10 buttons/.test(t),/Order on the bar/i.test(t),bar.querySelectorAll('button').length]});
r.recent=await dm.evaluate(async()=>{REN.favs=[];saveRen();renderFavs();const btns=[...document.querySelectorAll('.mdrop button')].filter(x=>/openSettings|openHealth|openFavs|openArc/.test(x.getAttribute('onclick')||''));
 for(const x of btns){x.click();await new Promise(z=>setTimeout(z,50));try{closeO('ebO')}catch(e){}}await new Promise(z=>setTimeout(z,50));const R=[...document.querySelectorAll('#favBar .favrec')].map(x=>x.getAttribute('onclick'));
 REN.favRec=0;renderFavs();const off=document.querySelectorAll('#favBar .favrec').length;REN.favRec=1;renderFavs();return[btns.length,R.length,R.some(f=>/openFavs/.test(f)),off]});
const p=await b.newPage();p.on('pageerror',e=>errs.push('ph '+e.message));await p.setViewportSize({width:390,height:844});await p.goto('file://'+ROOT+'Player.html');await p.waitForTimeout(2000);
r.tour=await p.evaluate(()=>{localStorage.removeItem('grandforge.howSeen');const offer=/Two minutes/.test(itemsHtml());howStart();const steps=[];for(let i=0;i<HOWTO.length;i++){steps.push(document.querySelector('#howO h3').textContent);if(i===1){howPractice();steps.push(/against DC 15/.test(document.getElementById('howR').textContent))}if(i<HOWTO.length-1){HOW.i++;howShow()}}
 const last=/Let's forge/.test(document.getElementById('howO').innerText);howEnd();openDisplay&&openDisplay();const disp=/two-minute tour/.test(document.body.innerText);return[offer,steps.length,steps[2],last,!document.getElementById('howO'),!/Two minutes/.test(itemsHtml()),disp]});
console.log(JSON.stringify(r));
if(!r.fav[0]||r.fav[1]!==10||!r.fav[2]||!r.fav[3]||!r.fav[4]||r.fav[5]!==10)errs.push('favorites');
if(r.recent[0]<3||r.recent[1]!==3||r.recent[2]||r.recent[3]!==0)errs.push('recent');
if(!r.tour[0]||r.tour[1]!==7||r.tour[2]!==true||!r.tour[3]||!r.tour[4]||!r.tour[5]||!r.tour[6])errs.push('tour');
console.log('errs',errs);await b.close()})();
