const __P=require('path');const ROOT=__P.join(__dirname,'..','..')+'/';const OUT=__P.join(__dirname,'..','out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
// Test harness: a local PeerJS signalling server stands in for the free public one.
const {ExpressPeerServer}=require('peer');const http=require('http');const express=require('express');const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');
const app=express();app.get('/GrandForge.html',(q,r)=>r.type('html').send(html));app.get('/Player.html',(q,r)=>r.type('html').send(phtml));const srv=http.createServer(app);app.use('/',ExpressPeerServer(srv,{path:'/'}));srv.listen(9123,'127.0.0.1');
(async()=>{const b=await chromium.launch({args:['--disable-features=WebRtcHideLocalIpsWithMdns','--proxy-bypass-list=<-loopback>','--no-proxy-server']});const errs=[];
const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
await ctx.addInitScript(()=>{window.FORGE_PEER_OPTS={host:'127.0.0.1',port:9123,path:'/',secure:false,config:{iceServers:[]}};window.FORGE_MQTT_BROKERS=['ws://127.0.0.1:9298']});
const ctx2=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});await ctx2.addInitScript(()=>{window.FORGE_PEER_OPTS={host:'127.0.0.1',port:9123,path:'/',secure:false,config:{iceServers:[]}};window.FORGE_MQTT_BROKERS=['ws://127.0.0.1:9298']});
const pg=async(u,c)=>{const p=await (c||ctx).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(u);await p.evaluate(()=>{SND.on=false});return p};
const dm=await pg('http://127.0.0.1:9123/GrandForge.html');
await dm.waitForFunction(()=>NET.conn===true,null,{timeout:15000});
const code=await dm.evaluate(()=>NET.room.code);console.log('table code',code,'mode',await dm.evaluate(()=>NET.mode));
const a=await pg('http://127.0.0.1:9123/Player.html#'+code);
await a.fill('#pName','Aria');
await a.waitForFunction(()=>NET.conn&&!!dmPeer(),null,{timeout:20000});
console.log('Aria status:',await a.textContent('#pConn'));
const bram=await pg('http://127.0.0.1:9123/Player.html',ctx2);
await bram.fill('#pCode',code.toLowerCase());await bram.click('button:has-text("Join")');await bram.fill('#pName','Bram');
await bram.waitForFunction(()=>NET.conn&&!!dmPeer(),null,{timeout:20000});
await dm.waitForTimeout(600);
console.log('DM sees:',await dm.evaluate(()=>players().map(p=>p.presence.name).join(',')));
// forge call answered by Aria
await dm.evaluate(()=>{pick(4);confirmMaterial();pick(1);askRoll('check')});
await a.waitForSelector('button:has-text("Skip it and roll")',{timeout:10000});await a.fill('#cMod','4');await a.click('button:has-text("Skip it and roll")');
await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:10000});
console.log('check applied:',JSON.stringify(await dm.evaluate(()=>{const r=S.res[cur().id];return{oc:r.outcome,nat:r.nat,mod:r.mod}})));
// initiative from both
await dm.evaluate(()=>callGroup('init'));
for(const p of [a,bram]){await p.waitForSelector('#gMod',{timeout:10000});await p.click('button:has-text("Roll the d20")')}
await dm.waitForTimeout(1200);console.log('init:',await dm.evaluate(()=>ENC.init.map(x=>x.n+' '+x.t).join(', ')));
// a cheating player cannot pose as the DM
await bram.evaluate(()=>NET.room.presence({role:'dm',st:{forge:'FAKE'}}));await a.waitForTimeout(800);
console.log('Aria still follows the real forge:',await a.evaluate(()=>dmPeer()&&dmPeer().presence.st.forge));
await dm.evaluate(()=>openInvite());await dm.waitForTimeout(500);console.log('qr svg:',await dm.evaluate(()=>!!document.querySelector('#invQR svg')));await dm.screenshot({path:D+'q1.png'});
await bram.screenshot({path:D+'q2.png'});
const ctx3=await b.newContext({viewport:{width:1440,height:900}});const fresh=await ctx3.newPage();await fresh.goto('http://127.0.0.1:9123/Player.html');await fresh.waitForTimeout(500);await fresh.screenshot({path:D+'q3.png'});
console.log('errs',errs);await b.close();srv.close?srv.close():0;process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});
