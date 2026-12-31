// R1476 (형님 1/1 00:30 "55이하이면 빼도록 해줘"): 오늘의 BEST에는 56%부터
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run("var NOW=Date.parse('2027-01-01T01:00:00+09:00');currentRoundMarket=()=>true;r1293Off=()=>false;groupMarkets=L=>new Map(L.map(m=>[m.home,[m]]));gameTimeMs=()=>NOW+7200e3;r554Leg=x=>x;r554Opt=()=>({});r1465Fin=(s,ms)=>({m:ms[0],pick:'승',o:1.6,p:ms[0].p});var S={markets:[.49,.55,.5549,.555,.64].map((p,i)=>({home:'H'+i,away:'A',league:'NBA',sport:'농구',marketFamily:'MONEYLINE',p}))}");
assert.equal(run("r1465Cand(S,NOW).map(x=>x.h).join()"),'H4,H3');run('R1476.on=false');assert.equal(run("r1465Cand(S,NOW).length"),5);assert.equal(run('R1205.hP'),.555);console.log('ok r1476');
