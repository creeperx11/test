const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=[];
const p=await b.newPage({viewport:{width:1400,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{REN.begin=0;begApply();const o={};o.menus=[...document.querySelectorAll('.ngm>.menu>.mbtn')].map(b=>b.textContent.replace(' ▾','').trim());o.more=MLAYN;
 o.sections={};document.querySelectorAll('.ngm>.menu').forEach(m=>{o.sections[m.querySelector('.mbtn').textContent.replace(' ▾','').trim()]=[...m.querySelectorAll('.mh6')].map(h=>h.textContent)});
 // every tool appears exactly once (no duplicate function), each hub still opens its panel
 const keys={};let dup=[];document.querySelectorAll('.mdrop button').forEach(b=>{if(b.closest('.hubm'))return;const k=mlayKey(b);if(keys[k])dup.push(k);keys[k]=1});o.dup=dup;o.total=Object.keys(keys).length;
 o.hubs=HUBS.filter(H=>window[H[3][0][1]]).every(H=>document.getElementById('hub_'+H[0]));
 // Find a tool still finds a moved tool, with its new section
 fsIndex();const f=FSI.find(x=>/Contract of the day/.test(x.t));o.find=f?f.s:null;
 // a moved button still works
 openTonight();o.opens=document.getElementById('ebO').classList.contains('vi');closeO('ebO');
 // beginner view: a new DM sees only the first sections
 REN.begin=1;begApply();o.beg=[...document.querySelectorAll('.mdrop .mh6')].filter(h=>h.style.display!=='none').map(h=>h.textContent);REN.begin=0;begApply();
 o.extras=['tierSel','chkSel','momChk'].filter(id=>{const e=document.getElementById(id);return !(e&&e.closest('.mdrop'))});
 o.findIcon=document.getElementById('findBtn').getAttribute('aria-label');return o});
console.log(JSON.stringify(r));
const want=['🛠 Forge','🎒 Items','🎲 Session','👥 Party','🌍 World','⚙ Settings','📖 Help'];want.forEach(w=>{if(r.menus.indexOf(w)<0)bad.push('menu '+w)});
if(r.more)bad.push('tools without a home: '+r.more);if(r.dup.length)bad.push('dup '+r.dup);if(r.total<140)bad.push('few tools '+r.total);if(!r.hubs)bad.push('hubs');if(!r.find)bad.push('find');if(!r.opens)bad.push('opens');
if(r.beg.indexOf('At the anvil')<0||r.beg.indexOf('Forge rules')>=0)bad.push('beginner '+r.beg);if(r.extras.length)bad.push('lost menu controls '+r.extras);if(r.findIcon!=='Find a tool')bad.push('find icon');
const top=await p.evaluate(()=>{const f=document.getElementById('findBtn'),u=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='↶ Undo'&&b.offsetParent);return[Math.round(f.getBoundingClientRect().top),Math.round(u.getBoundingClientRect().top)]});if(top[0]!==top[1])bad.push('top bar wraps at 1400: '+top);
console.log(bad.length?'FAIL '+bad.join('; '):'pass');console.log('errs',JSON.stringify(errs));await b.close()})();
