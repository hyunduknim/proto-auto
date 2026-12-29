// R1307 (형님 12/25 03:27 "선발명단바뀐뒤 추천픽이바뀌면 바꼈다고 글로 만들어줘")
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1307={on:true};'),j=s.indexOf('const R1302={on:true',i),b=s.slice(i,j);assert.ok(i>0&&!b.includes('\\')&&!b.includes('`'));
const F=new Function('r1187Perf','r983Esc','r1201Lab','r1228Same','r1452Near',b+';return {r1307Of,r1307Txt,r1307Hd,r1258Lu};')(m=>m.v,x=>String(x),q=>q.f+q.l+(q.ln??''),(a,b)=>a.f===b.f&&a.l===b.l&&(a.ln??null)===(b.ln??null),(m,a,b)=>a.f===b.f&&a.l===b.l&&(a.ln??null)===(b.ln??null));
const o={f:'HANDICAP',l:'패',ln:-1.5,p:.58},n={f:'MONEYLINE',l:'패',ln:null,p:.56},v=(pk,q,x)=>({v:{pk,lu:{at:'09:20',ch:true,pk:q,...x}}});
let m=v(o,n,{why:'베트맨 기준점이 4점 움직였습니다.'}),h=F.r1258Lu(m,{...n});
assert.ok(h.includes('추천픽이 바뀌었습니다')&&h.includes('HANDICAP패-1.5')&&h.includes('58%')&&h.includes('MONEYLINE패</b> 56%')&&h.includes('이유: 베트맨')&&!h.includes('확인하고 가세요'));
assert.ok(F.r1258Lu(m,{f:'TOTAL',l:'언더',ln:170,src:'🎯 자동마킹'}).includes('확인하고 가세요'));
assert.equal(F.r1307Of(v(o,{...o,ln:-2.5})).k,'line');assert.equal(F.r1307Of(v(o,{...o,p:.53})).k,'same');assert.ok(F.r1307Txt(F.r1307Of(v(o,{...o,p:.53}))).includes('58% → 53%'));
assert.equal(F.r1307Of(v(o,n,{txt:'경기 직전 다시 확인(08:15) · 듀런이 빠졌습니다. 둘째 문장'})).why,'듀런이 빠졌습니다.');
assert.equal(F.r1307Of({v:{pk:o,lu:{ch:false}}}),null);assert.ok(s.includes('o.why=S(L.why,160)'));console.log('r1307 ok');
