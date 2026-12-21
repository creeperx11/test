// Core edition only: small stand-ins for helpers that live in the owner's setting code
// (calendar, landmarks, marks, houses), so the shared features keep working without them.
function eday(){if(REN.edate==null)REN.edate=0;return REN.edate}
function edateOf(n){return{y:0,m:0,d:n+1,txt:'Day '+(n+1)}}
function calAdv(n,why){if(!n)return;REN.edate=eday()+n;saveRen();try{lg('📅 '+n+' day'+(n>1?'s':'')+' pass'+(why?' ('+why+')':''))}catch(e){}}
function renderCal(){}
function sessKey(){return String(REN.sessStart||new Date().toDateString())}
function ebFind(){return''}
var LANDMARKS=[],DHOUSES=[],MZONES=[],SHARDS=[];
function lmShow(){}
function openLandmarks(){toast('Your world has no landmarks yet')}
function marks(){return REN.marks=REN.marks||{}}
function markOf(){return null}
function hfav(){return 0}
function hfavAdd(){}
function zoneHere(){return null}
