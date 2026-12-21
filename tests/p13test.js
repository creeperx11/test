const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('aria '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');
const r1=await dm.evaluate(()=>{SND.on=false;RM=true;const per={};Object.keys(DATA).forEach(k=>per[k]=DATA[k].stages.filter(s=>s.kind==='method').map(s=>s.rows.length).join(','));
  pick(5);confirmMaterial();S.inst=0;const before=JSON.stringify(essenceCounts());openLegends();callLegend('dragon');const st=F().stages.find(x=>x.id===S.legend.sid);
  return{per,inst:S.inst,flame:essenceCounts().flame,legend:S.legend.id,stepRows:st.rows.length,lastRow:st.rows[st.rows.length-1].name,gambleBadge:false}});
console.log('legend:',JSON.stringify(r1));
await a.waitForFunction(()=>/A Dragon Comes/.test(document.getElementById('pAnvil').textContent),null,{timeout:8000});console.log('player sees the event: true');
const r2=await dm.evaluate(()=>{let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=st.id===S.legend.sid?st.rows.length-1:2;if(!S.res[st.id])strike(15);else next()}else if(st.kind==='event'){if(!S.res[st.id])rollEvent&&rollEvent(5);else next()}else if(st.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}
  closeO('resO');S.xrCount=2;window.DBG={leg:S.legend,dl:S.done&&S.done.legend,sh:S.done&&S.done.shattered,done:!!S.done,g:g};const pw=rawPowers(S.done).map(p=>p.t);const md=toMd();newForge();const leftover=Object.keys(DATA).some(k=>DATA[k].stages.some(s=>(s.rows||[]).some(r=>r.legend)));
  return{dbg:window.DBG,legendPower:pw.filter(t=>/Legendary/.test(t)),mdHas:/### Legend/.test(md),rowRemovedAfter:!leftover}});
console.log('result:',JSON.stringify(r2));
const g=await dm.evaluate(()=>{const st=F().stages.find(s=>s.kind==='method');S.si=F().stages.indexOf(st);render();return document.getElementById('tbl').innerHTML.includes('🎲 GAMBLE')});console.log('gamble badge shown:',g);
console.log('errs',errs);await b.close()})();
