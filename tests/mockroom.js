try{localStorage.setItem("grandforge.mgknown",JSON.stringify({hammer:1,bellows:1,quench:1,aim:1,runes:1,rivets:1,essence:1,polish:1}))}catch(e){}
(()=>{const me=Math.random().toString(36).slice(2);const bc=new BroadcastChannel('fakeroom');const pres={};let mine={};const ph=[];
function snap(){return Object.entries(pres).map(([peer,pr])=>({peer,by:null,isMe:peer===me,sameTab:peer===me,kind:'viewer',guest:false,presence:pr.p,updatedAt:pr.t}))}
function fire(){const ps=snap();ph.forEach(h=>h({peers:ps,joined:[],left:[],updated:[]}))}
const evh={};bc.onmessage=e=>{const m=e.data;if(m.t==='ev'){(evh[m.topic]||[]).forEach(h=>h({data:m.data,topic:m.topic}));return}if(m.t==='p'){pres[m.peer]={p:m.p,t:Date.now()};fire()}if(m.t==='hello'&&Object.keys(mine).length){bc.postMessage({t:'p',peer:me,p:mine})}};
const ROOM={presence:async patch=>{mine=Object.assign({},mine,patch);pres[me]={p:JSON.parse(JSON.stringify(mine)),t:Date.now()};bc.postMessage({t:'p',peer:me,p:mine});fire()},
onPeers:h=>{ph.push(h);setTimeout(()=>{bc.postMessage({t:'hello'});fire()},0);return()=>{}},onConnection:h=>{setTimeout(()=>h(true),0);return()=>{}},connected:()=>true,emit:async(topic,data)=>{if(JSON.stringify(data).length>4096)throw new Error('too big');bc.postMessage({t:'ev',topic,data})},on:(topic,h)=>{(evh[topic]=evh[topic]||[]).push(h);return()=>{}}};
window.claude={use:async n=>n==='room'?ROOM:n==='user'?{isOwner:async()=>!location.hash.includes('player')&&!location.search.includes('guest')}:null};})();
