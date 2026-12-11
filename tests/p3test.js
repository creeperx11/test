const {chromium}=require('playwright');const D=require('path').join(__dirname,'out')+'/';require('fs').mkdirSync(D,{recursive:true});(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','GrandForge.html')).href+'');await p.waitForTimeout(600);
const o=await p.evaluate(()=>{SND.on=false;RM=true;const r={n:ESS_ORDER.length,missing:[]};
 ESS_ORDER.forEach(e=>{const E=ESS[e];if(!E||!E.opp||ESS[E.opp].opp!==e)r.missing.push(e+':opp');['weapon','ranged','armor','arcane'].forEach(f=>{if(!SIG[f][e])r.missing.push(e+':sig:'+f)});if(!ECHOES[e]||ECHOES[e].length<4)r.missing.push(e+':echo');if(!GROWTH[e]||GROWTH[e].length<4)r.missing.push(e+':growth');if(!VOICE[e])r.missing.push(e+':voice')});
 let fus=0,par=0;for(let i=0;i<ESS_ORDER.length;i++)for(let j=i+1;j<ESS_ORDER.length;j++){const a=ESS_ORDER[i],b=ESS_ORDER[j],k=pairKey(a,b);if(ESS[a].opp===b){if(PARADOX[k]&&PARADOX[k].gn)par++;else r.missing.push('paradox '+k)}else if(FUSION[k])fus++;else r.missing.push('fusion '+a+'|'+b)}
 r.fusions=fus;r.paradoxes=par;
 // a forging with Mind 5 / Beast 5 and Luck 3 / Doom 3 forced in
 S=fresh('weapon');S.xrCount=2;pick(5);confirmMaterial();S.xess={mind:5,beast:5,luck:3,doom:3,song:3,spirit:3};
 let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=3;if(!S.res[st.id])strike(15);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(6);else next()}else awaken(15)}
 r.par=S.done.an.par.map(x=>x.k+(x.g?' GREATER':''));r.fus=S.done.an.fus.map(x=>FUSION[x.k][0]);r.powers=parPowers(S.done.an).map(x=>x.t);r.name=S.done.name;r.md=/Grand Paradox/.test(toMd());
 return r});
console.log(JSON.stringify(o,null,1));
await p.waitForTimeout(1500);await p.screenshot({path:D+'p3res.png'});
await p.evaluate(()=>{closeO('resO');S=fresh('weapon');S.xrCount=2;pick(5);confirmMaterial();S.xess={mind:6,beast:5,order:3,luck:2};render()});await p.screenshot({path:D+'p3ess.png'});
console.log('errs',errs);await b.close()})();
