// R1367 (형님 12/28 "하키도 쫌 잘해봐"): 하키 추천은 배당 6 : 경기력 4 로 순서를 정함
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
c.T=Date.parse('2026-12-27T20:00:00Z');c.S={r1049Perf:{'000000|시카고|필라델피아':{d:'2026-12-28',t:'2026-12-27T20:00:00Z',rows:[['🥅 득실','시카고 경기당 2.50득점 3.83실점 · 필라델피아 2.77득점 3.15실점']]}}};
run("G={ev:{home_team:'Chicago Blackhawks',away_team:'Philadelphia Flyers'},t:T}".replace('G=','var G='));
let e=run('r1367Ex(S,G)');console.log('시카고-필라델피아 예상',e.map(x=>x.toFixed(2)));assert.ok(e[0]>2&&e[0]<3.1&&e[1]>2.8&&e[1]<3.7);
const P=o=>{c.O=o;return run('r1367P(S,G,O)');};
const u75=P({fam:'TOTAL',pick:'언더',line:7.5,p:.70}),u7=P({fam:'TOTAL',pick:'언더',line:7,p:.70});assert.ok(u75>u7);
const a=P({fam:'HANDICAP',pick:'원정 +1.5',side:'a',line:1.5,p:.7}),h=P({fam:'HANDICAP',pick:'홈 +1.5',side:'h',line:1.5,p:.7});assert.ok(a>h);
c.S.r1049Perf['000000|시카고|필라델피아'].ex=[4.5,4.2];assert.ok(P({fam:'TOTAL',pick:'언더',line:7.5,p:.70})<u75);
c.S={};assert.equal(P({fam:'TOTAL',pick:'언더',line:7.5,p:.70}),.70,'분석이 없으면 배당만');
console.log('r1367 ok');
