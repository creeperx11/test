const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
// Plays each new game with a bot and reports the result.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1100,height:850}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.evaluate(()=>{SND.on=false;RM=true});
const G=['stack','count','combo','wind','gallery','nock','weave','block','strap','sigil','stars','focus'];
for(const g of G){
 await p.evaluate(g=>{window.R=null;openMG({g:g,h:0,noIntro:true,cb:(b,det,fl,sc)=>{window.R={b,det,fl}}})},g);await p.waitForTimeout(1500);
 // a bot that plays well
 const t0=Date.now();
 while(Date.now()-t0<40000){const r=await p.evaluate(()=>window.R);if(r)break;
  await p.evaluate(g=>{const A=document.getElementById('mgA'),M=MG;if(!M||M.done)return;
   const click=el=>{el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));};
   if(g==='stack'){const ls=A.querySelectorAll('.stk div');const top=ls[ls.length-1],below=ls[ls.length-2];if(top&&below&&top.style.background.includes('249')){if(Math.abs(parseFloat(top.style.left)-parseFloat(below.style.left))<1.2)click(A.querySelector('.stk'))}}
   if(g==='count'){const bs=A.querySelectorAll('.opts button');if(!bs.length)window._k=A.querySelectorAll('.spk i').length||window._k;else{const b=[...bs].find(b=>+b.dataset.v===window._k);if(b)b.click()}}
   if(g==='combo'){const pat=[...A.querySelectorAll('.pat span')];const nx=pat.find(s=>s.style.color!=='rgb(52, 211, 153)');if(nx){const i=['←','↑','→','↓'].indexOf(nx.textContent);click(A.querySelectorAll('.pad button')[i])}}
   if(g==='wind'){const w=A.querySelector('.wv'),l=parseFloat(w.style.left),wd=parseFloat(w.style.width);const wind=l<50?-wd*2:wd*2;const s=A.querySelector('.aim');s.value=Math.round(-wind);A.querySelector('.lo').click()}
   if(g==='gallery'){const t=[...A.querySelectorAll('.gal button')].find(b=>b.style.borderColor.includes('251'));if(t)click(t)}
   if(g==='nock'){const k=A.querySelector('.nk');if(k.textContent==='LOOSE!')click(k)}
   if(g==='weave'){if(!window._wp)window._wp=[];const c=[...A.querySelectorAll('.wg button')];const lit=c.map((x,i)=>x.style.background.includes('203, 213, 225')?i:-1).filter(i=>i>=0);if(lit.length)window._wp=lit;else if(window._wp.length&&c.every(x=>!x.style.background.includes('161'))&&!c.some(x=>x.style.background.includes('52, 211')||x.style.background.includes('248, 113'))){window._wp.forEach(i=>click(c[i]));window._wp=[];A.querySelector('.wd').click()}}
   if(g==='block'){const bl=A.querySelector('.bl');if(bl.style.display==='block'){const ln=A.querySelector('.hl'),w=ln.clientWidth,x=parseFloat(bl.style.left),c=w/2;const left=x<c;const pos=left?x/(c-14)*100:(w-x-22)/(c-14)*100;if(pos>=84)click(A.querySelector(left?'.bL':'.bR'))}}
   if(g==='strap'){A.querySelectorAll('.sg button').forEach(d=>{const h=parseFloat(d.querySelector('b').style.height);if(h<52)click(d)})}
   if(g==='sigil'){const t=A.querySelector('.sgt').textContent;const b=[...A.querySelectorAll('.sg button')].find(b=>b.dataset.s===t);if(b)click(b)}
   if(g==='stars'){const bs=[...A.querySelectorAll('.sk button')];if(bs.some(b=>b.textContent))window._ord=bs.map(b=>b);else if(window._ord){const nx=window._ord.find(b=>!b.style.background.includes('253, 230'));if(nx)click(nx)}}
   if(g==='focus'){const sp=A.querySelector('.sp'),r=sp.getBoundingClientRect();A.querySelector('.fz').dispatchEvent(new PointerEvent('pointermove',{bubbles:true,clientX:r.left+12,clientY:r.top+12,pointerType:'mouse'}))}
  },g);await p.waitForTimeout(g==='nock'||g==='block'||g==='stack'?15:60)}
 const r=await p.evaluate(()=>window.R);console.log(g.padEnd(8),JSON.stringify(r));await p.evaluate(()=>{window._wp=null;window._ord=null;window._k=0});await p.waitForTimeout(1700);
}
console.log('errs',errs);await b.close()})();
