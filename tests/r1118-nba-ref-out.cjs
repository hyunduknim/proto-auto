// R1118 (owner 12/11 "기록에서 빼기"): NBA 참고 (반반) picks are left out of every Claude record; KBL 참고 and NBA 메인 stay in
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
const SRC=fs.readFileSync('자동마킹.js','utf8');
vm.runInContext(SRC.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const S={r834K:{c:{'260146:1:승':1.4,'260146:2:패':1.8,'260146:3:언더':1.7,'260146:7:승':1.6},cg:{'260146:1:승':3,'260146:2:패':2,'260146:3:언더':2,'260146:7:승':2}},
 r662Res:{'260146:1:승':{st:'hit',sport:'농구',league:'NBA'},'260146:2:패':{st:'miss',sport:'농구',league:'NBA'},'260146:3:언더':{st:'miss',sport:'농구',league:'NBA'},'260146:7:승':{st:'miss',sport:'농구',league:'KBL'}},
 r662Posts:[{id:'2026-12-11-a-morning',title:'12/11 NBA',groups:[{name:'🎯 경기별 메인',picks:[{gmTs:'260146',no:1,pick:'승',odds:1.4}]},{name:'참고 (반반)',picks:[{gmTs:'260146',no:2,pick:'패',odds:1.8},{gmTs:'260146',no:3,pick:'언더',odds:1.7}]}]},
  {id:'2026-12-11-q-nba',title:'12/11 국내농구',groups:[{name:'참고 (반반)',picks:[{gmTs:'260146',no:7,pick:'승',odds:1.6}]}]}]};
c.S=S;
const A=run("r834All(S,'c')");assert.equal(A.n,2,'NBA 메인 1 + KBL 참고 1');assert.equal(A.hit,1);
const B=run("r900Break(S,'c')");assert.equal(B.all.n,2);
const O=run("r900AllObj(S,'c')");assert.equal(O.n,2);
const Z=run('r662Summary(S)');assert.equal(Z.sum.n,2);assert.equal(Z.sum.miss,1);
const nba=Z.posts.find(p=>p.id==='2026-12-11-a-morning');const ref=nba.groups[1].picks;assert.deepEqual(ref.map(x=>x.st),['out','out']);assert.equal(nba.groups[0].picks[0].st,'hit');
const kr=Z.posts.find(p=>p.id==='2026-12-11-q-nba');assert.equal(kr.groups[0].picks[0].st,'miss','국내농구 참고는 그대로');
assert.ok(!Z.sum.byG.some(g=>/참고/.test(g.name)&&g.n===3));
const R=run('r1026Bb(S)');assert.equal(R.nba.n,1);assert.equal(R.all.n,2);
assert.ok(SRC.includes("x.st==='out'?' · 기록 제외'"));assert.ok(SRC.includes('📊 클로드 농구 전체 픽 (NBA 참고 제외)'));
console.log('r1118 ok',JSON.stringify(A),JSON.stringify(Z.sum));
