// R1321: 12/26 08:00 — the served page is INDEX after the theme step, which rewrites fonts and colours inside the script too. One rewritten
// font line stopped the whole site. So the page exactly as the Worker serves it must parse. Run this before every push.
const fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert');(async()=>{const t=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'w-')),'w.mjs');fs.copyFileSync(path.join(__dirname,'..','자동마킹.js'),t);const W=(await import(t)).default;
for(const q of ['','?theme=off']){const r=await W.fetch(new Request('https://x.test/'+q),{},{waitUntil(){}});assert.strictEqual(r.status,200);const h=await r.text();let n=0;for(const m of h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)){new Function(m[1]);n++;}assert(n>0&&h.length>1e6);if(!q&&process.argv[2])fs.writeFileSync(process.argv[2],h);}
console.log('r1321 ok');process.exit(0);})().catch(e=>{console.error(e);process.exit(1);});
