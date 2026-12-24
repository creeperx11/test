const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage();
for(const p of [dm,pa])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await dm.waitForTimeout(1500);
const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;walletOf('Aria').coin=500;REN.coin=500;stash().coin=2000;var a=armory();a.push({name:'Sunfang',date:'1700000000001',tier:'Legendary',owner:'Aria',forge:DATA.weapon.title,c:{flame:3},dom:'flame',xp:999,pw:[],total:30});localStorage.setItem(AK,JSON.stringify(a));saveRen();itemsPush();walletPush();netPush(true)});await W(1200);
// 14 prices
r.prices=await dm.evaluate(()=>{const st=mmState();const o=st.o[0];const t=EXMATS.find(x=>x.id===o[0]);for(let i=0;i<4;i++)mmBuy(o[0]);const d=demOf(t.ess);mmNewDay(true);openTrends();return[d>0,Object.keys(REN.dem||{}).length>0,document.getElementById('ebO').classList.contains('vi')]});
// 15 bounties
r.bty=await dm.evaluate(()=>{btyPost(2);const b=btys()[0];givePTro('Aria',b.pid,1);const c0=walletOf('Aria').coin;btyPay(b.id,'Aria');return[btys().length,b.st,walletOf('Aria').coin-c0===b.rw,(ptroOf('Aria')[b.pid]||0)]});
// 16 guilds
r.guild=await dm.evaluate(()=>{gJoin('Aria','smiths');gRep('Aria',15);S=fresh('weapon');S.owner='Aria';const P=awakenPreview();const B=boonsOf(P).map(x=>x[0]);const c0=walletOf('Aria').coin;doRest('long');return[gRank(gOf('Aria')),P.guild,B.indexOf('Guild rank')>=0,c0-walletOf('Aria').coin]});
// 17 vault and insurance
r.vault=await dm.evaluate(()=>{const fam0=famous(armFind(armory(),'1700000000001'));vaultSet('1700000000001',1);const fam1=famous(armFind(armory(),'1700000000001'));vaultSet('1700000000001',0);insure('1700000000001');const x=armFind(armory(),'1700000000001');const ins=x.ins;thiefStrike('1700000000001');const k=thieves().length-1;const c0=walletOf('Aria').coin;thiefSet(k,'stolen');return[fam0,fam1,ins>0,walletOf('Aria').coin-c0===ins]});
// 18 stronghold
r.hold=await dm.evaluate(()=>{hBuild('forge');hBuild('tavern');hBuild('watch');S=fresh('weapon');S.owner='Aria';const P=awakenPreview();const nb=btys().length;const c0=stash().coin;doRest('long');openHold();return[hRoom('forge'),P.hold,btys().length>nb,stash().coin<c0,document.getElementById('ebT').textContent]});
await dm.evaluate(()=>{var a=armory();a.push({name:'Moonring',date:'1700000000002',tier:'Rare',owner:'Aria',forge:'Jewelry',c:{},pw:[]});localStorage.setItem(AK,JSON.stringify(a));vaultSet('1700000000002',1);closeO('ebO');netPush(true)});await W(1800);
r.phone=await pa.evaluate(()=>{plRender();const h=renHtml();return['Anvil Guild','Bounty board','stronghold','Vault'].map(k=>h.toLowerCase().indexOf(k.toLowerCase())>=0)});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
