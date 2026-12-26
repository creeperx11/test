const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const dm=await b.newPage();dm.on('pageerror',e=>errs.push('dm '+e.message));await dm.goto('file://'+ROOT+'GrandForge.html');await dm.waitForTimeout(3000);
const r=await dm.evaluate(async()=>{SND.on=false;RM=true;const o={};
 // 1. A level-1 party: Wall of Fire becomes a 1st-level forge spell that grows into its 4th-level form at level 7
 FSCTX['Once per long rest, Wall of Fire (DC 16).']='Quench — Moonwell Quench';
 o.l1=scaleFx('Once per long rest, Wall of Fire (DC 16).',0);
 o.l1ok=/^Once per long rest, Moonwell \S+ \(1st level, DC 1\d; 4th at level 7\)\.$/.test(o.l1);
 o.l9=scaleFx('Once per long rest, Wall of Fire (DC 16).',9);o.l9ok=/\(4th level, DC \d+\)/.test(o.l9)&&!/at level/.test(o.l9);
 const sp=fsMake('Wall of Fire',null,'Moonwell',0);o.blockOk=/^1st-level evocation · action · 120 ft\. .*1d8 fire damage.*4th-level form when the item is tempered at level 7/.test(sp.b);
 // 2. Off switch: no cap
 REN.spCap=0;o.off=/\(4th level/.test(scaleFx('Once per long rest, Wall of Fire (DC 16).',0));REN.spCap=1;
 o.setting=SETS.some(s=>/Spells on items follow the party/.test(s[1]));
 // 3. Same spell, same method word: same name every time
 o.stable=fsMake('Fireball',null,'Storm',2).n===fsMake('Fireball',null,'Storm',2).n;
 // 4. A forged item: payload has no D&D spell names in multi-word form and lists its forge spells
 const multi=Object.keys(FSP).filter(n=>/ /.test(n));let leak=[],fsp=0;
 for(const fk of Object.keys(DATA))for(let i=0;i<6;i++){await new Promise(z=>setTimeout(z,0));localStorage.removeItem(AK);S=fresh(fk);S.tier=i%5*2;S.mod=8;S.owner='P2'+fk+i;let g=0;while(!S.done&&g++<90){const s=cur();if(s.kind==='material'){S.picks[s.id]=Math.floor(Math.random()*s.rows.length);confirmMaterial()}else if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=Math.floor(Math.random()*s.rows.length);if(!S.res[s.id])strike(d(20));else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(d(10));else next()}else awaken(d(20))}
  try{saveArmory()}catch(e){}try{closeO('resO');closeO('ebO')}catch(e){}const X0=armory()[0],P=itemPayload(X0);fsp+=(P.fsp||[]).length;if(P.fsp&&P.fsp.length&&!window.__X)window.__X=X0;(P.pw||[]).forEach(r=>multi.forEach(n=>{if(r[1].indexOf(n)>=0)leak.push(n)}))}
 o.leak=leak;o.fsp=fsp;
 // 5. DM card and codex
 const x=window.__X;if(x){localStorage.setItem(AK,JSON.stringify([x]))}o.card=x?/✦ Forge spells/.test(armPowers(x,0)):'no item';
 o.codex=kwFlat().filter(e=>e.g==='✦ Forge spells on your items').length;
 openCodex('kw');await new Promise(z=>setTimeout(z,300));o.codexDom=/✦ Forge spells/.test(document.body.innerText);
 window.__P=x?itemPayload(x):null;return o});
console.log('result',JSON.stringify(r));
const bad=[];if(!r.l1ok)bad.push('l1');if(!r.l9ok)bad.push('l9');if(!r.blockOk)bad.push('block');if(!r.off)bad.push('off');if(!r.setting)bad.push('setting');if(!r.stable)bad.push('stable');if(r.leak.length)bad.push('leak '+r.leak.slice(0,6));if(r.fsp<5)bad.push('few spells');if(r.card!==true)bad.push('card');if(r.codex<1)bad.push('codex');if(!r.codexDom)bad.push('codexDom');
// 6. Phone: card and codex show the forge spells
const P=await dm.evaluate(()=>window.__P);
const ph=await b.newPage();ph.on('pageerror',e=>errs.push('ph '+e.message));await ph.goto('file://'+ROOT+'Player.html');await ph.waitForTimeout(2000);
const q=await ph.evaluate(P=>{const it=parseItem(P,'p2x');if(!it)return{err:'parse'};MYI['p2x']=it;KWX=null;const h=itemBody(it);return{fsp:(it.fsp||[]).length,card:/✦ Forge spells/.test(h),codex:kwFlat().filter(e=>e.g==='✦ Forge spells on your items').length}},P);
console.log('phone',JSON.stringify(q));if(!q.fsp)bad.push('phone fsp');if(!q.card)bad.push('phone card');if(!q.codex)bad.push('phone codex');
console.log(bad.length?'FAIL '+bad.join(', '):'pass');console.log('errs',JSON.stringify(errs));await b.close()})();
