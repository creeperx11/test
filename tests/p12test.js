const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));dm.on('dialog',d=>d.accept('Troll-Bane'));await dm.goto('http://forge.test/');
// scars: instability climbing into Volatile and Critical
const sc=await dm.evaluate(()=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');pick(5);confirmMaterial();S.inst=0;S.fscar=[];addInst(10);const a=S.fscar.length,p1=instPen();addInst(6);const b2=S.fscar.length,p2=instPen();addInst(-20);const after=S.fscar.length;render();return{volatileScars:a,penVol:p1,critScars:b2,penCrit:p2,scarsStayAfterCooling:after,penCooled:instPen(),shown:document.getElementById('scarS').textContent.length>0}});
console.log('scars:',JSON.stringify(sc));
// minigame thresholds
console.log('mg 0.9 gives:',await dm.evaluate(()=>new Promise(r=>{openMG({g:'hammer',h:0,noIntro:true,cb:b=>r(b)});setTimeout(()=>mgEnd(9,10,['t']),50)})),'(was 2)');
// finish an item and save it
const it=await dm.evaluate(()=>{let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(15);else next()}else if(st.kind==='event'){if(!S.res[st.id])rollEvent&&rollEvent(5);else next()}else if(st.kind==='awaken'){awaken(12)}else next()}
  closeO('resO');S.xrCount=2;saveArmory();const A=armory();A[0].owner='Aria';localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));return{done:!!S.done,name:A[0].name,forge:A[0].forge,tier:A[0].tier,dom:A[0].dom}});
console.log('item:',JSON.stringify(it));
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('aria '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');await dm.waitForTimeout(900);
// commission that the item fits
await dm.evaluate(it=>{const f=Object.keys(DATA).find(k=>DATA[k].title===it.forge);CMF={f:f,t:'0',who:'Duke Aldric',c:'12',r:'5',e:''};openCms();document.getElementById('cm_who').value='Duke Aldric';document.getElementById('cm_t').value='0';document.getElementById('cm_c').value='12';document.getElementById('cm_r').value='5';cmPost()},it);
await a.waitForFunction(()=>/Duke Aldric/.test(document.getElementById('pRen').textContent),null,{timeout:8000});
await a.evaluate(()=>{ptab&&ptab('ren')});await a.click('#pRen button:has-text("Take it")');
await dm.waitForFunction(()=>cmList()[0].by==='Aria',null,{timeout:8000});
const coin0=await dm.evaluate(()=>walletOf('Aria').coin);
await dm.evaluate(()=>{openCms();cmDeliver(cmList()[0].id)});await dm.click('#askY');await dm.waitForTimeout(300);
console.log('commission:',JSON.stringify(await dm.evaluate(c0=>({done:cmList()[0].done,ariaCoin:walletOf('Aria').coin-c0,armory:armory().length}),coin0)));
// deeds on a new saved item
const dd=await dm.evaluate(()=>{const A=armory();A.unshift({name:'Test Blade, of Deeds',forge:DATA.weapon.title,tier:DATA.weapon.awaken[3].tier,date:new Date().toISOString(),owner:'Aria',dom:'flame',pw:[],ech:[{n:'Ember Oath',r:'x',t:'y'}]});localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));try{itemPayload(A[0])}catch(e){return 'ERR '+e.message}itemsPush();return A.length});console.log('dd',dd);
await a.waitForFunction(()=>Object.values(MYI).some(i=>/Test Blade/.test(i.name)),null,{timeout:8000}).catch(async e=>{console.log('ERRS',errs,await a.evaluate(()=>Object.values(MYI).map(i=>i.name)));throw e});
const id=await a.evaluate(()=>{ptab&&ptab('items');const k=Object.keys(MYI).find(k=>/Test Blade/.test(MYI[k].name));document.querySelector('#pItems details').open=true;return k});
await a.evaluate(id=>{plRender&&plRender();document.getElementById('dd_'+id).value='Slew the troll king';plDeed(id)},id);
await dm.waitForFunction(()=>(NET.asks||[]).some(q=>q.sku==='deed'),null,{timeout:8000});
await dm.evaluate(()=>askDo(NET.asks.find(q=>q.sku==='deed').id));
await dm.evaluate(()=>{armDeed(0,'Held the bridge','');armDeed(0,'Broke the siege','')});
const m3=await dm.evaluate(()=>{const x=armory()[0];return{deeds:x.mem.length,title:x.title}});
await dm.evaluate(()=>{armDeed(0,'d4','');armDeed(0,'d5','');armDeed(0,'d6','')});
const m6=await dm.evaluate(()=>{const x=armory()[0];return{deeds:x.mem.length,echoAwake:x.ech[0].done}});
await a.waitForFunction(()=>Object.values(MYI).some(i=>i.mn>=6),null,{timeout:8000});
console.log('deeds:',JSON.stringify(m3),JSON.stringify(m6),'player sees:',await a.evaluate(()=>{const i=Object.values(MYI).find(i=>i.mn>=6);return i.ti+' / '+i.mn+' / '+i.mem.join('; ')}));
console.log('lootstash has deeds:',await dm.evaluate(()=>/\*\*Deeds\*\*/.test(lsOf(armory()[0]).description)&&/Troll-Bane/.test(lsOf(armory()[0]).description)));
// foldable panels
await dm.evaluate(()=>closeO('armO'));await dm.evaluate(()=>{document.querySelectorAll('.ov.vi').forEach(o=>o.classList.remove('vi'));document.querySelector('#logC>.ch').click()});
const fo=await dm.evaluate(()=>({logHidden:getComputedStyle(document.getElementById('log')).display==='none',saved:!!JSON.parse(localStorage.getItem('grandforge.fold')||'{}').logC}));
await dm.reload();await dm.waitForTimeout(500);
fo.afterReload=await dm.evaluate(()=>document.getElementById('logC').classList.contains('fold'));await dm.evaluate(()=>{document.querySelectorAll('.ov.vi').forEach(o=>o.classList.remove('vi'));document.querySelector('#logC>.ch').click()});fo.reopened=await dm.evaluate(()=>!document.getElementById('logC').classList.contains('fold'));
console.log('fold:',JSON.stringify(fo));
console.log('errs',errs);await b.close()})();
