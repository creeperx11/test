const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1400,height:900},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.waitForTimeout(1800);
const r={};r.wizardOnFirstVisit=await dm.evaluate(()=>!!document.getElementById('wizBan'));await dm.evaluate(()=>openSetup());
await dm.evaluate(()=>{document.getElementById('wzP').value='Aria\nBram';document.getElementById('wzA').value='14';setupDone();SND.on=false});r.wizard=await dm.evaluate(()=>awCap()+' '+Object.keys(REN.wallet||{}).join(','));
const mk=async n=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName',n);return p};
const aria=await mk('Aria'),bram=await mk('Bram');await dm.waitForTimeout(900);
// 3. requests
await aria.evaluate(()=>{document.querySelector('#pItems details.myi')&&(document.querySelector('#pItems details.myi').open=true);WF.f='ranged';WF.e='storm';document.getElementById('wfN').value='a storm longbow';plWish()});
await dm.waitForFunction(()=>wishes().length===1,null,{timeout:8000});r.wish=await dm.evaluate(()=>{const w=wishes()[0];const t=w.who+' '+w.f+' '+w.e+' '+w.note;wishStart(w.id);return t+' -> bench for '+S.owner+' '+S.forge+', left '+wishes().length});
// two finished items for Aria and Bram (Flame-heavy) to test feed/party/compare/replay/foundry
await dm.evaluate(()=>{function forge(owner){S=fresh('weapon');S.owner=owner;S.xrCount=2;pick(3);confirmMaterial();let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(13);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;save();awaken(10)}else next()}closeO('resO');saveArmory()}
  forge('Aria');forge('Bram');forge('Aria');const a=armory();a[0].owner='Aria';a[1].owner='Bram';a[2].owner='Aria';localStorage.setItem(AK,JSON.stringify(a));walletPush()});
r.party=await dm.evaluate(()=>JSON.stringify(partySyn().map(p=>p.n)));
await aria.waitForFunction(()=>(WAL.ps||[]).length>0,null,{timeout:8000}).then(()=>r.partyOnPlayer=true,()=>r.partyOnPlayer=false);
// 6. skill points earned and spent
r.sp=await dm.evaluate(()=>walletOf('Aria').sp);
await aria.waitForFunction(()=>(WAL.sp||0)>0,null,{timeout:8000});await aria.evaluate(()=>plPerk('thrift'));await dm.waitForFunction(()=>(walletOf('Aria').perks||{}).thrift,null,{timeout:8000});
r.perk=await dm.evaluate(()=>{S=fresh('weapon');S.owner='Aria';const c0=S.cat;pick(3);confirmMaterial();return 'reagents '+c0+' -> '+S.cat+', points left '+walletOf('Aria').sp});
// 4. feed
r.feed=await dm.evaluate(()=>{const a=armory();const t0=a[0].tier,n0=a.length;for(let k=0;k<6;k++){const b=armory();b.push(Object.assign({},b[1],{date:Date.now()+k+1,owner:''}));localStorage.setItem(AK,JSON.stringify(b))}let a2=armory();while(a2.length>1){armFeed(0,a2.length-1);a2=armory()}return t0+' -> '+armory()[0].tier+' (fed '+(armory()[0].fed||0)+')'});
// 10 compare / 8 replay / 9 foundry on fresh items
await dm.evaluate(()=>{function forge(owner){S=fresh('armor');S.owner=owner;S.xrCount=2;pick(3);confirmMaterial();let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;save();awaken(12)}else next()}closeO('resO');saveArmory()}forge('Bram')});
r.compare=await dm.evaluate(()=>{CMP=[];armCmp(0);armCmp(1);return document.getElementById('cmpO').classList.contains('vi')+' rows '+document.querySelectorAll('#cmpB tr').length});
await dm.evaluate(()=>{closeO('cmpO');armReplay(0)});await dm.waitForTimeout(3500);r.replay=await dm.evaluate(()=>document.querySelectorAll('#rplL .rpls').length+' steps shown of '+armory()[0].hist.length);
r.foundry=await dm.evaluate(()=>{const o=foundryOf(armory()[0]);return o.type+' '+o.system.rarity+' AC '+(o.system.armor&&o.system.armor.value)+' desc '+o.system.description.value.length});
// 7. patron challenges
r.chal=await dm.evaluate(()=>{const c=chalOf('vulkar');CHAL.forEach(x=>x._ok=x.ok);CHAL.forEach(x=>x.ok=()=>true);S.patron='vulkar';const f0=(favour().vulkar||0),s0=REN.shards||0;chalCheck({tFrac:.9,an:{fus:[]}});CHAL.forEach(x=>x.ok=x._ok);openChal();return c.d+' | favour '+f0+'->'+favour().vulkar+' shards '+s0+'->'+REN.shards+' | cards '+document.querySelectorAll('#chalB .mkt>div').length+' done again? '+chalOf('vulkar').done});
// 12. sound
r.sound=await dm.evaluate(()=>{openSound();fanfare(1);ambAccent(true);return typeof sndOut+' '+document.querySelectorAll('#sndxB input').length+' controls'});
// 2. character link on the player
r.charLink=await aria.evaluate(()=>{MYI.t1=parseItem({name:'Test Axe',tier:'Rare',forge:'Weapon',sb:['Greataxe (martial melee weapon)','Attack: +2 + your Str modifier + proficiency','Damage: 1d12 + 2 slashing + your Str modifier'],pw:[]},'t1');MYI.t2=parseItem({name:'Test Plate',tier:'Rare',forge:'Armor',sb:['Breastplate (Medium Armor)','AC 16 (base 14, +2 magic)'],pw:[]},'t2');chrSet('str',18);chrSet('dex',16);chrSet('prof',3);return chrLine(MYI.t1)+' | '+chrLine(MYI.t2)}).then(s=>s.replace(/<[^>]+>/g,''));
// 1. cloud save with an in-memory store
r.cloud=await dm.evaluate(async()=>{const store={};const col=p=>({doc:id=>({set:async d=>{store[p+'/'+id]=JSON.parse(JSON.stringify(d))},get:async()=>({exists:!!store[p+'/'+id],data:()=>store[p+'/'+id]})})});CLOUD.db={collection:col};CLOUD.uid='u1';CLOUD.ready=true;const before=localStorage.getItem('grandforge.armory.v1')||localStorage.getItem(AK);await cloudSave(true);window.__store=store;localStorage.setItem(AK,'[]');window.__n=Object.keys(store).length;return Object.keys(store).length+' docs saved, armory '+(before||'').length+' chars'});
await dm.evaluate(()=>cloudLoad(true));await dm.waitForTimeout(2500);r.cloudRestore=await dm.evaluate(()=>'items after restore: '+armory().length).catch(e=>'page reloaded: '+e.message.slice(0,40));
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
