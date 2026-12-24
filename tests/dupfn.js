// Two features must never define the same top-level function: the later one silently replaces the earlier.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const fs=require('fs');
const bad=[];for(const f of ['GrandForge.html','Player.html']){const s=fs.readFileSync(ROOT+f,'utf8');const c={};for(const m of s.matchAll(/^function ([A-Za-z_$][\w$]*)\(/gm))c[m[1]]=(c[m[1]]||0)+1;for(const k in c)if(c[k]>1)bad.push(f+': '+k+' x'+c[k])}
console.log(bad.length?'FAIL '+bad.join(', '):'loaded object');console.log('errs',bad);
