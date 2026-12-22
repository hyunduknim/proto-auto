// R1275: 최종 픽과 배당급변이 다를 때 무엇을 볼지 한 줄로
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1275={on:true};'),b=s.slice(a,s.indexOf('const R1230={on:true};',a));assert.ok(a>0&&!b.includes('`')&&!b.includes('\\'));
const f=new Function('r1228Final','r983Esc',b+';return r1275Say')(m=>m.F,x=>x);const F={f:'MONEYLINE',l:'승',lab:'오클라호마 승'};
assert.ok(f({F},[{fam:'HANDICAP',label:'패',line:-2.5}]).includes('서로 다르면 최종 픽(오클라호마 승)'));assert.ok(f({F},[{fam:'HANDICAP',label:'승'}]).includes('같은 쪽'));
assert.ok(f({F},[{fam:'TOTAL',label:'언더'}]).includes('종류가 달라'));assert.ok(f({F:{pass:1}},[{fam:'TOTAL',label:'언더'}]).includes('최종 픽이 없는'));assert.ok(f({F:{f:'TOTAL',l:'오버',lab:'오버'}},[{fam:'TOTAL',label:'언더'}]).includes('서로 다르면'));console.log('r1275 ok');
