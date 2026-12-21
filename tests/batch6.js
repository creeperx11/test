// Moods, city patrons, apprentices, item quests, shard box, DM screen, QR cards, table feats and themes, weekly challenge, Hall of Legends.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+ROOT+'GrandForge.html');await p.waitForTimeout(1500);
const o=await p.evaluate(()=>{const out={};const a=armory();
 const T0=Date.now();a.push({date:2001,useAt:T0,name:'Whisper, the Grey Blade',owner:'Thalia',dom:'shadow',xp:4,pw:[],tier:'Rare',forge:'Weapon',total:14,sent:1},{date:2002,name:'Plain Shield',owner:'Thalia',dom:'iron',xp:0,pw:[],tier:'Common',forge:'Armor',total:6});
 localStorage.setItem(AK,JSON.stringify(a));const ix=d=>armory().findIndex(x=>x.date===d);
 // 1 moods
 out.m0=moodOf(armory()[ix(2001)])[1];moodNudge(2001,4,'test');out.m1=moodOf(armory()[ix(2001)])[1];out.moodLine=itemPayload(armory()[ix(2001)]).pw.some(l=>/Mood/.test(l[0]));out.plainNoMood=!isSentient(armory()[ix(2002)]);
 // 4 quests: level 3 at 15 xp
 armXp(ix(2001),11);const q=armory()[ix(2001)].quest;out.quest=!!q&&!q.done;iqDone(2001);out.questDone=!!armory()[ix(2001)].quest.done;out.questLine=itemPayload(armory()[ix(2001)]).pw.some(l=>/🗺/.test(l[0]));
 // 2 city patron
 const cid=CITIES[0][0];REN.city=cid;try{citySet&&0}catch(e){}
 const n0=cmList().length;if(cityId()){cityPatron();out.patron=cmList().length===n0+1&&!!cmList()[0].due&&/of /.test(cmList()[0].who)}else out.patron='nocity';
 // 3 apprentices
 apprTake('Thalia','flame');const A=apprs()['thalia'];out.appr=!!A&&A.e==='flame';S=fresh(S.forge);S.owner='Thalia';A.xp=9;const fp0=S.fp;apprStart();out.apprFp=S.fp-fp0;out.apprMg=S.apprMg;apprSend('thalia');out.errand=!!apprs()['thalia'].last;
 // 5 pieces
 pieceAdd({name:'Broken A',an:{dom:{e:'flame'}}});pieceAdd({name:'Broken B',an:{dom:{e:'frost'}}});pieceAdd({name:'Broken C',an:{dom:{e:'storm'}}});S=fresh(S.forge);piecesUse();out.pieces=[pieces().length,(S.fromPieces||[]).length];
 // 6 DM screen
 openDmScreen();out.screen=/Whisper/.test(document.getElementById('dmsO').innerHTML);
 // 7 QR on deck
 out.deckQr=/<svg/.test(deckHtml())||'no link (file)';
 // 9 weekly
 REN.wkOn=true;S=fresh(S.forge);weekStart();out.wk=S.wk===weekIdx();openSeason();out.wkUi=/Weekly challenge/.test(document.getElementById('seaB').innerHTML);
 // 10 hall
 armRetire(ix(2002));out.hall=[hall().length,ix(2002)];openHall();out.hallUi=/Plain Shield/.test(document.getElementById('hallO').innerHTML);
 // 8 feats + themes
 featCheck();out.feat=!!(REN.tf&&REN.tf.tfhall);REN.tf={a:1,b:1,c:1,d:1,e:1};themeSet('arcane');out.theme=/--accent:#8b5cf6/.test(document.getElementById('gfTheme').textContent);
 return out});
console.log(JSON.stringify(o,null,1));
const ok=o.m0==='Content'&&o.m1==='Pleased'&&o.moodLine&&o.plainNoMood&&o.quest&&o.questDone&&o.questLine&&(o.patron===true||o.patron==='nocity')&&o.appr&&o.apprFp===1&&o.apprMg===2&&o.errand
 &&o.pieces[0]===0&&o.pieces[1]===3&&o.screen&&o.wk&&o.wkUi&&o.hall[0]===1&&o.hall[1]===-1&&o.hallUi&&o.feat&&o.theme;
if(!ok)console.log('FAIL');console.log('errs',errs);await b.close()})();
