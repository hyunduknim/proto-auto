const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('function r1192Ch('),b=s.indexOf('\n',a);const f=new Function(s.slice(a,b)+';return r1192Ch;')();
const bk={ml:[['pinnacle',1.5,4.2,6.5],['betfair_ex_eu',1.45,4.5,7.0]]};
const r=f(bk,'승');assert.ok(r.pn>.6&&r.pn<.7&&r.bf>.6&&r.bf<.7);assert.ok(f(bk,'패').pn<.2);
assert.equal(f({ml:[['pinnacle',1.8,2.0]]},'패').bf,null);assert.equal(f({ml:[]},'승'),null);
assert.ok(s.includes("r1192:m?.r1192||null"));console.log('r1192 ok');
