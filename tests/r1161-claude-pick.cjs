// R1161: from 12/16 10:00 KST the per-game ⭐/🎯 picks follow Claude's own analysis pick
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('const R1161='),b=s.indexOf('function r1116Step(');assert.ok(a>0&&b>a);
const blk=s.slice(a,b);assert.ok(!blk.includes('`')&&!blk.includes('\\'));
assert.equal(s.split('const R1161=').length,3,'server and page copies');
const f=new Function(blk.replace(/^const R1161=/,'var R1161=')+';return {R1161,r1161Src,r1161Apply};')();
assert.equal(new Date(f.R1161.from).toISOString(),'2026-12-16T01:00:00.000Z');
const posts=[{id:'2026-12-16-a-morning',by:'',groups:[{name:'🎯 경기별 메인',picks:[{gmTs:'260150',no:11,pick:'언더',p:.57}]},{name:'참고 (반반)',picks:[{gmTs:'260150',no:10,pick:'승',p:.6}]}]},{id:'x',by:'gemini',groups:[{name:'⭐ 추천',picks:[{gmTs:'260150',no:10,pick:'패'}]}]}];
const perf={'260149|A|B':{d:'2026-12-16',pk:{f:'MONEYLINE',l:'승',p:.64,s:'강'}}};
const g={gmTs:'260150',home:'A',away:'B',date:'2026-12-16',nos:[10,11,12]};
const mk=[{f:'MONEYLINE',ln:null,ch:[{l:'승',o:1.5},{l:'패',o:2.4}],no:10},{f:'TOTAL',ln:220.5,ch:[{l:'언더',o:1.8},{l:'오버',o:1.8}],no:11}];
const no=i=>mk[i].no;
const B=f.r1161Apply(mk,f.r1161Src(posts,{},g,'b'),no);assert.equal(B.xi,1);assert.equal(B.l,'언더');assert.equal(B.p,.57);assert.equal(B.cl,'post');assert.equal(B.g,'y');
const A=f.r1161Apply(mk,f.r1161Src(posts,perf,g,'a'),no);assert.equal(A.xi,0);assert.equal(A.l,'승');assert.equal(A.p,.64);assert.equal(A.cl,'perf');assert.equal(A.g,'g','relisted round found by teams+date');
assert.equal(f.r1161Src([],{},g,'b'),null);assert.equal(f.r1161Src(posts,perf,g,'b').src,'perf','R1308: one game one pick');
const B2=f.r1161Apply(mk,f.r1161Src([],perf,g,'b'),no);assert.equal(B2.cl,'perf','배당분석 falls back to the 경기력 분석 pick');
assert.equal(f.r1161Apply(mk,{f:'HANDICAP',ln:-4.5,l:'승'},no),null,'line not on offer -> no pick');
console.log('r1161 ok');
