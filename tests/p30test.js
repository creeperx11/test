const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:950}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const o={};
 o.towns=CITIES.length;o.days=ROUTES.filter(r=>r[0]==='sharn'||r[1]==='sharn').map(r=>r.join(':'));
 o.miles=cityMiles('sharn','fairhaven');
 const P=planRoute('sharn','korth');o.plan=P&&P.legs.map(l=>l.from+'>'+l.to+'('+l.k+','+l.mi+'mi,'+l.d+'d)').join(' ')+' total '+(P&&P.days);
 openPlanner('sharn','korth');o.plannerTxt=document.getElementById('ebB').innerText.slice(0,120);
 citySet('sharn');REN.coin=100;saveRen();const d0=eday();
 openCity();const nb=routesFrom('sharn')[0];cityTravel(nb.to);o.travel=cityId()+' days+'+(eday()-d0);
 await new Promise(r=>setTimeout(r,300));o.anim=!!Array.from(document.querySelectorAll('#cityB svg.cmap text')).find(t=>t.textContent==='🛡');
 openCal();o.cal=document.getElementById('ebB').innerText.slice(0,80);REN.edate=998*336+14;o.moon=moonFull()&&moonFull().n;
 o.planes=PLANES.map(P=>P.n+':'+(planeState(P)||'-')).join(' ');
 openHouses();citySet('sharn');houseBuy('cannith');o.fav=hfav('cannith');o.hm=trophyCount('hm_cannith');houseCm('cannith');o.cm=cmList()[0].who+' '+cmList()[0].house;
 REN.hfav.cannith=8;openHouses();houseGift('cannith');o.gift=REN.hgift.cannith;
 // forge with creation forge + full moon in Sharn
 S=null;S=fresh('weapon');render();S.owner='Aria';S.cf=1;S.wf=1;render();o.cfBox=/Creation forge/.test(document.body.innerHTML);
 const st=F().stages[0];pick(1);confirmMaterial();o.xess=JSON.stringify(S.xess);
 let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){S.phoenix=1;awaken(12)}else next()}
 o.name=S.done&&S.done.name;o.gifts=(S.done.gifts||[]).map(x=>x.n).join(' | ');
 // deep expedition with a forced 20
 const sd=window.showDice;window.showDice=(n,cb)=>cb(20);const before=shardN('khyber');deepGo('khyber');window.showDice=sd;o.deep=shardN('khyber')-before;
 openWfSheets();o.wf=document.getElementById('ebB').innerText.slice(0,80);
 return o});
console.log(JSON.stringify(r,null,1));console.log('errs',errs);await b.close()})();
