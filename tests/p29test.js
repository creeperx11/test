const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:950}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const o={};
 o.counts={marks:MARKS.length,zones:MZONES.length,relics:RELICS.length,ancT:LOSTT.filter(l=>l.anc).length,ancM:ANCMATS.length};
 walletOf('Aria');setMark(pkey('Aria'),'making');o.roster=/Dragonmarks/.test(rosterHtml());
 citySet('sharn');o.zone=zoneHere()&&zoneHere().plane;
 giveTrophy('lw_karrnfang',1);giveTrophy('an_dhakaanfold',1);shards().siberys=1;saveRen();
 S=null;S=fresh('weapon');render();S.owner='Aria';S.wf=1;render();o.wfBox=/Warforged component/.test(document.body.innerHTML);
 syncTrophyRows&&syncTrophyRows();const st=F().stages[0];const ix=st.rows.findIndex(r=>r.trophy==='lw_karrnfang');o.relicRow=ix>=0;pick(ix);confirmMaterial();
 o.xess=JSON.stringify(S.xess);
 shardSet('siberys');o.shard=S.shard+' aw '+S.awBonus;
 let usedMark=0,usedAnc=0,g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null){try{lostInject()}catch(e){}const mi=s.rows.findIndex(r=>r.mark);const ai=s.rows.findIndex(r=>r.lost==='an_dhakaanfold');if(!usedMark&&mi>=0){S.picks[s.id]=mi;usedMark=1;o.markName=s.rows[mi].name}else if(!usedAnc&&ai>=0){S.picks[s.id]=ai;usedAnc=1;o.ancName=s.rows[ai].name}else S.picks[s.id]=1}if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}
 o.done=!!S.done;o.si=S.si+' '+cur().kind+' g'+g;if(!S.done){const s=cur();o.ev=JSON.stringify({res:S.res[s.id],name:s.name,id:s.id,cr:S.cross,ask:!!(NET.req),rq:NET.req&&NET.req.kind}).slice(0,400);return o}o.gifts=(S.done.gifts||[]).map(x=>x.n);o.relic=JSON.stringify(REN.relics);
 o.stat=statOf({forge:F().title,tier:'x',wt:'longsword',wf:1,pw:[]}).lines.slice(-1)[0].slice(0,40);
 openShards();o.shW=document.getElementById('ebB').innerText.slice(0,60);openArchive();o.arch=/restored/i.test(document.getElementById('ebB').innerText);openAncient();openZones();openMarks();
 openCity();o.mapZone=(document.querySelector('#cityB').innerHTML.match(/🌀/g)||[]).length;
 // expedition find hooks
 const sd=window.showDice;window.showDice=(n,cb)=>cb(20);let found=0;const R=Math.random;Math.random=()=>0.01;try{ebFind('',20);found=ANCMATS.some(m=>trophyCount(m.id)>0)}finally{Math.random=R;window.showDice=sd}o.ebFind=found;
 return o});
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await p.screenshot({path:__P.join(__dirname,'out','p29.png')});await b.close()})();
