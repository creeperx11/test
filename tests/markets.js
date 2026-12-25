// Markets must be visible in a brand-new save (beginner view on) and with beginner view off, under World › Markets, and open with its tabs.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);
const look=()=>p.evaluate(()=>{const h=document.getElementById('hub_markets');if(!h)return 'missing';let s=h.previousElementSibling;while(s&&!s.classList.contains('mh6'))s=s.previousElementSibling;let el=h;while(el&&!el.classList.contains('mdrop')){if(getComputedStyle(el).display==='none')return 'hidden';el=el.parentElement}
const empty=[...document.querySelectorAll('.mdrop .mh6')].filter(x=>x.style.display!=='none').filter(x=>{let n=x.nextSibling;while(n&&!(n.classList&&n.classList.contains('mh6'))){if(n.nodeType===1&&n.tagName==='BUTTON'&&n.style.display!=='none')return false;n=n.nextSibling}return true}).length;
return (s&&s.textContent.trim())+(empty?' empty headings '+empty:'')});
const o={fresh:await look()};await p.evaluate(()=>{REN.begin=0;saveRen();begApply()});o.all=await look();
await p.click('.menu:has(#hub_markets) .mbtn');await p.waitForTimeout(300);await p.click('#hub_markets');await p.waitForTimeout(600);
o.tabs=await p.evaluate(()=>[...document.querySelectorAll('#hubFloat button,#hubBar button')].filter(x=>/Night market|Caravans|Monster parts/.test(x.textContent)).length);
console.log(JSON.stringify(o));if(o.fresh!=='Markets'||o.all!=='Markets'||o.tabs<3)errs.push('markets not reachable');console.log('errs',errs);await b.close()})();
