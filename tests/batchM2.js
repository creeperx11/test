const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const r={};const errs=[];
const ctx=await b.newContext({viewport:{width:1366,height:820}});await ctx.route('http://forge.test/**',q=>q.fulfill({body:q.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
await ctx.addInitScript(()=>{window.__spoken=[];try{const sp=window.speechSynthesis;if(sp)sp.speak=function(u){window.__spoken.push(u.volume)}}catch(e){}});
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));await dm.goto('http://forge.test/');await dm.waitForTimeout(2500);await dm.evaluate(()=>{SND.on=false;try{closeO('ebO')}catch(e){}});
// keyboard: a panel opens as a dialog, takes focus, traps Tab, Escape closes it and focus returns
await dm.evaluate(()=>{const b=document.querySelector('.mbtn');b.focus();window.__opener=b;openBalReport()});await dm.waitForTimeout(200);
r.dialog=await dm.evaluate(()=>{const o=document.getElementById('ebO');return[o.getAttribute('role'),o.getAttribute('aria-modal'),!!o.getAttribute('aria-labelledby'),o.contains(document.activeElement)]});
for(let i=0;i<40;i++)await dm.keyboard.press('Tab');r.trap=await dm.evaluate(()=>document.getElementById('ebO').contains(document.activeElement));
await dm.keyboard.press('Escape');await dm.waitForTimeout(100);r.esc=await dm.evaluate(()=>[document.getElementById('ebO').classList.contains('vi'),document.activeElement===window.__opener]);
// clickable non-buttons become keyboard buttons
r.roles=await dm.evaluate(()=>{a11yFix(document);const L=[...document.querySelectorAll('[onclick]:not(button):not(a):not(input):not(select):not(textarea):not(label):not(summary):not(option):not(.ov):not(body)')].filter(e=>!e.querySelector('button,a,input,select,textarea,[role=button]'));return[L.length,L.filter(e=>e.getAttribute('role')&&e.tabIndex>=0).length]});
r.names=await dm.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>!(b.getAttribute('aria-label')||b.textContent).trim()&&b.offsetParent).length);
// sound channels: every sound goes through its channel; volumes stick; voices scale
r.sound=await dm.evaluate(()=>{SND.on=true;schSet('fx',40);schSet('mus',0);const a=ac();sfx('clang');const fx=a.__sch&&a.__sch.fx?a.__sch.fx.gain.value:null;SCH.cur='mus';tone(440,a.currentTime,.1,'sine',.1);SCH.cur='fx';const mus=a.__sch&&a.__sch.mus?a.__sch.mus.gain.value:null;schSet('voice',50);const u=new SpeechSynthesisUtterance('hi');speechSynthesis.speak(u);SND.on=false;return[fx,mus,localStorage.getItem('grandforge.volfx'),window.__spoken.length?window.__spoken[0]:'none']});
r.panel=await dm.evaluate(()=>{openSound();return document.querySelectorAll('#sndxB input[type=range][aria-label]').length});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push('P '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName','Aria');
await p.evaluate(()=>openDisplay());await p.waitForTimeout(200);r.phone=await p.evaluate(()=>{const n=document.querySelectorAll('#dispO input[type=range]').length;const o=document.getElementById('dispO');return[n,o.getAttribute('role')]});
await p.keyboard.press('Escape');await p.waitForTimeout(100);r.phoneEsc=await p.evaluate(()=>document.getElementById('dispO').classList.contains('vi'));
r.labels=await p.evaluate(()=>[document.getElementById('pCount').getAttribute('aria-label'),document.getElementById('pMod').getAttribute('aria-label'),!!document.querySelector('[role=main] h1')]);
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
