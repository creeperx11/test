const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[],bad=[];const p=await b.newPage({viewport:{width:1400,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{SND.on=false;RM=true;REN.pnrOff=1;window.askConfirm=function(t,f){f()};const o={};const W=ms=>new Promise(r=>setTimeout(r,ms));
 const go=()=>{let g=0;while(cur().kind!=='awaken'&&g++<90){const st=cur();if(st.kind==='material'){if(S.picks[st.id]==null)S.picks[st.id]=0;confirmMaterial()}else if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=0;if(!S.res[st.id])strike(14);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(5);else next()}}};
 const fin=(n)=>{awaken(n||14);saveArmory();try{closeO('resO');closeO('ebO')}catch(e){}return armory()[0]};
 S=fresh('weapon');go();let x=fin();const d=x.date;
 // 10 repair story
 wearAdd(d,2);wearAdd(d,-2);x=armFind(armory(),d);o.mend=(x.pw||[]).some(p=>/^Mended ×1/.test(p.t));
 // 12 breaking point: shard
 wearAdd(d,5);await W(150);o.bpOpen=/Breaking point/.test(document.getElementById('ebT').textContent);const n0=armory().length;bpShard(String(d));o.shard=armory().length===n0-1&&allTrophies().some(t=>/^Shard of/.test(t.n));
 // sacrifice
 S=fresh('weapon');go();x=fin();const d2=x.date,k0=(x.pw||[]).length;wearAdd(d2,5);await W(150);bpSac(String(d2),0);x=armFind(armory(),d2);o.sac=x&&x.wear===3&&x.pw.length===k0-1;
 // 11 fame
 const f0=fameOf(x);fameAdd(d2,6);o.fame=fameOf(armFind(armory(),d2))===f0+6&&!!itemPayload(armFind(armory(),d2)).fame;
 // 13 inheritance
 const ri=armory().findIndex(y=>String(y.date)===String(d2));armRetire(ri);await W(200);o.inhOpen=/inheritance/i.test(document.getElementById('ebT').textContent);inhPick(0);o.inhSet=!!REN.inherit;S=fresh('weapon');go();x=fin();o.inh=(x.pw||[]).some(p=>/^Inheritance of/.test(p.t))&&!REN.inherit;
 // 14 hidden power on Legendary
 S=fresh('weapon');S.tier=9;go();const apO=awakenPreview;awakenPreview=function(){const P=apO.apply(this,arguments);P.base+=40;return P};awaken(20);awakenPreview=apO;o.tierGot=S.done.tier.tier;saveArmory();try{closeO('resO')}catch(e){}x=armory()[0];o.hid=!!x.hidden&&!x.hidden.open;o.hidLeak=JSON.stringify(itemPayload(x)).indexOf(x.hidden?x.hidden.p.slice(0,30):'@@')>=0;hidOpen(String(x.date));o.hidOpen=(armFind(armory(),x.date).pw||[]).some(p=>p.t==='Awakened secret');
 // 15 fragment map
 REN.lfrag=0;fragSite('fs1');fragSite('fs1');o.frag=ltFrag()===1;openFragMap();o.map=!!document.querySelector('#ebB svg circle');
 // 16 ghost
 ltTeach('l_sunheart');S=fresh('weapon');S.picks.material=0;confirmMaterial();ltUse('l_sunheart');await W(250);o.ghost=/👻/.test(document.getElementById('ebT').textContent);const RW=cur().rows[0];const dc0=dcOf(RW,0);const ab0=awakenPreview().base;ghPick('chal');o.chDc=dcOf(RW,0)-dc0;o.chAw=awakenPreview().base-ab0;
 // 17 forbidden
 S=fresh('weapon');S.tier=0;ftUse('f_eye');o.ftOff=!S.ftech;REN.ftOn=1;go();const fb=awakenPreview().base;ftUse('f_eye');o.ftPlus=awakenPreview().base-fb;o.balOn=balCfg().on;o.ftCap=(function(){const A=F().awaken;const a=stageMax(A);S.ftech=null;const b0=stageMax(A);S.ftech='f_eye';return a-b0})();x=fin();o.ftRec=x.ftech==='The Eye-Price'&&(x.pw||[]).some(p=>p.bad&&/price/.test(p.t));o.ftN=FTECH.length;openColl('met');o.ftColl=/Forbidden techniques/.test(document.getElementById('ebB').textContent);REN.ftOn=0;
 openFame();openHidden();openFtech();try{closeO('ebO')}catch(e){}return o});
console.log(JSON.stringify(r));const ck=(c,n)=>{if(!c)bad.push(n)};
ck(r.mend,'mend');ck(r.bpOpen&&r.shard,'shard');ck(r.sac,'sacrifice');ck(r.fame,'fame');ck(r.inhOpen&&r.inhSet&&r.inh,'inherit');ck(r.hid&&!r.hidLeak&&r.hidOpen,'hidden');ck(r.frag&&r.map,'frag map');ck(r.ghost&&r.chDc===2&&r.chAw===3,'ghost');ck(r.ftOff&&r.ftPlus===5&&(r.balOn?r.ftCap>=1:r.ftCap===0)&&r.ftRec&&r.ftN===15&&r.ftColl,'forbidden');
console.log(bad.length?'FAIL '+bad.join(', '):'pass');console.log('errs',JSON.stringify(errs));await b.close()})();
