const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const errs=[];
// DM: real forging, collect table states
const p=await ctx.newPage({viewport:{width:1300,height:900}});p.on('pageerror',e=>errs.push('DM:'+e.message));await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const sts=await p.evaluate(()=>{const out=[];window.showDice=function(n,cb){cb(15)};S=fresh('weapon');S.owner='Aria';pick(3);confirmMaterial();out.push(JSON.parse(JSON.stringify(tableState())));let g=0;
 while(!S.done&&g++<90){const s=cur();if(s.kind==='method'){if(S.picks[s.id]==null)S.picks[s.id]=1;if(!S.res[s.id])strike(15);else next()}else if(s.kind==='event'){if(!S.res[s.id])applyEvent(5);else next()}else if(s.kind==='awaken'){awaken()}else next();out.push(JSON.parse(JSON.stringify(tableState())))}
 saveArmory();out.push(JSON.parse(JSON.stringify(tableState())));const a=armory();const x=a[a.length-1];openArmory();armView(a.length-1);const L=out[out.length-1],pl=itemPayload(x);return {sts:out,keys:Object.keys(out[1]),armArt:typeof armArt=='function'&&/<svg/.test(armArt(x)),same:[iartKey(out[3].forge,out[3].wt,out[3].mat),iartKey(L.forge,L.item.wt,L.item.mt),iartKey(x.forge,x.wt,x.mt),iartKey(pl.forge,pl.wt,pl.mt)]}});
console.log('same key',new Set(sts.same).size===1,sts.same[0]);console.log('dm keys',sts.keys.join(','),'armArt',sts.armArt,'states',sts.sts.length);
const t=await ctx.newPage({viewport:{width:1300,height:900}});t.on('pageerror',e=>errs.push('TV:'+e.message));await t.goto('file://'+ROOT+'Player.html?tv');await t.waitForTimeout(1000);
const res=[];let shot=0;
for(let i=0;i<sts.sts.length;i++){const st=sts.sts[i];const r=await t.evaluate(st=>{window.__f=window.__f||{presence:{role:'dm',st:null}};window.__f.presence.st=st;window.dmPeer=()=>window.__f;plRender();const b=document.getElementById('tvAnv');return{kind:st.kind,step:st.step,prog:TVA.prog,art:!!(b&&b.querySelector('svg')),ham:!!(b&&/animateTransform/.test(b.innerHTML)),cut:!!document.querySelector('.tvcut,#tvCut')}},st);res.push(r);
 if(r.art&&r.prog>.4&&!shot){shot=1;await t.waitForTimeout(400);await t.screenshot({path:'/tmp/claude-0/s/580385769955/scratchpad/tv_mid.png'})}}
await t.waitForTimeout(600);await t.screenshot({path:'/tmp/claude-0/s/580385769955/scratchpad/tv_done.png'});
console.log('tv',JSON.stringify(res.filter((r,i)=>i%4==0||i>res.length-3)));
console.log('anyArt',res.some(r=>r.art),'anyHammer',res.some(r=>r.ham),'progs',[...new Set(res.map(r=>r.prog&&r.prog.toFixed(2)))].join(' '));
// player card art
const q=await ctx.newPage({viewport:{width:1000,height:900}});q.on('pageerror',e=>errs.push('P:'+e.message));await q.goto('file://'+ROOT+'Player.html');await q.waitForTimeout(1000);
const pc=await q.evaluate(()=>{MYI['9']=parseItem({name:'Ember Brand',tier:'Legendary',forge:'Weapon',pw:[['Ember','+1d6 fire']],c:{flame:5,iron:2}},'9');plRender();return /<svg/.test(itArt(MYI['9'],120))&&!!document.querySelector('details.myi svg')});
console.log('playerArt',pc);console.log('errs',errs);await b.close()})();
