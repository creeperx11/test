// The D&D Beyond extension's recorder on homebrew pages: forms are recorded across page loads, secrets are hidden.
const __P=require('path');const ROOT=process.env.FORGE_ROOT||(__P.join(__dirname,'..')+'/');const fs=require('fs');
const {chromium}=require('playwright');(async()=>{
const ext=ROOT+'ddb-extension';const ud=fs.mkdtempSync(require('os').tmpdir()+'/ddbr');
const ctx=await chromium.launchPersistentContext(ud,{channel:'chromium',headless:true,args:['--disable-extensions-except='+ext,'--load-extension='+ext]});
const errs=[];
const FORM=`<!DOCTYPE html><html><body><h1>Create Magic Item</h1><form method="post" action="/homebrew/creations/create-magic-item"><input type="hidden" name="__RequestVerificationToken" value="SECRETVALUE"><input name="Name" value="Forge Test Blade"><select name="RarityId"><option value="1">Common</option><option value="3" selected>Rare</option></select><input type="checkbox" name="RequiresAttunement" value="true" checked><textarea name="Description">A blade.</textarea><button>Save</button></form><script>fetch('/homebrew/creations/api/modifier',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'damage',subType:'fire',dice:{diceCount:1,diceValue:6},authToken:'XYZ'})}).catch(()=>{})</script></body></html>`;
await ctx.route('https://www.dndbeyond.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:r.request().method()==='POST'&&/create-magic-item/.test(r.request().url())?'<html><body><h1>Edit</h1></body></html>':FORM}));
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
// Report buttons stay hidden until the player turns them on ("Report a problem" in the panel).
await p.goto('https://www.dndbeyond.com/homebrew/creations/create-magic-item');await p.waitForTimeout(2500);
// Homebrew and magic-item pages always show the report button (the recorder is the reason to be there).
const shownHere=await p.$('button:has-text("Forge report")');if(!shownHere)console.log('FAIL report button missing on a homebrew page');
await p.goto('https://www.dndbeyond.com/characters/1');await p.waitForSelector('#gfPanel iframe',{state:'attached',timeout:15000});
const extId=/chrome-extension:\/\/([a-z]+)\//.exec(await p.$eval('#gfPanel iframe',f=>f.src))[1];
const ep=await ctx.newPage();await ep.goto('chrome-extension://'+extId+'/panel.html');await ep.evaluate(()=>new Promise(r=>chrome.storage.local.set({gfDebug:true},r)));await ep.close();
await p.goto('https://www.dndbeyond.com/homebrew/creations/create-magic-item');
await p.waitForSelector('button:has-text("Forge report")',{timeout:15000});await p.waitForTimeout(800);
await p.click('form button');await p.waitForLoadState();await p.waitForTimeout(800);
await p.click('button:has-text("Forge report")');await p.waitForTimeout(800);
const rep=await p.evaluate(()=>{const t=document.querySelector('textarea');return t?t.value:''});
const o={form:/form POST www\.dndbeyond\.com\/homebrew\/creations\/create-magic-item/.test(rep),rarity:/RarityId=3 \(Rare\)/.test(rep),hidden:/__RequestVerificationToken=\[hidden\]/.test(rep)&&!/SECRETVALUE/.test(rep),net:/net POST www\.dndbeyond\.com\/homebrew\/creations\/api\/modifier/.test(rep)&&/dice\.diceValue=6/.test(rep)&&/authToken=\[hidden\]/.test(rep)&&!/XYZ/.test(rep)};
console.log(JSON.stringify(o));if(Object.values(o).some(v=>!v)){console.log('FAIL');console.log(rep)}
console.log('errs',errs);await ctx.close()})();
