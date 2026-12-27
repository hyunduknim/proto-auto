// R1361 (형님 12/28 "코번트리 2플핸 낙첨아님?"): 잘못 채점된 기록을 실제 점수로 다시 채점
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const rec=(date,home,away,gmTs,ln,pk,st)=>({date,home,away,gmTs,n:{st,score:'핸디적용 x',leg:{k:gmTs+':1',marketFamily:'HANDICAP',line:ln,pick:pk}}});
c.S={markets:[],r1117:{L:{a:rec('2026-12-27','코번트리 시티','첼시','260153',2,'승','hit'),b:rec('2026-12-18','노르셸란','KuPS쿠오피오','260149',-1,'승','miss'),d:rec('2026-12-18','트벤테','카이라트 알마티','260149',-1,'승','miss')}},r1009:{x:{d:'2026-12-27',h:'코번트리 시티',a:'첼시',bt:.559,score:'0:0',both:false,st:'miss'}},
r732Combos:{tally:{hit:1,miss:0,void:0},tallyT:{x2:{hit:1,miss:0,void:0}},list:[{type:'x2',status:'hit',counted:true,countedT:true,legs:[{k:'260153:1',date:'2026-12-27',home:'코번트리 시티',away:'첼시',gmTs:'260153',marketFamily:'HANDICAP',line:2,pick:'승',status:'hit'}]}]}};
assert.ok(run('r1133Regrade(S)')>0);const L=c.S.r1117.L;assert.equal(L.a.n.st,'miss');assert.equal(L.a.n.score,'1:3');assert.equal(L.b.n.st,'hit');assert.equal(L.d.n.st,'miss');assert.equal(L.d.n.score,'1:0');
assert.equal(c.S.r1009.x.st,'hit');const b=c.S.r732Combos;assert.equal(b.list[0].legs[0].status,'miss');assert.equal(b.tally.hit,0);assert.equal(b.tallyT.x2.hit,0);assert.equal(run('r1133Regrade(S)'),0,'두 번 돌려도 그대로');console.log('r1361 ok');
