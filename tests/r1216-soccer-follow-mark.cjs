const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('/* R1216 (owner'),b=s.indexOf('function r1068Card(m){',a);const f=new Function('r560N','e',s.slice(a,b)+';return r1216Note;')(x=>x,x=>String(x));
const K={x:{f:'HANDICAP',ln:-1},c:{l:'승'}};
assert.ok(f({sport:'축구',market:'핸디',marketFamily:'TOTAL',pick:'언더',line:3.5,home:'A',away:'B'},K).includes('자동마킹 쪽을 추천'));
assert.ok(f({sport:'축구',market:'핸디',marketFamily:'HANDICAP',pick:'승',line:-1,home:'A',away:'B'},K).includes('일치'));
assert.equal(f({sport:'축구',market:'미선정',marketFamily:null,pick:null},K),'');
assert.ok(f({sport:'배구'},K).includes('참고용'));assert.equal(f({sport:'농구',market:'x',marketFamily:'TOTAL',pick:'오버'},K),'');
console.log('r1216 ok');
