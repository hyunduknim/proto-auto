// R1299 (형님 12/24 06:06 "진행"): 경기분석 — 60%+ 추천 / 참고용 접기, 명단 확인 뒤 자동 이동
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1299={on:true,p:60}'),b=s.indexOf('function r1299Go(',a),c=s.indexOf('function r1299Top(',b),d=s.indexOf('function r1299Css(',c);assert.ok(a>0&&b>a&&c>b&&d>c);
const B=s.slice(a,b)+s.slice(c,d);assert.ok(!B.includes('`')&&!B.includes('${'));
const F=new Function('r1278Fill','r1228Final','r1279P','r983Esc','r560N',B+';return {r1299Of,r1299Top,r1299Low,r1299Lu};')((m,f)=>f,m=>m.F,(m,f)=>f.p,x=>String(x),x=>x);
const m=(h,p,lab)=>({gmTs:'1',no:1,home:h,away:'z',date:'2026-12-24',time:'09:00',F:lab===null?null:{lab:'x',o:1.7,p}});
assert.equal(F.r1299Of(m('a',.596)).v,60);assert.equal(F.r1299Of(m('a',.594)).v,59);assert.equal(F.r1299Of(m('a',0,null)).F,null);
const st={r1049:{'1|a|z':{d:'2026-12-24'}}},X=[F.r1299Of(m('a',.55)),F.r1299Of(m('b',0,null))];
assert.ok(F.r1299Top(st,[],X).includes('아직 추천할 경기가 없습니다'),'before the line-up check');
st.r1049['1|a|z'].lu={ch:false};assert.ok(F.r1299Top(st,[],X).includes('오늘은 쉬는 날'),'after it');
assert.ok(F.r1299Top(st,[X[0]],X).includes('추천 1경기'));const L=F.r1299Low(st,X);assert.equal((L.match(/r1299R/g)||[]).length,2,'nothing dropped');assert.ok(L.includes('55%')&&L.includes('픽 대기 중')&&L.includes('명단 확인함'));
console.log('r1299 ok');
