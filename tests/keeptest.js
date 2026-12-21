const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
// DM: commission form, type then click away, then a redraw happens
await dm.evaluate(()=>{SND.on=false;openCms()});await dm.click('#cm_who');await dm.keyboard.type('Lady Morwen');await dm.click('#cmB p');await dm.evaluate(()=>openCms());
const r1=await dm.evaluate(()=>document.getElementById('cm_who').value);
// DM: typing while a redraw happens keeps focus and text
await dm.click('#cm_n');await dm.keyboard.type('Needs it by ');await dm.evaluate(()=>openCms());await dm.keyboard.type('winter');
const r2=await dm.evaluate(()=>document.getElementById('cm_n').value);
// posting clears the form
await dm.click('button:has-text("Post it")');await dm.waitForTimeout(200);const r3=await dm.evaluate(()=>document.getElementById('cm_who').value);
console.log('DM form:',JSON.stringify({afterClickAway:r1,typedThroughRedraw:r2,clearedAfterPost:r3===''}));
// player: deed field and item name survive redraws
const p=await ctx.newPage();p.on('pageerror',e=>errs.push('p '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.fill('#pName','Aria');await dm.waitForTimeout(800);
await dm.evaluate(()=>{const A=[{name:'Test Blade',forge:DATA.weapon.title,tier:DATA.weapon.awaken[3].tier,date:'2026-01-01T00:00:00.000Z',owner:'Aria',dom:'flame',pw:[],ech:[]}];localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));itemsPush()});
await p.waitForFunction(()=>Object.keys(MYI).length>0,null,{timeout:8000});await p.evaluate(()=>{ptab&&ptab('items');document.querySelector('#pItems details').open=true});
const id=await p.evaluate(()=>Object.keys(MYI)[0]);
await p.click('[id="dd_'+id+'"]');await p.keyboard.type('Slew the hydra');await p.click('#pItems h3');
await dm.evaluate(()=>{const A=armory();A[0].xp=3;localStorage.setItem('grandforge.armory.v1',JSON.stringify(A));itemsPush()});await p.waitForTimeout(900);
console.log('player deed field after redraw:',await p.evaluate(id=>{const el=document.getElementById('dd_'+id);return el&&el.value},id));
const dflt=await dm.evaluate(()=>{const st=F().stages[0];suUse('');suSet(S.forge,st.id,st.rows[0].name,false);return{name:curSetup().name,on:onRows(st).length}});console.log('default stock:',JSON.stringify(dflt));
console.log('errs',errs);await b.close()})();
