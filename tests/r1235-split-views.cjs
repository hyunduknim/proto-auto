// R1235: ✅ 클로드 결론 = 경기력 위주, 🧠 배당전문가 = 배당 위주 (source checks + r1235Sum)
const fs=require('fs'),path=require('path');const s=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const need=['const R1235={on:true};','① 전력 비교: ','② 결정 요소: ','③ 경기 흐름: ','경기력으로 본 판단','⑤ 빠질 확률: ','⑥ 배당으로 본 근거: ','배당 위주 · 피나클·베트맨 배당만','④ 빠질 확률: ','⑤ 클로드가 본 배당: ','r1219Expert(X,pk,m)'];
let bad=0;for(const n of need)if(s.indexOf(n)<0){console.log('missing',n);bad++;}
const i=s.indexOf('function r1235Sum');const j=s.indexOf('\n',i);const R1235={on:true};eval(s.slice(i,j));
const t='① 전력 비교: 에드먼턴 우세\n② 결정 요소: 골리\n배당 전문가 시각: 베트맨에는 없는 경기입니다.';
if(r1235Sum(t).indexOf('배당 전문가 시각')>=0){console.log('not stripped');bad++;}
if(r1235Sum(t,true)!=='베트맨에는 없는 경기입니다.'){console.log('odd part',JSON.stringify(r1235Sum(t,true)));bad++;}
console.log(bad?'FAIL':'ok');process.exit(bad?1:0);
