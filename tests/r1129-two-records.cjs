// R1129: the two record cards keep at most 3 games a day each and never the same game; ⭐ chooses first.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=src.indexOf('const R1129={'),b=src.indexOf('/* R1081 (owner 12/5 22:12',a);assert(a>0&&b>a);
assert(src.includes('try{r1129Step(state,Date.now());}'));
const mk=(stubs)=>new Function('S',`const {groupMarkets,currentRoundMarket,gameTimeMs,gameSeed,started,r1079Pack,r1116Mk,r1117Core,r1116Core}=S;const r1135Ok=S.r1135Ok||(()=>true);const r1138Sp=S.r1138Sp||(m=>String(m&&m.sport||''));const R1117={on:true};${src.slice(a,b)};return r1129Step;`)(stubs);
// unfrozen later games of 12/12 with current overseas chances
const later=[{k:'g|x1',d:'2026-12-12',p:.70},{k:'g|x2',d:'2026-12-12',p:.50}];
const S={groupMarkets:ms=>new Map(ms.map(m=>[m.k,[m]])),currentRoundMarket:()=>true,gameTimeMs:()=>Date.parse('2026-12-12T20:00:00+09:00'),gameSeed:m=>m.k.split('|')[1],started:()=>false,r1079Pack:()=>null,r1116Mk:ms=>ms,
r1117Core:(sp,mk)=>({p:mk[0].p}),r1116Core:(sp,mk)=>({p:mk[0].p})};
const step=mk(S);
const L=(k,t,p,pm,st)=>({lock:'x',gmTs:'g',date:'2026-12-12',time:t,home:k,away:'z',n:{p,pm,st,leg:{odds:1.5}}});
const st={markets:later.map(x=>({k:x.k,gmTs:'g',date:x.d,p:x.p})),r1117:{L:{}},r1116:{L:{}}};
// game A: both rules pick it -> ⭐ takes it, 🎯 must not
st.r1117.L['g|A']=L('A','01:00',.66,.6);st.r1116.L['g|A']=L('A','01:00',.66);
// game B: ⭐ pick but 경기력 against (pm .4) -> ⭐ skips, 🎯 can take it
st.r1117.L['g|B']=L('B','02:00',.64,.4);st.r1116.L['g|B']=L('B','02:00',.64);
// game C: already settled before choosing -> never chosen
st.r1117.L['g|C']=L('C','00:30',.8,.7,'hit');st.r1116.L['g|C']=L('C','00:30',.8,null,'hit');
// old game from 12/11 -> never chosen
st.r1117.L['g|D']={...L('D','23:00',.7,.6),date:'2026-12-11'};
step(st,Date.parse('2026-12-12T05:00:00+09:00'));
assert.strictEqual(st.r1117.L['g|A'].top,1);assert(!st.r1116.L['g|A'].top,'same game in both');
assert(!st.r1117.L['g|B'].top);assert.strictEqual(st.r1116.L['g|B'].top,1);
assert(!st.r1117.L['g|C'].top&&!st.r1116.L['g|C'].top);assert(!st.r1117.L['g|D'].top);
for(const L2 of [st.r1117.L,st.r1116.L])for(const r of Object.values(L2))assert.strictEqual(r.sd,1);
// cap: fill ⭐ to 3 a day, then a weak game is not chosen while 2 stronger later games remain
st.r1117.L['g|E']=L('E','03:00',.62,.6);st.r1116.L['g|E']=L('E','03:00',.62);step(st,Date.now());
assert.strictEqual(st.r1117.L['g|E'].top,1); // 2 slots left, only 1 later game (0.70) better
st.r1117.L['g|F']=L('F','03:30',.56,.6);st.r1116.L['g|F']=L('F','03:30',.56);step(st,Date.now());
assert(!st.r1117.L['g|F'].top,'1 slot left and a better later game'); assert.strictEqual(st.r1116.L['g|F'].top,1,'🎯 still has slots');
st.r1117.L['g|G']=L('G','04:00',.75,.6);step(st,Date.now());assert.strictEqual(st.r1117.L['g|G'].top,1);
st.r1117.L['g|H']=L('H','04:10',.9,.9);step(st,Date.now());assert(!st.r1117.L['g|H'].top,'cap 3 a day');
assert.strictEqual(Object.values(st.r1117.L).filter(r=>r.top).length,3);
// 🎯 waits for ⭐ to freeze the same game first
st.r1116.L['g|I']=L('I','21:00',.7);step(st,Date.parse('2026-12-12T20:00:00+09:00'));assert(!st.r1116.L['g|I'].sd,'waits for ⭐');
// both cards' publish only list chosen games
assert(src.includes("const PR=R.filter(r=>r.top&&r.n&&ko(r)>=PZ.s&&ko(r)<PZ.e);for(const r of PR){const x=r.n;"));
assert(src.includes("const PR=R.filter(r=>r.top&&r.n&&ko(r)>=PZ.s&&ko(r)<PZ.e);"));
console.log('r1129 ok');
