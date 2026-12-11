const {chromium}=require('playwright');const D=require('path').join(__dirname,'out')+'/';require('fs').mkdirSync(D,{recursive:true});(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','GrandForge.html')).href+'');await p.waitForTimeout(600);await p.evaluate(()=>{SND.on=false;localStorage.setItem('grandforge.mgknown',JSON.stringify({fletch:1,plate:1,orbit:1,mana:1}))});
// play each new game with Space presses so it ends
for(const g of ['fletch','plate','orbit','mana']){
  await p.evaluate(()=>openPractice());await p.click(`#pyB button[onclick="practice('${g}')"]`);
  await p.waitForFunction(()=>MG&&document.querySelector('#mgA .mgcd')===null&&document.querySelector('#mgA').children.length>0,null,{timeout:8000,polling:50});
  const t0=Date.now();while(Date.now()-t0<12000&&await p.evaluate(()=>!!MG)){if(g==='orbit'||g==='mana'){await p.keyboard.down(' ');await p.waitForTimeout(g==='mana'?900:400);await p.keyboard.up(' ');await p.waitForTimeout(300)}else{await p.keyboard.press(' ');await p.waitForTimeout(600)}}
  await p.waitForFunction(()=>!MG,null,{timeout:15000});console.log(g,'→',await p.evaluate(()=>PY.last));
}
const o=await p.evaluate(()=>{closeO('pyO');SND.on=false;RM=true;const r={};
 r.forgeGames={};for(const k in FORGE_GAMES){S=fresh(k);const sts=stages().filter(s=>s.kind==='method');const used=new Set();let bad=0;sts.forEach(st=>st.rows.forEach(row=>{const g=rowGames(k,st,row);if(new Set(g).size!==3)bad++;g.forEach(x=>{used.add(x);if(FORGE_GAMES[k].indexOf(x)<0)bad++})}));r.forgeGames[k]=[...used].join(',')+(bad?' BAD '+bad:'')}
 S=fresh('ranged');S.xrCount=2;pick(3);confirmMaterial();pick(2);r.rangedPick=mgFor(cur());
 // supplies
 S=fresh('weapon');S.xrCount=2;S.hired=[tavern()[0].id];pick(5);confirmMaterial();pick(1);
 r.sup={};['hourglass','runestone','salve','catalyst','anchor','embers','fork'].forEach(k=>{const ok=applySupply(k,'','DM');r.sup[k]=ok});
 r.flags=JSON.stringify({ev:S.evTwice,nc:S.noCurse,fc:S.fusCap,pf:S.parFree,ew:S.echoWake,fp:S.fp});
 // altar
 REN.shards=30;saveRen();r.alt={};['starHands','starOmen','starCalm','starFuse','starEcho'].forEach(k=>{S.inst=5;r.alt[k]=applyStar(k,'','DM')+(k==='starCalm'?' inst '+S.inst:'')});
 // finish: echo woken?
 let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(19);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(8);else next()}else awaken(20)}
 r.echoes=(S.done.echoes||[]).map(e=>e.n+(e.done?' (awake)':'')).join(', ');
 // ranks
 r.ranks=RANKS.length+' forge ranks, '+RANK_PERKS.length+' perks; '+PRANKS.length+' player ranks, '+PPERKS.length+' player perks';
 REN.xp=9000;saveRen();const S0=fresh('weapon');r.rank9={cat:S0.cat,dc:rankDc(),name:RANKS[rk()][1]};REN.xp=0;saveRen();
 // echo variety: how many distinct echoes appear over 40 awakenings
 const seen=new Set();for(let t=0;t<40;t++){S=fresh('weapon');S.xrCount=2;pick(t%20);confirmMaterial();let q=0;while(!S.done&&q++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=t%st.rows.length;if(!S.res[st.id])strike(18);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(8);else next()}else awaken(19)}(S.done.echoes||[]).forEach(e=>seen.add(e.n))}
 r.distinctEchoes=seen.size;
 return r});
console.log(JSON.stringify(o,null,1));
await p.evaluate(()=>{S=fresh('arcane');S.xrCount=2;pick(3);confirmMaterial();render()});await p.screenshot({path:D+'p7tab.png'});
console.log('errs',errs);await b.close()})();
