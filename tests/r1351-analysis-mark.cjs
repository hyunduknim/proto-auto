// R1351·R1352 (형님 12/27 "확률따라가지말고 분석해서 마킹해줘", "다음회차부터 적중확률 없애고 동그라미표시도 삭제 경기력과 배당분석위주로 간다 피나클배당도 포함해서")
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
c.st={r1049Perf:{'1|A|B':{pk:{f:'HANDICAP',ln:-4.5,l:'승',p:.54}},'1|C|D':{pk:{f:'MONEYLINE',l:'승',p:.6},lu:{ch:true,pk:{f:'TOTAL',ln:160.5,l:'언더',p:.55}}}}};
c.gameTimeMs=m=>m.t;
const pk=(h,a,t)=>{c.m={gmTs:'1',home:h,away:a,t};return vm.runInContext('r1351Pk(st,m)',c);};
const T=Date.parse('2026-12-28T14:00:00+09:00'),OLD=Date.parse('2026-12-27T19:00:00+09:00');
assert.equal(pk('A','B',T).c.ln,-4.5);assert.equal(pk('C','D',T).c.f,'TOTAL','changed lineup check wins');assert.equal(pk('X','Y',T).c,null,'no analysis → no mark');c.st0=c.st;c.st={r1049Perf:{}};assert.equal(pk('A','B',T),null,'no perf at all → old method');c.st=c.st0;assert.equal(pk('A','B',OLD),null,'old games unchanged');
c.z=pk('A','B',T).c;assert.equal(vm.runInContext("r1351Is(z,'HANDICAP','승',-4.5)",c),true);assert.equal(vm.runInContext("r1351Is(z,'MONEYLINE','승',null)",c),false);
assert.ok(src.includes('/* R1351: the mark is Claude\x27s analysis pick */'),'selection override');assert.ok(src.includes('/* R1351: a locked pick that is not Claude'),'lock release');
assert.ok(src.includes("if(typeof r1352On==='function'&&r1352On())return '';"),'card % and dots hidden');
assert.equal(src.split("function r1352On(){").length-1,2,'server and page');
vm.runInContext('R1351.on=false',c);assert.equal(pk('A','B',T),null,'undo');
console.log('r1351 ok');
// R1356 (형님 "전부 보이게 하기"): every marked pick shows once the numbers are off, weak ones say ⚠ 약한 픽
assert.ok(src.includes("if(r1356On())return true;"),'list shows all marks');assert.ok(!src.includes('<em class="r648 bad">⚠ 약한 픽'),'R1381: no weak label');
{const m=src.match(/const R1356=\{on:true\};function r1356On\(\)\{[^}]*\}/);assert.ok(m);const f=new Function('r1352On',m[0]+';return {R1356,r1356On};');let g=f(()=>true);assert.equal(g.r1356On(),true);g.R1356.on=false;assert.equal(g.r1356On(),false,'undo');assert.equal(f(()=>false).r1356On(),false,'before 12/28 08:00');}
console.log('r1356 ok');
assert.ok(src.includes("R1356b: a marked pick under 54.5%"),"no 마킹 안 함 on marks");console.log("r1356b ok");
