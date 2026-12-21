const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const dm=await b.newPage();dm.on('pageerror',e=>errs.push(e.message));await dm.goto('file://'+ROOT+'GrandForge.html');await dm.waitForTimeout(800);
const req=await dm.evaluate(()=>{window.players=()=>[{presence:{name:'Aria',role:'player'}},{presence:{name:'Bram',role:'player'}}];
 const ids=allTrophies().slice(0,3).map(t=>t.id);giveTrophy(ids[0],1);givePTro('Aria',ids[1],1);givePTro('Bram',ids[2],1);
 S.owner='Aria';syncTrophyRows();askRoll('mat');const q=JSON.parse(JSON.stringify(NET.req));NET.req=null;return {mats:q.mats,mk:q.mk}});
const mk=req.mk||'';const o={shared:(mk.match(/s/g)||[]).length,own:(mk.match(/o/g)||[]).length,len:mk.length===req.mats.split('|').length};
for(const [w,h] of [[1200,900],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+ROOT+'Player.html');await p.waitForTimeout(600);
 const r=await p.evaluate((q)=>{PL.name='Aria';const f={presence:{role:'dm',req:{id:'t1',kind:'mat',label:'Choose the material',mats:q.mats,mk:q.mk,to:'Aria'},st:{forge:'Weapon',stage:'Material',kind:'material',bench:[1,1,'Aria'],fp:0,inst:0}}};window.dmPeer=()=>f;plRender();
  const side=document.querySelector('.matside');return {side:!!side,sideN:side?side.querySelectorAll('button').length:0,own:/Your finds/.test(document.body.textContent),sideRight:side?side.getBoundingClientRect().left>200:false}},req);
 o['w'+w]=r;await p.screenshot({path:OUT+'p35_'+w+'.png'});await p.close()}
console.log(JSON.stringify(o));const ok=o.shared===1&&o.own===1&&o.len&&o.w1200.side&&o.w1200.sideN===1&&o.w1200.own&&o.w1200.sideRight&&o.w390.side;if(!ok)console.log('FAIL');console.log('errs',errs);await b.close()})();
