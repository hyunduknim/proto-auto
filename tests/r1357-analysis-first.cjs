// R1357 (형님 12/27 "너무 적중확률 위주는 인제 안가는걸로 철저히 분석력 과 배당위주로"): 12/28 08:00부터 확률 숫자 없이, 추천·조합은 흐름·결장·배당으로
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=src.indexOf('const R1357={on:true}'),j=src.indexOf('function r1279Html(m,F){',i),B=src.slice(i,j);assert.ok(i>0&&!B.includes('`')&&!B.includes('${')&&!B.includes('\\'));
const mk=on=>new Function('r1352On','state','r1303Perf',B+';return {r1357Ok,r1357T};')(()=>on,{r1049:{}},(P,m)=>m.v);
const A=mk(true),O=mk(false),T='③ SK가 6점쯤 이길 것으로 봅니다. SK가 5점 이상 이길 확률은 54%입니다.\n배당 전문가 시각: SK -4.5가 1.73배입니다. 100번 중 58번 맞으면 손해가 없습니다. 그래도 SK -4.5를 고릅니다.';
assert.equal(O.r1357T(T),T,'08:00 전에는 그대로');const z=A.r1357T(T);assert.ok(!/54%|100번/.test(z)&&/6점쯤 이길/.test(z)&&/1\.73배/.test(z)&&/그래도 SK/.test(z),z);
assert.equal(A.r1357T('SK 최근 10경기 3점슛 38%'),'SK 최근 10경기 3점슛 38%','경기 기록 %는 그대로');
const v=g=>({pk:{f:'TOTAL',l:'언더',ln:3.5,p:.52},rows:[['🛡 픽 점검',g]]}),F={f:'TOTAL',l:'언더',ln:3.5,lab:'언더 3.5'};
assert.equal(A.r1357Ok({v:v('흐름 ✓ · 결장 ✓ · 배당 ⚠')},F,null,0),true);assert.equal(A.r1357Ok({v:v('흐름 ⚠ · 결장 ✓')},F,null,0),false);assert.equal(A.r1357Ok({v:v('흐름 ✓ · 결장 ✓')},F,{have:1},0),false,'배당이 짜면 빠짐');assert.equal(A.r1357Ok({v:v('흐름 ✓ · 결장 ✓')},{...F,l:'오버'},null,0),false);
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run(`R1458.on=false;R1355.from=0;R1357C.from=0;D=new Date(Date.now()+9*3600e3+86400e3).toISOString().slice(0,10);TT=h=>Date.parse(D+'T00:00:00+09:00')+h*3600e3;
mk=(no,h,o)=>({gmTs:'260154',sourceRound:154,no,date:D,time:h,sport:'농구',league:'KBL',home:'H'+no,away:'A'+no,marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:o},{label:'패',odds:2.4}]});
P={};pf=(no,p,g)=>P['260154|H'+no+'|A'+no]={d:D,pk:{f:'MONEYLINE',l:'승',ln:null,p},rows:[['🛡 픽 점검',g]]};
pf(1,.70,'흐름 ⚠ · 결장 ✓ · 배당 ✓');pf(2,.58,'흐름 ✓ · 결장 ✓ · 배당 ✓');pf(3,.56,'흐름 ✓ · 결장 ✓ · 배당 ⚠');pf(4,.50,'흐름 ✓ · 결장 ✓ · 배당 ✓');
ST=createState();ST.round=154;ST.gmTs='260154';ST.markets=[mk(1,'14:00',1.5),mk(2,'14:30',1.7),mk(3,'16:00',1.7),mk(4,'16:30',1.9)];ST.r1049Perf=P;ST.r732Combos={list:[],tally:{hit:0,miss:0,void:0},slots:{},r995:1,r995b:1,r746:true,r963:2,r965:1,r1314:1};B=r732Step(ST,TT(12));`);
assert.equal(run('B.r1314Err'),undefined);assert.deepEqual(JSON.parse(run('JSON.stringify(B.list.map(x=>x.legs.map(l=>l.no)))')),[[2,3]],'확률 70%라도 흐름 경고면 빠지고, 분석이 깨끗한 둘로');
console.log('r1357 ok');
