const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');await dm.evaluate(()=>{SND.on=false;localStorage.removeItem('grandforge.armory.v1')});
const mk=async(name)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(name+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(()=>{SND.on=false;localStorage.removeItem('grandforge.myitems');MYI={}});await p.fill('#pName',name);return p};
const aria=await mk('Aria'),bram=await mk('Bram');await dm.waitForTimeout(800);
// 1. Aria picks the material
await dm.evaluate(()=>{document.getElementById('askTo').value='Aria';askRoll('mat')});
await aria.waitForSelector('#pCall .matl button',{timeout:8000});
console.log('Aria sees materials:',await aria.$$eval('#pCall .matl button',x=>x.length),'| Bram sees call:',await bram.$$eval('#pCall .matl button',x=>x.length));
await aria.click('#pCall .matl button:nth-child(5)');
await dm.waitForFunction(()=>S.picks.material!=null,null,{timeout:8000});
console.log('DM material:',await dm.evaluate(()=>stages()[0].rows[S.picks.material].name),'| bench owner:',await dm.evaluate(()=>S.owner));
// 2. forge Aria's item to the end on bench 1
const run=()=>dm.evaluate(()=>{S.xrCount=2;if(S.si===0)confirmMaterial();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(16);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(6);else next()}else awaken(15)}});
await run();await dm.waitForTimeout(1200);await dm.evaluate(()=>closeO('resO'));
// 3. second bench for Bram, mid-forging
await dm.evaluate(()=>benchNew('Bram'));await dm.evaluate(()=>{pick(2);confirmMaterial()});
console.log('benches:',await dm.evaluate(()=>benchAll().map(s=>(s.owner||'?')+':'+(s.done?'done':'step '+(s.si+1))).join(', ')));
await dm.screenshot({path:D+'bench_dm.png'});
// 4. Aria gets the offer for her finished item; Bram sees it is for Aria
await aria.waitForFunction(()=>Object.keys(OFFERS).length>0,null,{timeout:8000});
console.log('Aria offer:',await aria.evaluate(()=>{const o=OFFERS[Object.keys(OFFERS)[0]];return o.name+' | '+o.pw.length+' effects | for '+o.to}),'| Bram keep buttons:',await bram.$$eval('#pItems button:has-text("Keep it")',x=>x.length));
await aria.evaluate(()=>document.getElementById('pItems').scrollIntoView());await aria.screenshot({path:D+'bench_offer.png'});
await aria.click('#pItems button:has-text("Keep it")');
await aria.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:8000});
console.log('Aria owns:',await aria.evaluate(()=>Object.keys(MYI).length),'offers left:',await aria.evaluate(()=>Object.keys(OFFERS).length),'| armory:',await dm.evaluate(()=>armory().map(x=>x.name.split(',')[0]+'→'+x.owner).join(';')));
// 5. switch back and forth keeps each forging
await dm.evaluate(()=>benchGo(0));const s0=await dm.evaluate(()=>S.owner+' done='+!!S.done);await dm.evaluate(()=>benchGo(1));console.log('switch:',s0,'|',await dm.evaluate(()=>S.owner+' step '+(S.si+1)));
await run();await dm.waitForTimeout(1200);await dm.evaluate(()=>closeO('resO'));
await bram.waitForFunction(()=>Object.keys(OFFERS).length>0,null,{timeout:8000});await bram.click('#pItems button:has-text("Keep it")');await bram.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:8000});
console.log('Bram owns:',await bram.evaluate(()=>Object.values(MYI)[0].name),'| Aria still one item:',await aria.evaluate(()=>Object.keys(MYI).length));
// 6. a stranger claim is refused
// 7. minimize the shop
await aria.click('#pShop > h3');console.log('shop minimized:',await aria.evaluate(()=>document.getElementById('pShop').classList.contains('min')),'| stored',await aria.evaluate(()=>localStorage.getItem('grandforge.min')));
await aria.reload();await aria.waitForTimeout(800);console.log('still minimized after reload:',await aria.evaluate(()=>document.getElementById('pShop').classList.contains('min')));
await aria.evaluate(()=>{document.querySelector('#pItems details').open=true});
const [dl]=await Promise.all([aria.waitForEvent('download',{timeout:5000}).catch(()=>null),aria.click('#pItems button:has-text("Save a copy")')]);console.log('download:',dl?dl.suggestedFilename():'none');
await aria.evaluate(()=>window.scrollTo(0,0));await aria.screenshot({path:D+'bench_pl.png',fullPage:false});
console.log('errs',errs);await b.close()})();
