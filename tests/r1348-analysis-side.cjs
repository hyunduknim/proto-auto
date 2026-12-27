// R1348 (형님 12/27 "너무 적중확률 위주로 나가는 픽은 인제그만하자", "자동마킹도 바꾸기"): 자동마킹 일반승·핸디가 클로드 분석과 반대 팀이면 마킹하지 않고 같은 경기 다른 픽으로
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const T=Date.parse('2026-12-27T14:00:00+09:00'),OLD=Date.parse('2026-12-26T19:00:00+09:00');
const ok=(fam,pick,r1348,league='NBA',sport='농구')=>{c.q={x:{sport,league,marketFamily:fam,line:fam==='HANDICAP'?-4.5:null,date:'2026-12-27',r1348},pick,p:.70,pin:.7,kind:''};return vm.runInContext('r1125Ok(q)',c);};
assert.equal(ok('MONEYLINE','승',{s:'a',t:T}),false,'애틀랜타 승 vs Claude 샬럿 side → no mark (NBA too)');
assert.equal(ok('HANDICAP','승',{s:'a',t:T}),false,'핸디 of the other team → no mark');
assert.equal(ok('MONEYLINE','승',{s:'h',t:T}),true,'same side → mark');
assert.equal(ok('MONEYLINE','승',{s:null,t:T}),true,'no analysis side → old rules');
assert.equal(ok('TOTAL','언더',{s:'a',t:T}),true,'언오버 untouched');
assert.equal(ok('MONEYLINE','승',{s:'a',t:OLD}),true,'games before 12/27 10:30 stay');
vm.runInContext('R1348.on=false',c);assert.equal(ok('MONEYLINE','승',{s:'a',t:T}),true,'undo');
assert.ok(src.includes('/* R1348: a locked 일반승/핸디 that backs the other team'),'R843 release');
assert.ok(src.includes('/* R1348: Claude analysis side on each market, every sport */'),'tagging');
console.log('r1348 ok');
