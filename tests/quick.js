// A quick check (a few minutes) of the core forge, the multi-player flow and the newest features.
// Run it after a change; run run.js (about an hour) before a release. Build first: node ../tools/build.js
const {execFileSync}=require('child_process');const path=require('path');
const tests=['err.js','test3.js','benchtest.js','locktest.js','bench2.js','wt.js','captest.js','p19test.js','p20test.js','p23test.js','p24test.js','p25test.js','mobile2.js'];
let failed=0;
for(const t of tests){
  let out='';try{out=execFileSync(process.execPath,[path.join(__dirname,t)],{cwd:__dirname,encoding:'utf8',timeout:600000,env:Object.assign({},process.env,{NO_PROXY:'127.0.0.1,localhost'})})}catch(e){out=(e.stdout||'')+(e.stderr||'')+'\nFAIL'}
  const ok=!/FAIL|Error|ERR /.test(out)&&/errs \[\]|errors \[\]|^\[\]$|loaded object/m.test(out);
  if(!ok)failed++;console.log((ok?'pass  ':'FAIL  ')+t+(ok?'':'\n'+out.split('\n').slice(-8).join('\n')));
}
console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0);
