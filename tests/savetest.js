const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','GrandForge.html')).href+'');await p.waitForTimeout(600);
const before=await p.evaluate(()=>{SND.on=false;RM=true;S.xrCount=2;benchWho('Aria');pick(7);confirmMaterial();pick(2);strike(15);next();render();benchNew('Bram');pick(3);render();return{benches:BENCH.list.length,cur:BENCH.cur,step:S.si}});
await p.waitForTimeout(800);await p.reload();await p.waitForTimeout(1200);
const after=await p.evaluate(()=>({benches:BENCH.list.length,cur:BENCH.cur,owner:S.owner,pick:S.picks.material,bench0:benchAll().map(s=>(s.owner||'?')+' step '+(s.si+1)).join(' | '),log:document.getElementById('log').children.length,toast:document.body.innerText.includes('Your forging was restored')}));
console.log('before',JSON.stringify(before));console.log('after',JSON.stringify(after));
// a fresh forge (nothing started) does not restore
await p.evaluate(()=>{BENCH={list:[null],cur:0};S=fresh('weapon');render()});await p.waitForTimeout(700);await p.reload();await p.waitForTimeout(1000);console.log('after fresh:',await p.evaluate(()=>S.si+' benches '+BENCH.list.length));
console.log('errs',errs);await b.close()})();
