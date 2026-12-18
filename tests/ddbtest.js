// Loads the D&D Beyond extension in Chromium against a mock character sheet and checks rolls reach the forge's player page.
const __P=require('path');const ROOT=__P.join(__dirname,'..')+'/';const OUT=__P.join(__dirname,'out')+'/';const fs=require('fs');fs.mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{
const ext=ROOT+'ddb-extension';const ud=fs.mkdtempSync(require('os').tmpdir()+'/ddbx');
const ctx=await chromium.launchPersistentContext(ud,{channel:'chromium',headless:true,args:['--disable-extensions-except='+ext,'--load-extension='+ext],viewport:{width:1400,height:900}});
const errs=[];
const MOCK=`<!DOCTYPE html><html><head><title>Thalia Brightforge's Character Sheet - D&D Beyond</title></head><body style="background:#eee;font-family:sans-serif">
<div class="ddbc-character-tidbits__heading"><h1>Thalia Brightforge</h1></div>
<button id="r" onclick="roll()">Roll Arcana</button><div id="toasts"></div>
<script>function roll(n,t,note){var d=document.createElement('div');d.className='dice_result';d.innerHTML='<div class="dice_result__info"><div class="dice_result__info__title"><span class="dice_result__info__rolldetail">'+(t||'Arcana')+': </span><span class="dice_result__rolltype">check</span></div><div class="dice_result__info__breakdown">'+(n-5)+'+5</div><div class="dice_result__info__dicenotation">'+(note||'1d20+5')+'</div></div><div class="dice_result__total-container"><span class="dice_result__total-result">'+n+'</span></div>';document.getElementById('toasts').appendChild(d)}</script></body></html>`;
await ctx.route('https://www.dndbeyond.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:MOCK}));
await ctx.route('https://creeperx11.github.io/dnd-forge/Player.html*',r=>r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(ROOT+'Player.html')}));
const p=await ctx.newPage();p.on('pageerror',e=>errs.push('page: '+e.message));
await p.goto('https://www.dndbeyond.com/characters/12345');
await p.waitForSelector('#gfTab',{timeout:15000});
await p.click('#gfTab');await p.waitForTimeout(2500);
const pf=p.frames().find(f=>/Player\.html\?ddb=1/.test(f.url()));
const o={tab:true,frame:!!pf};
if(pf){pf.page().on('pageerror',()=>{});
 o.name=await pf.evaluate(()=>PL.name);
 // the forge calls on this player for a check
 await pf.evaluate(()=>{const f={peer:'dm',host:true,updatedAt:Date.now(),presence:{role:'dm',req:{id:'c1',kind:'check',label:'Fold: Arcana',dc:14,to:PL.name},st:{forge:'Weapon',stage:'Fold',kind:'method',bench:[1,1,PL.name],fp:0,inst:0}}};window.dmPeer=()=>f;plRender()});
 await p.evaluate(()=>roll(19));await p.waitForTimeout(1500);
 o.bar=await pf.evaluate(()=>{const b=document.getElementById('ddbBar');return b?b.textContent:''});
 o.freeSent=await pf.evaluate(()=>PL.rolls.filter(r=>r.kind==='free'&&/D&D Beyond/.test(r.label)).map(r=>[r.nat,r.mod,r.total]));
 await pf.evaluate(()=>ddbUse());await pf.waitForTimeout(300);
 o.answer=await pf.evaluate(()=>PL.rolls.filter(r=>r.kind==='check').map(r=>({nat:r.nat,mod:r.mod,total:r.total,req:r.reqId})));
 // automatic mode with a new call and a refilled popup
 await pf.evaluate(()=>{ddbAuto(true);const f={peer:'dm',host:true,updatedAt:Date.now(),presence:{role:'dm',req:{id:'c2',kind:'awaken',label:'The Awakening',to:PL.name},st:{forge:'Weapon',stage:'Awakening',kind:'awaken',bench:[1,1,PL.name],fp:0,inst:0}}};window.dmPeer=()=>f;plRender()});
 await p.evaluate(()=>{const t=document.querySelector('.dice_result__total-result');t.textContent='12';document.querySelector('.dice_result__info__dicenotation').textContent='2d20kh1+5'});await p.waitForTimeout(1500);
 o.auto=await pf.evaluate(()=>PL.rolls.filter(r=>r.kind==='awaken').map(r=>({nat:r.nat,mod:r.mod,total:r.total})));
 // a damage roll goes to the feed only
 await p.evaluate(()=>roll(11,'Longsword','2d6+3'));await p.waitForTimeout(1500);
 o.dmg=await pf.evaluate(()=>PL.rolls.filter(r=>r.kind==='free').slice(-1).map(r=>[r.die,r.nat,r.mod,r.total,r.label])[0]);
}
await p.screenshot({path:OUT+'ddb.png'});
console.log(JSON.stringify(o,null,1));
const ok=o.frame&&o.name==='Thalia Brightforge'&&/Use this roll/.test(o.bar)&&o.freeSent.length===1&&o.freeSent[0][0]===14&&o.answer.length===1&&o.answer[0].nat===14&&o.answer[0].mod===5&&o.answer[0].total===19&&o.auto.length===1&&o.auto[0].nat===7&&o.auto[0].total===12&&o.dmg&&o.dmg[0]===6&&o.dmg[1]===8;
if(!ok)console.log('FAIL');console.log('errs',errs);await ctx.close()})();
