// R1269 NBA: 경기 수는 그대로, 약한 픽만 같은 경기의 다른 픽으로
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const k=new Date(Date.now()+9*3600e3+4*3600e3).toISOString(),b={gmTs:'260151',date:k.slice(0,10),time:k.slice(11,16),sport:'농구',league:'NBA',home:'가',away:'나'};
const mk=(h,o)=>[{...b,no:1,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.5},{label:'패',odds:2.1}],r507Overseas:{probs:{승:h,패:1-h}}},{...b,no:2,marketFamily:'TOTAL',line:225.5,choices:[{label:'언더',odds:1.75},{label:'오버',odds:1.75}],r507Overseas:{probs:{언더:o,오버:1-o}}}];
const pick=(h,o)=>{c.ms=mk(h,o);c.st={markets:c.ms,settlementLedger:[]};const r=run('R1269C=null;r1205Pick(st,ms)');return r&&[r.pick,r.p];};
assert.deepEqual(pick(.59,.575),['언더',.575],'weak home gives way');assert.deepEqual(pick(.59,.53),['승',.59],'no other option → pick stays, chance unchanged');assert.deepEqual(pick(.63,.575),['승',.63],'60%+ home stays');
const off=(h,o)=>{run('R1269.on=false');const r=pick(h,o);run('R1269.on=true');return r;};for(const h of [.4,.5,.55,.57,.6,.7])for(const o of [.5,.56,.58])assert.equal(!pick(h,o),!off(h,o),'game count unchanged '+h+' '+o);
assert.ok(run("r1084K({p:.57,odds:1.5,rk:-.04,x:{sport:'농구',marketFamily:'MONEYLINE'}})<r1084K({p:.56,odds:1.75,rk:0,x:{sport:'농구',marketFamily:'TOTAL'}})"));console.log('r1269 ok');
