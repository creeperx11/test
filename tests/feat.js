const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm: '+e.message));
await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false});
// patrons: run a full forging with each new patron, invoking its boon where it applies
const out=await dm.evaluate(()=>{const res={};
 for(const k of ['oona','kethra','rust','hollis','cartographer','moss']){
  S=fresh('ranged');S.patron=k;pick(2);confirmMaterial();let g=0,used=false,info='';
  while(!S.done&&g++<80){const st=cur();
   if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=0;
     if(!S.res[st.id]){
       if(!used&&k==='rust'){useBoon('rust');used=true;strike(2);info='prophecy→'+S.res[st.id].outcome;continue}
       if(!used&&k==='hollis'){useBoon('hollis');used=true;info='mom '+S.mom}
       if(!used&&k==='kethra'&&S.si>3){const c=essenceCounts();const e=Object.keys(c).find(x=>c[x]>0);const fp=S.fp;useBoon('kethra',e);used=true;info='devour '+e+' '+c[e]+'→'+essenceCounts()[e]+' fp+'+(S.fp-fp)}
       if(!used&&k==='moss'){const c=essenceCounts();useBoon('moss');used=true;info='overgrow '+JSON.stringify(c)+'→'+JSON.stringify(essenceCounts())}
       strike(k==='rust'?3:12)}else next()}
   else if(st.kind==='event'){
     if(!S.res[st.id]){ if(k==='cartographer'&&!info){skipEvent();info='skipped '+S.res[st.id].row.name} else applyEvent(3)}
     else{ if(k==='oona'&&!used){const before=S.res[st.id].row.name;useBoon('oona');used=true;info='tide from '+before} next()}}
   else{ if(k==='cartographer'&&!used){const o=S.omen;useBoon('cartographer');used=true;info+=' redraw from '+o} awaken(11)}}
  res[k]={done:!!S.done,boon:S.boonUsed,info:info.slice(0,160),tier:S.done&&S.done.tier.tier};
 }
 // rust passive: fail costs 0 points
 S=fresh('weapon');S.patron='rust';pick(0);confirmMaterial();S.picks[cur().id]=0;const fp=S.fp;strike(2);res.rustFail=S.res[cur().id].outcome+' fp '+(S.fp-fp)+' inst '+S.res[cur().id].inst;
 // kethra fusion threshold
 S=fresh('weapon');S.patron='kethra';res.kethraNote='ok';
 return res});
console.log(JSON.stringify(out,null,1));
// campaign stages + dc list
console.log('stages:',await dm.evaluate(()=>[...document.querySelectorAll('#tierSel option')].map(o=>o.textContent).join(' | ')));
console.log('dcs for first row:',await dm.evaluate(()=>{const r=DATA.weapon.stages.find(s=>s.kind==='method').rows[0];return CAMPAIGN.map((c,i)=>dcOf(r,i)).join('/')}));
await dm.evaluate(()=>openCodex('dcs'));await dm.screenshot({path:D+'f1.png'});await dm.evaluate(()=>closeO('cdxO'));
await dm.evaluate(()=>{closeO('resO');openRenown()});await dm.screenshot({path:D+'f3.png'});
console.log('renown:',await dm.evaluate(()=>REN.xp+' '+Object.keys(REN.ach).join(',')));
await dm.evaluate(()=>{closeO('renO');S=fresh('armor');S.patron='none';render()});await dm.screenshot({path:D+'f4.png'});
console.log('errs',errs);await b.close()})();
