// Runs every test in turn and reports which passed. Build first: node ../tools/build.js
// The no-login tests (p2p/) start a local PeerJS server and MQTT relay on 127.0.0.1.
const {execFileSync}=require('child_process');const path=require('path');
const tests=['err.js','dupfn.js','batchG1.js','batchG2.js','batchH1.js','batchH2.js','batchH3.js','batchH4.js','batchI1.js','batchI2.js','batchI3.js','batchI4.js','batchJ1.js','batchJ2.js','batchJ3.js','batchJ4.js','batch5.js','batch6.js','tvart.js','test3.js','net.js','net3.js','ham.js','mg2.js','mgtest2.js','feat.js','npctest.js','camptest.js','uniq.js','chtest.js','mobile2.js','itemtest.js','shoptest.js','shop2test.js','shop3.js','dmtest.js','ranktest.js','startest.js','scaletest.js','bandtest.js','badtest.js','dcview2.js','invtest.js','benchtest.js','picktest.js','locktest.js','rentest.js','p2test.js','p3test.js','p4test.js','p5test.js','p7test.js','savetest.js','p9test.js','chorustest.js','p10test.js','p11test.js','p12test.js','p13test.js','p14test.js','mg3test.js','keeptest.js','b3test.js','mg4test.js','p15test.js','p16test.js','p17test.js','p18test.js','hv3test.js','dueltest.js','hiretest.js','invtab.js','ownlock.js','wt.js','ptro.js','bench2.js','p45.js','hotest.js','p19test.js','p20test.js','p21test.js','p22test.js','captest.js','p23test.js','p24test.js','p25test.js','p26test.js','p27test.js','p28test.js','p29test.js','p30test.js','p31test.js','p32test.js','p33test.js','p34test.js','p35test.js','p36test.js','ddbtest.js','ddbrec.js','ddbhb.js','ixptest.js','p2p/p2ptest.js','p2p/relaytest.js','p2p/dualtest.js','p2p/itemp2p.js'];
let failed=0;
for(const t of tests){
  let out='';try{out=execFileSync(process.execPath,[path.join(__dirname,t)],{cwd:path.dirname(path.join(__dirname,t)),encoding:'utf8',timeout:600000,env:Object.assign({},process.env,{NO_PROXY:'127.0.0.1,localhost'})})}catch(e){out=(e.stdout||'')+(e.stderr||'')+'\nFAIL'}
  const ok=!/FAIL|Error|ERR /.test(out)&&/errs \[\]|errors \[\]|^\[\]$|loaded object/m.test(out);
  if(!ok)failed++;console.log((ok?'pass  ':'FAIL  ')+t+(ok?'':'\n'+out.split('\n').slice(-8).join('\n')));
}
console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0);
