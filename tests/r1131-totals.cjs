// R1131: big all-time box + full 적중·낙첨 list on both record cards; 배당패턴 tab removed from 배당흐름.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
// server history helper
const a=src.indexOf('function r1131Hist('),b=src.indexOf('function r1129Td(',a);assert(a>0&&b>a);
const H=new Function('const r1360Of=()=>null,r1360Sc=()=>null;'+src.slice(a,b)+';return {r1131Hist,r1131F0};')();
const L={x:{date:'2026-12-10',time:'20:00',home:'A',away:'B',n:{st:'hit',leg:{pick:'승',marketFamily:'MONEYLINE',odds:1.6}}},y:{date:'2026-12-11',time:'21:00',home:'C',away:'D',top:1,n:{st:'miss',leg:{pick:'패',marketFamily:'MONEYLINE',odds:1.8}}},z:{date:'2026-12-12',time:'22:00',home:'E',away:'F',n:{leg:{pick:'승',marketFamily:'MONEYLINE',odds:1.5}}}};
const hs=H.r1131Hist({L});assert.strictEqual(hs.length,2);assert.strictEqual(hs[0].d,'2026-12-11');assert.strictEqual(hs[0].top,1);
assert.strictEqual(H.r1131F0({L}),'2026-12-10');
assert(src.includes('if(u.pathname==="/api/r1131")'));
// client pieces
const c0=src.indexOf('/* R1131: big all-time box'),c1=src.indexOf('let r1116Shut=false;',c0);assert(c0>0&&c1>c0);
const C=new Function('$','r560N','e','fetch',src.slice(c0,c1)+';return {r1131Tot,r1131List,r1131Box,set:d=>{r1131D=d;},O:r1131O};')(()=>null,x=>x,x=>String(x),()=>Promise.resolve());
const tot=C.r1131Tot({n:10,hit:7,miss:3,void:1,odds:16},'⭐','2026-12-05','모든 ⭐');
assert(/⭕ 적중<\/small><b>7</.test(tot)&&/❌ 낙첨<\/small><b>3</.test(tot)&&/<b>70%</.test(tot)&&tot.includes('12/5(토)부터'));
assert(C.r1131Tot(null,'⭐',null,'x').includes('아직 끝난 경기가 없습니다'));
C.set({a:hs,b:[],at:Date.now()});const li=C.r1131List('a');
assert(li.includes('12/11(금)')&&li.includes('낙첨')&&li.includes('적중')&&li.includes('뽑은 경기'));
assert(C.r1131List('b').includes('아직 끝난 경기가 없습니다'));
assert(C.r1131Box('a',{sum:{n:2,void:0}}).includes('(2경기)'));
// both cards use the new parts
assert((src.match(/r1131Tot\(/g)||[]).length>=3&&src.includes("r1131Box('a',X)")&&src.includes("r1131Box('b',X)"));
// 배당패턴 tab removed
assert(!src.includes("['PAT','📉 배당패턴']"));
console.log('r1131 ok');
