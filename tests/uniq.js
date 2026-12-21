const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false;localStorage.removeItem('grandforge.renown');REN.shards=5;saveRen();render()});
// commission board + shards at the material step
await dm.evaluate(()=>{S=fresh('weapon');render();pick(0)});await dm.click('summary:has-text("Commission board")');await dm.click('summary:has-text("Star Shards")');await dm.screenshot({path:D+'u_mat.png'});
const offers=await dm.evaluate(()=>commissionOffers().map(c=>c.id));console.log('offers:',offers.join(','));
await dm.evaluate(()=>{takeCommission('winter');useShard('ess','frost');useShard('ess','frost');useShard('cat')});
console.log('shards left',await dm.evaluate(()=>REN.shards),'xess',await dm.evaluate(()=>JSON.stringify(S.xess)),'cat',await dm.evaluate(()=>S.cat));
await dm.evaluate(()=>confirmMaterial());
// a crossroads card (force the chance), choose by hand
await dm.evaluate(()=>{S.picks[cur().id]=0;strike(18);Math._r=Math.random;Math.random=()=>0.1;next();Math.random=Math._r});
await dm.waitForTimeout(300);console.log('card open:',await dm.evaluate(()=>document.getElementById('xrO').classList.contains('vi')),await dm.evaluate(()=>CROSSROADS[XR.i].n));
await dm.screenshot({path:D+'u_xr.png'});
const before=await dm.evaluate(()=>({fp:S.fp,inst:S.inst,cat:S.cat,si:S.si}));await dm.evaluate(()=>chooseCrossroads(0));
console.log('after choice:',JSON.stringify(before),'→',JSON.stringify(await dm.evaluate(()=>({fp:S.fp,inst:S.inst,cat:S.cat,si:S.si,next:S.nextMod,gifts:S.gifts.length,scars:S.scars.length}))));
// a vote with two players
const pg=async()=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push('pl '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});return p};
const a=await pg(),c=await pg();await a.fill('#pName','Aria');await c.fill('#pName','Bram');await dm.waitForTimeout(500);
await dm.evaluate(()=>{while(cur().kind!=='method'||S.res[cur().id]){if(cur().kind==='event'&&!S.res[cur().id])applyEvent(5);else{Math._r=Math.random;Math.random=()=>0.9;next();Math.random=Math._r}}S.picks[cur().id]=0;strike(15);Math._r=Math.random;Math.random=()=>0.1;next();Math.random=Math._r;voteCrossroads()});
await a.waitForSelector('.callrow button',{timeout:8000});await a.screenshot({path:D+'u_vote.png'});
const optNames=await a.evaluate(()=>[...document.querySelectorAll('#pCall .callrow button')].map(b=>b.textContent));
await a.click('#pCall .callrow button >> nth=1');await c.click('#pCall .callrow button >> nth=1');await dm.waitForTimeout(1500);
console.log('vote options:',optNames.join(' | '),'| decided:',await dm.evaluate(()=>S.hist.filter(h=>/Crossroads/.test(h.s)).map(h=>h.r).join(' / ')),'| card closed:',await dm.evaluate(()=>!document.getElementById('xrO').classList.contains('vi')));
// finish the forging: commission check, naming
await dm.evaluate(()=>{Math._r=Math.random;Math.random=()=>0.9;let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(19);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(8);else next()}else awaken(16)}Math.random=Math._r});
await dm.waitForTimeout(1200);
console.log('commission:',await dm.evaluate(()=>S.done.commission+' done='+S.done.cmDone+' frost='+S.done.an.c.frost+' flame='+S.done.an.c.flame),'| names:',await dm.evaluate(()=>nameOptions().join(' | ')));
await dm.screenshot({path:D+'u_res.png'});
await dm.evaluate(()=>renameItem('Grandmother\'s Last Winter'));await a.waitForTimeout(500);
console.log('player sees name:',await a.evaluate(()=>{const d=dmPeer();return d&&d.presence.st.item&&d.presence.st.item.name}));
console.log('errs',errs);await b.close()})();
