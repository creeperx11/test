// Real network test: the forge's own server code (cloudflare/worker.js) running locally with
// `wrangler dev`, the DM, six phones and the TV in separate browser contexts, talking over real
// WebSockets through the forge's own relay (the public relays are switched off).
// Usage: start the server (see README, "Real network test"), then FORGE_URL=http://127.0.0.1:8787 node tests/realnet.js
const {chromium}=require('playwright');
const BASE=(process.env.FORGE_URL||'http://127.0.0.1:8787').replace(/\/$/,'');
const NAMES=['Aria','Bram','Cyra','Dex','Elow','Fen'];
const NOPUB="window.FORGE_MQTT_BROKERS=[];";
(async()=>{
  let health=null;try{health=await (await fetch(BASE+'/api/health')).json()}catch(e){}
  if(!health||!health.relay){console.log('skipped: no forge server at '+BASE);console.log('errs []');return}
  const b=await chromium.launch();const errs=[];const r={health:[health.forge,health.relay,health.cloud]};
  const mk=async(vp)=>{const c=await b.newContext({viewport:vp||{width:390,height:800},reducedMotion:'reduce'});await c.addInitScript(NOPUB);return c};
  const dmc=await mk({width:1280,height:800});const dm=await dmc.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));
  await dm.goto(BASE+'/GrandForge.html');await dm.waitForTimeout(3000);await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
  const link=await dm.evaluate(()=>playerLink());r.link=/\/Player\.html#[A-Z0-9]+$/.test(link);
  const P=[];for(const n of NAMES){const c=await mk();const p=await c.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto(link);await p.waitForTimeout(800);await p.evaluate(()=>{SND.on=false});await p.fill('#pName',n);await p.dispatchEvent('#pName','change');P.push(p)}
  const tvc=await mk({width:1280,height:720});const tv=await tvc.newPage();tv.on('pageerror',e=>errs.push('tv '+e.message));await tv.goto(link.replace('Player.html#','Player.html?tv#'));
  const t0=Date.now();await dm.waitForFunction(n=>players().filter(p=>p.presence&&p.presence.name).length>=n,6,{timeout:60000}).catch(()=>{});
  r.joined=await dm.evaluate(()=>players().map(p=>p.presence&&p.presence.name).filter(Boolean).sort());r.joinSecs=Math.round((Date.now()-t0)/100)/10;
  // every phone gets its own item
  await dm.evaluate(names=>{names.forEach((nm,i)=>{S=fresh(Object.keys(DATA)[i%4]);S.owner=nm;let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id])strike(14);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(14)}saveArmory();armGive(0,nm)});itemsPush();netPush(true)},NAMES);
  const got=[];for(const p of P){await p.waitForFunction(()=>Object.keys(MYI||{}).length>0,null,{timeout:20000}).catch(()=>{});got.push(await p.evaluate(()=>Object.keys(MYI||{}).length))}r.items=got;
  // each phone sends a roll; the DM sees all six
  for(const [i,p] of P.entries())await p.evaluate(i=>plSend({kind:'free',label:'net'+i,die:20,res:[10+i],nat:10+i,mod:1,total:11+i}),i);
  await dm.waitForFunction(()=>players().filter(q=>(q.presence.rolls||[]).some(x=>/^net\d$/.test(x.label))).length>=6,null,{timeout:20000}).catch(()=>{});
  r.rolls=await dm.evaluate(()=>players().filter(q=>(q.presence.rolls||[]).some(x=>/^net\d$/.test(x.label))).length);
  // the TV shows the table
  await tv.waitForTimeout(2000);r.tv=await tv.evaluate(()=>document.body.innerText.length>50);
  // a phone drops out and comes back
  await P[5].context().close();await dm.waitForTimeout(8000);const left=await dm.evaluate(()=>players().filter(p=>p.presence&&p.presence.name).length);
  const c6=await mk();const p6=await c6.newPage();p6.on('pageerror',e=>errs.push('Fen2 '+e.message));await p6.goto(link);await p6.waitForTimeout(800);await p6.evaluate(()=>{SND.on=false});await p6.fill('#pName','Fen');await p6.dispatchEvent('#pName','change');
  await dm.waitForFunction(()=>players().filter(p=>p.presence&&p.presence.name).length>=6,null,{timeout:30000}).catch(()=>{});
  r.dropReturn=[left,await dm.evaluate(()=>players().filter(p=>p.presence&&p.presence.name).length)];
  for(const k in r)console.log(k,JSON.stringify(r[k]));
  const ok=r.link&&r.joined.length===6&&r.items.every(n=>n>0)&&r.rolls===6&&r.tv&&r.dropReturn[1]===6;
  if(!ok)console.log('FAIL realnet');
  console.log('errs',JSON.stringify(errs.filter(e=>!/peerjs|WebSocket|net::/i.test(e))));await b.close()})();
