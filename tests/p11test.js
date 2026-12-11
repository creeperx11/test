const __P=require('path');const ROOT=__P.join(__dirname,'..')+'/';const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce',acceptDownloads:true});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('pl '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');await dm.waitForTimeout(800);
await dm.evaluate(()=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');for(const fk of ['weapon','armor','arcane']){S=fresh(fk);S.xrCount=2;pick(3);confirmMaterial();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(17);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(7);else next()}else awaken(17)}closeO('resO');saveArmory()}const A=armory();A[0].owner='Aria';localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));itemsPush()});
// validate DM LootStash JSON against the template's rules
const v=await dm.evaluate(()=>{const L=armory().map(lsOf);const TYPES=['Weapon','Armor','Ammo','Potion','Scroll','Spell Components','Wondrous Item','Gear','Adventuring Gear','Trinket','Food','Misc'],RAR=['common','uncommon','rare','very-rare','legendary','artifact','varies','unknown'],KEYS=['name','type','rarity','weight','value','customValue','magic','useAction','description','stats','subtype','mastery','edition'];
 const bad=[];L.forEach(it=>{if(!it.name||it.name.length>80)bad.push('name');if(!TYPES.includes(it.type))bad.push('type '+it.type);if(!RAR.includes(it.rarity))bad.push('rarity '+it.rarity);if(it.edition!=='5.5e')bad.push('edition');Object.keys(it).forEach(k=>{if(!KEYS.includes(k))bad.push('field '+k)});if(it.stats)Object.keys(it.stats).forEach(k=>{if(k!=='attunement')bad.push('stat '+k)});if(it.value)Object.keys(it.value).forEach(k=>{if(!['pp','gp','ep','sp','cp'].includes(k))bad.push('coin '+k)})});
 return{count:L.length,bad,sample:L[0]}});
console.log('LootStash check:',v.count,'items, problems:',v.bad.length?v.bad.join(', '):'none');console.log(JSON.stringify(v.sample,null,1).slice(0,900));
// player export downloads valid JSON
await a.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:8000});
const [dl]=await Promise.all([a.waitForEvent('download',{timeout:8000}),a.evaluate(()=>plLS())]);const p=await dl.path();const arr=JSON.parse(fs.readFileSync(p,'utf8'));console.log('player download:',dl.suggestedFilename(),'items',arr.length,'rarity',arr[0].rarity,'edition',arr[0].edition);
// DndPlaybook with a stand-in connector
const pb=await dm.evaluate(async()=>{const calls=[];PB.tried=true;PB.mcp={server:()=>({create_item:i=>{calls.push(i);return Promise.resolve('Created the item "'+i.name+'" (12345678-1234-1234-1234-123456789abc): https://dndplaybook.com/item/12345678-1234-1234-1234-123456789abc')},list_campaigns:()=>Promise.resolve('The user has no campaigns in DndPlaybook yet.'),add_to_campaign:()=>Promise.resolve('ok')})};openArmory();pbSend(0);await new Promise(r=>setTimeout(r,400));const x=armory()[0];return{sent:calls.length,input:{name:calls[0].name,type:calls[0].type,rarity:calls[0].rarity,draft:calls[0].draft,contentStart:calls[0].content.slice(0,80)},saved:x.pb,link:!!document.querySelector('#armB a[href^="https://dndplaybook.com"]')}});
console.log('DndPlaybook:',JSON.stringify(pb));
await dm.evaluate(()=>pbCampaigns());await dm.waitForTimeout(300);console.log('campaigns shown:',await dm.evaluate(()=>/No campaigns yet/.test(document.getElementById('armB').textContent)));
await dm.screenshot({path:D+'p11arm.png'});
console.log('errs',errs);await b.close()})();
