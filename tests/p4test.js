const {chromium}=require('playwright');const D=require('path').join(__dirname,'out')+'/';require('fs').mkdirSync(D,{recursive:true});(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','GrandForge.html')).href+'');await p.waitForTimeout(600);await p.evaluate(()=>{SND.on=false;localStorage.setItem('grandforge.mgknown',JSON.stringify({grind:1,draw:1,slag:1,balance:1}))});
for(const g of ['grind','draw','slag','balance']){
  await p.evaluate(()=>openPractice());await p.click(`#pyB button[onclick="practice('${g}')"]`);await p.waitForFunction(()=>MG&&document.querySelector('#mgA .mgcd')===null&&document.querySelector('#mgA').children.length>0,null,{timeout:8000,polling:50});await p.waitForTimeout(200);
  if(g==='draw'){for(let i=0;i<4;i++){await p.keyboard.down(' ');await p.waitForFunction(()=>{const z=document.querySelector('#mgA .dz'),f=document.querySelector('#mgA .df');return z&&f&&parseFloat(f.style.width)>=parseFloat(z.style.left)+parseFloat(z.style.width)/2},null,{timeout:8000,polling:5}).catch(()=>{});await p.keyboard.up(' ');await p.waitForTimeout(700)}}
  else if(g==='slag'){const t0=Date.now();while(Date.now()-t0<8500){const bs=await p.$$('#mgA .slp > div');for(const x of bs){const bg=await x.evaluate(e=>e.style.background);if(/82, 82, 91/.test(bg))await x.dispatchEvent('pointerdown').catch(()=>{})}await p.waitForTimeout(150)}}
  else if(g==='balance'){const t0=Date.now();let px=50;while(Date.now()-t0<8500){const x=await p.evaluate(()=>{const o=document.querySelector('#mgA .blo');return o?parseFloat(o.style.left):50});const v=x-px;px=x;if((x-50)*v>0||Math.abs(x-50)>6){await p.click(x>50?'#mgA .blL':'#mgA .blR').catch(()=>{})}await p.waitForTimeout(90)}}
  else if(g==='grind'){const t0=Date.now();const box=await p.$('#mgA .gtr');const r=await box.boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();while(Date.now()-t0<8500){const c=await p.evaluate(()=>{const z=document.querySelector('#mgA .gz');return z?parseFloat(z.style.left)+parseFloat(z.style.width)/2:50});await p.mouse.move(r.x+r.width*c/100,r.y+r.height/2);await p.waitForTimeout(60)}await p.mouse.up()}
  if(g==='grind')await p.screenshot({path:D+'mg_'+g+'.png'});
  await p.waitForFunction(()=>!MG,null,{timeout:15000});console.log(g,'→',await p.evaluate(()=>PY.last));
}
await p.evaluate(()=>openPractice());await p.screenshot({path:D+'py.png'});
// pools and specialists
console.log(await p.evaluate(()=>{closeO('pyO');S=fresh('weapon');S.xrCount=2;pick(5);confirmMaterial();const st=cur();const picks=new Set();for(let i=0;i<60;i++){S.mgPick={};picks.add(mgFor(st))}return 'Fold draws from: '+[...picks].join(',')+' | NPCs '+NPCS.length}));
const q=await b.newPage();q.on('pageerror',e=>errs.push('pl '+e.message));await q.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','Player.html')).href+'');await q.waitForTimeout(500);
await q.evaluate(()=>{SND.on=false;window._r=null;openMG({g:'balance',h:0,noIntro:true,cb:function(b){window._r='done '+b}})});await q.waitForFunction(()=>window._r,null,{timeout:15000});console.log('player balance:',await q.evaluate(()=>window._r));
console.log('errs',errs);await b.close()})();
