const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const OUT=__P.join(__dirname,'out')+'/';require('fs').mkdirSync(OUT,{recursive:true});
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(700);
await p.evaluate(()=>{REN.begin=0;saveRen();begApply()});await p.click('text=🎒 Items ▾');await p.click('.mdrop >> text=🎁 Hand out');const r={};r.cards=await p.evaluate(()=>document.querySelectorAll('#hoB .mkt>div').length);r.cat=await p.evaluate(()=>{const c={};hoCatalog().forEach(t=>c[t.g]=(c[t.g]||0)+1);return c});
await p.screenshot({path:OUT+'ho.png'});
await p.fill('#hoQ','troll');r.troll=await p.evaluate(()=>[...document.querySelectorAll('#hoB .mkt>div b')].map(b=>b.textContent));
r.give=await p.evaluate(()=>{hoGive('tarrasque');hoGive('h_troll_p');window.players=()=>[{presence:{name:'Aria',role:'player'}}];document.getElementById('hoTo')||0;HOTO='Aria';openHandout();document.getElementById('hoTo').value='Aria';hoGive('h_pat_'+Object.keys(PATRONS)[0]);return{vault:JSON.stringify(REN.trophies),aria:JSON.stringify(walletOf('Aria').tro)}});
// forge with the legendary trophy: bonds only, no flaws, Mythic Core
r.forge=await p.evaluate(()=>{S=fresh('weapon');syncTrophyRows();const st=F().stages[0],i=st.rows.findIndex(x=>/Tarrasque/.test(x.name));const row=st.rows[i];pick(i);confirmMaterial();
 let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null){S.picks[s.id]=0}if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}
 closeO('resO');const bo=S.done.bo.live;return{row:row.name,mythicBonds:bo.filter(L=>L.b.myth).length,flaws:bo.filter(L=>L.b.t==='risk'&&((L.A&&L.A.row===row)||(L.B&&L.B.row===row))).length,core:rawPowers(S.done).some(x=>/Mythic Core/.test(x.t))}});
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
