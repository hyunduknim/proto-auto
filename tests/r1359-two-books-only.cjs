// R1359 (형님 12/27 "나머지 해외배당은 다 삭제"): 피나클·벳페어만
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
assert.equal(run('R507.bookmakers'),'pinnacle,betfair_ex_eu');
const bk=(k,h)=>({key:k,markets:[{key:'h2h',outcomes:[{name:'A',price:h},{name:'B',price:2}]}]}),ev=(...b)=>({home_team:'A',away_team:'B',bookmakers:b});
c.E1=ev(bk('unibet_se',1.5),bk('betfair_ex_eu',1.9));c.E2=ev(bk('unibet_se',1.5),bk('matchbook',1.6));c.E3=ev(bk('betfair_ex_eu',1.9),bk('pinnacle',1.85));
assert.equal(run('r507BookProbs(E1).src'),'betfair_ex_eu');assert.equal(run('r507BookProbs(E2)'),null);assert.equal(run('r507BookProbs(E3).src'),'pinnacle');
c.S={r507Overseas:{markets:{'1:1':{src:'median:5',kick:Date.now()+1e6},'1:2':{src:'pinnacle',kick:Date.now()+1e6},'1:3':{src:'median:4',kick:1}},books:{x:{ml:[['pinnacle',2,null,1.8],['betsson',2,null,1.8],['betfair_ex_eu',2,null,1.8]],tot:[['onexbet',2.5,1.9,1.9]],hc:[]}}}};
run('r507Attach(S)');assert.equal(run('S.r507Overseas.books.x.ml.map(r=>r[0]).join()'),'pinnacle,betfair_ex_eu');assert.equal(run('S.r507Overseas.books.x.tot.length'),0);assert.equal(run('Object.keys(S.r507Overseas.markets).join()'),'1:2,1:3','지난 경기 기록은 그대로');
console.log('r1359 ok');
