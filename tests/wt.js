const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const a=await ctx.newPage();a.on('pageerror',e=>errs.push('aria '+e.message));await a.goto('http://forge.test/?guest#player');await a.waitForURL('**/Player.html');await a.evaluate(()=>{SND.on=false});await a.fill('#pName','Aria');await dm.waitForTimeout(900);
// Aria chooses what we make
await dm.evaluate(()=>{SND.on=false;RM=true;localStorage.removeItem('grandforge.armory.v1');S.owner='Aria';render();askRoll('wtype')});
await a.waitForFunction(()=>/Choose what we are making/.test(document.getElementById('pCall').textContent),null,{timeout:8000});
await a.evaluate(()=>{const b=[...document.querySelectorAll('#pCall button')].find(x=>/Greataxe/.test(x.textContent));b.click()});
await dm.waitForFunction(()=>S.wtype==='greataxe',null,{timeout:8000});
const r=await dm.evaluate(()=>{pick(4);confirmMaterial();let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(16);else next()}else if(s.kind==='event'){if(!S.res[s.id])rollEvent&&rollEvent(5);else next()}else if(s.kind==='awaken'){awaken(15)}else next()}
  closeO('resO');S.xrCount=2;saveArmory();const x=armory()[0];x.owner='Aria';localStorage.setItem('grandforge.armory.v1',JSON.stringify(armory().map((y,i)=>i?y:x)));itemsPush();const st=statOf(armory()[0]);const ls=lsOf(armory()[0]);
  // armour and ranged
  const arm=statOf({forge:DATA.armor.title,tier:DATA.armor.awaken[6].tier,wt:'plate',pw:[{e:'+1 AC while still'}]}),rng=statOf({forge:DATA.ranged.title,tier:DATA.ranged.awaken[2].tier,wt:'longbow',pw:[{e:'+1d4 fire damage'}]});
  return{wt:x.wt,stat:st.lines,ls:{type:ls.type,stats:ls.stats,mastery:ls.mastery},armor:arm.lines,ranged:rng.lines[2]}});
console.log(JSON.stringify(r,null,1));
await a.waitForFunction(()=>Object.values(MYI).some(i=>i.sb),null,{timeout:8000});console.log('player sees:',await a.evaluate(()=>Object.values(MYI).find(i=>i.sb).sb[0]));
console.log('errs',errs);await b.close()})();
