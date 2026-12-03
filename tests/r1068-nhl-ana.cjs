// R1068: NHL analyses (key 000000|홈|원정) keep kickoff/league/records/score and show in 🔎 경기분석
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const src=s.match(/function r1049Clean\(a\)\{[\s\S]*?return out;\}/)[0];const r1049Clean=new Function(src+';return r1049Clean;')();
const o=r1049Clean({'000000|캐롤라이나|콜럼버스':{d:'2026-12-04',t:'2026-12-04T00:00:00Z',lg:'NHL',hr:'21승',ar:'10승',sc:[91,36],rows:[['a','b']],sum:'x'},'260143|a|b':{d:'2026-12-04',rows:[['a','b']],sum:'y',t:'z'}});
const v=o['000000|캐롤라이나|콜럼버스'];assert.strictEqual(v.t,'2026-12-04T00:00:00Z');assert.deepStrictEqual(v.sc,[91,36]);assert.strictEqual(v.lg,'NHL');
assert.strictEqual(o['260143|a|b'].t,undefined);
assert(s.includes("m._nhl?r1068Card(m):r897Card(st,m)"));assert(s.includes("function r1068Card(m)"));
console.log('r1068 ok');
