const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const D=OUT;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'Player.html');await p.evaluate(()=>{SND.on=false;window.RES={};localStorage.setItem('grandforge.mgknown',JSON.stringify({hammer:1,bellows:1,quench:1,aim:1,runes:1,rivets:1,essence:1,polish:1}))});
const start=async(g,h,sel)=>{await p.evaluate(([g,h])=>{RES[g]=null;openMG({g:g,h:h,hot:false,ess:{e:'flame',g:ESS.flame.g,c:ESS.flame.c,n:'Flame'},cb:function(b,det,fl,sc){RES[g]={b,det,fl,sc}}})},[g,h]);await p.waitForSelector(sel,{timeout:5000})};
const done=g=>p.waitForFunction(g=>RES[g]!==null,g,{timeout:25000}).then(()=>p.evaluate(g=>RES[g],g));
const inBand=(zs,ms,frac)=>p.waitForFunction(([zs,ms,frac])=>{const z=document.querySelector(zs),m=document.querySelector(ms);if(!z||!m)return false;const a=z.getBoundingClientRect(),b=m.getBoundingClientRect(),c=b.left+b.width/2;return c>a.left+a.width*frac&&c<a.right-a.width*frac},[zs,ms,frac],{polling:'raf',timeout:20000});
const out={};
await start('hammer',1,'.anvs');for(let i=0;i<5;i++){await inBand('#mgA .rz2','#mgA .rm',0);await p.keyboard.press('Space');if(i===2)await p.screenshot({path:D+'n_hammer.png'})}out.hammer=await done('hammer');
await start('bellows',1,'.belf');const t0=Date.now();let held=false;
while(Date.now()-t0<8600){const st=await p.evaluate(()=>{const b=document.querySelector('.band'),h=document.querySelector('.heat');if(!b)return null;return{lo:parseFloat(b.style.left),w:parseFloat(b.style.width),v:parseFloat(h.style.width)}});if(!st)break;const want=st.v<st.lo+st.w*.45;if(want!==held){held=want;await p.keyboard[want?'down':'up']('Space')}if(Date.now()-t0>3000&&Date.now()-t0<3060)await p.screenshot({path:D+'n_bellows.png'});await p.waitForTimeout(25)}
if(held)await p.keyboard.up('Space');out.bellows=await done('bellows');
await start('quench',1,'.qs');for(let i=0;i<3;i++){await inBand('#mgA .rz2','#mgA .rm',.15);await p.keyboard.press('Space');if(i===0){await p.waitForTimeout(120);await p.screenshot({path:D+'n_quench.png'})}await p.waitForTimeout(800)}out.quench=await done('quench');
await start('aim',1,'.aimf');for(let i=0;i<4;i++){await p.waitForFunction(()=>{const t=document.querySelector('.tgw').getBoundingClientRect(),x=document.querySelector('.xh').getBoundingClientRect();return Math.hypot(x.left+x.width/2-t.left,x.top+x.height/2-t.top)<11},null,{polling:'raf',timeout:20000});await p.keyboard.press('Space');await p.waitForTimeout(60)}
await p.waitForTimeout(250);await p.screenshot({path:D+'n_aim.png'});out.aim=await done('aim');
await start('runes',1,'.rgrid');
for(let r=0;r<2;r++){const seq=[];let off=true;while(true){const s=await p.evaluate(()=>{const l=document.querySelector('.rgrid button.lit');return{lit:l?+l.dataset.i:-1,ready:/Your turn/.test(document.querySelector('.essbar').textContent)}});if(s.ready)break;if(s.lit>=0&&off){seq.push(s.lit);off=false}if(s.lit<0)off=true;await p.waitForTimeout(10)}
 for(const i of seq)await p.click('.rgrid button[data-i="'+i+'"]');if(r===0){await p.waitForTimeout(200);await p.screenshot({path:D+'n_runes.png'});await p.waitForFunction(()=>!/Your turn/.test(document.querySelector('.essbar').textContent),null,{timeout:5000})}}
out.runes=await done('runes');
await start('rivets',2,'.riv');await p.waitForTimeout(300);const n=await p.evaluate(()=>document.querySelectorAll('.riv').length);for(let i=0;i<n;i++){const c=await p.evaluate(i=>{const r=document.querySelector('.riv[data-i="'+i+'"]').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},i);await p.mouse.click(c[0],c[1]);if(i===3)await p.screenshot({path:D+'n_rivets.png'})}out.rivets=await done('rivets');
await start('essence',1,'.essf');let shot=false;const e0=Date.now();
while(Date.now()-e0<9000){const r=await p.evaluate(()=>{const f=document.querySelector('.essf');if(!f)return 'end';const fr=f.getBoundingClientRect();for(const m of document.querySelectorAll('.mote')){const bb=m.getBoundingClientRect();if((m.textContent==='✹'||m.textContent==='★')&&bb.top>fr.top+5&&bb.bottom<fr.bottom-5)return{x:bb.left+bb.width/2,y:bb.top+bb.height/2}}return null});
 if(r==='end')break;if(!shot&&Date.now()-e0>2500){await p.screenshot({path:D+'n_essence.png'});shot=true}if(r)await p.mouse.click(r.x,r.y);else await p.waitForTimeout(30)}
out.essence=await done('essence');
await start('polish',2,'.polf');const box=await p.evaluate(()=>{const r=document.querySelector('.polf').getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height}});
await p.mouse.move(box.x+2,box.y+4);await p.mouse.down();for(let pass=0;pass<2;pass++)for(let row=0;row<5;row++){const y=box.y+(row+.5)*box.h/5;await p.mouse.move(box.x+2,y,{steps:2});await p.mouse.move(box.x+box.w-2,y,{steps:14});if(pass===1&&row===2)await p.screenshot({path:D+'n_polish.png'})}
await p.mouse.up();out.polish=await done('polish');
await p.waitForTimeout(100);
for(const k in out)console.log(k.padEnd(8),JSON.stringify(out[k]));
// the grade screen
await p.evaluate(()=>{RES.x=null;openMG({g:'rivets',h:0,cb:function(){}})});await p.waitForSelector('.riv');const n2=await p.evaluate(()=>document.querySelectorAll('.riv').length);for(let i=0;i<n2;i++)await p.click('.riv[data-i="'+i+'"]');await p.waitForTimeout(400);await p.screenshot({path:D+'n_grade.png'});
console.log('errs',errs);await b.close()})();
