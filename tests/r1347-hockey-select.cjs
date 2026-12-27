// R1347: 하키 엄선 = 같은 종류 픽의 기록이 좋은 것만 (픽을 더하거나 빼지 않음)
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const day=new Date(Date.now()+9*3600e3).toISOString().slice(0,10),u=(st)=>({fam:'TOTAL',pick:'언더',line:7.5,odds:1.35,p:.7,st}),m=st=>({fam:'MONEYLINE',side:'h',pick:'홈승',line:null,odds:1.4,p:.7,st}),h=st=>({fam:'HANDICAP',side:'a',pick:'원정 +1.5',line:1.5,odds:1.4,p:.7,st});
const P=[{day,picks:[u(null),m(null),h(null)]},{day:'2026-12-01',picks:[...Array(9).fill(u('hit')),u('miss'),...Array(6).fill(m('hit')),...Array(4).fill(m('miss')),...Array(4).fill(h('hit')),u('void')]}];
c.st={r841Posts:P};const S=vm.runInContext('r841Summary(st)',c);
assert.deepEqual({...S.kd['언더 7.5']},{n:10,hit:9,top:1});assert.equal(S.kd['홈 일반승'].top,0);assert.equal(S.kd['원정 +1.5'].top,0,'5개 미만은 아직');assert.equal(S.posts[0].picks.length,3);assert.equal(S.posts[0].picks[0].kd,'언더 7.5');assert.equal(P[1].picks[0].kd,undefined,'저장된 기록은 그대로');console.log('r1347 ok');
