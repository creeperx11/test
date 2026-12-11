const __P=require('path');const ROOT=__P.join(__dirname,'..','..')+'/';const OUT=__P.join(__dirname,'..','out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
// Both routes live at once: a local PeerJS server and a local MQTT relay.
const {ExpressPeerServer}=require('peer');const http=require('http');const express=require('express');const aedes=require('aedes')();const {WebSocketServer,createWebSocketStream}=require('ws');const {chromium}=require('playwright');const fs=require('fs');
const D=OUT;const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');
const app=express();app.get('/GrandForge.html',(q,r)=>r.type('html').send(html));app.get('/Player.html',(q,r)=>r.type('html').send(phtml));const srv=http.createServer(app);app.use('/',ExpressPeerServer(srv,{path:'/'}));srv.listen(9131,'127.0.0.1');
const wss=new WebSocketServer({host:'127.0.0.1',port:9201,handleProtocols:()=> 'mqtt'});wss.on('connection',ws=>aedes.handle(createWebSocketStream(ws)));
(async()=>{const b=await chromium.launch({args:['--disable-features=WebRtcHideLocalIpsWithMdns,LocalNetworkAccessChecks','--no-proxy-server']});const errs=[];
const mk=async(dev)=>{const c=await b.newContext({...(dev||{viewport:{width:1280,height:850}}),reducedMotion:'reduce'});await c.addInitScript(()=>{window.FORGE_MG_FIXED=true;window.FORGE_PEER_OPTS={host:'127.0.0.1',port:9131,path:'/',secure:false,config:{iceServers:[]}};window.FORGE_MQTT_BROKERS=['ws://127.0.0.1:9201']});return c};
const dm=await (await mk()).newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://127.0.0.1:9131/GrandForge.html');await dm.evaluate(()=>{SND.on=false});
await dm.waitForFunction(()=>NET.conn===true,null,{timeout:20000});const code=await dm.evaluate(()=>NET.room.code);
const pl=await (await mk(require('playwright').devices['iPhone 13'])).newPage();pl.on('pageerror',e=>errs.push('pl '+e.message));await pl.goto('http://127.0.0.1:9131/Player.html#'+code);await pl.evaluate(()=>{SND.on=false});await pl.fill('#pName','Aria');
await dm.waitForFunction(()=>players().length>0,null,{timeout:25000});await dm.waitForTimeout(5000);
console.log('raw peer entries for players:',await dm.evaluate(()=>NET.peers.filter(p=>p.presence&&p.presence.role==='player').length),'| players():',await dm.evaluate(()=>players().map(p=>p.presence.name).join(',')),'| invite badge:',await dm.textContent('#invN'));
// a free roll: counted once in the feed
await pl.evaluate(()=>plRoll());await dm.waitForTimeout(3000);console.log('feed entries for one roll:',await dm.evaluate(()=>NET.feed.length));
// a called check with choices, and the rules card before the minigame
await dm.evaluate(()=>{S.xrCount=2;pick(6);confirmMaterial();S.picks[cur().id]=0;render();askRoll('check')});
await pl.waitForSelector('button:has-text("Play Hammer Rhythm")',{timeout:15000});
await pl.tap('button:has-text("Reckless")');await pl.tap('#pCall input[type=checkbox]');const chs=await pl.evaluate(()=>[...document.querySelectorAll('#pCall .seg')].length);
if(chs>1)await pl.tap('#pCall .seg >> nth=1 >> button >> nth=1');
await pl.evaluate(()=>window.scrollTo(0,0));await pl.screenshot({path:D+'ch_call.png'});
await pl.tap('button:has-text("Play Hammer Rhythm")');await pl.waitForSelector('#mgGo');await pl.screenshot({path:D+'ch_rules.png'});
console.log('rules card:',await pl.evaluate(()=>document.querySelector('.mgi').innerText.replace(/\n+/g,' | ').slice(0,260)));
await pl.tap('#mgGo');for(let i=0;i<5;i++){await pl.waitForFunction(()=>{const z=document.querySelector('#mgA .rz'),m=document.querySelector('#mgA .rm');if(!z||!m)return false;const a=z.getBoundingClientRect(),c=m.getBoundingClientRect(),x=c.left+c.width/2;return x>a.left&&x<a.right},null,{polling:'raf',timeout:20000});await pl.tap('#mgA .rbar')}
await pl.waitForTimeout(1900);const cat0=await dm.evaluate(()=>S.cat);await pl.tap('button:has-text("Roll the d20")');
await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:15000});
console.log('DM applied:',await dm.evaluate(()=>{const r=S.res[cur().id];return JSON.stringify({ap:r.ap,qs:r.qs,ch:r.ch,rb:r.rb,nat:r.nat,total:r.total})}),'| reagents',cat0,'→',await dm.evaluate(()=>S.cat),'| log:',await dm.evaluate(()=>[...document.querySelectorAll('#log .le')].map(e=>e.textContent).find(t=>/chose/.test(t))));
await dm.waitForTimeout(2500);console.log('feed entries now:',await dm.evaluate(()=>NET.feed.length),'(expect 2: the free roll and the check)');
console.log('errs',errs);await b.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});
