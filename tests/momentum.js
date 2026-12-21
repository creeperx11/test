const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pl=await ctx.newPage();for(const p of [dm,pl])p.on('pageerror',e=>errs.push(e.message));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pl.goto('http://forge.test/Player.html');await dm.waitForTimeout(1500);
await pl.evaluate(()=>{try{SND.on=false}catch(e){}});try{await pl.fill('#pName','Aria')}catch(e){}
const r={};
r.on=await dm.evaluate(()=>{SND.on=false;S.mom=2;render();return {bonus:momBonus(),tile:document.getElementById('momS').closest('.mt').style.display!=='none',chk:document.getElementById('momChk').checked,mof:tableState().mof}});
await dm.evaluate(()=>{S.owner='Aria';netPush(true)});await dm.waitForTimeout(1500);
r.playerOn=await pl.evaluate(()=>{try{plRender()}catch(e){}return /Momentum/.test((document.getElementById('pAnvil')||document.body).textContent)});
r.off=await dm.evaluate(()=>{momSet(false);S.mom=3;var b=momBonus();render();return {bonus:b,after:S.mom,tile:document.getElementById('momS').closest('.mt').style.display==='none',chk:document.getElementById('momChk').checked,mof:tableState().mof,mom:tableState().mom,saved:localStorage.getItem('grandforge.momentum')}});
await dm.evaluate(()=>netPush(true));await dm.waitForTimeout(1500);
r.playerOff=await pl.evaluate(()=>{try{plRender()}catch(e){}return !/Momentum/.test((document.getElementById('pAnvil')||document.body).textContent)});
r.reload=await (async()=>{await dm.reload();await dm.waitForTimeout(1500);return dm.evaluate(()=>({chk:document.getElementById('momChk').checked,tile:document.getElementById('momS').closest('.mt').style.display==='none'}))})();
r.back=await dm.evaluate(()=>{momSet(true);S.mom=2;render();return {bonus:momBonus(),tile:document.getElementById('momS').closest('.mt').style.display!=='none',saved:localStorage.getItem('grandforge.momentum')}});
const ok=r.on.bonus===1&&r.on.tile&&r.on.chk&&r.on.mof===0&&r.playerOn&&r.off.bonus===0&&r.off.after===0&&r.off.tile&&!r.off.chk&&r.off.mof===1&&r.off.mom===0&&r.off.saved==='off'&&r.playerOff&&!r.reload.chk&&r.reload.tile&&r.back.bonus===1&&r.back.tile&&r.back.saved===null;
console.log(JSON.stringify(r));console.log(ok?'all good':'FAIL');console.log('errs',errs);await b.close()})();
