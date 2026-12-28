// R1377 (형님 12/28 "하키 축구는 연장 미포함")
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const J=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
assert.deepEqual(J("r1377Reg({status:{period:4,type:{detail:'Final/OT'}}},{score:'3'},{score:'2'})"),[2,2,1]);assert.deepEqual(J("r1377Reg({status:{period:3,type:{detail:'Final'}}},{score:'3'},{score:'1'})"),[3,1,0]);
assert.equal(J("r841Grade({fam:'TOTAL',pick:'오버',line:4.5},2,2)"),'miss');assert.equal(J("r841Grade({fam:'MONEYLINE',side:'h'},2,2)"),'miss');
const P=(pick,line,p)=>J("r1377P({fam:'TOTAL',pick:'"+pick+"',line:"+line+",p:"+p+"})");console.log('오버4.5',P('오버',4.5,.703),'오버5',P('오버',5,.709),'오버5.5',P('오버',5.5,.65),'언더6.5',P('언더',6.5,.6),'언더7',P('언더',7,.704),'언더7.5',P('언더',7.5,.709));
assert.ok(P('오버',4.5,.703)<.65&&P('오버',5,.709)<.69&&P('오버',5.5,.65)===.65&&P('언더',6.5,.6)>.66&&P('언더',7,.704)>.704&&Math.abs(P('언더',7.5,.709)-.709)<1e-9);
c.S={r841Posts:[{picks:[{hk:'몬트리올',ak:'댈러스',t:1798416600000,fam:'TOTAL',pick:'오버',line:4.5,st:'hit',score:'3:2'}]}]};assert.equal(J('r1377Fix(S)'),1);assert.equal(c.S.r841Posts[0].picks[0].st,'miss');assert.equal(J('r1377Fix(S)'),0);console.log('r1377 ok');
