const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/0\.peerjs\.com|tunnel via proxy|WebSocket connection to/.test(m.text()))errs.push(m.text())});
 await p.goto('file://'+ROOT+'GrandForge.html');
 await p.evaluate(()=>{SND.on=false;RM=true;localStorage.setItem('grandforge.dmart','0');});
 const FKS=await p.evaluate(()=>Object.keys(DATA));const stats={};
 for(const FK of FKS){await p.goto('file://'+ROOT+'GrandForge.html');await p.evaluate(()=>{SND.on=false;RM=true;localStorage.clear();localStorage.setItem('grandforge.dmart','0');});
 Object.assign(stats,await p.evaluate(async(FK)=>{const out={};
  for(const fk of [FK]){let ech=0,n=0,bonds=0,act=0,fus=0,par=0,pure=0,sig=0,zone=0,tot=[];
   for(let i=0;i<300;i++){if(i%20===0)await new Promise(r=>setTimeout(r,30));S=null;S=fresh(fk);S.mod=4;S.patron=PATRON_ORDER[i%12];let g=0;
    while(!S.done&&g++<80){const st=cur();
     if(st.kind==='material'){S.picks[st.id]=Math.floor(Math.random()*st.rows.length);confirmMaterial()}
     else if(st.kind==='method'){if(S.picks[st.id]==null){S.picks[st.id]=Math.floor(Math.random()*st.rows.length)}if(!S.res[st.id]){UI.approach='standard';strike(d(20));if(S.res[st.id].zone)zone++}else next()}
     else if(st.kind==='event'){if(!S.res[st.id])applyEvent(d(10));else next()}
     else awaken(d(20));}
    const D=S.done;n++;bonds+=D.bo.live.length;act+=D.bo.live.filter(L=>L.s.st==='active').length;fus+=D.an.fus.length?1:0;par+=D.an.par.length?1:0;pure+=D.an.pure?1:0;sig+=D.an.res.some(r=>r.t===3)?1:0;ech+=D.echoes.length;tot.push(D.total);}
   tot.sort((a,b)=>a-b);out[fk]=`bonds/forge ${(bonds/n).toFixed(1)} active ${(act/n).toFixed(1)} | fusion ${fus/3}% paradox ${par/3}% pure ${pure/3}% signature ${sig/3}% | echoes ${(ech/n).toFixed(2)} | zone ${(zone/n).toFixed(2)} | total p10/50/90 ${tot[30]}/${tot[150]}/${tot[270]}`}
  return out},FK))}
 console.log(JSON.stringify(stats,null,1));
 console.log('errors',errs.slice(0,5));
 await b.close();
})();
