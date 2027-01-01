// R1263 (owner 12/22 11:42): 한국·일본 축구 자동마킹은 62% 이상만 · R1265: perf.sh 외국인 선수 확인
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const ok=(league,f,pick,p,line=null,sport='축구')=>{c.q={x:{sport,league,marketFamily:f,line,date:'2026-12-23'},pick,p,pin:p,kind:''};return vm.runInContext('r1125Ok(q)',c);};
for(const lg of ['J1리그','J2리그','K리그1','K승강PO','일리그컵','일본FA컵'])assert.equal(ok(lg,'HANDICAP','패',.61,-1),false,lg);
assert.equal(ok('J1리그','HANDICAP','패',.62,-1),true);assert.equal(ok('J1리그','TOTAL','오버',.61,2.5),false);assert.equal(ok('J1리그','TOTAL','오버',.63,2.5),true);
assert.equal(ok('세리에A','HANDICAP','패',.58,-1),true,'other leagues keep 57%');assert.equal(ok('KOVO남','HANDICAP','패',.58,1.5,'배구'),true);
const pf=fs.readFileSync(__dirname+'/../tools/claude-picks/perf.sh','utf8');assert.ok(pf.includes('외국인 선수')&&pf.includes('아시아쿼터'));assert.ok(!pf.split("node -e '")[1].split("' \"$P\"")[0].includes("'"));console.log('r1263 ok');
