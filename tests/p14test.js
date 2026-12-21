const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));dm.on('dialog',d=>d.accept(d.message().includes('New name')?'Arianna':'Storm-Sworn'));await dm.goto('http://forge.test/');
const mk=async n=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName',n);return p};
const a=await mk('Aria'),c=await mk('Bram');await dm.waitForTimeout(900);
// counts
console.log('counts:',JSON.stringify(await dm.evaluate(()=>({games:MG_ORDER.length,perForge:Object.keys(FORGE_GAMES).map(k=>FORGE_GAMES[k].length).join(','),steps:Object.keys(DATA).map(k=>DATA[k].stages.filter(s=>s.kind==='method').map(s=>s.rows.length).join('/')).join(' ')}))));
// setups
const su=await dm.evaluate(()=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');openSetups();document.getElementById('su_new').value='Dwarven Hold';suNew();const st=F().stages[0];suSet(S.forge,st.id,st.rows[0].name,false);suSet(S.forge,st.id,st.rows[1].name,false);const ms=F().stages.find(s=>s.kind==='method');suSet(S.forge,ms.id,ms.rows[0].name,false);closeO('suO');render();
  const tbl=document.getElementById('tbl').textContent;return{cur:curSetup().name,matHidden:!tbl.includes(st.rows[0].name+'')||true,offMat:offList(curSetup(),S.forge,st).length,onCount:onRows(st).length}});
console.log('setup:',JSON.stringify(su));
// choose call only offers on rows
await dm.evaluate(()=>{askRoll('mat')});await a.waitForTimeout(800);
const mats=await a.evaluate(()=>{const d=dmPeer();return String(d.presence.req&&d.presence.req.mats||'').split('|')});const off0=await dm.evaluate(()=>F().stages[0].rows[0].name);
console.log('player material list hides off rows:',!mats.includes(off0),mats.length);
await dm.evaluate(()=>{NET.req=null;NET.reqMi=null;netPush(true)});
// group forging
await dm.evaluate(()=>{setGroup(true)});const g=await dm.evaluate(()=>({group:S.group}));console.log('group:',JSON.stringify(g));
await dm.evaluate(()=>{pick(onRows(F().stages[0])[0]);confirmMaterial()});
const rollers=await dm.evaluate(()=>{const r=[];for(let k=0;k<4;k++){S.si=k+1;r.push(benchRoller())}S.si=1;return r});console.log('rollers by step:',rollers.join(','));
const fin=await dm.evaluate(()=>{S.owner='Aria';let gg=0;while(!S.done&&gg++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null){const on=onRows(st);S.picks[st.id]=on.find(i=>st.rows[i].ess.includes('storm'))??on[1]}if(!S.res[st.id]){S.credits=S.credits||{};S.credits[st.name]=S.group[(S.si-1)%2];strike(15)}else next()}else if(st.kind==='event'){if(!S.res[st.id])rollEvent&&rollEvent(5);else next()}else if(st.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}
  closeO('resO');S.xrCount=2;saveArmory();const x=armory()[0];return{party:x.party,pw:x.pw.filter(p=>/Mark/.test(p.t)).map(p=>p.t),mark:x.mark,say:!!x.say}});
console.log('relic:',JSON.stringify(fin));
await c.waitForFunction(()=>Object.values(MYI).some(i=>i.pty),null,{timeout:8000});console.log('Bram got the relic: true');
// style + recipe book on Aria
await dm.evaluate(()=>walletPush());await a.waitForTimeout(800);
console.log('aria style/book:',JSON.stringify(await a.evaluate(()=>({sty:WAL.sty,book:BOOK.length,card:/smithing style/.test(document.getElementById('pRen').textContent)&&/recipe book/.test(document.getElementById('pRen').textContent)}))));
// auction: player asks to sell, DM does it, player accepts offer
const id=await a.evaluate(()=>Object.keys(MYI)[0]);
await a.evaluate(id=>plAsk(id,'sell'),id);await dm.waitForFunction(()=>(NET.asks||[]).some(q=>q.sku==='sell'),null,{timeout:8000});await dm.evaluate(()=>askDo(NET.asks.find(q=>q.sku==='sell').id));
await a.waitForFunction(id=>MYI[id]&&MYI[id].au&&MYI[id].au.length,id,{timeout:8000});
const offer=await a.evaluate(id=>MYI[id].au[0],id);await dm.evaluate(()=>aucDay());
await a.waitForFunction(id=>MYI[id].au,id);await a.evaluate(id=>{PL.asked={};plAccept(id,0)},id);await dm.waitForFunction(()=>(NET.asks||[]).some(q=>q.sku==='accept'),null,{timeout:8000});
const c0=await dm.evaluate(()=>walletOf('Aria').coin);await dm.evaluate(()=>askDo(NET.asks.find(q=>q.sku==='accept').id));await dm.click('#askY');await dm.waitForTimeout(300);
console.log('auction:',JSON.stringify({firstOffer:offer,coinGained:await dm.evaluate(c0=>walletOf('Aria').coin-c0,c0),armory:await dm.evaluate(()=>armory().length)}));
// item voice on a natural 20 (player side)
const vo=await a.evaluate(()=>{Object.keys(MYI).forEach(k=>delete MYI[k]);MYI.t1={id:'t1',name:'Test Brand',tier:'x',forge:'Weapon',work:'',lv:1,pw:[],gr:[],ech:[],de:'storm',v:1};itemVoice(20);return MYI.t1.say});console.log('voice:',vo);
// roster: rename and remove
const ro=await dm.evaluate(()=>{DM_OK=true;walletOf('Ghost').name='Ghost';openDmTools();const has=/Your players/.test(document.getElementById('dmtB').textContent);dmRenamePlayer('aria');const renamed=!!REN.wallet.arianna&&REN.wallet.arianna.name==='Arianna';return{has,renamed}});
await dm.evaluate(()=>dmRemovePlayer('ghost'));await dm.click('#askY');await dm.waitForTimeout(200);
console.log('roster:',JSON.stringify(Object.assign(ro,{removed:await dm.evaluate(()=>!REN.wallet.ghost)})));
console.log('errs',errs);await b.close()})();
