const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:820}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),pb=await ctx.newPage();for(const p of [dm,pa,pb])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);for(const p of [pa,pb])await p.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);await pa.fill('#pName','Aria');await pb.fill('#pName','Bran');await dm.waitForTimeout(1800);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
const forge=who=>`{S=fresh('weapon');S.owner='${who}';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}try{saveArmory()}catch(e){}}`;
// specialization
await dm.evaluate(()=>{fskMap().aria={n:'Aria',x:200};netPush(true)});await W(1800);
r.specPh=await pa.evaluate(()=>{window.confirm=()=>true;const h=renHtml();if(!/You can choose one now/.test(h))return'not offered';specPick('weapon');return'picked'});await W(1800);
r.spec=await dm.evaluate(()=>{const sp=specOf('Aria');S=fresh('weapon');S.owner='Aria';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}S.picks[cur().id]=0;const a=fskNow();S.forge='armor';const b=fskNow();S.forge='weapon';return[sp&&sp[0],a-b,specSet('Bran','rune')]});
// stories
r.story=await dm.evaluate(new Function(forge('Aria')+`const P=pstory('Aria');return[P.ch,P.c,walletOf('Aria').coin>=20]`));
r.story3=await dm.evaluate(new Function(`pstory('Aria').c=7;`+forge('Aria')+`const P=pstory('Aria');const before=P.reward;`+forge('Aria')+`return[P.ch,before,armory()[0].pw.some(p=>p.t===STORIES[P.s][0])]`));
await dm.evaluate(()=>netPush(true));await W(1800);
r.storyPh=await pa.evaluate(()=>/Chapter 3\./.test(renHtml()));
// rivalry by mutual challenge
await pa.evaluate(()=>plSend({kind:'rivl',label:'Bran'}));await W(1500);await pb.evaluate(()=>plSend({kind:'rivl',label:'Aria'}));await W(1800);
r.rivl=await dm.evaluate(()=>{const R=rivl();if(!R)return'none';S=fresh('weapon');S.owner='Aria';let g=0;while(cur().kind!=='method'&&g++<10){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else S.si++}S.picks[cur().id]=0;strike(20);return[R.a,R.b,R.sa+R.sb>0]});
r.rivEnd=await dm.evaluate(()=>{newSession(true);return[!!rivl(),REN.brag]});
// cards
r.cards=await dm.evaluate(()=>[cpacks('Aria')>0,cpool().length]);await dm.evaluate(()=>netPush(true));await W(1800);
r.cardPh=await pa.evaluate(()=>{const h=renHtml();if(!/Open a pack/.test(h))return'no pack';cpOpen();return'open'});await W(1800);
r.cardsGot=await dm.evaluate(()=>Object.keys(ccards().aria||{}).length);await dm.evaluate(()=>netPush(true));await W(1800);
r.cardShow=await pa.evaluate(()=>(renHtml().match(/width:96px/g)||[]).length);
// dreams (sent at newSession above)
r.dream=await dm.evaluate(()=>[!!dreams().aria,!!dreams().bran]);
r.dreamPh=await pa.evaluate(()=>{plRender();const o=document.getElementById('drmO');return o?o.textContent.slice(0,30):'none'});
r.dreamMkt=await dm.evaluate(()=>{const D=dreams().aria;D.k='mat';D.m=EXMATS.find(x=>!x.myth).id;D.used=0;mmNewDay(true);return REN.mm.o.some(o=>o[0]===D.m)});
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
