// R1261 (형님 12/22 10:47 "진행"): 자동마킹에서 축구 언더 확률 2%p 낮춰 계산 · 이미 마킹된 언더는 그대로
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1261={'),j=s.indexOf('/* R1237 (',i);const f=new Function(s.slice(i,j)+';return r1261Pen;')();
const m=(no,o={})=>({gmTs:'260151',no,sport:'축구',marketFamily:'TOTAL',...o});const st={markets:[m(1,{marked:true,representativeSelected:true,finalPick:'언더'}),m(2)]};
assert.equal(f(st,m(1),'언더'),0,'already marked keeps its chance');assert.equal(f(st,m(2),'언더'),-.02);assert.equal(f(st,m(2),'오버'),0);assert.equal(f(st,m(3,{sport:'농구'}),'언더'),0);assert.equal(f(st,m(3,{marketFamily:'HANDICAP'}),'승'),0);
st.markets[1]={...m(2),marked:true,representativeSelected:true,finalPick:'언더'};assert.equal(f(st,m(2),'언더'),-.02,'later marks are not added to the keep list');
assert.ok(s.includes('nb+lu+fp+bp+un+rv'));console.log('r1261 ok');
