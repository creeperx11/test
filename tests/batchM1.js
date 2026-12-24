const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
const FIX=__P.join(__dirname,'fixtures');
(async()=>{const b=await chromium.launch();const r={};const errs=[];
async function dmWith(seed){const ctx=await b.newContext({viewport:{width:1366,height:820}});await ctx.route('http://forge.test/**',q=>q.fulfill({body:q.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
 if(seed)await ctx.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();for(const k in s)localStorage.setItem(k,s[k])},seed);
 const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));await dm.goto('http://forge.test/');await dm.waitForTimeout(2500);await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});return[ctx,dm]}
// 1. damaged save parts: renown cut off, armory with junk; a backup exists
{const good=JSON.stringify({coin:77,xp:5,wallet:{aria:{coin:12,inv:{}}}});const seed={'grandforge.renown':good.slice(0,20),'grandforge.armory.v1':JSON.stringify([null,{name:'',tier:5,date:'bad',pw:'x'},{name:'Twin, of A',tier:'Heroic',date:'2025-01-01T00:00:00.000Z'},{name:'Twin, of B',tier:'Heroic',date:'2025-01-01T00:00:00.000Z'}]),'grandforge.snaps':JSON.stringify([{t:Date.now()-3600e3,why:'test',d:{data:{'grandforge.renown':good}}}])};
 const [ctx,dm]=await dmWith(seed);
 r.repair=await dm.evaluate(()=>{const A=armory();return[REN.coin,A.length,A.map(x=>x.name).join('|'),new Set(A.map(x=>x.date)).size===A.length,Array.isArray(A[0].pw),!!localStorage.getItem('gfbroken.grandforge.renown'),REN.saveChk.n.length>3,REN.saveV]});
 r.health=await dm.evaluate(()=>{openHealth();return /Save check repaired/.test(document.getElementById('ebB').textContent)});
 r.newer=await dm.evaluate(()=>{REN.saveV=99;saveVersion();return new Promise(res=>setTimeout(()=>res(!!document.getElementById('svNew')),1000))});
 await ctx.close()}
// 2. every saved fixture from older versions loads cleanly and can still forge
r.old={};for(const f of (fs.existsSync(FIX)?fs.readdirSync(FIX):[]).filter(f=>/^save-.*\.json$/.test(f)).sort()){const seed=JSON.parse(fs.readFileSync(__P.join(FIX,f),'utf8'));const [ctx,dm]=await dmWith(seed);
 r.old[f]=await dm.evaluate(()=>{const out=[armory().length,REN.saveV];try{openArmory&&openArmory();openHealth();openBalReport();S=fresh('weapon');let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(8);else next()}else awaken(15)}saveArmory();out.push(armory().length)}catch(e){out.push('ERR '+e.message)}return out});await ctx.close()}
// 3. forget a player; what's new; take back a roll
{const [ctx,dm]=await dmWith(null);
 r.forget=await dm.evaluate(()=>{const w=walletOf('Aria');w.coin=50;w.ren=30;walletOf('Bram').coin=9;REN.stree={aria:['h1'],bram:['h1']};REN.chron=[{d:1,k:'smith',t:'Aria forged a blade'}];REN.rivals=[{a:'Bram',who:'Aria'},{who:'Bram'}];
  S=fresh('weapon');let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(8);else next()}else awaken(15)}saveArmory();armGive(0,'Aria');
  const o=plForgetAll('Aria',false);return[!!REN.wallet.aria,!!REN.wallet.bram,!!REN.stree.aria,REN.chron[0].t,REN.rivals.length,armory()[0].owner,o.items]});
 r.wn=await dm.evaluate(()=>{localStorage.removeItem('grandforge.wnSeen');openWhatsNew();return[/What's new/.test(document.getElementById('ebT').textContent),localStorage.getItem('grandforge.wnSeen')]});
 const p=await ctx.newPage();p.on('pageerror',e=>errs.push('P '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false;localStorage.setItem('grandforge.rollhold','on')});await p.fill('#pName','Cyra');await dm.waitForTimeout(800);
 const n0=await p.evaluate(()=>PL.rolls.length);
 await p.evaluate(()=>plSend({kind:'free',label:'oops',die:20,res:[3],nat:3,mod:0,total:3}));r.held=await p.evaluate(()=>[!!document.getElementById('holdB'),PL.rolls.length]);
 await p.evaluate(()=>holdCancel());await p.waitForTimeout(5500);r.cancel=await p.evaluate(()=>[!!document.getElementById('holdB'),PL.rolls.length]);
 await p.evaluate(()=>plSend({kind:'free',label:'real',die:20,res:[17],nat:17,mod:2,total:19}));await p.waitForTimeout(5600);r.sent=await p.evaluate(()=>[PL.rolls.length,PL.rolls[PL.rolls.length-1].label]);
 await dm.waitForTimeout(800);r.dmGot=await dm.evaluate(()=>players().some(q=>(q.presence.rolls||[]).some(x=>x.label==='real'))&&!players().some(q=>(q.presence.rolls||[]).some(x=>x.label==='oops')));
 r.n0=n0;await ctx.close()}
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
