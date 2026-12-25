const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium,devices}=require('playwright');const fs=require('fs');const D=OUT;
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:850},reducedMotion:'reduce'});await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const dm=await ctx.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('http://forge.test/');
const mk=async(n,score)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(n+' '+e.message));await p.goto('http://forge.test/?guest#player');await p.waitForURL('**/Player.html');await p.evaluate(s=>{SND.on=false;window.openMG=function(o){setTimeout(function(){o.cb(s,['perfect'],s===2,10)},50)}},score);await p.fill('#pName',n);return p};
const run=async(scores)=>{
  const ps=[];for(let i=0;i<scores.length;i++)ps.push(await mk(['Aria','Bram','Cass'][i],scores[i]));await dm.waitForTimeout(900);
  await dm.evaluate(()=>{SND.on=false;RM=true;BENCH={list:[null],cur:0};S=fresh('weapon');S.xrCount=2;pick(5);confirmMaterial();let g=0;while(cur().kind!=='awaken'&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=2;if(!S.res[st.id])strike(15);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(6);else next()}}render()});
  const aw0=await dm.evaluate(()=>S.awBonus||0);
  await dm.evaluate(()=>{try{if(S.storm&&S.storm.ask)stormGo(0);closeO("stormO")}catch(e){}try{closeO("ebO")}catch(e){}});
  await dm.click('#act button:has-text("Call the Awakening Chorus")');
  await dm.waitForTimeout(800);console.log("dm req:",await dm.evaluate(()=>JSON.stringify(NET.req)),"player sees:",await ps[0].evaluate(()=>{const d=dmPeer();return d?JSON.stringify(d.presence.req):"no dm"}),await ps[0].evaluate(()=>document.getElementById("pCall").textContent.slice(0,120)));
  for(const p of ps){await p.waitForSelector('#pCall button:has-text("Join the chorus")',{timeout:8000});await p.click('#pCall button:has-text("Join the chorus")')}
  await dm.waitForFunction(()=>!!S.chorusDone,null,{timeout:10000});
  const r=await dm.evaluate(()=>({done:S.chorusDone,bell:!!S.bell,panel:document.querySelector('#act').textContent.match(/The Awakening Chorus sang[^.]*\./)?.[0]}));
  console.log('scores',JSON.stringify(scores),'→ awBonus +'+(await dm.evaluate(()=>S.awBonus||0)-aw0),JSON.stringify(r));
  for(const p of ps)await p.close();
};
await run([2,2]);await run([2,1,0]);
await dm.screenshot({path:D+'chorus_dm.png'});
console.log('errs',errs);await b.close()})();
