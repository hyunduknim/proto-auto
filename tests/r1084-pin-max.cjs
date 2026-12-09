// R1084: marking takes the highest chance (no balance swaps); 가장추천 needs an overseas chance
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1084={on:true};'));
assert.ok(s.includes('(R1084.on?r1084K(cand)>r1084K(best)+1e-9:sc>best.sc)'));
for(const k of ["if(!R1084.on&&best&&best.x.sport==='농구')","if(!R1084.on&&best&&!best.force&&best.x.marketFamily==='MONEYLINE'&&best.x.sport!=='농구')","let swap773=null;if(!R1084.on&&","if(R1084.on&&grade==='가장추천'&&best.pin==null)grade='추천';"])assert.ok(s.includes(k),k);
assert.equal((s.match(/try\{if\(R1084\.on\)throw 0;/g)||[]).length,2);
console.log('r1084 ok');
