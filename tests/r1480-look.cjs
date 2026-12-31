// R1480: the lux look is built from tools/design, leaves the page's script and words alone, and one switch goes back
const fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert'),{execFileSync}=require('child_process');
const F=path.join(__dirname,'..','자동마킹.js');
(async()=>{
assert(execFileSync(process.execPath,[path.join(__dirname,'..','tools/design/build.cjs'),'--check']).toString().includes('ok'));
const src=fs.readFileSync(F,'utf8'),D=fs.mkdtempSync(path.join(os.tmpdir(),'r1480-'));
const load=async(on)=>{const f=path.join(D,on+'.mjs'),s=src.replace(/const R1480=\{on:(true|false)\}/,'const R1480={on:'+on+'}');assert(s.includes('const R1480={on:'+on+'}'));fs.writeFileSync(f,s);return (await import(f)).default;};
const get=async(W,q,ck)=>{const r=await W.fetch(new Request('https://x.test/'+q,{headers:ck?{cookie:ck}:{}}),{},{waitUntil(){}});return {t:await r.text(),h:r.headers};};
const pt=t=>(/<html[^>]*data-pt="(\w+)"/.exec(t)||[])[1];
const A=await load(true),B=await load(false);
assert.equal(pt((await get(A,'')).t),'lux');assert.equal(pt((await get(B,'')).t),'bmint');
assert.equal(pt((await get(A,'','pt=bmint')).t),'lux','an old preview cookie does not hide the new look');
assert.equal(pt((await get(A,'','pt2=bmint')).t),'bmint');assert.equal(pt((await get(B,'?theme=lux')).t),'lux');
const l=(await get(A,'')).t,b=(await get(B,'')).t;
assert(!l.includes('@@foil'));assert(l.includes('#ffb39b,#ffd58c'));
const js=t=>[...t.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');new Function(js(l));
const ids=t=>[...t.matchAll(/<button id="(tab\w+)"/g)].map(m=>m[1]).join();assert.equal(ids(l),ids(b));
const words=t=>js(t).match(/[가-힣]+/g).join(' ');assert.equal(words(l),words(b),'no word on the page changes');
fs.rmSync(D,{recursive:true});console.log('r1480 ok');
})().catch(e=>{console.error(e);process.exit(1);});
