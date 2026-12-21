const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
await dm.evaluate(()=>{SND.on=false;localStorage.clear();REN.coin=0;REN.shards=4;saveRen();newSession(true);closeO('rcO')});
// trophies: give one, it shows in the material table
await dm.evaluate(()=>{openCodex('trophy')});await dm.click('button:has-text("Give to the party") >> nth=2');await dm.screenshot({path:D+'c_cx.png'});await dm.evaluate(()=>closeO('cdxO'));
await dm.evaluate(()=>{S=fresh('armor');S.xrCount=2;render()});
console.log('trophy rows:',await dm.evaluate(()=>stages()[0].rows.filter(r=>r.trophy).map(r=>r.name).join(',')));
// pick the trophy, challenge a rival, two players for group forging
const pg=async(n)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push('pl '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false});await p.fill('#pName',n);return p};
const a=await pg('Aria'),c=await pg('Bram');await dm.waitForTimeout(400);
await dm.evaluate(()=>{const i=stages()[0].rows.findIndex(r=>r.trophy);pick(i);setRival('corvin');setRelay(true)});
await dm.click('summary:has-text("Rival smith")');await dm.screenshot({path:D+'c_mat.png'});
await dm.evaluate(()=>confirmMaterial());
console.log('trophy used:',await dm.evaluate(()=>S.usedTrophy+' xess '+JSON.stringify(S.xess)+' vault '+trophyCount(S.usedTrophy)));
// group forging: two techniques, the call goes to Aria then Bram
for(const [who,page] of [['Aria',a],['Bram',c]]){
  await dm.evaluate(()=>{while(cur().kind!=='method'||S.res[cur().id]){if(cur().kind==='event'&&!S.res[cur().id])applyEvent(6);else next()}S.picks[cur().id]=0;render()});
  const sel=await dm.evaluate(()=>document.getElementById('askTo').value);
  await dm.evaluate(()=>askRoll('check'));await page.waitForSelector('button:has-text("Skip it and roll")',{timeout:8000});await page.click('button:has-text("Skip it and roll")');
  await dm.waitForFunction(()=>!!S.res[cur().id],null,{timeout:8000});console.log('relay turn:',who,'| called:',sel,'| credit:',await dm.evaluate(()=>JSON.stringify(S.credits)));
}
console.log('rival so far:',await dm.evaluate(()=>S.rival.fp+' | '+S.rival.log.join(' ; ')));
await dm.screenshot({path:D+'c_riv.png'});
// finish with a forced curse: Critical forge + low awakening roll
await dm.evaluate(()=>{let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=1;if(!S.res[st.id])strike(17);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(7);else next()}else{S.inst=20;awaken(3)}}});
await dm.waitForTimeout(1500);
console.log('done:',await dm.evaluate(()=>{const D=S.done;return D.tier.tier+' | curse '+(D.curse&&D.curse.n)+' | rival '+JSON.stringify(D.rival)+' | credits '+JSON.stringify(D.credits)}),'| coin',await dm.evaluate(()=>REN.coin));
await dm.screenshot({path:D+'c_res.png'});
// item card picture
await dm.evaluate(()=>openCard());await dm.waitForTimeout(1500);console.log('card img:',await dm.evaluate(()=>{const i=document.querySelector('#cardB img');return i?i.src.slice(0,22)+' '+i.naturalWidth+'x'+i.naturalHeight:'none'}));await dm.screenshot({path:D+'c_card.png'});await dm.evaluate(()=>closeO('cardO'));
// armory: save, level up, mend a scar (give it one), lift the curse
await dm.evaluate(()=>{S.done.scars=[{n:'Test Crack',e:'A hidden flaw.'}];saveArmory();closeO('resO')});
await dm.evaluate(()=>{armXp(0,5);armXp(0,10);armMend(0);armLift(0)});await dm.waitForTimeout(300);
console.log('armory:',await dm.evaluate(()=>{const x=armory()[0];return'lv '+levelOf(x.xp)+' xp '+x.xp+' scars '+x.scars.length+' curse lifted '+(x.curse&&x.curse.lifted)+' shards '+REN.shards}));
await dm.screenshot({path:D+'c_arm.png'});await dm.evaluate(()=>closeO('armO'));
// workshop: buy the anvil
await dm.evaluate(()=>{REN.coin=Math.max(REN.coin,12);saveRen();openWorkshop()});await dm.click('button:has-text("Build · 10 coin") >> nth=0');await dm.waitForTimeout(200);
console.log('workshop:',await dm.evaluate(()=>'anvil '+hasUp('anvil')+' coin '+REN.coin+' upMg(hammer) '+upMg('hammer')));await dm.screenshot({path:D+'c_ws.png'});await dm.evaluate(()=>closeO('wsO'));
// recap
await dm.evaluate(()=>openRecap());await dm.screenshot({path:D+'c_rc.png'});console.log('recap:\n'+await dm.evaluate(()=>recapText()));
console.log('errs',errs);await b.close()})();
