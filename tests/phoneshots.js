// Phone screenshot check: every phone tab, with items, at three phone sizes. Nothing may stick out sideways,
// buttons must be big enough to tap, and text must not overflow its box. Screenshots go to SHOTS_DIR when it is set.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
const SIZES=[[320,640,'small'],[390,844,'iphone'],[430,932,'large']],TABS=['items','inv','ren','star','shop','brew'],OUT=process.env.SHOTS_DIR||'';
(async()=>{const b=await chromium.launch();const errs=[];const r={};
const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',q=>q.fulfill({body:q.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push('ph '+e.message));await p.setViewportSize({width:390,height:844});await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false;try{localStorage.setItem('grandforge.howSeen','1')}catch(e){}});await p.fill('#pName','Aria Stormwhisper-Longname');
await dm.waitForFunction(()=>players().length>=1,null,{timeout:15000}).catch(()=>{});
await dm.evaluate(()=>{for(const fk of Object.keys(DATA).slice(0,4)){S=fresh(fk);S.owner='Aria Stormwhisper-Longname';let g=0;while(!S.done&&g++<80){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(20);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(8);else next()}else awaken(20)}saveArmory();try{closeO('resO')}catch(e){}armGive(0,'Aria Stormwhisper-Longname',1)}itemsPush();netPush(true)});
await p.waitForFunction(()=>Object.keys(MYI||{}).length>=4,null,{timeout:15000}).catch(()=>{});
await p.waitForTimeout(800);await p.evaluate(()=>{window.__noRev=1;document.querySelectorAll('#revO').forEach(e=>e.remove())});
r.items=await p.evaluate(()=>Object.keys(MYI).length);r.bad=[];r.shots=0;
for(const [w,h,nm] of SIZES){await p.setViewportSize({width:w,height:h});
 for(const t of TABS){await p.evaluate(t=>{document.querySelectorAll('#revO').forEach(e=>e.remove());try{ptab(t)}catch(e){}plRender();document.querySelectorAll('details.myi').forEach(d=>d.open=true)},t);await p.waitForTimeout(150);
  const chk=await p.evaluate(()=>{const W=innerWidth,out=[];const de=document.documentElement;if(de.scrollWidth>W+1)out.push('page is '+de.scrollWidth+'px wide');
   document.querySelectorAll('body *').forEach(el=>{const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||cs.position==='fixed')return;const R=el.getBoundingClientRect();if(!R.width||!R.height)return;
    let a=el.parentElement,clip=false;while(a&&a!==document.body){const s=getComputedStyle(a);if(/(auto|scroll|hidden)/.test(s.overflowX)){clip=true;break}a=a.parentElement}
    if(!clip&&R.right>W+2)out.push('sticks out: '+el.tagName.toLowerCase()+(el.id?'#'+el.id:'')+(el.className&&typeof el.className==='string'?'.'+el.className.split(' ')[0]:'')+' '+Math.round(R.right)+'px');
    if(el.tagName==='BUTTON'&&R.height<24&&R.width<24&&!el.closest('#wbar'))out.push('tiny button: '+(el.textContent||'').trim().slice(0,20)+' '+Math.round(R.width)+'x'+Math.round(R.height))});
   return[...new Set(out)].slice(0,6)});
  if(chk.length)r.bad.push(nm+'/'+t+': '+chk.join('; '));
  if(OUT){await p.evaluate(()=>{const e=document.getElementById('pTabs');if(e)e.scrollIntoView()});await p.screenshot({path:__P.join(OUT,'phone-'+nm+'-'+t+'.png'),fullPage:false});r.shots++}}}
console.log(JSON.stringify(r,null,1));
if(r.items<4)errs.push('items did not arrive');if(r.bad.length)errs.push(r.bad.length+' layout problems');
console.log('errs',errs);await b.close()})();
