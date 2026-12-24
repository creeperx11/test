const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync(ROOT+'GrandForge.html','utf8'),phtml=fs.readFileSync(ROOT+'Player.html','utf8');const mock=fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});
await ctx.route('http://forge.test/**',r=>r.fulfill({body:r.request().url().includes('Player.html')?phtml:html,contentType:'text/html'}));await ctx.addInitScript(mock);
const errs=[];const dm=await ctx.newPage(),pa=await ctx.newPage(),tv=await ctx.newPage();
for(const p of [dm,pa,tv])p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
await dm.goto('http://forge.test/');await dm.waitForTimeout(1500);await pa.goto('http://forge.test/Player.html');await tv.goto('http://forge.test/Player.html?tv');await dm.waitForTimeout(1200);
await pa.fill('#pName','Aria');await dm.waitForTimeout(1500);
const W=ms=>dm.waitForTimeout(ms);const r={};
r.forges=await dm.evaluate(()=>Object.keys(DATA).join(','));
for(const k of ['jewelry','instrument','tattoo']){r[k]=await dm.evaluate(k=>{SND.on=false;S=fresh(k);S.owner='Aria';render();let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='material'){if(S.picks[s.id]==null)S.picks[s.id]=4;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=2;if(!S.res[s.id])strike(16);else next()}else if(s.kind==='event'){S.si++}else if(s.kind==='awaken'){awaken(15)}else next();render()}netPush(true);return[!!S.done,S.done&&S.done.name,S.done&&S.done.tier.tier,DATA[k].stages[0].rows.length,DATA[k].stages.filter(x=>x.kind==='method').map(x=>x.rows.length).join('/')]},k);await W(800)}
r.tvDuring=await tv.evaluate(()=>document.body.innerText.length>50);
r.rollMat=await dm.evaluate(()=>{S=fresh('jewelry');render();const st=cur();const n=st.rows.length;const o=[];const r0=showDice;for(const roll of [1,37,64,100]){showDice=(d,cb)=>cb(roll);S.picks={};rollMaterial();o.push(S.picks[st.id])}showDice=r0;return[n,o]});
// tattoo bound
r.bound=await dm.evaluate(()=>{const a=armory();a.push({name:'Ink Test',date:'1700000009999',tier:'Rare',owner:'Aria',forge:'Tattoo',c:{},pw:[]});localStorage.setItem(AK,JSON.stringify(a));const i=armory().length-1;let msg='';const t0=toast;toast=m=>{msg=m};armGive(i,'Bren');const own=armory()[i].owner;aucPut(i,'Aria');toast=t0;return[own,msg,!aucFind('1700000009999')]});
// companions
r.comp=await dm.evaluate(()=>{const c=compBuild('Aria','hound','flame',18);const s0=compStat(c);compXp(c.id,compXpNeed(1));const s1=compStat(comps()[0]);openComp();const md=compMd(comps()[0]);return[s0.q,s0.hp,s1.lv,s1.hp,s1.fx.slice(0,30),document.getElementById('ebO').classList.contains('vi'),md.indexOf('AC')>0]});
await dm.evaluate(()=>netPush(true));await W(1500);
r.phoneComp=await pa.evaluate(()=>{plRender();const h=itemsHtml();return h.indexOf('Companions')>=0&&h.indexOf('Clockwork Hound')>=0});
r.rest=await dm.evaluate(()=>{const b=comps()[0].xp;doRest('long');return[b,comps()[0].xp]});
r.picker=await pa.evaluate(()=>document.body.innerHTML.indexOf("['tattoo','Tattoo']")>=0||document.body.innerHTML.indexOf('Tattoo')>=0);
for(const k in r)console.log(k,JSON.stringify(r[k]));console.log('errs',errs);await b.close()})();
