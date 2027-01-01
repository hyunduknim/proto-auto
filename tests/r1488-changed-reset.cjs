// R1488 (owner 1/1 07:51): 바뀐 추천 결과도 1/1부터
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run("Date.now=()=>Date.parse('2027-01-01T08:00:00+09:00');var leg=(g,d,o)=>({leg:{gmTs:g,no:747,date:d,time:'11:00',marketFamily:'TOTAL',line:213.5,pick:'언더',odds:1.75},st:o});var S={r1201:{L:{a:{date:'2026-12-31',time:'12:00',gmTs:'260155',home:'가',away:'나',nw:leg('260155','2026-12-31','miss'),old:leg('260155','2026-12-31','hit')},b:{date:'2027-01-01',time:'11:00',gmTs:'270001',home:'다',away:'라',nw:leg('270001','2027-01-01','hit'),old:leg('270001','2027-01-01','miss')}}}}");
let r=JSON.parse(run('JSON.stringify(r1201Pub(S))'));assert.equal(r.list.length,1);assert.equal(r.list[0].h,'다');assert.deepEqual([r.tot.n,r.tot.nw,r.tot.old],[1,1,0]);
run('R1488.on=false');assert.equal(JSON.parse(run('JSON.stringify(r1201Pub(S))')).tot.n,2);console.log('ok r1488');
