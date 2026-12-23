// R1178: 🔥 배당 급변 picks are recorded once (first odds) and graded when the game ends
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('const R1284={on:true}'),b=s.indexOf('/* R1000 (owner 11/24 12:57');const blk=s.slice(a,b);
let steam=[{gmTs:'260150',no:7,date:'2026-12-16',time:'19:00',sport:'축구',league:'EPL',home:'A',away:'B',fam:'MONEYLINE',line:null,label:'승',odds:1.9,pin:.58,edge:.05,move:.02}];
const mk={gmTs:'260150',no:7,marketFamily:'MONEYLINE'};let res=null;
const f=new Function('r1000Pub','r554Leg','r554Opt','r554LegStatus',blk.replace('const R1178','var R1178')+';return {r1178Step,r1178Pub,R1178};');
const F=f(()=>({steam}),o=>({gmTs:o.m.gmTs,no:o.m.no,pick:o.pick}),(m,pick,odds)=>({m,pick,odds}),()=>res);
const st={markets:[mk]};F.r1178Step(st,Date.parse('2026-12-16T05:00:00Z'));
assert.equal(Object.keys(st.r1178.L).length,1);
steam=[{...steam[0],odds:1.7}];F.r1178Step(st,Date.parse('2026-12-16T05:20:00Z'));assert.equal(Object.values(st.r1178.L)[0].o,1.9);
res={status:'hit',score:'2:0'};F.r1178Step(st,Date.parse('2026-12-16T05:40:00Z'));
const P=F.r1178Pub(st);assert.equal(P.tot.n,1);assert.equal(P.tot.hit,1);assert.equal(P.recent[0].sc,'2:0');assert.equal(P.sp['축구'].hit,1);
// R1284: the same game under the next round number is not recorded again (either side)
steam=[{...steam[0],gmTs:'260151',label:'패'}];F.r1178Step({...st,markets:[{...mk,gmTs:'260151'}]},Date.parse('2026-12-16T06:00:00Z'));assert.equal(Object.keys(st.r1178.L).length,1);
st.r1178.L.x={...Object.values(st.r1178.L)[0],l:'패',st:'miss',first:'2026-12-16T09:00:00Z',leg:{gmTs:'260151'}};assert.equal(F.r1178Pub(st).tot.n,1,'saved copy not counted');
console.log('r1178 ok');
