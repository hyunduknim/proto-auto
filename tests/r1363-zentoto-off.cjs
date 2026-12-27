// R1363 (형님 12/28 01:19 "진행"): 154회차가 열리고 8:30이 지나면 젠토토를 전혀 안 읽음 · R1364: 새해 1회차로 넘어가기
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
let hit=[];const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto,fetch:async u=>{hit.push(String(u));throw Error('net');}});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const T=s=>Date.parse(s+'+09:00');c.T=T;
assert.equal(run("r1363Off({gmTs:'260154'},T('2026-12-28T08:29:00'))"),false);assert.equal(run("r1363Off({gmTs:'260153'},T('2026-12-28T09:00:00'))"),false,'회차가 안 열렸으면 그대로');assert.equal(run("r1363Off({gmTs:'260154'},T('2026-12-28T08:31:00'))"),true);assert.equal(run("r1363Off({gmTs:'270001'},T('2027-01-01T09:00:00'))"),true);
const ny=(a,b,t)=>run(`r1364NewYear('${a}','${b}',T('${t}'))`);
assert.equal(ny('260155','270001','2027-01-01T08:05:00'),true);assert.equal(ny('260155','270001','2026-12-31T20:00:00'),true);assert.equal(ny('260155','270001','2026-12-20T08:00:00'),false);assert.equal(ny('260155','270002','2027-01-01T08:05:00'),false);assert.equal(ny('270001','280001','2027-01-02T08:00:00'),false);
(async()=>{run("R1363.from=0;MEM.state={gmTs:'260154',markets:[]};S={gmTs:'260154',round:154,markets:[],r485LiveQuotes:{a:1}}");
await run("r410RefreshZenPregame(S,{},{priorityRollover:true})");await run("r485RefreshLiveQuotes(S,{},{force:true})");await run("r381RefreshCloudflareZentoto(S,{},true)");await assert.rejects(run("r483PublicFetch('https://v1.zentoto.com/proto/game','html')"),/OFF_R1363/);
assert.equal(hit.filter(u=>u.includes('zentoto')).length,0);assert.equal(run("Object.keys(S.r485LiveQuotes).length"),0);console.log('r1363 ok');})();
