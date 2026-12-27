// R1371 (형님 12/28 "1.6배당이면 과거에 몇번 틀리고 몇번 적중"): 💰 배당 성적
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
c.S={r734:{g:{a:{d:'2026-12-01',s:'농구',l:'NBA',mk:[['H',-5.5,{승:1.8,패:1.76},'패'],['T',220.5,{언더:1.6,오버:1.96},'언더']]},b:{d:'2026-12-02',s:'축구',l:'EPL',mk:[['M',null,{승:1.6,무:3.5,패:4.5},'무'],['H',1,{승:1.6,무:3.4,패:4},'승']]},c:{d:'2026-12-03',s:'농구',l:'WKBL',mk:[['M',null,{승:1.6,패:2.1},'승']]}}}};
const D=JSON.parse(vm.runInContext('JSON.stringify(r1371Data(S))',c)),f=(s,k,o)=>(D.r.find(x=>x[0]===s&&x[1]===k&&x[2]===o)||[]).slice(3);
assert.deepEqual(f('NBA','HM',1.8),[1,0]);assert.deepEqual(f('NBA','HP',1.76),[1,1]);assert.deepEqual(f('NBA','U',1.6),[1,1]);assert.deepEqual(f('축구','MH',1.6),[1,0]);assert.deepEqual(f('축구','HP',1.6),[1,1]);assert.deepEqual(f('축구','D',3.5),[1,1]);assert.deepEqual(f('WKBL','MH',1.6),[1,1]);assert.equal(D.n,3);assert.ok(src.includes('id="tabOdr"'));console.log('r1371 ok');
