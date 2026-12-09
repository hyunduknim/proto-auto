// R1087: 배당패턴 from the site's own archive (no Zentoto)
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
const SRC=fs.readFileSync('자동마킹.js','utf8');
vm.runInContext(SRC.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true;started=()=>false;r734Step=()=>{}');
c.ST={r734:{at:new Date().toISOString(),g:{
 a:{d:'2026-11-01',s:'농구',h:'A',a:'B',sc:'80:70',mk:[['M',null,{승:1.5,패:2.4},'승',null]]},
 b:{d:'2026-11-02',s:'농구',h:'C',a:'D',sc:'70:80',mk:[['M',null,{승:1.55,패:2.35},'패',null]]},
 c:{d:'2026-11-03',s:'농구',h:'E',a:'F',sc:'90:70',mk:[['M',null,{승:1.8,패:1.9},'승',null]]},
 d:{d:'2026-11-04',s:'배구',h:'G',a:'H',sc:'3:0',mk:[['M',null,{승:1.5,패:2.4},'승',null]]}}},
 markets:[{gmTs:'260146',no:5,sport:'농구',marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:1.5},{label:'패',odds:2.4}]}]};
const R=run('r1087Pub(ST)');const P=R.m['260146:5'];
assert.equal(P[0],1,'똑같은 배당 1');assert.equal(P[1]['승'],1);assert.equal(P[2],1,'비슷한 배당 1 (±0.08)');assert.equal(P[3]['패'],1);assert.equal(P[4].length,2,'다른 종목·먼 배당 제외');
assert.ok(SRC.includes('r1087:r1087Pub(state),'));assert.ok(SRC.includes("['PAT','📉 배당패턴']"));
const blk=SRC.slice(SRC.indexOf('function r1087Line('),SRC.indexOf('function r983FlowRender(){'));assert.ok(!blk.includes('`')&&!blk.includes('zentoto'));
console.log('r1087 ok');
