// R1302 (형님 12/24 13:34 "진행"): 확률 × 배당 < .92 → ⚠️ 배당이 짜서 비추
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1302={on:true'),b=s.indexOf('function r1228Box(',a),B=s.slice(a,b);assert.ok(a>0&&!B.includes('`')&&!B.includes('\\'));
const F=new Function('r1279P',B+';return {r1302Short,r1302Of,r1302Say};')((m,f)=>f.p);const nba={sport:'농구'};
assert.deepEqual(F.r1302Short(nba,.58,1.47),{have:58,need:69},'올랜도 12/24');assert.equal(F.r1302Short(nba,.55,1.79),null);assert.equal(F.r1302Short(nba,.713,1.35),null);
assert.equal(F.r1302Short({sport:'하키',_nhl:1},.5,1.3),null);assert.equal(F.r1302Short(nba,null,1.3),null);assert.equal(F.r1302Of(nba,{pass:1,p:.5,o:1.3}),null);
assert.ok(F.r1302Say({have:58,need:69}).includes('69번'));
for(const t of ["x.v>=R1299.p&&!x.s","(a.s?1:0)-(b.s?1:0)||b.p-a.p","r1302Short(x,x.p,x.odds)"])assert.ok(s.includes(t),t);
console.log('r1302 ok');
