const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800},acceptDownloads:true});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),pb=await ctx.newPage();
for(const p of [dm,pa,pb])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await pb.goto('http://forge.test/Player.html');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await pb.fill('#pName','Bran');await dm.waitForTimeout(1500);const W=ms=>dm.waitForTimeout(ms);const r={};
await dm.evaluate(()=>{SND.on=false});
r.forge=await dm.evaluate(()=>{S=fresh('weapon');S.owner='Aria';let g=0;while(!S.done&&g++<60){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(20);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(15)}
  try{saveArmory()}catch(e){}const a=armory(),x=a[0];x.owner='Aria';armSave(a);itemsPush();const P=REN.pst&&REN.pst.aria;return[!!S.done,P&&P.f,P&&P.n20,P&&!!P.best]});
// wishlist alert
r.wish=await dm.evaluate(()=>{mmState();const m=EXMATS.find(x=>x.id===REN.mm.o[0][0]);wishes().push({id:'w1',who:'Aria',f:'weapon',e:m.ess[0],note:'',t:'',at:Date.now()});let ok=false;for(let k=0;k<20&&!ok;k++){mmNewDay(true);ok=!!walerts()['aria']}netPush(true);return ok});await W(1800);
r.wishPhone=await pa.evaluate(()=>{plRender();return Object.keys(WAL_SEEN).length});
// trade chat
await dm.evaluate(()=>{const a=armory();NET.trades=[{id:'tz1',item:String(a[0].date),name:a[0].name,from:'Aria',to:'Bran'}];netPush(true)});await W(1800);
await pb.evaluate(()=>{PL.tab='items';plRender()});await W(300);
r.chatUI=await pb.evaluate(()=>{const e=document.getElementById('tc_tz1');if(!e)return'no box';e.value='Would you add 20 gp?';tcSend('tz1');return'sent'});await W(1800);
r.chat=await dm.evaluate(()=>JSON.stringify(NET.trades[0].msgs||[]));await dm.evaluate(()=>netPush(true));await W(1500);
r.chatA=await pa.evaluate(()=>{plRender();const h=itemsHtml();return /add 20 gp/.test(h)});
// profile, inspect, offline
r.prof=await pa.evaluate(()=>{const h=renHtml();return /My smith record/.test(h)&&/Items forged: <b>1/.test(h)});
r.inspect=await pa.evaluate(()=>{const id=Object.keys(MYI)[0];if(!id)return'no item';plInspect(id);const o=document.getElementById('insO');const ok=!!o&&!!o.querySelector('svg');o.click();return[ok,!document.getElementById('insO'),/plInspect/.test(itemsHtml())]});
const [dl]=await Promise.all([pa.waitForEvent('download',{timeout:5000}).catch(()=>null),pa.evaluate(()=>plOffline())]);
r.offline=dl?[dl.suggestedFilename(),fs.readFileSync(await dl.path(),'utf8').includes('<svg')]:'no download';
r.stickers=await pa.evaluate(()=>/👑/.test(document.body.innerHTML));
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
