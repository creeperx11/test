const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage({viewport:{width:1400,height:950}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const out={};window.showDice=function(n,cb){cb(window.FORCE||10)};
 // journal + cutscene + collection via a forging for Aria
 walletOf('Aria');REN.marks={};REN.marks[pkey('Aria')]='making';saveRen();
 S=fresh('weapon');S.owner='Aria';pick(3);confirmMaterial();let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;awaken(18)}else next()}
 out.journal=JSON.stringify(journalFor('Aria'));
 dmGotRoll({kind:'free',who:'Aria',die:20,nat:20,mod:0,total:20,label:'x',res:[20]});out.n20=jstat('Aria').n20;
 // collection
 giveTrophy('tt_plate',1);out.found=Object.keys(REN.found).length;openCollection();out.coll=/Titan parts/.test(document.getElementById('ebO').textContent);
 // bounties
 openBounties();document.getElementById('bnT').value='Bring back a Chasm shard';document.getElementById('bnC').value='12';bountyAdd('chasm');out.bounty=bounties().length;
 const bid=bounties()[0].id;openBounties();const sel=document.getElementById('bw_'+bid);sel.innerHTML+='<option>Aria</option>';sel.value='Aria';const c0=walletOf('Aria').coin;bountyDone(bid);out.bountyPaid=walletOf('Aria').coin-c0;
 bountyAdd('chasm');openCity();out.bountyOnMap=document.getElementById('cityB').innerHTML.split('🎯').length-1;
 // heirs
 hfavAdd('cannith',6,'test');openHouses();out.heirs=/Heir of House Cannith/.test(document.getElementById('ebO').textContent);
 heirMat(pkey('Aria'),'cannith',1);out.heirMat=(walletOf('Aria').tro||{})['hm_cannith']||0;
 const c1=walletOf('Aria').coin;heirFavour(pkey('Aria'),'cannith');out.favour=walletOf('Aria').coin-c1;
 // titans
 REN.coin=50;window.FORCE=18;titanDive();out.titan=Object.keys(REN.found).filter(k=>/^tt_/.test(k)).join(',');
 openArchive();out.archiveBtn=/Salvage run/.test(document.getElementById('ebO').textContent);
 // prep
 openPrep();out.prep=document.getElementById('ebO').textContent.slice(0,200);
 // rival shops
 const P=rivPos();P['corvin']=cityId()||'sharn';citySet(P['corvin']);openRivalShops();const wares=rivalWares('corvin');out.wares=wares.map(w=>w.m.n+' '+w.p).join(' | ');
 REN.coin=100;wares.forEach(w=>rivalBuy('corvin',w.m.id));out.rivalry=rivalry('corvin');S.rival={id:'corvin'};out.rivalSk=rival().sk+' vs base '+RIVALS.find(r=>r.id==='corvin').sk;S.rival=null;
 return out});await p.waitForTimeout(600);r.cut=await p.evaluate(()=>!!document.getElementById('cutO'));const _r=await p.evaluate(()=>{const out={};
 return out});
console.log(JSON.stringify(r));
await p.waitForTimeout(400);
// player: journal + bounties on map + TV anvil
const q=await ctx.newPage({viewport:{width:1200,height:800}});q.on('pageerror',e=>errs.push('P:'+e.message));await q.goto('file://'+ROOT+'Player.html');await q.waitForTimeout(1200);
const pr=await q.evaluate(()=>{PL.name='Aria';gotWallet({data:{to:'Aria',v:Date.now(),coin:5,inv:{},jn:{f:3,n20:2,n1:1,it:2,fd:7,best:['Ember Brand','Fine'],leg:null,mats:[['Cold Iron',2]]}}});const o={};o.journal=/smith journal/.test(renHtml());
 gotMap({data:{c:'sharn',tr:[],pins:[],ct:[],mv:{},bo:[['The Glowing Chasm','Bring back a shard',12]]}});openPMap();o.bounty=/Bring back a shard/.test(document.getElementById('pmapB').textContent);return o});
console.log('player',JSON.stringify(pr));
const t=await ctx.newPage({viewport:{width:1280,height:720}});t.on('pageerror',e=>errs.push('TV:'+e.message));await t.goto('file://'+ROOT+'Player.html?tv');await t.waitForTimeout(1200);
const tv=await t.evaluate(()=>{const fake={presence:{role:'dm',st:{forge:'Weapon',stage:'Quench',kind:'method',fp:3,inst:12,c:{flame:4,iron:2},item:null}}};window.dmPeer=function(){return fake};plRender();const a=!!document.querySelector('#tvAnv svg');fake.presence.st.fp=5;plRender();fake.presence.st.kind='done';fake.presence.st.item={name:'Ember Brand, the Test',tier:'Legendary',frac:.9,shat:false,date:123,say:'I burn for you.'};plRender();return{anvil:a,cut:!!document.getElementById('tvCutO')&&document.getElementById('tvCutO').style.display==='flex'}});
console.log('tv',JSON.stringify(tv));
console.log('errs',errs);await b.close()})();
