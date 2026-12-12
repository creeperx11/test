const __P=require('path');const ROOT=__P.join(__dirname,'..')+'/';
// A bot plays each of the twenty newest games.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1100,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.evaluate(()=>{SND.on=false;RM=true});
await p.evaluate(()=>{
 window.pd=(el,x,y,type)=>el.dispatchEvent(new PointerEvent(type||'pointerdown',{bubbles:true,clientX:x,clientY:y,pointerId:1,pointerType:'touch'}));
 window.tap=el=>{const r=el.getBoundingClientRect();pd(el,r.left+r.width/2,r.top+r.height/2)};
 window.svgPt=(svg,x,y,W,H)=>{const r=svg.getBoundingClientRect();return[r.left+x*r.width/W,r.top+y*r.height/H]};
 window.stroke=(svg,pts,W,H)=>{const s=svgPt(svg,pts[0][0],pts[0][1],W,H);pd(svg,s[0],s[1]);for(let i=0;i<pts.length-1;i++)for(let k=1;k<=12;k++){const x=pts[i][0]+(pts[i+1][0]-pts[i][0])*k/12,y=pts[i][1]+(pts[i+1][1]-pts[i][1])*k/12,c=svgPt(svg,x,y,W,H);pd(svg,c[0],c[1],'pointermove')}pd(svg,0,0,'pointerup')};
 window.rgb=s=>(s.match(/\d+/g)||[]).slice(0,3).map(Number);
});
const G=(process.env.ONLY||'edge,heatcol,fulcrum,riddle,odd,lead,arc,tune,stalk,rhythm,rotate,dents,load,wall,pairs,anagram,mirror,circuit,mix,trace').split(',');
for(const g of G){
 await p.evaluate(g=>{window.R=null;window.BOT={};openMG({g:g,h:0,noIntro:true,cb:(b,det)=>{window.R={b,det}}})},g);await p.waitForTimeout(1500);
 const t0=Date.now();
 while(Date.now()-t0<70000){if(await p.evaluate(()=>window.R))break;
  await p.evaluate(g=>{const A=document.getElementById('mgA'),M=MG;if(!M||M.done)return;const B=window.BOT;const q=s=>A.querySelector(s),qa=s=>[...A.querySelectorAll(s)];
   if(g==='edge'){const L=q('.ln2');if(B.k===L.getAttribute('x1')+L.getAttribute('y1'))return;B.k=L.getAttribute('x1')+L.getAttribute('y1');stroke(q('.eg'),[[+L.getAttribute('x1'),+L.getAttribute('y1')],[+L.getAttribute('x2'),+L.getAttribute('y2')]],320,170)}
   if(g==='heatcol'){const C={'Dull red':[127,29,29],'Cherry red':[220,38,38],'Orange':[249,115,22],'Yellow':[250,204,21],'White':[254,243,199]};const n=q('.hq b');if(!n)return;const tg=C[n.textContent],c=rgb(q('.bar0').style.background);if(Math.hypot(c[0]-tg[0],c[1]-tg[1],c[2]-tg[2])<14)tap(q('.hs'))}
   if(g==='fulcrum'){const a=parseFloat((q('.bl2').style.transform.match(/-?[\d.]+/)||[0])[0]),s=q('.fs2');B.n=(B.n||0)+1;if(B.n%6)return;if(Math.abs(a)<.5){q('.fset').click();B.n=0;return}s.value=+s.value+a/0.9*0.6}
   if(g==='riddle'){const v=qa('.rq b').map(x=>+x.textContent);if(v.length<4)return;const ans=v[2]*v[0]+v[3]*v[1];const bt=qa('.ro button').find(b=>+b.dataset.v===ans);if(bt&&B.last!==q('.rq').textContent){B.last=q('.rq').textContent;bt.click()}}
   if(g==='odd'){const bs=qa('.og button');if(!bs.length)return;const st=bs.map(b=>b.firstChild.getAttribute('style'));const odd=bs.find((b,i)=>st.filter(x=>x===st[i]).length===1);if(odd&&B.last!==st.join()){B.last=st.join();tap(odd)}}
   if(g==='lead'){const T=q('.tgt'),x=parseFloat(T.style.left);const now=performance.now();if(B.px!=null&&q('.arw').style.display!=='block'){const v=(x-B.px)/(now-B.pt);let fx=x,fv=v;for(let t=0;t<700;t+=5){fx+=fv*5;if(fx<6){fx=6;fv=-fv}if(fx>94){fx=94;fv=-fv}}if(Math.abs(fx-50)<1.2&&Math.abs(v)>0)tap(q('.lo2'))}B.px=x;B.pt=now}
   if(g==='arc'){const W=q('.wl'),T=q('.tg2'),wx=+W.getAttribute('x'),wh=+W.getAttribute('height'),tx=+T.getAttribute('x'),tw=+T.getAttribute('width'),key=wx+'|'+tx;if(B.k===key)return;
     let best=null;for(let an=15;an<=75;an++)for(let pw=20;pw<=100;pw++){const a=an*Math.PI/180,v=pw*.0105;let vx=v*Math.cos(a),vy=v*Math.sin(a),x=14,y=156,t=0,hit=false;while(t<4000&&y<=160&&x<320){x+=vx*12;y-=vy*12;vy-=.0009*12;t+=12;if(x>=wx&&x<=wx+14&&y>=160-wh){hit=true;break}}if(!hit&&Math.abs(x-(tx+tw/2))<(best?best.d:99))best={an,pw,d:Math.abs(x-(tx+tw/2))}}
     if(best){B.k=key;q('.an').value=best.an;q('.pw').value=best.pw;q('.lo3').click()}}
   if(g==='tune'){const d=q('.t1').getAttribute('d');if(!d)return;const ys=d.split(/[ML]/).filter(Boolean).map(s=>s.trim().split(' ').map(Number));const cr=[];for(let i=1;i<ys.length;i++){const a=ys[i-1],b=ys[i];if((a[1]-50)*(b[1]-50)<0)cr.push(a[0]+(50-a[1])*(b[0]-a[0])/(b[1]-a[1]))}if(cr.length<2)return;const sp=(cr[cr.length-1]-cr[0])/(cr.length-1),f=Math.PI*400/sp;if(B.last===Math.round(f))return;B.last=Math.round(f);q('.ts').value=f;q('.tl').click()}
   if(g==='stalk'){const dr=q('.deer'),ear=q('.ear');if(!dr.style.transform&&!ear.textContent)tap(q('.stp'))}
   if(g==='rhythm'){const L=q('.rl'),n=L.children.length,rs=q('.rs2').textContent;if(/Watch/.test(rs)){B.ts=B.ts||[];if(n>B.ts.length)B.ts.push(performance.now());B.played=false}else if(/Your turn/.test(rs)&&!B.played&&B.ts&&B.ts.length){B.played=true;const ts=B.ts.slice();B.ts=[];const d=q('.drm');ts.forEach((t,i)=>setTimeout(()=>tap(d),t-ts[0]+30))}}
   if(g==='rotate'){if(B.busy)return;qa('.rg2 button').forEach(b=>{const k=Math.round(parseFloat((b.style.transform.match(/-?[\d.]+/)||[0])[0])/90)%4;for(let i=0;i<(4-k)%4;i++)tap(b)})}
   if(g==='dents'){if(B.done)return;const bs=qa('.dp button');if(!bs.length)return;bs.forEach(b=>{const n=(b.textContent.match(/•/g)||[]).length;for(let i=0;i<n;i++)tap(b)});B.done=1;setTimeout(()=>q('.dd2').click(),100)}
   if(g==='load'){const t=+q('.lw').textContent,bs=qa('.wts button'),key=t+bs.map(b=>b.textContent).join();if(B.k===key||+q('.rw').textContent)return;B.k=key;const w=bs.map(b=>+b.textContent);const n=w.length;for(let m=1;m<(1<<n);m++){let s=0;for(let i=0;i<n;i++)if(m>>i&1)s+=w[i];if(s===t){for(let i=0;i<n;i++)if(m>>i&1)bs[i].click();q('.ldn').click();return}}}
   if(g==='wall'){const bs=qa('.sw button'),v=bs.map(b=>+b.textContent);for(let i=0;i<v.length-1;i++)if(v[i]>v[i+1]){tap(bs[i]);tap(q('.sw').querySelectorAll('button')[i+1]);return}}
   if(g==='pairs'){B.mem=B.mem||{};const bs=qa('.pg button');if(B.wait&&performance.now()<B.wait)return;bs.forEach((b,i)=>{if(b.textContent!=='?')B.mem[i]=b.textContent});const open=bs.filter(b=>b.textContent!=='?'&&!b.dataset.f);if(open.length>=2)return;
     const un=bs.map((b,i)=>i).filter(i=>!bs[i].dataset.f&&bs[i].textContent==='?');const known={};Object.keys(B.mem).forEach(i=>{if(!bs[i].dataset.f)(known[B.mem[i]]=known[B.mem[i]]||[]).push(+i)});
     if(open.length===1){const i=bs.indexOf(open[0]),s=open[0].textContent,m=(known[s]||[]).find(j=>j!==i);tap(bs[m!=null?m:un.find(j=>B.mem[j]==null&&j!==i)??un[0]]);B.wait=performance.now()+800;return}
     const pr=Object.values(known).find(a=>a.length===2);if(pr){tap(bs[pr[0]]);tap(bs[pr[1]]);B.wait=performance.now()+300;return}const nx=un.find(j=>B.mem[j]==null);if(nx!=null)tap(bs[nx])}
   if(g==='anagram'){const bs=qa('.al button').filter(b=>!b.disabled);for(const b of bs){const before=q('.aw2').textContent;tap(b);if(q('.aw2').textContent!==before)return}}
   if(g==='mirror'){const L=qa('.m1 i'),n=Math.round(Math.sqrt(L.length)),key=L.map(i=>i.style.background).join();if(B.k===key)return;B.k=key;const R=qa('.m2 button');L.forEach((c,i)=>{if(/129, 140, 248|818cf8/.test(c.style.background)){const r=Math.floor(i/n),cc=i%n;tap(R[r*n+(n-1-cc)])}});q('.mdn').click()}
   if(g==='circuit'){const T=M.dbg;if(!T)return;const bs=qa('.cg button');T.forEach((t,i)=>{if(t.sol!=null&&t.r!==t.sol){tap(bs[i])}})}
   if(g==='mix'){const c=rgb(q('.mt1').style.background);if(!c.length||B.last===c.join())return;B.last=c.join();q('.mxr').value=c[0];q('.mxg').value=c[1];q('.mxb').value=c[2];q('.mxl').click()}
   if(g==='trace'){const pts=q('.gl').getAttribute('points');if(!pts||B.last===pts)return;B.last=pts;stroke(q('.tg3'),pts.split(' ').map(s=>s.split(',').map(Number)),320,160)}
  },g);await p.waitForTimeout(['lead','heatcol','stalk','rhythm'].includes(g)?10:['circuit','rotate'].includes(g)?120:60)}
 const r=await p.evaluate(()=>window.R);console.log(g.padEnd(8),JSON.stringify(r));await p.waitForTimeout(1700);
}
console.log('errs',errs);await b.close()})();
