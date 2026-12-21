const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const pl=await ctx.newPage();pl.on('pageerror',e=>errs.push('pl '+e.message));await pl.goto('http://forge.test/?guest#player');await pl.waitForURL('**/Player.html');await pl.evaluate(()=>{SND.on=false;localStorage.removeItem('grandforge.myitems');MYI={};plRender()});await pl.fill('#pName','Aria');
await pl.waitForTimeout(500);
console.log('empty inventory shown:',await pl.evaluate(()=>{const e=document.getElementById('pItems');return getComputedStyle(e).display!=='none'&&/Nothing yet/.test(e.textContent)}));
await dm.evaluate(()=>{SND.on=false;localStorage.removeItem('grandforge.armory.v1');S.tier=3;S.xrCount=2;S.rollers={Aria:3};pick(9);confirmMaterial();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(16);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(6);else next()}else awaken(15)}});
await dm.waitForTimeout(1500);
console.log('give box default:',await dm.inputValue('#resOwn'));
await dm.click('#resGiveB');
await pl.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:8000});
console.log('armory owner:',await dm.evaluate(()=>armory()[0].owner),'| button:',await dm.textContent('#resGiveB'));
const id=await pl.evaluate(()=>Object.keys(MYI)[0]);
await pl.evaluate(()=>document.querySelector('#pItems details').open=true);
await pl.click('#pItems button:has-text("Ask the DM") >> nth=0');
await dm.waitForFunction(()=>(NET.asks||[]).length>0,null,{timeout:8000});
console.log('DM requests:',await dm.evaluate(()=>NET.asks.map(q=>q.who+' '+q.sku).join(',')),'| player button:',await pl.evaluate(()=>document.querySelector('#pItems .mkt button').textContent));
await pl.click('#pItems button:has-text("Ask the DM") >> nth=0');// temper
await dm.waitForFunction(()=>NET.asks.length>1,null,{timeout:8000});
await dm.evaluate(()=>closeO('resO'));await dm.screenshot({path:D+'inv_dm.png'});
// temper: item is at stage 3, forge at 3 -> refuses; raise stage
await dm.evaluate(()=>{const q=NET.asks.find(q=>q.sku==='temper');askDo(q.id)});console.log('temper at same stage kept request:',await dm.evaluate(()=>NET.asks.length));
// a stranger cannot ask
await dm.evaluate(id=>gotAsk({id:'zz',who:'Bram',sku:'reforge',item:id}),id);console.log('stranger ignored:',await dm.evaluate(()=>NET.asks.length===2));
await dm.evaluate(()=>{const q=NET.asks.find(q=>q.sku==='reforge');askDo(q.id)});await dm.waitForTimeout(300);
console.log('reforge started with heirloom:',await dm.evaluate(()=>!!S.heir),'| requests left',await dm.evaluate(()=>NET.asks.length));
await pl.evaluate(()=>document.getElementById('pItems').scrollIntoView());await pl.screenshot({path:D+'inv_pl.png'});
console.log('errs',errs);await b.close()})();
