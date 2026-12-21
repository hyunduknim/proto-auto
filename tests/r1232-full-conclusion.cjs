// R1232 (형님 "클로드결론 배당전문가 결론이 예전에 했던방식이 나은듯 너무 줄인거같아서 내용이 다 빠진듯"): fuller ✅ 클로드 결론 and 🧠 배당전문가 판단 again, open
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
assert(s.includes('const R1232={on:true};'),'switch on');
for(const t of ['① 배당이 말하는 확률: ','맞아야 본전 → ','③ 배당 흐름: ','④ 피나클 vs 다른 배팅사: 피나클 ','배당으로 보면 이쪽이 가장 낫지만, 추천 기준에는 못 미치는 ','이쪽을 골라도 빠질 확률은 ','반대 신호는 뚜렷하지 않습니다. ','맞아야 본전인 배당이라, 확률대로 계산하면 1만원당 평균 '])assert(s.includes(t),'old wording back: '+t);
assert(s.includes("R1228.on&&!R1232.on?r1228Fold('🧠 배당전문가 판단',r1228Say(m,r1228Ex(m))")&&s.includes("R1228.on&&!R1232.on?r1228Nhl(m):r1260Html(r1049Html(m),m,null)"),'not folded');
assert(s.includes("let wn='',mk='';if(!(typeof R1232!=='undefined'&&R1232.on)){"),'⚠️ line and market rows stay open');
assert(s.includes("const sumL=[q1,q2,(q4L||'')+q5]"),'full 결론 sentences');
console.log('r1232 ok');
