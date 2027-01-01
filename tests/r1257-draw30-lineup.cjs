// R1257 (owner 12/22 07:41): 무승부는 30% 이상만 추천픽 · R1258 (07:42): 최종 픽 칸에 선발 확인 결과
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const k=new Date(Date.now()+9*3600e3+4*3600e3).toISOString(),date=k.slice(0,10),time=k.slice(11,16);
const mk=(no,h,a,d)=>({m:{gmTs:'260151',no,date,time,sport:'축구',league:'세리에A',home:h,away:a,marketFamily:'MONEYLINE',choices:[{label:'승',odds:2.4},{label:'무',odds:3.1},{label:'패',odds:2.6}]},pin:['pinnacle',2.7,d,2.9]});
const A=mk(1,'가팀','나팀',3.0),B=mk(2,'다팀','라팀',3.6);c.st={gmTs:'260151',markets:[A.m,B.m],r507Overseas:{books:{}}};c.A=A;c.B=B;run('st.r507Overseas.books[gameSeed(A.m)]={ml:[A.pin]};st.r507Overseas.books[gameSeed(B.m)]={ml:[B.pin]};');
const L=run('r771Draws(st)');assert.equal(L.length,1);assert.equal(L[0].no,1);assert.ok(L[0].p>=.3);
run('r1257Step(st,Date.now())');const key=run("r662Key('260151',1,'무')");assert.deepEqual(Object.keys(c.st.r1257),[key]);
c.st.r662Res={[key]:{st:'hit'}};const P=run('r1257Pub(st)');assert.equal(P.n,1);assert.equal(P.hit,1);assert.equal(P.ret,3.1);
A.pin[2]=3.7;run('r1257Step(st,Date.now())');assert.equal(Object.keys(c.st.r1257).length,0,'below 30% leaves before kick-off');
const i=src.indexOf('const R1258={on:true};'),j=src.indexOf('function r1228Box(',i),b=src.slice(i,j);assert.ok(i>0&&!b.includes('\\')&&!b.includes('`'));
const f=new Function('r1187Perf','r983Esc','r1201Lab','r1228Same',b+';return r1258Lu;')(m=>m.v,x=>x,q=>q.f+q.l+(q.ln??''),(a,b)=>a.f===b.f&&a.l===b.l&&(a.ln??null)===(b.ln??null));
assert.ok(f({v:{lu:{at:'08:56',ch:false}}},{}).includes('변동 없음'));const q={f:'HANDICAP',l:'승',ln:2},o={f:'MONEYLINE',l:'패',ln:null};
assert.ok(f({v:{pk:o,lu:{at:'00:40',ch:true,pk:q}}},{...q}).includes('MONEYLINE패 → HANDICAP승2</b>로 바뀌었습니다'));
assert.ok(f({v:{pk:o,lu:{at:'00:40',ch:true,pk:q}}},{...o,src:'🎯 자동마킹'}).includes('최종 픽은 🎯 자동마킹 그대로'));assert.equal(f({v:{}},{}),'');assert.ok(f({time:'09:00',v:{lu:{at:'17:30',ch:false}}},{}).includes('확인 전날 17:30'));console.log('r1257 ok');
