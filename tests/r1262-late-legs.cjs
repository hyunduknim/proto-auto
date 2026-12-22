// R1262: 회차가 바뀐 뒤에도 경기분석·배당분석 추천 기록이 채점된다
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto,fetch:()=>Promise.reject(new Error('offline'))});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const k=new Date(Date.now()+9*3600e3-10*3600e3).toISOString(),date=k.slice(0,10),time=k.slice(11,16);
const G={sport:'농구',league:'KBL',home:'부산KCC 이지스',away:'창원LG 세이커스',date,time};
c.G=G;run("st={gmTs:'260151',markets:[],settlementLedger:[{...G,gmTs:'260150',no:1,score:'86:90',hit:true}],settledCards:{rows:[]}}");
run("mk=(no,f,line,pick)=>({k:'260150:'+no,...G,gmTs:'260150',no,marketFamily:f,line,pick,odds:1.6});st.r1116={L:{a:{...G,gmTs:'260150',lock:'x',n:{leg:mk(2,'MONEYLINE',null,'패'),p:.6},o:{leg:mk(3,'TOTAL',170.5,'언더'),p:.5}}}};st.r1117={L:{a:{...G,gmTs:'260150',lock:'x',n:{leg:mk(4,'HANDICAP',4.5,'승'),p:.6}}}};");
(async()=>{await run('r993Settle(st)');run('r1116Step(st)');run('r1117Step(st)');assert.equal(run('st.r1116.L.a.n.st'),'hit');assert.equal(run('st.r1116.L.a.o.st'),'miss');assert.equal(run('st.r1117.L.a.n.st'),'hit');assert.equal(run('st.r1116.L.a.n.score'),'86:90');console.log('r1262 ok');})().catch(e=>{console.error(e);process.exit(1);});
