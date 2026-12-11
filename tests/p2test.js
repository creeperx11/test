const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','GrandForge.html')).href+'');await p.waitForTimeout(600);
const out=await p.evaluate(()=>{SND.on=false;RM=true;const o={counts:{patrons:PATRON_ORDER.length-1,omens:OMENS.length,market:MARKET.length,trophies:TROPHIES.length,echoes:ESS_ORDER.map(e=>ECHOES[e].length).join('')}};
 const run=(pat,om,f)=>{S=fresh('weapon');S.patron=pat;S.xrCount=2;pick(5);confirmMaterial();if(om!=null){S.omen=om}let g=0;if(f)f();while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=3;if(!S.res[st.id])strike(14);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(6);else next()}else awaken(12)}return S.done};
 o.patrons={};['gorran','seraphel','nyx','tom','quill','grizzla','banker','calla','echoqueen'].forEach(k=>{try{const D=run(k,null,()=>{S.inst=Math.max(S.inst,3);useBoon(k)});o.patrons[k]=(S.boonUsed?'boon used':'boon NOT used')+' · '+D.tier.tier}catch(e){o.patrons[k]='ERR '+e.message}});
 o.omens={};for(let i=12;i<20;i++){try{const D=run('none',i);o.omens[OMENS[i].n]=D.tier.tier}catch(e){o.omens[OMENS[i].n]='ERR '+e.message}}
 o.supplies={};['coolant','brazier','chalk','anvil','prism','tonic','charter','censer','goldleaf'].forEach(k=>{S=fresh('weapon');S.patron='nyx';S.xrCount=2;pick(5);confirmMaterial();pick(1);if(k==='brazier')useBoon('nyx');if(k==='charter')S.commission=commissionOffers()[0].id;S.inst=6;const before=JSON.stringify({i:S.inst,fp:S.fp,b:S.boonUsed});const ok=applySupply(k,'','DM');o.supplies[k]=(ok?'ok':'refused')+' '+before+' → '+JSON.stringify({i:S.inst,fp:S.fp,b:S.boonUsed,fl:S.floorBasic||0,pr:S.prism||0,ch:S.charter||0,su:S.sereneUp||0,cu:S.coinUp||0,sb:S.starBond||0})});
 S=fresh('weapon');S.xrCount=2;pick(5);confirmMaterial();pick(1);applySupply('anvil','','DM');const st=cur();S.omen=null;strike(2);o.anvilRoll2=S.res[st.id].outcome;
 S=fresh('weapon');S.patron='seraphel';S.xrCount=2;pick(5);confirmMaterial();o.greatBand=greatBand();S.omen=16;o.auroraBand=greatBand();
 return o});
console.log(JSON.stringify(out,null,1));
await p.evaluate(()=>{S=fresh('weapon');render()});
console.log('errs',errs);await b.close()})();
