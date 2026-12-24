const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const D=OUT;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');
console.log(await p.evaluate(()=>{SND.on=false;return [0,1,2,3,4,5,6,7,8,9].map(i=>CAMPAIGN[i].n+': '+scaleFx('+1d4 fire. +1 AC. 2d6 cold (DC 14). +10ft Reach. d10. Haste 1/day. -1 Hit',i)).join('\n')}));
// same forging at Apprentice and at Mythic: same seed rolls
const forge=async(t)=>p.evaluate((t)=>{localStorage.setItem('grandforge.mgknown','{}');let k=0;const seq=[];window._d=window._d||d;d=function(n){return 1+((k++*7+3)%n)};Math.random=(function(){let x=42;return function(){x=(x*16807)%2147483647;return x/2147483647}})();
 S=fresh('weapon');S.tier=t;S.xrCount=2;pick(9);confirmMaterial();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=4;if(!S.res[st.id])strike(17);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(8);else next()}else awaken(14)}
 d=_d;const c=collect();return {stage:S.done.stage,buffs:c.buffs.map(x=>x.eff).slice(0,4),res:resonanceItems(S.done).map(o=>o.eff).slice(0,2)}},t);
console.log('APPRENTICE',JSON.stringify(await forge(1)));console.log('MYTHIC    ',JSON.stringify(await forge(9)));
await p.waitForTimeout(1200);await p.screenshot({path:D+'sc_res.png'});
// save at Apprentice-equivalent, temper up to Master
await p.evaluate(()=>{closeO("resO");S.done.stage=1;if(S.done.rec)S.done.rec.st=1;saveArmory();REN.coin=50;saveRen();S=fresh('weapon');S.tier=6;render();openArmory()});
console.log('armory before:',await p.evaluate(()=>{const x=armory()[0];return 'st '+x.st+' | '+scaleFx(x.pw[0].e,x.st)}));
await p.screenshot({path:D+'sc_arm.png'});
await p.click('button:has-text("Temper up to Master")');await p.waitForSelector('#mgGo');await p.click('#mgGo');
for(let i=0;i<5;i++){await p.waitForFunction(()=>{const z=document.querySelector('#mgA .rz'),m=document.querySelector('#mgA .rm');if(!z||!m)return false;const a=z.getBoundingClientRect(),c=m.getBoundingClientRect(),x=c.left+c.width/2;return x>a.left&&x<a.right},null,{polling:'raf',timeout:20000});await p.keyboard.press('Space')}
await p.waitForTimeout(2200);
console.log('armory after:',await p.evaluate(()=>{const x=armory()[0];return 'st '+x.st+' coin '+REN.coin+' | '+scaleFx(x.pw[0].e,x.st)}));
await p.screenshot({path:D+'sc_arm2.png'});
await p.evaluate(()=>{closeO('armO');openCodex('dcs')});await p.screenshot({path:D+'sc_cx.png'});
console.log('errs',errs);await b.close()})();
