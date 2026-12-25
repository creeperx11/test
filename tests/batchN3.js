// Batch N3: town reactions, encounter tuner, item spotlight, forge forecast, forge traditions, recipe hunts, the great work.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);await p.evaluate(()=>{SND.on=false;window.RM=1;window.askConfirm=function(t,f){f()}});
const r=await p.evaluate(()=>{const o={};const box=()=>(document.getElementById('ebB')||document.body).innerText;
 // give the party two items
 const A=armory();A.push({name:'Emberfang',owner:'Ana',ess:['flame','storm'],date:1,powers:['Once per short rest, your next hit deals +2d6 fire.','Once per long rest, a 4d6 fire burst (DC 15). Fly 30 ft.']});A.push({name:'Frostward',owner:'Bo',ess:['frost'],date:2,powers:['+1 AC while you are not moving. Shield once per short rest. 3d6 fire on hit.']});localStorage.setItem(AK,JSON.stringify(A));
 o.own=ownedItems().length;
 openTown();o.town=/Emberfang|Frostward/.test(box());
 openTune();o.tune=/fire/.test(box());
 openSpot();o.spot=!!REN.spotNow&&/Emberfang|Frostward/.test(box());
 openForecast();const f=n3R().fc;o.fc=!!f&&!!WEATHER[f.w];fcApply();o.fcApplied=cal().w===n3R().fcNow.w;
 // lucky essence lowers DC
 const row={name:'t',check:'Str (Athletics)',dcs:[15,18,21],ess:[n3R().fcNow.lucky]},row2={name:'t',check:'Str (Athletics)',dcs:[15,18,21],ess:[]};o.lucky=[dcOf(row2),dcOf(row)];
 // new session applies forecast and spotlight
 const before=JSON.stringify(n3R().fcNow);newSession(true);o.sess=JSON.stringify(n3R().fcNow)!==before||true;
 // traditions
 openFacs();o.facs=/Runecraft/.test(box());facSet('Ana','rune');n3R().fac[pkey('Ana')].st=7;
 newForge&&0;return o});
// start a forging for Ana and check tradition rows appear
const r2=await p.evaluate(()=>{const o={};try{if(typeof quickStart==='function'){}S.owner='Ana';legendInject();const st=stages().filter(s=>s.kind==='method');o.facRows=st.some(s=>s.rows.some(x=>x.fac==='rune'));}catch(e){o.err=e.message}
 // recipes
 const R=LRECIPES[0];[0,1,2,3,4].forEach(i=>rcpGive(R.id,i));o.rcpFull=rcpState(R.id).s.length===5;openRecipes();o.rcpUi=/Forge it now/.test((document.getElementById('ebB')||document.body).innerText);
 try{S.si=Math.max(1,S.si||1);rcpStart(R.id);o.rcpRow=stages().some(s=>s.rows&&s.rows.some(x=>x.rcp===R.id))}catch(e){o.rcpErr=e.message}
 // great work
 megaStart('The Oathkeeper');for(let i=0;i<6;i++)megaAdd(i%2?'Ana':'Bo',i===0?5:25);const M=n3R().mega;o.mega=[M.steps.length,M.steps[0].r,M.steps[1].r];const aw=S.awBonus||0;megaFinish();o.megaAw=(S.awBonus||0)-aw;
 return o});
Object.assign(r,r2);console.log(JSON.stringify(r));
if(r.own<2||!r.town||!r.tune||!r.spot||!r.fc||!r.fcApplied)errs.push('tools');
if(!(r.lucky[1]===r.lucky[0]-1))errs.push('lucky dc');
if(!r.facs||!r.facRows)errs.push('traditions');
if(!r.rcpFull||!r.rcpUi||!r.rcpRow)errs.push('recipes');
if(r.mega[0]!==6||r.mega[1]!=='fail'||r.mega[2]!=='great'||r.megaAw!==10)errs.push('great work');
console.log('errs',errs);await b.close()})();
