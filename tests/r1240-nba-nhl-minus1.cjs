const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const r=x=>Math.round(run(x)*100);
assert.equal(r('R1205.minP'),57);assert.equal(run('R1205.hP'),.555)/* R1476 */;assert.equal(r('R1205.ouP'),57);assert.equal(r('R1180.minP'),64);assert.equal(r('R841.minP'),58);
assert.ok(src.includes('확률 60%가 넘으면')&&src.includes('57% 이상, 핸디는 56% 이상'));console.log('r1240 ok');
