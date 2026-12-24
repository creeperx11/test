const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:820}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(2500);const r={};
r.begin=await dm.evaluate(()=>[REN.begin,!!document.getElementById('begChip'),[...document.querySelectorAll('.mdrop .mh6')].filter(h=>h.style.display!=='none').length]);
r.hubs=await dm.evaluate(()=>{const out={};HUBS.forEach(H=>{out[H[0]]=!!document.getElementById('hub_'+H[0])});return out});
r.hidden=await dm.evaluate(()=>document.querySelectorAll('.hubm button').length);
r.find=await dm.evaluate(()=>{fsIndex();return FSI.some(x=>/Night market/.test(x.t))});
// open every tab of every hub
r.tabs=await dm.evaluate(()=>{const bad=[];HUBS.forEach(H=>H[3].forEach((t,i)=>{try{hubOpen(H[0],i);const o=document.getElementById('ebO');const own=!(o&&o.classList.contains('vi'));if(!own&&!document.getElementById('hubBar'))bad.push(H[0]+':'+t[0]+' no bar');document.querySelectorAll('.ov.vi').forEach(x=>x.classList.remove('vi'));try{closeO('ebO')}catch(e){}}catch(e){bad.push(H[0]+':'+t[0]+' '+e.message)}}));return bad});
r.settings=await dm.evaluate(()=>{openSettings();const n=document.querySelectorAll('#ebB input[type=checkbox]').length;setFlip(SETS.findIndex(x=>/Live ticker/.test(x[1])),false);const t=REN.tickOff;setFlip(SETS.findIndex(x=>/Beginner/.test(x[1])),false);return[n,t,!!document.getElementById('begChip')]});
r.allVis=await dm.evaluate(()=>[...document.querySelectorAll('.mdrop .mh6')].filter(h=>h.style.display!=='none').length);
r.tonight=await dm.evaluate(()=>{REN.fest={n:'Anvil Fair',city:'x',end:99,guest:{},d:Date.now()};const R=tonightRows();return R.some(x=>/Anvil Fair/.test(x[1]))});
await dm.evaluate(()=>{try{closeO('ebO')}catch(e){};REN.begin=1;begApply()});await dm.click('text=🛠 Forge ▾').catch(()=>{});await dm.waitForTimeout(300);await dm.screenshot({path:'/tmp/claude-0/s/580385769955/scratchpad/beg.png'});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
