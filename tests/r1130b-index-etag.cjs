// R1130: the home page answers "not changed" (304) when the phone already has this version.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=src.indexOf('let R1130_IX=null;'),b=src.indexOf('function html(',a);assert(a>0&&b>a);
const f=new Function('INDEX',src.slice(a,b)+';return r1130Index;')('<html>hello</html>');
const R=h=>({headers:{get:k=>k==='if-none-match'?h:null}});
const r1=f(R(null));assert.strictEqual(r1.status,200);const et=r1.headers.get('etag');assert(/^"ix-/.test(et));assert.strictEqual(r1.headers.get('cache-control'),'no-cache');
assert.strictEqual(f(R(et)).status,304);assert.strictEqual(f(R('W/'+et)).status,304,'weak form after compression');
assert.strictEqual(f(R('"x", '+et)).status,304);assert.strictEqual(f(R('"old"')).status,200);
const f2=new Function('INDEX',src.slice(a,b)+';return r1130Index;')('<html>hello2</html>');assert.notStrictEqual(f2(R(null)).headers.get('etag'),et,'new page, new fingerprint');
// R1170 (design themes) now routes "/" through r1170Index, which falls back to r1130Index for the old look.
assert(src.includes('if(u.pathname==="/")return r1130Index(req);')||(src.includes('if(u.pathname==="/")return r1170Index(req);')&&src.includes('if(!pk.id&&!pk.set)return r1130Index(req)')));
console.log('r1130b ok');
