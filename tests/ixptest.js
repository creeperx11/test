// A player's attack roll with a forged weapon on D&D Beyond gives the item 1 xp on the DM forge, once per fight.
const __P=require('path');const ROOT=__P.join(__dirname,'..')+'/';
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const o=await p.evaluate(()=>{const a=armory();a.push({date:1234567890123,name:'Test Blade, the Edge',owner:'Thalia',dom:'iron',xp:4,pw:[],tier:'Rare',forge:'Weapon'});localStorage.setItem(AK,JSON.stringify(a));
 const r={kind:'ixp',it:'1234567890123',who:'Thalia',id:'x1'};gotIxp(r);const x1=armory().find(x=>x.date===1234567890123).xp;gotIxp(r);const x2=armory().find(x=>x.date===1234567890123).xp;
 gotIxp({kind:'ixp',it:'1234567890123',who:'Mallory',id:'x2'});const x3=armory().find(x=>x.date===1234567890123).xp;
 const c=cleanRoll({kind:'ixp',it:'1234567890123',id:'y'});return {x1,x2,x3,kind:c.kind,it:c.it}});
console.log(JSON.stringify(o));if(!(o.x1===5&&o.x2===5&&o.x3===5&&o.kind==='ixp'&&o.it==='1234567890123'))console.log('FAIL');console.log('errs',errs);await b.close()})();
