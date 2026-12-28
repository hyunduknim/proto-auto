const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run(`ST={markets:[],r676:{log:[{d:"2026-12-27",gmTs:"260153",home:"대구한국가스공사 페가수스",away:"서울삼성 썬더스",bet:{no:354,fam:"TOTAL",line:165.5,pick:"오버",odds:1.78},st:"hit",score:"79:86"},{d:"2026-12-27",gmTs:"260153",home:"가시와 레이솔",away:"감바 오사카",bet:{no:343,fam:"HANDICAP",line:-1,pick:"패",odds:1.77},st:"hit",score:"0:3"}]}};r1133Regrade(ST)`);
assert.equal(run('ST.r676.log[0].st'),'miss');assert.equal(run('ST.r676.log[0].score'),'75:63');
assert.equal(run('ST.r676.log[1].st'),'hit');assert.equal(run('ST.r676.log[1].score'),'1:3');
console.log('R1376 OK');
