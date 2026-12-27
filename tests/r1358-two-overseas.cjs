// R1358 (형님 12/27 "벳페어 피나클 둘 다 가야지 그럼")
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1358={on:true}'),j=s.indexOf('/* R662: compact slate',i);const f=new Function('gameSeed',s.slice(i,j)+';return r1358Ovs;')(m=>m.k);
const st={r507Overseas:{books:{a:{ml:[['pinnacle',2.14,3.69,3.49],['betfair_ex_eu',2.14,3.8,3.65]]},b:{ml:[['betfair_ex_eu',1.72,null,2.36]]},c:{ml:[['unibet_se',2,null,1.8]]}}}};
const a=f(st,{k:'a'});assert.ok(a.pn&&a.bf&&a.gap<3&&Math.abs(a.pp.reduce((x,y)=>x+y)-1)<.01);const b=f(st,{k:'b'});assert.equal(b.pn,null);assert.equal(b.bf[2],2.36);assert.equal(b.bp[1],0);assert.equal(b.gap,null);assert.equal(f(st,{k:'c'}),null);assert.equal(f({},{k:'a'}),null);
assert.ok(s.includes('ovs:r1358Ovs(state,m),mk:'));console.log('r1358 ok');
