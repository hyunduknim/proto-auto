// R1295 (형님 12/24 05:34 "등급은 예전처럼 70이상 가장추천 65~70추천 58~65 일반")
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
vm.runInContext("r792Set({gmTs:'260152'})",c);const g=p=>vm.runInContext('r771Grade('+p+')',c);
assert.equal(g(.70),'가장추천');assert.equal(g(.695),'가장추천');assert.equal(g(.68),'가장추천');assert.equal(g(.67),'추천');assert.equal(g(.65),'추천');assert.equal(g(.64),'일반');assert.equal(g(.62),'일반');assert.equal(g(.58),'일반');
assert.equal(vm.runInContext('R1294.on',c),false,'filled grades off');
const st={r1294:{cur:{a:{g:'가장추천'}},lock:{}}};c.st=st;vm.runInContext('r1294Fill(st)',c);assert.equal(JSON.stringify(st.r1294.cur),'{}');
vm.runInContext("R1295.on=false;r792Set({gmTs:'260152'})",c);assert.equal(g(.62),'추천');assert.equal(g(.67),'가장추천');
vm.runInContext("R1295.on=true;R1343.on=false;r792Set({gmTs:'260152'})",c);assert.equal(g(.69),'추천');
console.log('ok r1295');
