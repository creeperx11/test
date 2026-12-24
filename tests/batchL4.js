const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const CORE=/core\/?$/.test(ROOT);
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const r={};const errs=[];
// 1. Wizard + demo + report off (no site)
{const ctx=await b.newContext({viewport:{width:1366,height:820}});await ctx.route('http://forge.test/**',q=>q.fulfill({body:q.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));await dm.goto('http://forge.test/');await dm.waitForTimeout(2500);
await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
r.data=await dm.evaluate(()=>typeof DATA==='object'&&Object.keys(DATA).length>3);
r.wiz=await dm.evaluate(()=>{const n=wizSteps().length;openSetupWiz(0);document.getElementById('wzName').value='The Iron Lanterns';wizNext(1);const t1=document.getElementById('ebB').textContent;setTier(4);wizNext(1);diffSet('relaxed');wizNext(1);let world=false;if(EDITION==='core'){document.getElementById('wzCity').value='Thornwick';document.getElementById('wzReg').value='The Vale';wizCity();world=CITIES.some(c=>c[1]==='Thornwick');wizNext(1)}wizNext(1);wizNext(1);const out=[n,/Campaign stage/.test(t1),partyCur().name,S.tier,diffNow(),world,!!REN.wizDone,document.getElementById('ebO').style.display];diffSet('standard');return out});
r.rep=await dm.evaluate(()=>{openReportDm();return /not switched on/.test(document.getElementById('ebB').textContent)});
r.demo=await dm.evaluate(()=>{const before=armory().length;demoStart();return[SBX,armory().length-before,Object.keys(REN.wallet||{}).length>=4]});
await ctx.close()}
// 2. Site with reports + license on (endpoints mocked)
{const ctx=await b.newContext({viewport:{width:1366,height:820}});const sent={rep:[],lic:[]};
await ctx.route('http://forge.test/**',q=>q.fulfill({body:q.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));
await ctx.route('http://forge.test/api/health',q=>q.fulfill({body:JSON.stringify({forge:1,relay:0,cloud:0,report:true,license:true}),contentType:'application/json'}));
await ctx.route('http://forge.test/api/report',q=>{sent.rep.push(JSON.parse(q.request().postData()));q.fulfill({body:'{"ok":true}',contentType:'application/json'})});
await ctx.route('http://forge.test/api/license',q=>{const k=JSON.parse(q.request().postData()).key;sent.lic.push(k);q.fulfill({body:JSON.stringify(k==='GOOD-KEY-1234'?{ok:true,exp:Date.now()+1e9}:{ok:false,why:'The store does not know this key.'}),contentType:'application/json'})});
const dm=await ctx.newPage();dm.on('pageerror',e=>{if(!/boom-test/.test(e.message))errs.push(e.message)});await dm.goto('http://forge.test/GrandForge.html');await dm.waitForTimeout(2500);
r.gate=await dm.evaluate(()=>[EDITION,!!document.getElementById('licO')]);
if(CORE){await dm.fill('#licIn','BAD-KEY-0000');await dm.click('#licGo');await dm.waitForTimeout(400);r.bad=await dm.evaluate(()=>[document.getElementById('licMsg').textContent,!!document.getElementById('licO')]);
await dm.fill('#licIn','GOOD-KEY-1234');await dm.click('#licGo');await dm.waitForTimeout(400);r.good=await dm.evaluate(()=>[!!document.getElementById('licO'),!!localStorage.getItem('grandforge.license')]);
await dm.reload();await dm.waitForTimeout(2000);r.remember=await dm.evaluate(()=>!!document.getElementById('licO'))}
await dm.evaluate(()=>{setTimeout(()=>{throw new Error('boom-test')},10)});await dm.waitForTimeout(300);
r.crash=await dm.evaluate(()=>!!document.getElementById('gfRep'));await dm.click('#gfRep');await dm.waitForTimeout(400);
r.crashSent=[sent.rep.length,sent.rep[0]&&/boom-test/.test(sent.rep[0].m),sent.rep[0]&&sent.rep[0].page,await dm.evaluate(()=>document.getElementById('gfRep').textContent)];
await dm.evaluate(()=>{document.getElementById('gfErr').remove();openReportDm();document.getElementById('repNote').value='It broke when I clicked forge';repSend()});await dm.waitForTimeout(400);
r.manual=[sent.rep.length,sent.rep[1]&&sent.rep[1].note];
const pl=await ctx.newPage();pl.on('pageerror',e=>{if(!/boom-test/.test(e.message))errs.push('P '+e.message)});await pl.goto('http://forge.test/Player.html');await pl.waitForTimeout(2000);
r.playerGate=await pl.evaluate(()=>!!document.getElementById('licO'));
await pl.evaluate(()=>{setTimeout(()=>{throw new Error('boom-test')},10)});await pl.waitForTimeout(300);r.plRep=await pl.evaluate(()=>!!document.getElementById('gfRep'));
await ctx.close()}
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
