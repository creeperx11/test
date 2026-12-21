const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium,devices}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
await dm.evaluate(()=>{SND.on=false;localStorage.removeItem('grandforge.armory.v1');S.tier=3;S.xrCount=2;pick(9);confirmMaterial();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(16);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(6);else next()}else awaken(15)}});
await dm.waitForTimeout(1200);await dm.evaluate(()=>{closeO('resO');saveArmory()});
const pctx=await b.newContext({...devices['iPhone 13'],reducedMotion:'reduce'});await pctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await pctx.addInitScript(mock);
const pl=await ctx.newPage();pl.on('pageerror',e=>errs.push('pl '+e.message));await pl.goto('http://forge.test/?guest#player');await pl.waitForURL('**/Player.html');await pl.evaluate(()=>{SND.on=false});await pl.fill('#pName','Aria');
await dm.waitForTimeout(500);
// give it to Aria
await dm.evaluate(()=>openArmory());await dm.fill('#own0','Aria');await dm.click('button:has-text("Give to player")');
await pl.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:8000});
console.log('payload size:',await dm.evaluate(()=>JSON.stringify(itemPayload(armory()[0])).length),'| player has:',await pl.evaluate(()=>{const it=MYI[Object.keys(MYI)[0]];return it.name+' | '+it.work+' | lv '+it.lv+' | '+it.pw.length+' lines, first: '+it.pw[0][1]}));
// level up and an echo: the player sees the update
await dm.evaluate(()=>{armXp(0,5);armEcho(0,0)});await pl.waitForTimeout(800);
console.log('after xp+echo:',await pl.evaluate(()=>{const it=MYI[Object.keys(MYI)[0]];return'lv '+it.lv+' grown '+it.gr.length+' echo awake '+it.ech.filter(e=>e[3]).length}));
await pl.evaluate(()=>{document.getElementById('pItems').scrollIntoView()});await pl.waitForTimeout(400);await pl.screenshot({path:D+'it_pl.png'});
// stat block includes current powers
console.log('stat block has current powers:',await dm.evaluate(()=>/Current powers/.test(armMd(armory()[0]))));
// a late joiner gets it: reload the player page with storage cleared
await pl.evaluate(()=>localStorage.removeItem('grandforge.myitems'));await pl.reload();await pl.waitForURL('**/Player.html');await pl.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:10000});console.log('late joiner got it: yes');
// take it back
await dm.evaluate(()=>armGive(0,''));await pl.waitForTimeout(800);console.log('after take back:',await pl.evaluate(()=>Object.keys(MYI).length));
// backup and restore
const bk=await dm.evaluate(()=>JSON.stringify(backupData()));console.log('backup keys:',await dm.evaluate(()=>Object.keys(backupData().data).join(',')));
fs.writeFileSync(D+'bk.json',bk);await dm.evaluate(()=>{localStorage.removeItem('grandforge.armory.v1');REN.coin=0;saveRen()});
await dm.evaluate(()=>openArmory());await dm.setInputFiles('#armB input[type=file]',D+'bk.json');await dm.click('#askY');await dm.waitForLoadState();await dm.waitForTimeout(800);
console.log('restored armory items:',await dm.evaluate(()=>armory().length));await dm.evaluate(()=>openArmory());await dm.screenshot({path:D+'it_dm.png'});
console.log('errs',errs);await b.close()})();
