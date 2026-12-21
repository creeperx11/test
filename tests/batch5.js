// Armory search/sort, bonds and clashes, forge events, passing an item on, session summary for Discord.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const o=await p.evaluate(()=>{const out={};const a=armory();
 const mk=(d,n,own,dom,xp)=>({date:d,name:n,owner:own,dom:dom,xp:xp,pw:[],tier:'Rare',forge:'Weapon',total:10+xp});
 a.push(mk(1001,'Ember Fang, the Bright',"Thalia",'flame',2),mk(1002,'Rime Shield, the Cold','Thalia','frost',8),mk(1003,'Storm Rod','Mallory','storm',20),mk(1004,'Sun Spear','Thalia','radiant',1));
 localStorage.setItem(AK,JSON.stringify(a));openArmory();
 ARMF.q='rime';openArmory();out.search=armOrder(armory()).map(i=>armory()[i].name);
 ARMF.q='';ARMF.o='mallory';openArmory();out.owner=armOrder(armory()).map(i=>armory()[i].name);
 ARMF.o='';ARMF.s='lvl';out.sortTop=armory()[armOrder(armory())[0]].name;ARMF.s='new';openArmory();
 out.ui=!!document.getElementById('armQ')&&/Bonds and rivalries/.test(document.getElementById('armB').innerHTML);
 // clash: flame vs frost, same owner
 const ix=k=>armory().findIndex(x=>x.date===k);
 out.clash=itemBondLines(armory()[ix(1001)]).map(l=>l[0]);
 // bonds: three fights where both items gain fight xp, hours apart
 let now=Date.now();const real=Date.now;
 for(let f=0;f<3;f++){Date.now=()=>now+f*4*3600000;armXp(ix(1001),1);armXp(ix(1004),1)}Date.now=real;
 out.bond=bonds()[bondKey(1001,1004)];out.bondLines=itemBondLines(armory()[ix(1004)]).map(l=>l[0]);
 out.payload=itemPayload(armory()[ix(1004)]).pw.map(p=>p[0]).filter(n=>/Bond|Clash/.test(n));
 // forge event
 fevStart('festival',2);const fp0=fresh(S.forge).fp;S=fresh(S.forge);startHooks();out.fevFp=S.fp;out.fevLeft=REN.fev&&REN.fev.left;
 fevStart('shortage',1);S=fresh(S.forge);const d0=(function(){S.fevDc=0;return dcOf({dcs:[14,15,16]})})();startHooks();out.dcUp=dcOf({dcs:[14,15,16]})-d0;out.fevGone=REN.fev===null||REN.fev===undefined;
 openSeason();out.seasonUi=/Forge events/.test(document.getElementById('seaB').innerHTML);
 // pass on
 armPass(ix(1003),'Kael','fell');const x=armory()[ix(1003)];out.pass=[x.owner,x.wielders[0].n,x.wielders[0].why];out.legacy=itemPayload(x).pw.map(p=>p[0]).filter(n=>/Avenger/.test(n));
 out.disc=discordText();out.recap=recapText();
 return out});
console.log(JSON.stringify(o,null,1));
const ok=o.search.length===1&&/Rime/.test(o.search[0])&&o.owner.length===1&&/Storm/.test(o.owner[0])&&/Storm/.test(o.sortTop)&&o.ui&&o.clash.some(n=>/Clash with Rime/.test(n))
 &&o.bond&&o.bond.n===3&&o.bondLines.some(n=>/Bond with Ember/.test(n))&&o.payload.length>=1&&o.fevFp>=2&&o.fevLeft===1&&o.dcUp===1&&o.fevGone&&o.seasonUi
 &&o.pass[0]==='Kael'&&o.pass[1]==='Mallory'&&o.legacy.length===1&&/Grand Forge/.test(o.disc)&&o.disc.length<2000&&/Item experience/.test(o.recap);
if(!ok)console.log('FAIL');console.log('errs',errs);await b.close()})();
