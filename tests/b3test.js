const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce',acceptDownloads:true});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));dm.on('dialog',d=>d.accept('Hydra-Bane'));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('aria '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');await dm.waitForTimeout(800);
// homebrew material + technique + supply
const hbr=await dm.evaluate(()=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');HBF={k:'mat',f:S.forge};openHomebrew();document.getElementById('hb_n').value="Vexarith's Scale";document.getElementById('hb_e1').value='flame';document.getElementById('hb_e2').value='crown';document.getElementById('hb_p').value='Resist fire.';hbAdd();
  HBF.k='m';openHomebrew();document.getElementById('hb_n').value='Dragonfire Folding';document.getElementById('hb_e1').value='flame';document.getElementById('hb_dc').value='16';document.getElementById('hb_o0').value='+1d4 fire';hbAdd();
  HBF.k='sup';openHomebrew();document.getElementById('hb_n').value="Saint Ilsa's Oil";document.getElementById('hb_fx').value='calm';document.getElementById('hb_amt').value='3';hbAdd();closeO('hbO');
  const st=F().stages[0],m=F().stages.find(s=>s.kind==='method');return{mat:st.rows.some(r=>r.hb&&r.name==="Vexarith's Scale"),tech:m.rows.some(r=>r.hb&&r.name==='Dragonfire Folding'),sup:!!mkt(hb().sup[0].id),rows:st.rows.length}});
console.log('homebrew:',JSON.stringify(hbr));
// expedition: force a 20 roll
const ex=await dm.evaluate(()=>new Promise(r=>{const sd=window.showDice;window.showDice=(n,cb)=>cb(20);expRoll('ashen');window.showDice=sd;syncTrophyRows();r({count:trophyCount('x_wyrmcinder'),row:F().stages[0].rows.some(x=>x.trophy==='x_wyrmcinder')})}));
console.log('expedition:',JSON.stringify(ex));
// forge an item with the homebrew material, then sets and evolution
const it=await dm.evaluate(()=>{const st=F().stages[0];pick(st.rows.findIndex(r=>r.name==="Vexarith's Scale"));confirmMaterial();S.owner='Aria';const sup=hb().sup[0];REN.dmInv=REN.dmInv||{};REN.dmInv[sup.id]=1;S.inst=6;dmUse(sup.id);const instAfter=S.inst;closeO('wsO');
  let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])rollEvent&&rollEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}
  closeO('resO');S.xrCount=2;saveArmory();const A=armory();A[0].owner='Aria';const dom=A[0].dom;A.unshift(Object.assign({},A[0],{date:new Date(Date.now()+9).toISOString(),name:'Twin Guard',forge:DATA.armor.title,tier:DATA.armor.awaken[4].tier,owner:'Aria',dom:dom,pw:[],mem:[]}));
  A[1].mem=Array.from({length:9},(_,k)=>({t:'deed '+k}));localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));itemsPush();return{instAfter,sets:Object.keys(setMap()).length,setText:(setOf(A[0])||[])[2],evoReady:evoReady(A[1])}});
console.log('item/sets:',JSON.stringify(it));
await a.waitForFunction(()=>Object.values(MYI).some(i=>i.set)&&Object.values(MYI).some(i=>i.evr),null,{timeout:8000});
const pid=await a.evaluate(()=>Object.keys(MYI).find(k=>MYI[k].evr));await a.evaluate(id=>plAsk(id,'evolve'),pid);
await dm.waitForFunction(()=>(NET.asks||[]).some(q=>q.sku==='evolve'),null,{timeout:8000});await dm.evaluate(()=>askDo(NET.asks.find(q=>q.sku==='evolve').id));await dm.click('#askY');await dm.waitForTimeout(300);
const ev=await dm.evaluate(()=>{const x=armory().find(z=>z.evo);return x?{name:x.name,tier:x.tier,evo:x.evo,pw:x.pw[x.pw.length-1].t}:null});console.log('evolved:',JSON.stringify(ev));
await a.waitForFunction(()=>Object.values(MYI).some(i=>i.ev),null,{timeout:8000});console.log('player sees evolved form: true');
// player card picture
await a.evaluate(()=>{ptab&&ptab('items')});const [dl]=await Promise.all([a.waitForEvent('download'),a.evaluate(id=>plCard(id),pid)]);const p=await dl.path();console.log('card png bytes:',fs.statSync(p).size,dl.suggestedFilename());
// chronicle
const ch=await dm.evaluate(()=>{const h=chronHtml();return{entries:(REN.chron||[]).length,hasItem:/Vexarith|Twin Guard|Evolved|evolved/.test(h),found:/Wyrm Cinder/.test(h)}});console.log('chronicle:',JSON.stringify(ch));
// display + tour
await dm.evaluate(()=>{dispSet('size','l');dispSet('cb',true)});await dm.waitForTimeout(400);const dp=await dm.evaluate(()=>{const fs=document.documentElement.style.fontSize+'/'+getComputedStyle(document.documentElement).fontSize+'/'+localStorage.getItem('grandforge.display'),cb=document.body.classList.contains('cbm');dispSet('size','');dispSet('cb',false);tourStart(true);const shown=!!document.getElementById('tourB');tourNext();tourNext();const two=document.getElementById('tourB').textContent.slice(0,40);tourEnd();return{fs,cb,shown,two,ended:!document.getElementById('tourB')}});
console.log('display/tour:',JSON.stringify(dp));
const pt=await a.evaluate(()=>{tourStart(true);const t=document.getElementById('tourB').textContent.slice(0,30);tourEnd();openDisplay();const o=getComputedStyle(document.getElementById('dispO')).display;closeO('dispO');return{t,o}});console.log('player tour/display:',JSON.stringify(pt));
console.log('errs',errs);await b.close()})();
