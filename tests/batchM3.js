const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const c=await b.newContext();const h=fs.readFileSync(ROOT+'GrandForge.html','utf8');
await c.route('http://f.test/**',q=>q.fulfill({body:h,contentType:'text/html'}));await c.addInitScript(fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8'));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://f.test/');await p.waitForTimeout(2500);
const r=await p.evaluate(()=>{SND.on=false;RM=true;const o={};
 const W=DATA.weapon.awaken,rr=t=>rarityOf({forge:DATA.weapon.title,tier:t}).r;
 o.weapon=[rr('Masterwork'),rr("Veteran's"),rr('Heroic'),rr('Legendary'),magicBonus({forge:DATA.weapon.title,tier:'Legendary'})];
 o.arcaneCommon=rarityOf({forge:DATA.arcane.title,tier:'Common'}).r;
 o.mono=Object.keys(DATA).every(k=>{let hi=0,ok=true;DATA[k].awaken.forEach((t,i)=>{const x=RORD.indexOf(rarityOf({forge:DATA[k].title,tier:t.tier}).r);if(i>2&&x<hi)ok=false;hi=Math.max(hi,x)});return ok});
 const txt=JSON.stringify(DATA);o.words=[/\bDisadv\b/.test(txt),/Atk\/Dmg/.test(txt),/\bto to\b/.test(txt),/armour/i.test(txt),/Advantage/.test(txt),/saving throw/.test(txt)];
 const x={forge:DATA.weapon.title,tier:'Heroic',wt:0,pw:[]};const so=statOf(x);o.stat=!!(so&&so.lines&&so.lines.some(l=>/D&D rarity: Very Rare/.test(l)));
 o.fskdc=FSKDC.join(',');
 // one upgrade per check
 S=fresh('weapon');S.tier=0;S.owner='M3new';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else next()}
 const st=cur();S.picks[st.id]=0;S.h3=1;S.h5=1;S.h7=1;UI.approach='standard';strike(1);o.oneStep=S.res[st.id].outcome;
 // catch-up floor
 S=fresh('weapon');S.tier=9;S.owner='M3late';o.floor=fskNow();S.tier=0;o.floor0=fskNow();
 // rarity limits switch
 REN.rawRar=1;S=fresh('weapon');S.tier=0;const A=F().awaken,mi=stageMax(A);o.capped=[mi,rarityOf({forge:F().title,tier:A[mi].tier}).r];REN.rawRar=0;const mi2=stageMax(A);o.uncapped=mi2>=mi;
 openBalReport();o.report=!!document.querySelector('#ebB .rawrar');o.btn=!!document.getElementById('rawRarB');
 return o});
console.log(JSON.stringify(r));
const ok=r.weapon.join()==='uncommon,rare,very-rare,legendary,3'&&r.arcaneCommon==='uncommon'&&r.mono&&r.words.join()==='false,false,false,false,true,true'&&r.stat&&r.fskdc==='2,2,3,4,5,5,7,8,9,10'&&r.oneStep==='fail'&&r.floor===9&&r.floor0===0&&RORD_ok(r.capped)&&r.uncapped&&r.report&&r.btn;
function RORD_ok(c){return['common','uncommon'].includes(c[1])}
if(!ok)console.log('FAIL batchM3');console.log('errs',errs);await b.close()})();
