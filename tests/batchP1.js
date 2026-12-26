const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const c=await b.newContext();const h=fs.readFileSync(ROOT+'GrandForge.html','utf8');
await c.route('http://f.test/**',q=>q.fulfill({body:h,contentType:'text/html'}));await c.addInitScript(fs.readFileSync(__P.join(__dirname,'mockroom.js'),'utf8'));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://f.test/');await p.waitForTimeout(2500);
const r=await p.evaluate(async()=>{SND.on=false;RM=true;window.askConfirm=function(t,fn){fn()};const o={};
 const run=(fk,st,mod,nat)=>{S=fresh(fk);S.tier=st;S.mod=mod;S.owner='P'+Math.random();let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id]){UI.approach='standard';strike(20)}else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(10);else next()}else awaken(nat)}try{saveArmory()}catch(e){}try{closeO('resO');closeO('ebO')}catch(e){}return armory()[0]};
 // low-level cap: perfect rolls at level 1-2 stay Uncommon unless the Awakening is a natural 20
 o.low=['weapon','arcane','tattoo','armor'].map(k=>rarityOf(run(k,0,12,19)).r);
 o.low20=rarityOf(run('weapon',0,12,20)).r;
 REN.lowCap=0;o.lowOff=rarityOf(run('weapon',0,12,19)).r;REN.lowCap=1;
 o.mid=rarityOf(run('weapon',4,12,19)).r;
 o.set=SETS.some(s=>/Levels 1–4/.test(s[1]));
 // armor ladder
 o.arm=[5,7,9,13].map(i=>dndLadder('armor')[i].r).join(',');o.armB=dndLadder('armor')[5].bonus;
 // runes: one power per item
 const x=run('jewelry',4,10,15);CIPHER.forEach((_,i)=>ciphLearn(i,true));const y=armory().find(q=>q.date===x.date);o.runes=(y.pw||[]).filter(q=>/^Rune /.test(q.t)).length;
 // forgiveness: ranged with every step failing has one fewer failure flaw than steps failed
 S=fresh('ranged');S.tier=4;S.mod=0;S.owner='F1';let g=0,fails=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='material'){S.picks[s.id]=0;confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=0;if(!S.res[s.id]){UI.approach='standard';strike(2)}else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else awaken(5)}
 fails=Object.values(S.res).filter(q=>q&&q.outcome==='fail').length;const fl=rawPowers(S.done).filter(q=>q.bad&&/\(Failure\)\s*$/.test(q.t)).length;o.forgive=[fails,fl];
 // essence level IV and V never break the Awakening score (was NaN -> top tier)
 o.nan=['weapon','tattoo','armor'].map(k=>{S=fresh(k);S.tier=9;S.owner='N'+k;S.xess={};S.xess[ESS_ORDER[0]]=20;const P=awakenPreview();return isFinite(P.base)&&analyzeEss().dom.t===5}).every(Boolean);
 o.guard=stageClamp(NaN,DATA.weapon.awaken)===DATA.weapon.awaken[2].min;
 return o});
console.log(JSON.stringify(r));
const ok=r.low.every(x=>['common','uncommon'].includes(x))&&r.low20==='rare'&&RO(r.lowOff)&&r.set&&r.arm==='rare,very-rare,legendary,artifact'&&r.armB===1&&r.runes===1&&r.nan&&r.guard&&(r.forgive[0]===0||r.forgive[1]<=r.forgive[0]-1);
function RO(x){return['rare','very-rare','legendary'].includes(x)}
if(!ok)console.log('FAIL batchP1');console.log('errs',errs);await b.close()})();
