// R1373 (형님 12/28 08:13 "자동마킹 0개 맞음?"): 회차가 바뀌어도 같은 경기 분석 픽을 찾아 마킹
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const g=(f,line)=>({gmTs:'260154',date:'2026-12-28',time:'10:00',sport:'농구',league:'NBA',home:'덴버 너게츠',away:'인디애나 페이서스',marketFamily:f,line});
const go=pk=>{c.S={markets:[g('MONEYLINE',null),g('HANDICAP',-11.5),g('TOTAL',232.5)],r1049Perf:{'260153|덴버 너게츠|인디애나 페이서스':{d:'2026-12-28',rows:[],pk}}};c.M=c.S.markets[0];return JSON.parse(vm.runInContext('JSON.stringify(r1351Pk(S,M))',c)).c;};
assert.equal(go({f:'MONEYLINE',ln:null,l:'승'}).l,'승');assert.equal(go({f:'HANDICAP',ln:-9.5,l:'승'}).ln,-11.5);assert.equal(go({f:'TOTAL',ln:232.5,l:'언더'}).ln,232.5);assert.equal(go({f:'TOTAL',ln:226.5,l:'언더'}).ln,226.5,'3점 넘게 바뀌면 안 옮김');
c.S.r1049Perf={'260152|덴버 너게츠|인디애나 페이서스':{d:'2026-11-28',pk:{f:'MONEYLINE',l:'승'}}};assert.equal(JSON.parse(vm.runInContext('JSON.stringify(r1351Pk(S,M))',c)).c,null,'다른 날 경기는 안 씀');console.log('r1373 ok');
{const m={...g('TOTAL',232.5),marked:true,representativeSelected:true,finalPick:'언더',finalOdds:1.79,displayGrade:'일반',r771:{p:.5}};c.S={markets:[m],r1049Perf:{'260153|덴버 너게츠|인디애나 페이서스':{d:'2026-12-28',rows:[],pk:{f:'TOTAL',ln:232.5,l:'언더'}}}};vm.runInContext('started=()=>false;r825Cut(S);r830Cap(S,"x")',c);assert.ok(m.marked,'분석 픽은 확률로 안 지움');
c.S.r1049Perf['260153|덴버 너게츠|인디애나 페이서스'].pk.l='오버';vm.runInContext('r825Cut(S)',c);assert.ok(!m.marked,'분석 픽이 아니면 예전대로');console.log('r1373b ok');}
