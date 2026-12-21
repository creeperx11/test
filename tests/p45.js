const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'Player.html');await p.waitForTimeout(700);const r={};
await p.click('text=◎ Practice Yard');r.pyGames=await p.evaluate(()=>document.querySelectorAll('#pyB .mkt>div').length);
// Mix: one round, 20s, labels
await p.evaluate(()=>{localStorage.setItem('grandforge.mgknown','{}');pyPlay('mix')});await p.evaluate(()=>{const b=[...document.querySelectorAll('#mgA button')].pop();b&&b.click()});await p.waitForSelector('#mgA .mxr');r.mixLabels=await p.evaluate(()=>[...document.querySelectorAll('#mgA label')].map(l=>l.textContent.trim()).join(','));
await p.waitForTimeout(500);r.mixTimer=await p.evaluate(()=>document.querySelector('#mgA .tmr i').style.width);
await p.evaluate(()=>{const t=document.querySelector('#mgA .mt1').style.background.match(/\d+/g).map(Number);['r','g','b'].forEach((k,i)=>{document.querySelector('#mgA .mx'+k).value=t[i]});document.querySelector('#mgA .mxl').click()});
await p.waitForFunction(()=>/Last try/.test((document.getElementById('pyB')||{}).textContent||''),null,{timeout:8000});r.mixResult=await p.evaluate(()=>PYP.last);
// Strike Pattern with arrow keys
await p.evaluate(()=>pyPlay('combo'));await p.evaluate(()=>{const b=[...document.querySelectorAll('#mgA button')].pop();b&&!b.closest('.pad')&&b.click()});await p.waitForSelector('#mgA .pat span');
for(let round=0;round<3;round++){await p.waitForFunction(()=>{const sp=[...document.querySelectorAll('#mgA .pat span')];return sp.length&&sp.every(x=>x.style.color==='rgb(253, 230, 138)')},null,{timeout:5000}).catch(()=>{});const seq=await p.evaluate(()=>[...document.querySelectorAll('#mgA .pat span')].map(s=>s.textContent));for(const a of seq){await p.keyboard.press({'←':'ArrowLeft','↑':'ArrowUp','→':'ArrowRight','↓':'ArrowDown'}[a]);await p.waitForTimeout(40)}}
await p.waitForFunction(()=>/Strike Pattern/.test(PYP.last),null,{timeout:8000});r.combo=await p.evaluate(()=>PYP.last);
await p.evaluate(()=>closeO('pyO'));await p.click('text=🛒 Market');r.mkt=await p.evaluate(()=>{const c=document.querySelector('#mktB .mkt>div');return document.querySelectorAll('#mktB .mkt>div').length+' cards, '+Math.round(c.getBoundingClientRect().width)+'px wide'});
await p.screenshot({path:D+'mkt_big.png'});
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
