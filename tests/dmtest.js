const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
// The DM code is not stored in the repository: run with DM_CODE=<your code> node dmtest.js
const CODE=process.env.DM_CODE;if(!CODE){console.log('skipped: set DM_CODE to run this test');console.log('errs []');process.exit(0)}
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false;REN.wallet={};REN.xp=0;REN.coin=0;saveRen()});
console.log('sha256 check:',await dm.evaluate(()=>sha256hex('abc')==='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'));
await dm.click('button:has-text("DM tools")');await dm.fill('#dmCode','wrong');await dm.click('button:has-text("Unlock")');console.log('wrong code unlocked:',await dm.evaluate(()=>DM_OK));
await dm.fill('#dmCode',CODE);await dm.press('#dmCode','Enter');console.log('right code unlocked:',await dm.evaluate(()=>DM_OK));
await dm.fill('#dm_xp','400');await dm.click('tr:has-text("Renown") button');await dm.fill('#dm_coin','75');await dm.click('tr:has-text("Coin") button');await dm.fill('#dm_shards','6');await dm.click('tr:has-text("Star Shards") button');
console.log('forge now:',await dm.evaluate(()=>'renown '+REN.xp+' ('+RANKS[rankOf(REN.xp)][1]+') coin '+REN.coin+' shards '+REN.shards),'| top bar coin',await dm.textContent('#coinN'));
// give coin to an offline player, then they connect and see it
await dm.fill('#dm_newName','Bram');await dm.fill('#dm_newCoin','25');await dm.click('button:has-text("Give coin") >> nth=-1');
await dm.screenshot({path:D+'dmt.png'});
const pl=await ctx.newPage();pl.on('pageerror',e=>errs.push('pl '+e.message));await pl.goto('http://forge.test/?guest#player');await pl.waitForURL('**/Player.html');await pl.evaluate(()=>{SND.on=false});await pl.fill('#pName','Bram');
await pl.waitForFunction(()=>WAL.coin===25,null,{timeout:10000});console.log('Bram sees on joining:',await pl.evaluate(()=>WAL.coin));
await dm.evaluate(()=>openDmTools());await dm.fill('#pv_bram','-5');await dm.click('tr:has-text("Bram") button:has-text("Add")');await pl.waitForFunction(()=>WAL.coin===20,null,{timeout:8000});
await dm.fill('#pv_bram','100');await dm.click('tr:has-text("Bram") button:has-text("Set to")');await pl.waitForFunction(()=>WAL.coin===100,null,{timeout:8000});console.log('after -5 then set 100:',await pl.evaluate(()=>WAL.coin));
// locked again after a reload in a new session? sessionStorage keeps it for the tab; lock button
await dm.click('button:has-text("Lock")');console.log('locked:',!(await dm.evaluate(()=>DM_OK)),'| player page has DM tools:',await pl.evaluate(()=>typeof openDmTools));
console.log('errs',errs);await b.close()})();
