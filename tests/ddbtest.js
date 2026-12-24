// Loads the D&D Beyond extension in Chromium against a mock character sheet and checks rolls reach the forge's player page.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';const fs=require('fs');fs.mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{
const ext=ROOT+'ddb-extension';const ud=fs.mkdtempSync(require('os').tmpdir()+'/ddbx');
const ctx=await chromium.launchPersistentContext(ud,{channel:'chromium',headless:true,args:['--disable-extensions-except='+ext,'--load-extension='+ext],viewport:{width:1400,height:900}});
const errs=[];
const MOCK=`<!DOCTYPE html><html><head><title>Thalia Brightforge's Character Sheet - D&D Beyond</title></head><body style="background:#eee;font-family:sans-serif">
<div class="ddbc-character-tidbits__heading"><h1>Thalia Brightforge</h1></div>
<div class="ct-character-sheet-desktop"><div class="ct-feature-snippet"><span>Acrobatics</span><span class="ddbc-signed-number"><span>+</span><span>15</span></span></div><div class="ct-skills__item"><div class="ct-skills__col--stat">DEX</div><div class="ct-skills__col--skill">Acrobatics</div><div class="ct-skills__col--modifier"><span class="ddbc-signed-number"><span class="ddbc-signed-number__sign">+</span><span class="ddbc-signed-number__number">10</span></span></div></div><div class="ddbc-saving-throws-summary__ability ddbc-saving-throws-summary__ability--con"><span>Constitution Saving Throw</span><span>con</span><span class="ddbc-signed-number"><span>+</span><span>8</span></span></div><div class="ct-quick-info__ability"><div>Strength</div><div>str</div><div class="ddbc-signed-number"><span>+</span><span>2</span></div><div>15</div></div><div class="ddbc-combat-attack"><span class="ddbc-combat-attack__name">Longbow</span><span class="ddbc-combat-attack__tohit"><span>+</span><span>7</span></span><span class="ddbc-damage">1d8+4</span></div></div><button id="r" onclick="roll()">Roll Arcana</button><div id="toasts"></div>
<script>function notice(who,what,n){var d=document.createElement('div');d.className='tss-1y82djs-NotRoot';d.innerHTML='<span>'+who+'</span> <span>Rolled</span> <span>'+what+'</span> <span>'+n+'</span>';document.body.appendChild(d)}var WSK=new WebSocket('wss://game-log-api-live.dndbeyond.com/v1');function wsRoll(action,type,vals,c,kind,die){var m={eventType:'dice/roll/fulfilled',data:{action:action,rollId:'r'+Math.random(),rolls:[{diceNotation:{set:[{count:vals.length,dieType:'d'+(die||20),dice:vals.map(v=>({dieType:'d'+(die||20),dieValue:v}))}],constant:c},rollType:type,rollKind:kind||'',result:{constant:c,values:vals,total:(kind==='advantage'?Math.max(...vals):kind==='disadvantage'?Math.min(...vals):vals.reduce((a,b)=>a+b,0))+c,text:''}}]}};WSK.dispatchEvent(new MessageEvent('message',{data:JSON.stringify(m)}))}function roll(n,t,note){var d=document.createElement('div');d.className='dice_result';d.innerHTML='<div class="dice_result__info"><div class="dice_result__info__title"><span class="dice_result__info__rolldetail">'+(t||'Arcana')+': </span><span class="dice_result__rolltype">check</span></div><div class="dice_result__info__breakdown">'+(n-5)+'+5</div><div class="dice_result__info__dicenotation">'+(note||'1d20+5')+'</div></div><div class="dice_result__total-container"><span class="dice_result__total-result">'+n+'</span></div>';document.getElementById('toasts').appendChild(d)}</script></body></html>`;
await ctx.route('https://www.dndbeyond.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:MOCK}));
await ctx.route('https://grandforge.grandforge-dndforge.workers.dev/Player.html*',r=>r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(ROOT+'Player.html')}));
const CORS={'access-control-allow-origin':'https://www.dndbeyond.com','access-control-allow-credentials':'true','access-control-allow-headers':'content-type, authorization','access-control-allow-methods':'POST, OPTIONS'};
const sentItems=[];
await ctx.route('https://auth-service.dndbeyond.com/**',r=>r.request().method()==='OPTIONS'?r.fulfill({status:204,headers:CORS}):r.fulfill({status:200,headers:{...CORS,'content-type':'application/json'},body:JSON.stringify({token:'TESTTOKEN',ttl:300})}));
await ctx.route('https://character-service.dndbeyond.com/**',r=>{const q=r.request();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:CORS});sentItems.push({url:q.url(),auth:q.headers()['authorization'],body:JSON.parse(q.postData()||'{}')});return r.fulfill({status:200,headers:{...CORS,'content-type':'application/json'},body:JSON.stringify({success:true,data:{}})})});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push('page: '+e.message+' @ '+(e.stack||'').split('\n').slice(0,3).join(' | ')));
await p.goto('https://www.dndbeyond.com/characters/12345');
await p.waitForSelector('#gfTab',{timeout:15000});
await p.click('#gfTab');await p.waitForTimeout(2500);
const pf=p.frames().find(f=>/Player\.html\?ddb=1/.test(f.url()));
const o={tab:true,frame:!!pf};
if(pf){pf.page().on('pageerror',()=>{});
 o.name=await pf.evaluate(()=>PL.name);
 o.autoDefault=await pf.evaluate(()=>PL.ddb.auto);await pf.evaluate(()=>ddbAuto(false));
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
 // rolls that only arrive as game log messages (no popup)
 await pf.evaluate(()=>{const f={peer:'dm',host:true,updatedAt:Date.now(),presence:{role:'dm',req:{id:'c3',kind:'check',label:'Quench: Athletics',dc:14,to:PL.name},st:{forge:'Weapon',stage:'Quench',kind:'method',bench:[1,1,PL.name],fp:0,inst:0}}};window.dmPeer=()=>f;plRender()});
 await p.evaluate(()=>wsRoll('Athletics','check',[6,17],4,'advantage'));await p.waitForTimeout(800);
 o.ws=await pf.evaluate(()=>PL.rolls.filter(r=>r.kind==='check'&&r.reqId==='c3').map(r=>({nat:r.nat,mod:r.mod,total:r.total})));
 await p.evaluate(()=>wsRoll('Greataxe','damage',[9],5,'',12));await p.waitForTimeout(800);
 o.wsDmg=await pf.evaluate(()=>PL.rolls.filter(r=>r.kind==='free').slice(-1).map(r=>[r.die,r.nat,r.mod,r.total,r.label])[0]);
 if(await p.isVisible('#gfDbg'))console.log('FAIL report button shown before the switch');await pf.click('text=Report a problem');await p.waitForTimeout(600);if(!await p.isVisible('#gfDbg'))console.log('FAIL report button still hidden');await p.waitForTimeout(900);
 o.report=await p.evaluate(()=>{const t=document.querySelector('textarea');return t?t.value.split('\n').slice(0,14).join(' | '):''});

 // D&D Beyond's roll notice (total only); the bonus comes from the sheet
 await pf.evaluate(()=>{const f={peer:'dm',host:true,updatedAt:Date.now(),presence:{role:'dm',req:{id:'c4',kind:'check',label:'Temper: Acrobatics',dc:14,to:PL.name},st:{forge:'Weapon',stage:'Temper',kind:'method',bench:[1,1,PL.name],fp:0,inst:0}}};window.dmPeer=()=>f;plRender()});
 await p.evaluate(()=>notice('Bram','Stealth check',12));await p.waitForTimeout(700);
 await p.evaluate(()=>notice('Thalia Brightforge','Acrobatics check',29));await p.waitForTimeout(900);
 o.notice=await pf.evaluate(()=>PL.rolls.filter(r=>r.reqId==='c4').map(r=>({nat:r.nat,mod:r.mod,total:r.total})));
 o.bram=await pf.evaluate(()=>PL.rolls.some(r=>/Stealth/.test(r.label)));
 await p.evaluate(()=>notice('Thalia Brightforge','Constitution save',18));await p.waitForTimeout(3000);
 await p.evaluate(()=>notice('Thalia Brightforge','Strength check',9));await p.waitForTimeout(3000);
 await p.evaluate(()=>notice('Thalia Brightforge','Longbow to hit',20));await p.waitForTimeout(3000);
 await p.evaluate(()=>notice('Thalia Brightforge','Longbow damage',9));await p.waitForTimeout(900);
 o.all=await pf.evaluate(()=>PL.rolls.map(r=>r.kind+':'+r.label+':'+r.total));
 o.noticeFree=await pf.evaluate(()=>PL.rolls.filter(r=>r.kind==='free').slice(-4).map(r=>[r.label.replace(' · D&D Beyond',''),r.die,r.nat,r.mod,r.total]));

 // a natural 2 must stay a 2, even with a misleading "Acrobatics +15" elsewhere on the sheet
 await pf.evaluate(()=>{ddbAuto(true);const f={peer:'dm',host:true,updatedAt:Date.now(),presence:{role:'dm',req:{id:'c5',kind:'check',label:'Grind: Acrobatics',dc:14,to:PL.name},st:{forge:'Weapon',stage:'Grind',kind:'method',bench:[1,1,PL.name],fp:0,inst:0}}};window.dmPeer=()=>f;plRender()});
 await p.evaluate(()=>notice('Thalia Brightforge','Acrobatics check',12));await p.waitForTimeout(900);
 o.two=await pf.evaluate(()=>PL.rolls.filter(r=>r.reqId==='c5').map(r=>({nat:r.nat,mod:r.mod,total:r.total})));
 // a total the bonus cannot explain: never a natural 1, not used automatically, and the die can be corrected
 await pf.evaluate(()=>{const f={peer:'dm',host:true,updatedAt:Date.now(),presence:{role:'dm',req:{id:'c6',kind:'check',label:'Polish: Strength',dc:14,to:PL.name},st:{forge:'Weapon',stage:'Polish',kind:'method',bench:[1,1,PL.name],fp:0,inst:0}}};window.dmPeer=()=>f;plRender()});
 await p.evaluate(()=>notice('Thalia Brightforge','Strength check',1));await p.waitForTimeout(900);
 o.unsure=await pf.evaluate(()=>({auto:PL.rolls.some(r=>r.reqId==='c6'),nat:PL.ddb.last.nat,warn:/did not add up/.test(document.getElementById('ddbBar').textContent),box:!!document.getElementById('ddbNat')}));
 o.btns=await pf.evaluate(()=>[...document.querySelectorAll('#ddbBar button')].map(b=>b.textContent));await pf.fill('#ddbNat','1');await pf.click('#ddbBar button:has-text("Use this roll")');await pf.waitForTimeout(300);
 o.fixed=await pf.evaluate(()=>PL.rolls.filter(r=>r.reqId==='c6').map(r=>({nat:r.nat,mod:r.mod,total:r.total})));

 // add a finished item to the D&D Beyond character
 o.addBtn=await pf.evaluate(()=>{MYI.t1={id:'t1',name:'Ember Brand, the Test',nick:'',tier:'Rare',forge:'Weapon',work:'Longsword',lv:1,pw:[['Burning edge','+1d6 fire damage',0]],gr:[],ech:[],curse:null};saveMyI();return /Add to D&amp;D Beyond|Add to D&D Beyond/.test(itemBody(MYI.t1))});
 await pf.evaluate(()=>plDdbAdd('t1'));await pf.waitForTimeout(2500);
 o.added=sentItems.filter(x=>/custom\/item/.test(x.url)).map(x=>({url:x.url,auth:x.auth,name:x.body.name,cid:x.body.characterId,cont:x.body.containerEntityId,qty:x.body.quantity,desc:(x.body.description||'').slice(0,60)}));
 o.marked=await pf.evaluate(()=>!!MYI.t1.ddbAt);
}
await p.screenshot({path:OUT+'ddb.png'});
console.log(JSON.stringify(o,null,1));
const ok=o.addBtn&&o.added.length===1&&o.added[0].url==='https://character-service.dndbeyond.com/character/v5.1/custom/item'&&o.added[0].auth==='Bearer TESTTOKEN'&&o.added[0].name==='Ember Brand, the Test'&&o.added[0].cid===12345&&o.added[0].cont===12345&&o.added[0].qty===1&&/Burning edge/.test(JSON.stringify(sentItems))&&o.marked&&o.autoDefault===true&&o.frame&&o.name==='Thalia Brightforge'&&/Use this roll/.test(o.bar)&&o.freeSent.length===1&&o.freeSent[0][0]===14&&o.answer.length===1&&o.answer[0].nat===14&&o.answer[0].mod===5&&o.answer[0].total===19&&o.auto.length===1&&o.auto[0].nat===7&&o.auto[0].total===12&&o.dmg&&o.dmg[0]===6&&o.dmg[1]===8&&o.ws.length===1&&o.ws[0].nat===17&&o.ws[0].total===21&&o.wsDmg&&o.wsDmg[0]===12&&o.wsDmg[1]===9&&/Page hook running: yes/.test(o.report)&&/game-log-api-live/.test(o.report)&&/dice\/roll\/fulfilled/.test(o.report)&&o.notice.length===1&&o.notice[0].nat===19&&o.notice[0].mod===10&&!o.bram&&JSON.stringify(o.noticeFree)===JSON.stringify([['Constitution save',20,10,8,18],['Strength check',20,7,2,9],['Longbow to hit',20,13,7,20],['Longbow damage',8,5,4,9]])&&o.two.length===1&&o.two[0].nat===2&&o.two[0].mod===10&&!o.unsure.auto&&o.unsure.nat===2&&o.unsure.warn&&o.unsure.box&&o.fixed.length===1&&o.fixed[0].nat===1&&o.fixed[0].total===1;
if(!ok){console.log("FAIL");for(const [k,v] of Object.entries(o))console.log("K",k,JSON.stringify(v).slice(0,160))}console.log("errs",errs);await ctx.close()})();
