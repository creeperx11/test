const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[],bad=[];const p=await b.newPage({viewport:{width:1400,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{SND.on=false;RM=true;REN.pnrOff=1;REN.vcOff=1;const o={};
 o.rel=FRELICS.length;o.lt=LTECH.length;o.lr=LRECIPES.length;o.reg=REGIONS.length;
 const badE=[];LTECH.forEach(l=>{if(!ESS[l[6]])badE.push('lt '+l[0]+' '+l[6])});EXMATS.forEach(t=>(t.ess||[]).forEach(e=>{if(!ESS[e])badE.push('mat '+t.id+' '+e)}));LRECIPES.forEach(l=>l.ess.forEach(e=>{if(!ESS[e])badE.push('lr '+l.id+' '+e)}));REGIONS.forEach(R=>R.m.forEach(m=>m[2].forEach(e=>{if(!ESS[e])badE.push('reg '+R.id+' '+e)})));FRELICS.forEach(R=>{if(R[4]&&R[4].ess&&!ESS[R[4].ess[0]])badE.push('rel '+R[0])});o.badE=badE.slice(0,8);
 o.regMats=REGIONS.every(R=>R.m.every(m=>EXMATS.some(t=>t.id==='x_'+m[0])));
 const ids=[].concat(LTECH.map(x=>x[0]),FRELICS.map(x=>x[0]),LRECIPES.map(x=>x.id),REGIONS.map(x=>x.id));o.dupIds=ids.length-new Set(ids).size;
 const N=n1R();const eq=id=>{if(N.rel.indexOf(id)<0)N.rel.push(id);N.relOn=id};const off=()=>{N.relOn=''};
 // aw: forgecrown +2
 S=fresh('weapon');S.picks.material=0;confirmMaterial();off();const a0=awakenPreview().base;eq('r_forgecrown');o.aw=awakenPreview().base-a0;
 // dc: saintsfile -1
 const RW=cur().rows[0];off();const d0=dcOf(RW,0);eq('r_saintsfile');o.dc=d0-dcOf(RW,0);
 // fp: hourglass +2, ess: lifewater +2 life, mod: lodestone +2, ig<0 stormjar +1 inst
 off();const f0=fresh('weapon');eq('r_hourglass');o.fp=fresh('weapon').fp-f0.fp;eq('r_lifewater');o.ess=(fresh('weapon').xess||{}).life===2;eq('r_lodestone');o.mod=fresh('weapon').nextMod-f0.nextMod;eq('r_stormjar');o.igNeg=fresh('weapon').inst-f0.inst;
 // ig>0: hushcloth ignores first 2
 eq('r_hushcloth');S=fresh('weapon');const i0=S.inst;addInst(1);addInst(1);o.ig1=S.inst-i0;addInst(1);o.ig2=S.inst-i0;off();
 // panels
 openRelics();o.relPanel=document.getElementById('ebB').textContent.indexOf('Kilnheart Brick')>=0;openColl('rel');o.collRel=/Forge Crown|Hammer of the First Smith|Thinking Stone/.test(document.getElementById('ebB').textContent);openExpeditions();o.expPanel=/The Ember Deeps/.test(document.body.textContent);openLtech();o.ltPanel=/Kiln of the First Dawn/.test(document.getElementById('ebB').textContent);
 // a new legendary technique works in a forging
 ltTeach('l2_kilnofthefirst');S=fresh('weapon');S.picks.material=0;confirmMaterial();ltUse('l2_kilnofthefirst');o.ltUse=S.ltech==='l2_kilnofthefirst';
 // a new expedition material shows up at the material step
 REN.trophies=REN.trophies||{};REN.trophies['x_gemberdeep0']=1;S=fresh('weapon');render();o.matRow=cur().rows.some(x=>x.trophy==='x_gemberdeep0');
 try{closeO('ebO')}catch(e){}return o});
console.log(JSON.stringify(r));const ck=(c,n)=>{if(!c)bad.push(n)};
ck(r.rel===60,'60 relics');ck(r.lt===90,'90 legendary');ck(r.lr===50,'50 recipes');ck(r.reg===70,'70 regions');ck(!r.badE.length,'bad essences '+r.badE.join(';'));ck(r.regMats,'region mats');ck(r.dupIds===0,'dup ids');ck(r.aw===2,'relic aw');ck(r.dc===1,'relic dc');ck(r.fp===2,'relic fp');ck(r.ess,'relic ess');ck(r.mod===2,'relic mod');ck(r.igNeg===1,'relic inst');ck(r.ig1===0&&r.ig2===1,'relic ignore');ck(r.relPanel&&r.collRel&&r.expPanel&&r.ltPanel,'panels');ck(r.ltUse,'lt use');ck(r.matRow,'mat row');
console.log(bad.length?'FAIL '+bad.join(', '):'pass');console.log('errs',JSON.stringify(errs));await b.close()})();
