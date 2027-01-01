// R1313 (owner 12/25 18:17): 카드·글씨를 어둡게 하지 않음
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('/* R1313 '),r=s.slice(i,s.indexOf('}',i)+1);assert.ok(i>0&&r.endsWith('{opacity:1!important}'));
for(const c of ['.r662L.r999Ref','.nCard.pass','.r724','.r864R.f-miss','.r1095C.pass'])assert.ok(r.includes(c),c);assert.ok(!/disabled/.test(r));console.log('r1313 ok');
