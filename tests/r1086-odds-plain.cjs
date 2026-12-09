// R1086: plain expert odds card — one 추천 with reasons
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1086={on:true,minP:.45,good:-.03,bad:-.10};'));
assert.ok(s.includes('function r1085Odds(m){if(R1086.on)return r1086Odds(m);'));
const blk=s.slice(s.indexOf('const R1086='),s.indexOf('function r1086Why('));assert.ok(!blk.includes('`'));
const f=new Function(blk.replace(/^const R1086=/,'var R1086=')+';return {r1086Pick,r1086Grade};')();
const L=[{lab:'A',o:1.2,f:.78,v:-.06},{lab:'U',o:1.95,f:.52,v:.014},{lab:'O',o:1.7,f:.48,v:-.18},{lab:'X',o:3.5,f:.30,v:.05}];
const P=f.r1086Pick(L);assert.equal(P.rec.lab,'U','1.31 미만 제외');assert.equal(P.safe.lab,'U');assert.equal(P.worst.lab,'O');
const L2=[{lab:'A',o:1.35,f:.66,v:-.11},{lab:'U',o:1.95,f:.55,v:.07}];assert.equal(f.r1086Pick(L2).rec.lab,'A');L2[1].f=.58;assert.equal(f.r1086Pick(L2).rec.lab,'U','확률 차이가 작으면 배당 좋은 쪽');
assert.equal(f.r1086Grade(0)[0],'좋음');assert.equal(f.r1086Grade(-.07)[0],'보통');assert.equal(f.r1086Grade(-.2)[0],'나쁨');
console.log('r1086 ok');
