const __P=require('path');const ROOT=__P.join(__dirname,'..','..')+'/';const OUT=__P.join(__dirname,'..','out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
// Test harness: a local MQTT-over-WebSocket relay (aedes) stands in for the public relays; the direct-link server is unreachable on purpose.
const aedes=require('aedes')();const {WebSocketServer,createWebSocketStream}=require('ws');const {chromium}=require('playwright');
const wss=new WebSocketServer({host:'127.0.0.1',port:9200,handleProtocols:()=> 'mqtt'});wss.on('connection',ws=>aedes.handle(createWebSocketStream(ws)));
const seen=[];aedes.on('publish',(p,c)=>{if(c&&p.topic.startsWith('dndforge'))seen.push({t:p.topic,len:p.payload.length,txt:p.payload.toString('utf8')})});
const D=OUT;
(async()=>{const b=await chromium.launch({args:['--disable-features=LocalNetworkAccessChecks','--no-proxy-server']});const errs=[];
const mk=async()=>{const c=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await c.addInitScript(()=>{window.FORGE_MG_FIXED=true;window.FORGE_MQTT_BROKERS=['ws://127.0.0.1:9200'];try{localStorage.setItem('grandforge.mgknown',JSON.stringify({hammer:1,bellows:1,quench:1,aim:1,runes:1,rivets:1,essence:1,polish:1}))}catch(e){}window.FORGE_PEER_OPTS={host:'127.0.0.1',port:9299,path:'/',secure:false}});return c};
const pg=async(u)=>{const p=await (await mk()).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(u);await p.evaluate(()=>{SND.on=false});return p};
const dm=await pg('file://'+ROOT+'GrandForge.html');
await dm.waitForFunction(()=>NET.conn===true,null,{timeout:20000});const code=await dm.evaluate(()=>NET.room.code);
console.log('code',code,'| DM checks:',await dm.evaluate(()=>NET.room.check().map(x=>x[1]).join(' | ')));
const a=await pg('file://'+ROOT+'Player.html#'+code);await a.fill('#pName','Aria');
await a.waitForFunction(()=>NET.conn&&!!dmPeer(),null,{timeout:25000});console.log('Aria:',await a.textContent('#pConn'));
const br=await pg('file://'+ROOT+'Player.html');await br.fill('#pCode',code.toLowerCase());await br.click('button:has-text("Join")');await br.fill('#pName','Bram');
await br.waitForFunction(()=>NET.conn&&!!dmPeer(),null,{timeout:25000});
await dm.waitForTimeout(1500);console.log('DM sees:',await dm.evaluate(()=>players().map(p=>p.presence.name).sort().join(',')));
console.log('own-forge button on player page:',await a.evaluate(()=>document.body.innerText.includes('Forge your own item')));
await dm.evaluate(()=>{pick(4);confirmMaterial();pick(1);askRoll('check')});
await a.waitForSelector('button:has-text("Play Hammer Rhythm")',{timeout:15000});await a.click('button:has-text("Play Hammer Rhythm")');
for(let i=0;i<5;i++){await a.waitForFunction(()=>{const z=document.querySelector('#mgA .rz2'),m=document.querySelector('#mgA .rm');if(!z||!m)return false;const a=z.getBoundingClientRect(),b=m.getBoundingClientRect(),c=b.left+b.width/2;return c>a.left&&c<a.right},null,{timeout:8000,polling:5});await a.keyboard.press('Space')}
await a.waitForTimeout(1900);await a.fill('#cMod','2');await a.click('button:has-text("Roll the d20")');
await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:15000});
console.log('check applied:',JSON.stringify(await dm.evaluate(()=>{const r=S.res[cur().id];return{oc:r.outcome,nat:r.nat,mod:r.mod,rb:r.rb}})));
await dm.evaluate(()=>callGroup('init'));
for(const p of [a,br]){await p.waitForSelector('#gMod',{timeout:15000});await p.click('button:has-text("Roll the d20")')}
await dm.waitForTimeout(2000);console.log('init:',await dm.evaluate(()=>ENC.init.map(x=>x.n+' '+x.t).join(', ')));
// leaving: Bram closes his page, the DM's list updates
await br.close();await dm.waitForTimeout(2500);console.log('after Bram leaves:',await dm.evaluate(()=>players().map(p=>p.presence.name).join(',')));
// what the relay saw
const leak=seen.some(x=>/Aria|Bram|Initiative|forge/i.test(x.txt));console.log('relay messages:',seen.length,'| topics:',[...new Set(seen.map(x=>x.t.replace(/[0-9a-f]{32}/,'<hash>')))].join(' '),'| readable names/rolls leaked:',leak);
// a #solo link sends a player to the player page
const s2=await (await mk()).newPage();await s2.goto('file://'+ROOT+'GrandForge.html#solo');await s2.waitForTimeout(800);console.log('#solo goes to:',s2.url().split('/').pop());
await dm.evaluate(()=>openInvite());await dm.screenshot({path:D+'r1.png'});await a.screenshot({path:D+'r2.png'});
console.log('errs',errs);await b.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
