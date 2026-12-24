const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await dm.waitForTimeout(1500);
const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;walletOf('Aria').coin=500;var a=armory();a.push({name:'Sunfang',date:'1700000000001',tier:'Legendary',owner:'Aria',forge:DATA.weapon.title,c:{flame:3,iron:1},dom:'flame',pw:[],hist:[['Material','Starmetal (Flame/Void)','n'],['Omen','Red Wind: x','n'],['Fold — Damascus','Great Success: +1 hit','go'],['Quench — Oil','Failure: brittle','bd']]});localStorage.setItem(AK,JSON.stringify(a));saveRen();itemsPush();walletPush();netPush(true)});await W(1500);
r.trans=await dm.evaluate(()=>{const o=transmute('1700000000001','flame','frost',18);const x=armFind(armory(),'1700000000001');return[o.res,x.c.flame,x.c.frost,walletOf('Aria').coin,x.trans]});
r.transFail=await dm.evaluate(()=>{const o=transmute('1700000000001','flame','frost',1);return[o.res,armFind(armory(),'1700000000001').pw.slice(-1)[0].t]});
r.transPanel=await dm.evaluate(()=>{openTrans();return document.getElementById('ebO').classList.contains('vi')});
// runes from the phone
await W(1500);r.phoneRunes=await pa.evaluate(()=>{plRender();const h=itemsHtml();if(h.indexOf('Rune inscription')<0)return'no section';plRunes('1700000000001');rnAdd('fire');rnAdd('ward');rnAdd('fire');document.getElementById('rnGo').click();return!document.getElementById('rnO')});
await W(2000);r.runeDm=await dm.evaluate(()=>{const x=armFind(armory(),'1700000000001');return[x.rune,(x.pw||[]).filter(p=>/ᚱ/.test(p.t)).map(p=>p.t)]});
r.runeRead=await dm.evaluate(()=>{const a=runeRead(['bind','mind','light']);return a.words.map(w=>w[0])});
// blueprints
r.bp=await dm.evaluate(()=>{const b1=bpMake('fus','Aria');const b2=bpMake('step','Aria');S=fresh('weapon');render();bpUse(b1.id);const xs=JSON.stringify(S.xess);bpUse(b2.id);let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=1;confirmMaterial()}else{S.si++}render()}const st=cur();S.picks[st.id]=0;strike(2);const oc=S.res[st.id]&&S.res[st.id].outcome;openBp();return[xs,oc,bps().length]});
await dm.evaluate(()=>{bpMake('mat','Aria');netPush(true)});await W(1500);
r.phoneBp=await pa.evaluate(()=>{plRender();return itemsHtml().indexOf('Material blueprint')>=0});
// contest
r.mp=await dm.evaluate(()=>{mpStart(0);var a=armory();a.push({name:'Contest Blade',date:new Date(Date.now()+1000).toISOString(),tier:'Legendary',owner:'Aria',forge:DATA.weapon.title,c:{flame:2},pw:[]});localStorage.setItem(AK,JSON.stringify(a));const n=mpEntries().length;mpJudge();return[n,REN.mp.res&&REN.mp.res[0].o,walletOf('Aria').coin]});
await W(1500);r.mpTv=await tv.evaluate(()=>{plRender();const e=document.getElementById('mpB');return e?e.textContent.slice(0,60):'none'});
// tale
r.tale=await dm.evaluate(()=>{openTale('1700000000001');return document.getElementById('taleT').textContent.slice(0,160)});
await dm.evaluate(()=>mpEnd());
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
