const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({acceptDownloads:true});const p=await ctx.newPage({viewport:{width:1400,height:950}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const o={};
 toggleMode();o.simpleHidesEb=getComputedStyle([...document.querySelectorAll('.menu')].find(m=>/Eberron/.test(m.textContent))).display==='none';o.simpleHidesLand=[...document.querySelectorAll('.mdrop button')].filter(x=>/openLandmarks/.test(x.getAttribute('onclick'))).every(x=>x.classList.contains('adv'));toggleMode();o.fullShows=getComputedStyle([...document.querySelectorAll('.menu')].find(m=>/Eberron/.test(m.textContent))).display!=='none';
 favToggle('openCity()');favToggle('openVillain()');o.favs=document.getElementById('favBar').textContent;
 document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'?',bubbles:true}));o.keys=/Keyboard shortcuts/.test(document.getElementById('ebO').textContent);
 document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));o.escClosed=!document.getElementById('ebO').classList.contains('vi');
 dmGotRoll({kind:'react',e:'🔥',who:'Aria',id:'rx1'});o.rx=JSON.stringify(tableState().rx);o.floated=document.querySelectorAll('.flt').length;
 // predictions + home + legends
 const c=CITIES.find(x=>x[0]==='sharn');REN.city='sharn';moveHome('sharn');o.home=homeId();o.homebrewKept=typeof REN.home==='object';
 window.showDice=function(n,cb){cb(15)};S=fresh('weapon');S.owner='Aria';pick(3);confirmMaterial();o.homeBonus=S.awBonus;let g=0;
 while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){o.gz=tableState().gz;['Shattered','Plain','Fine','Wondrous','Legendary'].forEach((t,i)=>dmGotRoll({kind:'guess',g:t,who:'P'+i,id:'g'+i}));awaken(18)}else next()}
 o.tier=cutStyle(S.done.tFrac||0,!!S.done.shattered).w;o.guessLog=[...document.querySelectorAll('#log *')].map(x=>x.textContent).filter(t=>/called it/.test(t)).slice(0,1).join('');
 saveArmory();const a=armory();const it=a[a.length-1];o.armN=a.length;
 dmGotRoll({kind:'legend',item:String(it&&it.date),t:'Felled the Ashen Drake with one blow',who:'Aria',id:'lg1'});o.legq=legq().length;
 const d0=(armory().find(x=>x.date===it.date).mem||[]).length;legOk(0,1);o.deedAdded=(armory().find(x=>x.date===it.date).mem||[]).length-d0;
 vForge();o.villain=villain().items.length+' '+villain().items[0].n;
 openPrep();o.prep=/Villain items still out there/.test(document.getElementById('ebO').textContent);
 return o});
console.log(JSON.stringify(r));
// map pop has the home button
const mp=await p.evaluate(()=>{openCity();CSEL='wroat';MAPX.pop=1;mapPop();return document.getElementById('cmapPop').textContent});console.log('pop',/Move the smithy here/.test(mp));
// player
const q=await ctx.newPage({viewport:{width:1100,height:900}});q.on('pageerror',e=>errs.push('P:'+e.message));await q.goto('file://'+ROOT+'Player.html');await q.waitForTimeout(1200);
const pr=await q.evaluate(()=>{PL.name='Aria';const f={presence:{role:'dm',st:{forge:'Weapon',stage:'Awakening',kind:'awaken',bench:[1,1,'Aria'],fp:1,inst:3,c:{flame:2},gz:1,rx:[]}}};window.dmPeer=()=>f;plRender();const o={};o.react=!!document.querySelector('#pReact');o.guessBtns=/Predict the Awakening/.test(document.getElementById('pReact').textContent);
 const sent=[];const ps=plSend;window.plSend=function(r){sent.push(r.kind+':'+(r.e||r.g||''));};plReact('👏');plGuess('Fine');o.sent=sent.join(',');o.afterGuess=/You predicted/.test(document.getElementById('pReact').textContent);
 MYI['123']=parseItem({name:'Ember Brand, the Test',tier:'Legendary',forge:'Weapon',pw:[['Ember','+1d6 fire on a hit']],c:{flame:5,iron:2}},'123');o.btns=/Save as image/.test(itemBody(MYI['123']))&&/Tell its legend/.test(itemBody(MYI['123']));
 window.prompt=()=>'Slew the wyvern';plLegend('123');o.legendSent=sent.slice(-1)[0];return o});
console.log('player',JSON.stringify(pr));
const [dl]=await Promise.all([q.waitForEvent('download',{timeout:8000}).catch(()=>null),q.evaluate(()=>plImage('123'))]);console.log('image',dl?dl.suggestedFilename():'none');
if(dl){await dl.saveAs(require('os').tmpdir()+'/forge-card.png')}
// TV floats new reactions
const t=await ctx.newPage();t.on('pageerror',e=>errs.push('TV:'+e.message));await t.goto('file://'+ROOT+'Player.html?tv');await t.waitForTimeout(1000);
const tv=await t.evaluate(()=>{const f={presence:{role:'dm',st:{forge:'Weapon',stage:'Q',kind:'method',fp:1,inst:3,c:{flame:2},rx:[['🔥','a']]}}};window.dmPeer=()=>f;plRender();const before=document.querySelectorAll('.flt').length;f.presence.st.rx=[['🔥','a'],['😱','b']];plRender();return before+' -> '+document.querySelectorAll('.flt').length});console.log('tv floats',tv);
console.log('errs',errs);await b.close()})();
