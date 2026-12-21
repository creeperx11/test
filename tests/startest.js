const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
// DM-side uses
console.log(await dm.evaluate(()=>{SND.on=false;RM=true;REN.xp=0;REN.wallet={};saveRen();const out=[];const go=()=>{S=fresh('weapon');S.xrCount=2;pick(4);confirmMaterial()};
 go();S.picks[cur().id]=0;strike(2);const was=S.res[cur().id].outcome;applyStar('rewind','','DM');out.push('rewind: '+was+' → '+S.res[cur().id].outcome);
 go();const c0=essenceCounts().frost;applyStar('starEss','frost','DM');out.push('star-touched: frost '+c0+' → '+essenceCounts().frost);
 go();S.picks[cur().id]=0;applyStar('starfall','','DM');strike(3);out.push('starfall: natural 3 → '+S.res[cur().id].outcome);
 go();S.starBond=0;applyStar('starBond','','DM');out.push('starbinding flag '+S.starBond);
 go();const b0=awakenPreview().base;applyStar('starWish','','DM');out.push('wish: base '+b0+' → '+awakenPreview().base);
 const run=(nat,setup)=>{go();setup();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=0;if(!S.res[st.id])strike(12);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(5);else next()}else{if(setup.crit)S.inst=20;awaken(nat)}}return S.done};
 let a=run(11,()=>{});let t0=a.tIdx;let bb=run(11,()=>applyStar('starTier','','DM'));out.push('ascension: same rolls tier index '+t0+' → '+bb.tIdx);
 const w=()=>applyStar('starWard','','DM');w.crit=1;let c=run(1,w);out.push('star ward: Critical natural 1 → shattered '+c.shattered+', curse '+(c.curse?c.curse.n:'none'));
 let s=run(15,()=>applyStar('starSig','','DM'));out.push('starlight signature: gifts '+s.gifts.map(g=>g.n).join(', '));
 return out.join('\n')}));
await dm.evaluate(()=>{closeO('resO');S=fresh('weapon');S.xrCount=2;render()});
// players: earn by a natural 1, receive shards from the DM, spend at the altar, starfall on a call
const pl=await ctx.newPage();pl.on('pageerror',e=>errs.push('pl '+e.message));await pl.goto('http://forge.test/?guest#player');await pl.waitForURL('**/Player.html');await pl.evaluate(()=>{SND.on=false});await pl.fill('#pName','Aria');await dm.waitForTimeout(500);
await dm.evaluate(()=>{pick(4);confirmMaterial();S.picks[cur().id]=0;render();askRoll('check')});await pl.waitForSelector('button:has-text("Skip it and roll")');
await pl.evaluate(()=>{window._d=d;d=function(n){return n===20?1:_d(n)}});await pl.click('button:has-text("Skip it and roll")');await pl.evaluate(()=>{d=_d});
await pl.waitForFunction(()=>(WAL.shards||0)===1,null,{timeout:8000});console.log('Aria rolled a natural 1: her shards',await pl.evaluate(()=>WAL.shards),'| forge shards',await dm.evaluate(()=>REN.shards||0));
await dm.evaluate(()=>{const w=walletOf('Aria');w.shards=10;saveRen();walletPush()});await pl.waitForFunction(()=>WAL.shards===10);
await pl.evaluate(()=>plStar('starWish'));await dm.waitForTimeout(600);console.log('Aria wish: DM S.wish',await dm.evaluate(()=>S.wish),'| her shards',await pl.evaluate(()=>WAL.shards));
await dm.evaluate(()=>{next();if(cur().kind==='event'){applyEvent(5);next()}S.picks[cur().id]=0;render();askRoll('check')});await pl.waitForSelector('text=Starfall Strike (3 Star Shards)');await pl.check('text=Starfall Strike (3 Star Shards)');
await pl.evaluate(()=>{d=function(n){return n===20?4:_d(n)}});await pl.click('button:has-text("Skip it and roll")');await pl.evaluate(()=>{d=_d});
await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000});console.log('Aria starfall on a 4:',await dm.evaluate(()=>S.res[cur().id].outcome),'| her shards',await dm.evaluate(()=>walletOf('Aria').shards));
await pl.evaluate(()=>document.getElementById('pShop').scrollIntoView());await pl.waitForTimeout(300);await pl.screenshot({path:D+'star_pl.png'});
// armory uses
await dm.evaluate(()=>{REN.shards=10;saveRen();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=0;if(!S.res[st.id])strike(18);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(8);else next()}else awaken(17)}});await dm.waitForTimeout(1200);
console.log(await dm.evaluate(()=>{closeO('resO');localStorage.removeItem('grandforge.armory.v1');saveArmory();armStar(0,'xp');armStar(0,'echo');const x=armory()[0];return'armory: xp '+x.xp+' echoes awake '+x.ech.filter(e=>e.done).length+' shards left '+REN.shards}));
await dm.evaluate(()=>{closeO('armO');openWorkshop()});await dm.waitForTimeout(300);await dm.evaluate(()=>document.querySelector('#wsB h4:nth-of-type(1)')&&document.querySelectorAll('#wsB h4')[0].scrollIntoView());await dm.screenshot({path:D+'star_dm.png'});
console.log('errs',errs);await b.close()})();
