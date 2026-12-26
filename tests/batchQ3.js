const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[],bad=[];const p=await b.newPage({viewport:{width:1400,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{SND.on=false;RM=true;REN.pnrOff=1;window.askConfirm=function(t,f){f()};const o={};const W=ms=>new Promise(r=>setTimeout(r,ms));
 const go=()=>{let g=0;while(cur().kind!=='awaken'&&g++<90){const st=cur();if(st.kind==='material'){if(S.picks[st.id]==null)S.picks[st.id]=0;confirmMaterial()}else if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=0;if(!S.res[st.id])strike(14);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(5);else next()}}};
 const fin=(n,big)=>{let apO=awakenPreview;if(big)awakenPreview=function(){const P=apO.apply(this,arguments);P.base+=big;return P};awaken(n||14);awakenPreview=apO;saveArmory();try{closeO('resO');closeO('ebO')}catch(e){}return armory()[0]};
 // 19 journals
 S=fresh('weapon');S.owner='Mira';go();let x=fin();openSJ('Mira');o.sj=/began work on/.test(document.getElementById('ebB').textContent)&&sjSmiths().Mira.length>=1;
 // 25 budget, 26 hooks
 openPBudget();o.pb=/Mira/.test(document.getElementById('ebB').textContent);o.hooks=hooksFor(x).length===3;openHooks();o.hk=/Story hooks/.test(document.getElementById('ebT').textContent);
 // 28 villain answers a Heroic+ item
 const nv=(villains().find(v=>v.n==='The Rival Forge')||{items:[]}).items.length;S=fresh('weapon');S.owner='Mira';S.tier=6;go();x=fin(20,40);o.heroTier=x.tier;const V=villains().find(v=>v.n==='The Rival Forge');o.vc=!!V&&V.items.length===nv+1&&V.items[0].answers===x.name.split(',')[0];o.vrev=!!tableState().vrev;
 // 29 replay
 tvReplay(0);o.rpl=!!(tableState().rpl&&tableState().rpl.L.length);
 // 30 season
 REN.seaLook=1;cal().s='winter';themeApply();o.sea=/38bdf8/.test(document.getElementById('gfTheme').textContent)&&tableState().sea==='winter';REN.seaLook=0;themeApply();
 // 27 plan
 REN.splan={mats:[DATA.weapon.stages[0].rows[3].name],omen:1,on:0};newSession(true);o.planOn=REN.splan.on===1;S=fresh('weapon');o.planOmen=S.omen===1;render();o.planMat=/Planned for this session/.test(cur().rows[3].lore||'');const l1=(cur().rows[3].lore||'').length;stages();stages();o.planOnce=(cur().rows[3].lore||'').length===l1;openSPlan();
 // 24 what-if inside the sandbox (no reload in the test)
 SBX=true;S=fresh('weapon');S.picks.material=0;confirmMaterial();const before=JSON.stringify(S);const res=sbSim(12);o.sim=res.done>=8&&Object.keys(res.out).length>=1;o.simKeep=JSON.stringify(S)===before;SBX=false;
 return o});
console.log(JSON.stringify(r));const ck=(c,n)=>{if(!c)bad.push(n)};
ck(r.sj,'journal');ck(r.pb,'budget');ck(r.hooks&&r.hk,'hooks');ck(r.vc&&r.vrev,'villain answer');ck(r.rpl,'replay');ck(r.sea,'season');ck(r.planOn&&r.planOmen&&r.planMat&&r.planOnce,'plan');ck(r.sim&&r.simKeep,'what-if');
// TV shows the replay and the reveal
const tv=await b.newPage({viewport:{width:1280,height:720}});tv.on('pageerror',e=>errs.push('tv '+e.message));await tv.goto('file://'+ROOT+'Player.html#tv');await tv.waitForTimeout(2000);
const t=await tv.evaluate(async()=>{document.body.classList.add('tv');window.f3St=function(){return{rpl:{n:'Test Blade',tier:'Heroic',L:[['Fold','A great success'],['Quench','It hisses']],t:111},vrev:{n:'Doomfang',tier:'Heroic',a:'Test Blade',t:222},sea:'autumn'}};await new Promise(r=>setTimeout(r,1500));return{rpl:!!document.getElementById('q3Rpl'),vrev:/RIVAL FORGE/.test((document.getElementById('q3Vrev')||{}).textContent||''),sea:/ea580c/.test((document.getElementById('q3Sea')||{}).textContent||'')}});
console.log('tv',JSON.stringify(t));ck(t.rpl&&t.vrev&&t.sea,'tv');
console.log(bad.length?'FAIL '+bad.join(', '):'pass');console.log('errs',JSON.stringify(errs));await b.close()})();
