const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[],bad=[];const p=await b.newPage({viewport:{width:1400,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{SND.on=false;RM=true;window.askConfirm=function(t,f){f()};const o={};
 const go=(stop)=>{let g=0;while(cur().kind!=='awaken'&&g++<90){const st=cur();if(st.kind==='material'){if(S.picks[st.id]==null)S.picks[st.id]=0;confirmMaterial()}else if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=0;if(!S.res[st.id])strike(14);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(5);else next()}}};
 const fin=(n)=>{awaken(n||14);saveArmory();try{closeO('resO');closeO('ebO')}catch(e){}return armory()[0]};
 REN.pnrOff=1;
 // 2 memories + 5 living metal: use a living trophy as material
 REN.trophies=REN.trophies||{};REN.trophies.lm_quick=3;S=fresh('weapon');render();const rows=cur().rows;const ti=rows.findIndex(x=>x.trophy==='lm_quick');o.livRow=ti;S.picks.material=ti;go();let x=fin();o.living=!!x.living&&(x.pw||[]).some(p=>p.t==='Living Metal');o.memOk=x.mem===undefined||/^Memory of/.test(x.mem);
 let mem=0;for(let i=0;i<8;i++){REN.trophies.lm_quick=3;S=fresh('weapon');render();S.picks.material=cur().rows.findIndex(x=>x.trophy==='lm_quick');go();x=fin();if(x.mem)mem++}o.mem=mem;
 const before=(armory().find(a=>a.living).pw||[]).length;REN.sessN=(REN.sessN||0)+5;newSession(true);o.grow=(armory().find(a=>a.living).pw||[]).length>before||armory().find(a=>a.living).living.n>0;
 // 3 splitting the work
 S=fresh('weapon');S.split={shape:'Ana',ench:'Bo',fin:'Cy'};S.picks.material=0;confirmMaterial();o.who1=fskWho();go();o.who3=(function(){S.si=stageIdx('m5');return fskWho()})();S.si=stageIdx('awaken');x=fin();o.makers=(x.makers||[]).length;o.many=(x.pw||[]).some(p=>p.t==='Many Hands');
 // 4 point of no return
 REN.pnrOff=0;S=fresh('weapon');S.picks.material=0;confirmMaterial();addInst(30);o.asked=S.pnrDue===1;const b0=awakenPreview().base;pnrPick('push');o.push=awakenPreview().base-b0;const i0=S.inst;addInst(1);o.pushInst=S.inst-i0;
 S=fresh('weapon');S.picks.material=0;confirmMaterial();S.pnr='asked';pnrPick('safe');o.safe=cur().kind==='awaken';REN.pnrOff=1;
 // 6 echoes
 REN.fecho={};REN.fecho[echoKey()]=9;S=fresh('weapon');go();const e0=awakenPreview().base;REN.fecho[echoKey()]=0;const e1=awakenPreview().base;REN.fecho[echoKey()]=9;o.echoPlus=e0-e1;x=fin();o.echo=x.echo===10&&(x.pw||[]).some(p=>p.t==='Echo-born');
 // 7 twins
 S=fresh('weapon');S.twinOf=0;const firstName=armory()[0].name;go();x=fin();o.twin=x.twin===firstName&&armory()[1].twin===x.name;
 // 8 prophecy
 S=fresh('weapon');S.proph2='Masterwork';go();awaken(1);const tier=S.done.tier.tier;S.proph2=tier;delete S.done.rec;saveArmory();try{closeO('resO')}catch(e){}o.foretold=armory()[0].foretold===1;o.fdbg=[tier,armory().length,armory()[0].n,(armory()[0].pw||[]).map(p=>p.t).join('|')];
 openSplit();closeO('ebO');openTwin();closeO('ebO');openSealProph();closeO('ebO');
 return o});
console.log(JSON.stringify(r));const ck=(c,n)=>{if(!c)bad.push(n)};
ck(r.livRow>=0,'living row');ck(r.living,'living');ck(r.memOk,'memory');ck(r.mem>=1&&r.mem<=8,'memory chance');ck(r.grow,'living grows');ck(r.who1==='Ana'&&r.who3==='Cy','split who');ck(r.makers===3&&r.many,'makers');ck(r.push===5&&r.asked,'push +5');ck(r.pushInst===2,'push inst');ck(r.safe,'safe');ck(r.echoPlus===3&&r.echo,'echo');ck(r.twin,'twin');ck(r.foretold,'foretold');
console.log(bad.length?'FAIL '+bad.join(', '):'pass');console.log('errs',JSON.stringify(errs));await b.close()})();
