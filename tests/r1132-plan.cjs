// R1132: both record cards show today's games that would take the slots left, ⭐ first, 🎯 from other games.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
assert(src.includes('try{r1132Plan(state,Date.now());}'));
const a=src.indexOf('/* R1132 (owner'),b=src.indexOf('function r1129Td(',a);assert(a>0&&b>a);
const S={R1129:{on:true,cap:3},groupMarkets:ms=>new Map(ms.map(m=>[m.k,[m]])),currentRoundMarket:()=>true,gameTimeMs:m=>Date.parse(m.date+'T'+m.time+':00+09:00'),gameSeed:m=>m.k.split('|')[1],started:()=>false,r1079Pack:()=>null,r1116Mk:ms=>ms,r704Model:()=>null,
r1117Core:(sp,mk)=>mk[0].p7==null?{none:'cut'}:({p:mk[0].p7,pm:mk[0].pm,xi:0,l:0,o:1.5}),r1116Core:(sp,mk)=>mk[0].p6==null?{none:'cut'}:({p:mk[0].p6,xi:0,l:0,o:1.5}),
r554Opt:(m,l,o,p)=>({pick:'승',o}),r554Leg:x=>({pick:x.pick,marketFamily:'MONEYLINE',line:null,odds:x.o})};
const f=new Function('S','const {R1129,groupMarkets,currentRoundMarket,gameTimeMs,gameSeed,started,r1079Pack,r1116Mk,r704Model,r1117Core,r1116Core,r554Opt,r554Leg}=S;const r1135Ok=S.r1135Ok||(()=>true);const r1138Sp=S.r1138Sp||(m=>String(m&&m.sport||""));'+src.slice(a,b)+';return [r1132Plan,r1132Pub];')(S);
const [plan,pub]=f;const now=Date.parse('2026-12-12T16:30:00+09:00');
const g=(k,t,p7,p6,pm,date)=>({k:'g|'+k,gmTs:'g',date:date||'2026-12-12',time:t,sport:'축구',home:k,away:'z',p7,p6,pm,m:{}});
const st={markets:[g('A','21:30',.70,.70),g('B','22:00',.66,.66),g('C','23:00',.64,.65,.4),g('D','23:30',.60,.62),g('E','23:45',null,.61),g('F','20:00',.59,.60),g('T','01:00',.9,.9,null,'2026-12-13')],
r1117:{L:{'g|X':{lock:'x',date:'2026-12-12',top:1,n:{}}}},r1116:{L:{}}};
plan(st,now);const P=st.r1132;assert.equal(P.d,'2026-12-12');
// ⭐ has 2 slots left (1 used): A, B (C skipped: 경기력 against)
assert.deepEqual(P.a.map(r=>r.h),['A','B']);
// 🎯 has 3 slots, never A/B: C .65, D .62, E .61
assert.deepEqual(P.b.map(r=>r.h).sort(),['C','D','E']);
assert(!P.a.concat(P.b).some(r=>r.h==='T'));
// throttled for 5 minutes
st.markets=[];plan(st,now+60000);assert.equal(st.r1132.a.length,2);
// client shows the plan
assert(src.includes('📅 오늘 뽑힐 예정 경기'));assert(src.includes("pl:r1132Pub(state,'a')"));assert(src.includes("pl:r1132Pub(state,'b')"));
console.log('r1132 ok');
