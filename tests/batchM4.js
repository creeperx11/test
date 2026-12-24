const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const c=await b.newContext();const h=fs.readFileSync(ROOT+'GrandForge.html','utf8');
await c.route('http://f.test/**',q=>q.fulfill({body:h,contentType:'text/html'}));await c.addInitScript(fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8'));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://f.test/');await p.waitForTimeout(2500);
const r=await p.evaluate(()=>{SND.on=false;RM=true;const o={};
 // forge two items quickly
 for(let n=0;n<2;n++){S=fresh(n?'armor':'weapon');S.tier=4;S.owner='Ex'+n;let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}saveArmory()}
 const a=armory();o.n=a.length;
 const d=ddbOf(a[0]);o.ddb=[/^Name: /.test(d),/Rarity: (Common|Uncommon|Rare|Very Rare|Legendary|Artifact)/.test(d),/Requires attunement: (Yes|No)/.test(d),/Item type: (Weapon|Armor|Wondrous)/.test(d)];
 const f=foundryOf(a[0]);o.foundry=[!!f.name,typeof f.type,!!(f.system||f.data)];
 const m=foundryMacro(a);let ok=true;try{new (Object.getPrototypeOf(async function(){}).constructor)('Item','ui',m)}catch(e){ok=String(e)}o.macro=ok;
 const R=roll20Of(a[1]);o.roll20=[/<h2>/.test(R),/<em>Armor/.test(R)||/<em>/.test(R),!/<script/i.test(R)];
 openExport(0);o.panel=document.querySelectorAll('#ebB button').length;openExport(null);o.panelAll=document.querySelectorAll('#ebB button').length;
 exGo('ddb',0);o.copy=document.getElementById('cpO').classList.contains('vi')&&/Name: /.test(document.getElementById('cpT').value);
 const H=handoutHtml();o.handout=['How a forging goes','Your Forging skill','Instability','Take back'].map(t=>H.indexOf(t)>=0);
 openGuideSheet();o.frame=!!document.getElementById('hoFr');
 o.btn=[!!document.querySelector('[onclick="openExport(null)"]'),!!document.querySelector('[onclick="openGuideSheet()"]')];
 // escaping: a hostile name never becomes markup
 a[0].name='<img src=x onerror=alert(1)>';const R2=roll20Of(a[0]);o.safe=!/<img/.test(R2);
 return o});
console.log(JSON.stringify(r));
const ok=r.n>=2&&r.ddb.every(Boolean)&&r.foundry[0]&&r.foundry[1]==='string'&&r.foundry[2]&&r.macro===true&&r.roll20.every(Boolean)&&r.panel>=5&&r.panelAll>=4&&r.copy&&r.handout.every(Boolean)&&r.frame&&r.btn.every(Boolean)&&r.safe;
if(!ok)console.log('FAIL batchM4');console.log('errs',errs);await b.close()})();
