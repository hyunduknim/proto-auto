const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('const R1191={on:true'),b=s.indexOf('function r771Pick(',a);const plan=new Function(s.slice(a,b)+';return r1191Plan;')();
const U=(p,ap,free=true)=>({marketFamily:'TOTAL',finalPick:'언더',p,alt:ap==null?null:{p:ap},free});const H=p=>({marketFamily:'HANDICAP',finalPick:'승',p,free:true});
// 14 games, 10 언더 → over by 3 (half 7); only close calls (≤5%p) switch, closest first
const day=[U(.60,.59),U(.61,.55),U(.62,.60),U(.60,null),U(.63,.62),U(.59,.50),U(.60,.58,false),U(.61,.58),U(.60,.54),U(.65,.64),H(.66),H(.64),H(.67),{marketFamily:'TOTAL',finalPick:'오버',p:.62,free:true}];
const sw=plan(day);assert.equal(sw.length,3);assert.deepEqual(sw.map(x=>Math.round((x.p-x.alt.p)*100)),[1,1,1]);
assert.equal(plan([U(.6,.59),U(.6,.59),H(.7),H(.7)]).length,0);// half or less → nothing
assert.equal(plan([U(.6,.59),U(.6,.59),U(.6,.59)]).length,0);// fewer than 4 games
assert.equal(plan([U(.6,.5),U(.6,.5),U(.6,.5),U(.6,.5)]).length,0);// no close option → keeps 언더
assert.ok(s.includes('r1191Alt={no:o.x.no'));assert.ok(s.includes('/* R1191: soccer day balance'));console.log('r1191 ok');
