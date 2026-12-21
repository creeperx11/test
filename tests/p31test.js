const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage({viewport:{width:1400,height:950}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.showDice=function(n,cb){cb(window.FORCE||10)}});
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const out={};window.showDice=function(n,cb){cb(window.FORCE||10)};
 // 1 landmarks
 citySet('fairhaven');openCity();out.landOnMap=document.querySelectorAll('#cityB svg text[onclick*="lmShow"]').length;
 window.FORCE=17;lmVisit('chasm');out.lmTitle=document.querySelector('#ebO').textContent.slice(0,80);
 out.lmAgain=(lmVisit('chasm'),'ok');
 // 2 fog
 citySet('sharn');out.seen=seenList().length;out.fog=fogOn();
 // 3 risk
 out.risk=JSON.stringify(routeRisk('sharn','graywall','road'))+' | '+JSON.stringify(routeRisk('sharn','wroat','rail'));
 openPlanner('sharn','graywall');out.planner=/Dangers on the way/.test(document.getElementById('ebO').textContent);
 // 10 house rivalry
 const before=hfav('orien');hfavAdd('lyrandar',2,'test');out.rival=before+' -> '+hfav('orien');
 // 4 rivalries & 5 city: make two items for two players, Flame and Frost
 const mk=(dom,owner,name)=>{const a=armory();a.push({name:name,tier:'Fine',forge:'Weapon',total:12,date:Date.now()+Math.random(),dom:dom,owner:owner,c:{},pw:[],city:'sharn'});localStorage.setItem(AK,JSON.stringify(a))};
 mk('flame','Aria','Ember Test');mk('frost','Bram','Rime Test');
 const A=armory();const fl=A.find(x=>x.name==='Ember Test');out.rivals=rivalsOf(fl).map(x=>x.name).join(',');out.payloadRv=JSON.stringify(itemPayload(fl).rv);
 openRivals();out.rivalWin=/Rime Test/.test(document.getElementById('ebO').textContent);
 openForgedMap();out.forgedMap=/Sharn ×/.test(document.getElementById('ebO').textContent);
 // 6 fragments: force a shatter
 S=fresh('weapon');pick(2);confirmMaterial();let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.inst=99;awaken(1)}else next()}
 out.shattered=!!(S.done&&S.done.shattered);out.frags=(REN.frags||[]).map(f=>f.n).join(',');out.fragInVault=(REN.frags||[]).length?trophyCount(REN.frags[REN.frags.length-1].id):0;
 out.newItemCity=(armory().slice(-1)[0]||{}).city;
 // 8 quick roll
 openQuick();out.quick=/Quick roll/.test(document.getElementById('ebO').textContent);
 NET.req={id:'q1',kind:'qroll',label:'Perception (DC 15)',die:20,dc:15,to:'',stage:''};dmGotRoll({kind:'qroll',reqId:'q1',who:'Aria',nat:14,mod:3,total:17});out.qlog=QLOG.slice(-1)[0];
 // 9 recap doc
 out.recap=recapDoc().split('\n').slice(0,6).join(' / ');openRecap();out.recapBtn=!!document.querySelector('#rcB button[onclick="recapDocSave()"]');
 // agent event
 agentEvent();out.agent=document.getElementById('ebO').textContent.slice(0,90);
 return out});
console.log(JSON.stringify(r,null,1));
// player page: fog + rivalry + combat view
const q=await ctx.newPage({viewport:{width:420,height:900}});q.on('pageerror',e=>errs.push('P:'+e.message));await q.goto('file://'+ROOT+'Player.html');await q.waitForTimeout(1200);
const pr=await q.evaluate(()=>{const o={};gotMap({data:{c:'sharn',tr:['sharn','wroat'],pins:[],ct:[],mv:{},fg:1,sn:['sharn','wroat']}});o.fg=PMAP.fg;o.sn=PMAP.sn.length;
 const it=parseItem({name:'Ember Test',tier:'Fine',forge:'Weapon',work:'x',lv:1,xp:0,rv:['Frost','Rime Test (Bram)'],sb:['Longsword: +1 to hit, 1d8+1 slashing'],pw:[['Flare','Once per long rest, as a bonus action, add 2d6 fire.',0]]},'t1');MYI['t1']=it;
 o.body=/Rivalry with Frost/.test(itemBody(it));CV=true;o.cv=itemsHtml();CV=false;return o});
console.log('player fog',pr.fg,pr.sn,'rivalry shown',pr.body,'combat view has In a fight:',/In a fight/.test(pr.cv),'| has stats:',/1d8\+1/.test(pr.cv));
await q.evaluate(()=>{if(typeof openPMap==='function')openPMap()});await q.waitForTimeout(500);await q.screenshot({path:OUT+'pfog.png'});
console.log('errs',errs);await b.close()})();
