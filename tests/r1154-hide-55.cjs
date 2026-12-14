// R1154 (owner 12/14 22:10 "배당분석에 55 이하는 배당경기에서 제외시켜줘"): 배당분석 list drops games whose shown chance is 55% or less.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '자동마킹.js'), 'utf8');
let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
const pageAt = src.indexOf('const INDEX=`');
ok(src.indexOf('const R1154={on:true,max:55};') > pageAt, 'R1154 const in page');
ok(src.includes('return Math.round(Number(sp)*100)>R1154.max;'), 'list keeps only shown chance above 55%');
ok(src.includes('if(sp==null)return true;'), 'games waiting for odds stay');
if (fail) process.exit(1); console.log('r1154 ok');
