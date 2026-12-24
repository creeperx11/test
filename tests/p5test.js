const {chromium}=require('playwright');const D=require('path').join(__dirname,'out')+'/';require('fs').mkdirSync(D,{recursive:true});(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','GrandForge.html')).href+'');await p.waitForTimeout(600);
const o=await p.evaluate(()=>{SND.on=false;RM=true;const r={};
 for(const k of ['weapon','ranged','armor','arcane']){S=fresh(k);render();const st=cur();r[k]={rows:document.querySelectorAll('#tbl tr[data-q]').length,head:document.querySelector('#tbl th').textContent,techs:stages().filter(s=>s.kind==='method').reduce((a,s)=>a+s.rows.length,0)}}
 S=fresh('weapon');render();matFilter('luck');r.filterLuck=[...document.querySelectorAll('#tbl tr[data-q]')].filter(t=>t.style.display!=='none').length;matFilter('');
 // forge entirely from new rows: material 30, last technique of each step
 S.xrCount=2;pick(29);confirmMaterial();let g=0;while(!S.done&&g++<80){const st=cur();if(st.kind==='method'){if(S.picks[st.id]==null)S.picks[st.id]=st.rows.length-1;if(!S.res[st.id])strike(16);else next()}else if(st.kind==='event'){if(!S.res[st.id])applyEvent(7);else next()}else awaken(15)}
 r.item={name:S.done.name,tier:S.done.tier.tier,ess:Object.entries(S.done.an.c).filter(x=>x[1]).map(x=>x.join(':')).join(' '),fus:S.done.an.fus.map(x=>FUSION[x.k][0])};
 S=fresh('armor');S.xrCount=2;render();askRoll('mat');r.reqBytes=JSON.stringify(NET.req||{}).length;r.stateBytes=JSON.stringify(tableState()).length;NET.req=null;
 return r});
console.log(JSON.stringify(o,null,1));
await p.evaluate(()=>{S=fresh('weapon');render();matFilter('spirit')});await p.screenshot({path:D+'p5mat.png'});
await p.evaluate(()=>{UI.mf='';S=fresh('weapon');render();['stormO','cutO'].forEach(function(id){var o=document.getElementById(id);if(o){o.classList.remove('vi');o.style.display='none'}})});await p.click('#act button:has-text("Roll d100")');await p.waitForFunction(()=>S.picks.material!=null,null,{timeout:8000});console.log('rolled material:',await p.evaluate(()=>stages()[0].rows[S.picks.material].roll+' '+stages()[0].rows[S.picks.material].name));
console.log('errs',errs);await b.close()})();
