// R1063: recent form against a side → 10%p lower in the pick chooser; R1063b source log
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true');c.NOW=Date.parse('2026-12-03T17:00:00+09:00');run('Date.now=()=>NOW');
const g={gmTs:'260143',sport:'농구',league:'NBA',date:'2026-12-03',time:'20:00',home:'A',away:'B',round:143};
const mk=()=>[{...g,no:1,marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:1.5},{label:'패',odds:2.5}]},{...g,no:3,marketFamily:'TOTAL',line:220.5,choices:[{label:'언더',odds:1.75},{label:'오버',odds:1.75}]}];
run("r760Cands=()=>[{gmTs:'260143',no:1,pick:'승',p:.64},{gmTs:'260143',no:3,pick:'언더',p:.60}]");
const pick=()=>{c.ST={gmTs:'260143',round:143,markets:mk()};run('r771Pick(ST,NOW)');const m=c.ST.markets.find(x=>x.marked&&x.representativeSelected);return m&&m.marketFamily;};
run('r555Form=()=>({flag:"neutral"})');assert.equal(pick(),'MONEYLINE','흐름 중립이면 일반승 .64');
run('r555Form=(st,m)=>({flag:m.finalPick==="승"?"against":"neutral"})');assert.equal(pick(),'TOTAL','흐름 반대면 일반승 .54 → 언더 .60');
// log
const m={gmTs:'260143',no:1,sport:'농구',league:'NBA',date:'2026-12-03',time:'16:00',home:'A',away:'B',marketFamily:'MONEYLINE',marked:true,representativeSelected:true,finalPick:'승',odds:1.5,r771:{p:.64,pin:.64},r778:{pred:{h:.6,d:0,a:.4}}};
c.S2={markets:[m],r644:{},r986dk:{}};run('r1063Log(S2,NOW)');const L=c.S2.r1063Log;const e=L['260143:1:승'];assert.ok(e&&e.pin===.64&&e.af===.6);m.resultFinal=true;m.hit=true;run('r1063Log(S2,NOW)');assert.equal(e.hit,true);
const s=run('r1063Sum(S2)');assert.equal(s.b.all.n,1);assert.equal(s.b.agree.n,1);
console.log('r1063 ok');
