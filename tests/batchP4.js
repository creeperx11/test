const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=[];
const dm=await b.newPage({viewport:{width:1400,height:900}});dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('file://'+ROOT+'GrandForge.html');await dm.waitForTimeout(3500);
const r=await dm.evaluate(()=>{SND.on=false;RM=true;window.askConfirm=function(t,f){f()};const o={};o.mt=MTECH.length;o.lt=LTECH.length;o.mtStrong=/\+1d4 fire/.test(MTECH[0][4]);
 const go=()=>{let g=0;while(cur().kind!=='awaken'&&g++<90){const st=cur();if(st.kind==='material'){S.picks[st.id]=0;confirmMaterial()}else if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=0;if(!S.res[st.id])strike(14);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(5);else next()}}};
 // master +2
 S=fresh('weapon');S.tier=4;go();const b0=awakenPreview().base;mtTeach('ember');mtUse('ember');o.mtPlus=awakenPreview().base-b0;mtUse('ember');
 // legendary: dc price, +3, cap +1
 ltTeach('l_stormcrown');S=fresh('weapon');S.tier=0;
 S.picks[cur().id]=0;confirmMaterial();const RW=cur().rows[0];const d0=dcOf(RW,0);ltUse('l_stormcrown');o.dcUp=dcOf(RW,0)-d0;go();const pb=awakenPreview().base;S.ltech=null;o.ltPlus=pb-awakenPreview().base;S.ltech='l_stormcrown';


 // rarity cap: compare stageMax with and without
 const tiers=F().awaken;o.tiersFound=Array.isArray(tiers)&&tiers.length;
 if(o.tiersFound){S.ltech=null;const a1=stageMax(tiers);S.ltech='l_stormcrown';const a2=stageMax(tiers);o.cap=a2-a1}
 awaken(15);try{saveArmory()}catch(e){}try{closeO('resO');closeO('ebO')}catch(e){}const x=armory()[0];o.pw=(x.pw||[]).some(p=>/^Legendary — Stormcrowned/.test(p.t));o.rec=x.ltech;
 // instability price and refund
 ltTeach('l_sunheart');S=fresh('weapon');const i0=S.inst;ltUse('l_sunheart');o.inst=S.inst-i0;ltUse('l_sunheart');o.instBack=S.inst-i0;
 // mythic price: blocked without a mythic material, consumed with one
 ltTeach('l_worldbone');S=fresh('weapon');ltUse('l_worldbone');o.mythBlocked=S.ltech!=='l_worldbone';const M=EXMATS.find(t=>t.myth);REN.trophies=REN.trophies||{};REN.trophies[M.id]=1;ltUse('l_worldbone');o.mythUsed=S.ltech==='l_worldbone'&&trophyCount(M.id)===0;ltUse('l_worldbone');o.mythBack=trophyCount(M.id)===1;
 // flaw price
 ltTeach('l_voidheart');S=fresh('weapon');ltUse('l_voidheart');go();awaken(12);try{saveArmory()}catch(e){}try{closeO('resO');closeO('ebO')}catch(e){}o.flaw=(armory()[0].pw||[]).some(p=>p.bad&&/the price/.test(p.t));
 // fragments: 3 teach one
 const k0=ltKnown().length;REN.lfrag=0;ltAddFrag('t');ltAddFrag('t');ltAddFrag('t');o.frag=ltKnown().length-k0;o.fragReset=ltFrag();
 // collection panel
 openColl('mat');o.colMat=/Mythic materials|Trophies|Expedition/.test(document.getElementById('ebB').textContent);openColl('met');o.colMet=/Legendary techniques/.test(document.getElementById('ebB').textContent)&&/Stormcrown/.test(document.getElementById('ebB').textContent);openColl('rel');closeO('ebO');
 openLtech();o.ltPanel=/The Sunheart Rite/.test(document.getElementById('ebB').textContent);closeO('ebO');
 o.menu=[...document.querySelectorAll('.ngm>.menu>.mbtn')].map(b=>b.textContent.trim()).indexOf('📦 Collection ▾')>=0;
 o.col=tableState().col;return o});
console.log(JSON.stringify(Object.assign({},r,{col:r.col?{m:r.col.m.length,t:r.col.t.length,f:r.col.f}:null})));
const ck=(c,n)=>{if(!c)bad.push(n)};ck(r.mt===38,'38 master');ck(r.lt===90,'90 legendary');ck(r.mtStrong,'master stronger');ck(r.mtPlus===2,'master +2');ck(r.dcUp===2,'dc price');ck(r.ltPlus===3,'legendary +3');ck(r.tiersFound&&r.cap===1,'cap +1');ck(r.pw,'item power');ck(r.inst===2||r.inst===3,'inst price');ck(r.instBack===0,'inst refund');ck(r.mythBlocked,'myth blocked');ck(r.mythUsed,'myth used');ck(r.mythBack,'myth refund');ck(r.flaw,'flaw');ck(r.frag===1&&r.fragReset===0,'fragments');ck(r.colMat&&r.colMet,'collection');ck(r.ltPanel,'lt panel');ck(r.menu,'menu');ck(r.col&&r.col.t.length>=4,'phone payload');
// phone card
const ph=await b.newPage({viewport:{width:400,height:800}});ph.on('pageerror',e=>errs.push('ph '+e.message));await ph.goto('file://'+ROOT+'Player.html');await ph.waitForTimeout(2000);
const q=await ph.evaluate(col=>{window.f3St=function(){return{col:col}};const h=colHtml();return{ok:/party\'s collection/.test(h)&&/Legendary techniques/.test(h),len:h.length}},r.col);console.log('phone',JSON.stringify(q));ck(q.ok,'phone card');
console.log(bad.length?'FAIL '+bad.join(', '):'pass');console.log('errs',JSON.stringify(errs));await b.close()})();
