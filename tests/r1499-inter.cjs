// R1499: the long Betman name of the Milan club is shown as 인테르, particles included; it runs before the logo pass and the logo list knows the short name
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8'),i=s.indexOf('const R1499={on:true};'),j=s.indexOf('function r1499Walk(');assert(i>0&&j>i);
const f=new Function(s.slice(i,j)+';return r1499T;')();
for(const [a,b] of [['인테르나치오날레 밀라노','인테르'],['인테르나치오날레밀라노 -1.5 마핸','인테르 -1.5 마핸'],['파르마 vs 인테르나치오날레 밀라노','파르마 vs 인테르'],['인터밀란이 이겼고 인터 밀란은 강합니다','인테르가 이겼고 인테르는 강합니다'],['인터밀란 승','인테르 승'],['인터밀란과 AC밀란','인테르와 AC밀란'],['인터 마이애미','인터 마이애미'],['AC밀란','AC밀란'],['인테르가','인테르가']])assert.equal(f(a),b);
assert(i<s.indexOf('/* <r1430 client>'));assert(s.includes("R560_NAMES={'인테르나치오날레 밀라노':'인테르'"));assert(s.includes('110=인테르나치오날레 밀라노|인터밀란|인테르'));
console.log('r1499 ok');
