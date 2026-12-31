// R1370 (형님 12/28 "5번까지 추가"): 마감 배당 · 만 원 성적 · 바뀐 픽 줄 · 확정 표시 · 안 맞는 종류
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const T=Date.now()+2*3600e3,k=new Date(T+9*3600e3).toISOString(),d=k.slice(0,10),t=k.slice(11,16);
const mk=(f,line,no)=>({gmTs:'260154',no,date:d,time:t,sport:'농구',league:'NBA',home:'가',away:'나',marketFamily:f,line,choices:[]});
c.S={round:154,gmTs:'260154',currentGmTs:'260154',markets:[{...mk('TOTAL',220.5,1),r507Overseas:{probs:{언더:.51,오버:.49}}},{...mk('HANDICAP',2.5,2),r507Overseas:{probs:{승:.55,패:.45}}}],r1049Perf:{'260154|가|나':{d,rows:[],pk:{f:'TOTAL',ln:220.5,l:'언더'}}},r1116:{L:{}}};run('currentRoundMarket=()=>true');
assert.equal(run('r1370Step(S)'),1);c.S.markets[0].r507Overseas.probs['언더']=.54;run('r1370Step(S)');let z=Object.values(c.S.r1370.z)[0];assert.equal(z.p0,.51);assert.equal(z.p1,.54);assert.ok(!z.ch);
c.S.r1049Perf['260154|가|나'].lu={ch:true,at:'01:00',why:'주전이 빠져서 바꿨습니다',pk:{f:'HANDICAP',ln:2.5,l:'승'}};run('r1370Step(S)');z=Object.values(c.S.r1370.z)[0];assert.equal(z.ch.od.f,'TOTAL');assert.equal(z.p0,.55);
delete c.S.r1049Perf['260154|가|나'].lu;run('r1370Step(S)');assert.ok(!Object.values(c.S.r1370.z)[0].ch,'처음 픽으로 돌아오면 바뀜 표시 없음');
const L={};for(let i=0;i<10;i++)L['a'+i]={date:'2026-12-20',time:'10:0'+i%10,sport:'농구',league:'NBA',n:{st:i<3?'hit':'miss',leg:{marketFamily:'HANDICAP',line:-7.5,pick:'승',odds:1.8}},cv:[.5,i<5?.53:.48]};c.B={L};
run('R1488.on=false');const X=JSON.parse(run('JSON.stringify(r1370Pub(S,B))'));console.log(JSON.stringify(X).slice(0,300));assert.deepEqual(X.mo.NBA,[10,3,5.4]);assert.deepEqual(X.wk['NBA 마핸'],[10,3]);assert.deepEqual(X.cv.u,[5,5,3]);assert.deepEqual(X.cv.d,[5,5,0]);
console.log('r1370 ok');
