// A player's attack roll with a forged weapon on D&D Beyond gives the item 1 xp on the DM forge, once per fight.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const o=await p.evaluate(()=>{const a=armory();a.push({date:1234567890123,name:'Test Blade, the Edge',owner:'Thalia',dom:'iron',xp:4,pw:[],tier:'Rare',forge:'Weapon'});localStorage.setItem(AK,JSON.stringify(a));
 const r={kind:'ixp',it:'1234567890123',who:'Thalia',id:'x1'};gotIxp(r);const x1=armory().find(x=>x.date===1234567890123).xp;gotIxp(r);const x2=armory().find(x=>x.date===1234567890123).xp;
 gotIxp({kind:'ixp',it:'1234567890123',who:'Mallory',id:'x2'});const x3=armory().find(x=>x.date===1234567890123).xp;
 const c=cleanRoll({kind:'ixp',it:'1234567890123',id:'y'});
 const xp=()=>armory().find(x=>x.date===1234567890123).xp;
 REN.ixpMode='every';gotIxp(r);gotIxp(r);const x4=xp();REN.ixpMode='off';gotIxp(r);const x5=xp();REN.ixpMode='fight';
 gotDdbSync({kind:'ddbsync',it:'1234567890123',who:'Thalia'});const y=armory().find(x=>x.date===1234567890123);openArmory();const badge=/D&amp;D Beyond · 3 xp|D&D Beyond · 3 xp/.test(document.getElementById('armO').innerHTML);
 const c2=cleanRoll({kind:'ddbsync',it:'1234567890123',id:'z'});
 return {x1,x2,x3,x4,x5,kind:c.kind,it:c.it,sync:!!y.ddbAt,n:y.ixpN,badge,k2:c2.kind}});
console.log(JSON.stringify(o));if(!(o.x1===5&&o.x2===5&&o.x3===5&&o.kind==='ixp'&&o.it==='1234567890123'&&o.x4===7&&o.x5===7&&o.sync&&o.n===3&&o.badge&&o.k2==='ddbsync'))console.log('FAIL');console.log('errs',errs);await b.close()})();
