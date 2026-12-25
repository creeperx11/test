// Batch O1: five essence levels, new point gains, packed saves with a second copy in IndexedDB.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const o={};
 o.tiers=[2,3,5,7,8,10,11,13,14].map(resTier);o.ab=ESS_ORDER.filter(e=>ESS[e].ab.length!==4);
 // essence gains: legendary 3, nat20 4
 const row={ess:['flame'],name:'x'};window.S=window.S||{};const c=essenceCounts([{row:row,outcome:'legendary'},{row:row,outcome:'nat20'},{row:row,outcome:'great'},{row:row,outcome:'basic'}]);o.gain=c.flame;
 // resonance items for a level V essence
 const D={an:{res:[{e:'flame',n:14,t:5}]}};o.items=resonanceItems(D).map(x=>x.pb||'');
 // packed saves
 const big=JSON.stringify(Array.from({length:3000},(_,i)=>({name:'Item '+i,owner:'Ana',ess:['flame','frost'],powers:['Once per short rest, your next hit deals +2d6 fire.']})));
 GFS.limit=0;GFS.packNow();const t0=performance.now();localStorage.setItem('grandforge.o1test',big);o.ms=Math.round(performance.now()-t0);
 o.back=localStorage.getItem('grandforge.o1test')===big;GFS.limit=2.5e6;o.ratio=+(GFS.stored()/GFS.raw()).toFixed(2);o.rawLen=big.length;
 localStorage.setItem('other.key',big);o.otherPlain=localStorage.getItem('other.key')===big;localStorage.removeItem('other.key');
 // nearly full storage: a big save that only fits packed
 localStorage.removeItem('grandforge.o1test');let junk='';for(let i=0;i<2300000;i++)junk+=String.fromCharCode(33+Math.floor(Math.random()*90));
 try{Storage.prototype.setItem.call(localStorage,'zz.junk',junk)}catch(e){o.junkErr=e.name}
 const huge=big+big+big;let wrote=true;try{localStorage.setItem('grandforge.o1huge',huge)}catch(e){wrote=e.name}o.fullWrite=wrote;o.fullBack=localStorage.getItem('grandforge.o1huge')===huge;
 localStorage.removeItem('zz.junk');localStorage.removeItem('grandforge.o1huge');localStorage.setItem('grandforge.o1test',big);
 GFS.flush();return o});
await p.waitForTimeout(1500);
await p.reload();await p.waitForTimeout(3500);
r.afterReload=await p.evaluate(()=>(localStorage.getItem('grandforge.o1test')||'').length);
r.mirror=await p.evaluate(()=>new Promise(res=>GFS.mirrorInfo(m=>res(m))));
// wipe local storage then restore from the second copy
r.restored=await p.evaluate(()=>new Promise(res=>{const len=localStorage.getItem('grandforge.o1test').length;localStorage.clear();GFS.restore(n=>res([n>0,(localStorage.getItem('grandforge.o1test')||'').length===len]))}));
r.health=await p.evaluate(()=>{openHealth();return new Promise(res=>setTimeout(()=>res(/Second copy/.test(document.getElementById('ebB').innerText)),800))});
await p.evaluate(()=>localStorage.removeItem('grandforge.o1test'));
console.log(JSON.stringify(r));
if(JSON.stringify(r.tiers)!=='[0,1,2,2,3,3,4,4,5]'||r.ab.length)errs.push('levels');
if(r.gain!==10)errs.push('gain');
if(r.items.filter(x=>x==='ASCENDANT').length!==1||r.items.filter(x=>x==='APEX').length!==1||r.items.filter(x=>x==='SIGNATURE').length!==1)errs.push('items');
if(r.fullWrite!==true||!r.fullBack)errs.push('full storage');
if(!r.back||r.ratio>0.5||!r.otherPlain||r.afterReload!==r.rawLen)errs.push('packing');
if(!r.mirror||r.mirror.n<1||!r.restored[0]||!r.restored[1]||!r.health)errs.push('second copy');
if(r.ms>800)errs.push('slow');
console.log('errs',errs);await b.close()})();
