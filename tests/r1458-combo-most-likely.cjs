// R1458 (형님 12/30 21:44 "자동조합도 만들어줘"): 자동 조합은 그 경기의 최종 픽끼리, 둘 다 맞을 확률이 높은 순, 2폴더만
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
// 12/31 as it stood at 21:50 on 12/30. The chance comes from the card's own number, here Betman's odds with the overseas chance put in
run(`P={};CH={};r1401P=(s,ms,y,l)=>CH[y.home]??null;
mk=(no,d,h,sp,lg,home,f,ln,l,o)=>({gmTs:'260155',sourceRound:155,no,date:d,time:h,sport:sp,league:lg,home,away:'상대'+no,marketFamily:f,line:ln,choices:f==='TOTAL'?[{label:'언더',odds:l==='언더'?o:2.1},{label:'오버',odds:l==='오버'?o:2.1}]:sp==='축구'?[{label:'승',odds:l==='승'?o:4.5},{label:'무',odds:4.2},{label:'패',odds:l==='패'?o:4.5}]:[{label:'승',odds:l==='승'?o:2.5},{label:'패',odds:l==='패'?o:2.5}]});
G=(no,d,h,sp,lg,home,f,ln,l,o,p,why)=>{CH[home]=p;P['260155|'+home+'|상대'+no]={d,pk:{f,l,ln,p},rows:[['🛡 픽 점검',why||'흐름 ⚠ 연패 · 결장 ⚠ · 배당 ✓']]};return mk(no,d,h,sp,lg,home,f,ln,l,o);};
KT=(d,h)=>Date.parse(d+'T00:00:00+09:00')+h*3600e3;D='2026-12-31';
ALL=()=>[G(636,D,'04:30','축구','EPL','코번트리','HANDICAP',2,'승',1.35,.669),G(646,D,'04:30','축구','EPL','풀럼','HANDICAP',2,'승',1.5,.618),G(651,D,'04:30','축구','EPL','맨유','HANDICAP',-2,'패',1.46,.623),G(660,D,'05:15','축구','EPL','빌라','HANDICAP',1,'승',1.51,.62),G(666,D,'05:15','축구','EPL','입스위치','HANDICAP',2,'승',1.43,.668),G(670,D,'09:00','농구','NBA','디트로이트','HANDICAP',-9.5,'패',1.82,.525),G(681,D,'11:00','농구','NBA','피닉스','MONEYLINE',null,'승',1.48,.589),G(685,D,'11:00','농구','NBA','유타','MONEYLINE',null,'패',1.37,.664)];
go=(M,t)=>{ST=createState();ST.round=155;ST.gmTs='260155';ST.markets=M;ST.r1049Perf=P;ST.r732Combos={list:[],tally:{hit:0,miss:0,void:0},slots:{},r995:1,r995b:1,r746:true,r963:2,r965:1,r1314:1};B=r732Step(ST,t);};go(ALL(),KT('2026-12-30',21.9));`);
const L=()=>JSON.parse(run('JSON.stringify(B.list)')),nos=()=>L().map(x=>x.legs.map(l=>l.no));assert.equal(run('B.r1314Err'),undefined);
assert.deepEqual(nos(),[[636,685],[651,666]],'⚠가 있어도 확률 높은 둘끼리, 경기는 한 번씩');
{const [a,b]=L();assert.equal(a.type,'x2');assert.ok(Math.abs(a.p-.669*.664)<.001&&Math.abs(a.odds-1.35*1.37)<.002,'2.00배 바닥 없음');assert.ok(a.p>b.p&&a.r1458&&!a.locked);assert.equal(a.day,'2026-12-31');}
assert.ok(!nos().flat().includes(670),'55% 이하는 안 묶음');
// a line-up change swaps the leg before the lock; a small move of the chance does not
run(`CH['풀럼']=.63;r732Step(ST,KT(D,1))`);assert.deepEqual(nos(),[[636,685],[651,666]],'3% 안쪽이면 그대로');
run(`P['260155|유타|상대685'].lu={at:'02:00',ch:true,pk:{f:'MONEYLINE',l:'승',ln:null,p:.4}};CH['유타']=.4;r732Step(ST,KT(D,2.1))`);assert.ok(!nos().flat().includes(685),'픽이 바뀌면 조합도 바뀜');assert.equal(L().length,2);
const s=JSON.stringify(nos());run(`r732Step(ST,KT(D,4.1))`);assert.ok(L().every(x=>x.locked),'첫 경기 25분 전 확정');run(`CH['코번트리']=.3;CH['빌라']=.9;r732Step(ST,KT(D,4.2))`);assert.equal(JSON.stringify(nos()),s,'확정 뒤 그대로');
// one pick only, games too far apart, and games before 12/31
run(`go([ALL()[0]],KT(D,1))`);assert.equal(L().length,0);
run(`go([G(1,D,'13:30','농구','KBL','가','MONEYLINE',null,'승',1.5,.66),G(2,D,'22:30','축구','EPL','나','MONEYLINE',null,'승',1.5,.66)],KT(D,12))`);assert.equal(run('B.r1314Err'),undefined);assert.equal(L().length,0,'8시간 넘게 떨어지면 안 묶음');
run(`go([G(1,'2026-12-30','23:00','축구','EPL','가','MONEYLINE',null,'승',1.5,.66),G(2,'2026-12-30','23:30','축구','EPL','나','MONEYLINE',null,'승',1.5,.66)],KT('2026-12-30',22))`);assert.ok(!L().some(x=>x.r1458));
// undo: the unfixed ones leave, the old way is back
run(`go(ALL(),KT('2026-12-30',21.9));R1458.on=false;r732Step(ST,KT('2026-12-30',22))`);assert.ok(!L().some(x=>x.r1458));run('R1458.on=true');
// page
const i=src.indexOf('const R1458C='),j=src.indexOf('const R1317={};function r1314Card(c){');const pg=on=>new Function('r1314Fin','r1314Game','r560N','r983Esc',src.slice(i,j).replace(/\\"/g,'"')+';R1458C.on='+on+';return {r1458P,r1458Note};')(m=>m,(h)=>h==='A'?{f:'TOTAL',l:'언더',ln:2.5}:null,x=>x,x=>x);
const o={r1458:1,p:.4465,locked:'x',status:'pre',legs:[{home:'A',away:'B',marketFamily:'TOTAL',pick:'오버',line:2.5}]};assert.equal(pg(true).r1458P(o),45);assert.equal(pg(true).r1458P({...o,my:true}),0);assert.equal(pg(false).r1458P(o),0);assert.ok(/바뀐 경기: A : B/.test(pg(true).r1458Note(o)));assert.equal(pg(true).r1458Note({...o,locked:null}),'');
for(const w of ['추천 조합','강추','꼭 맞'])assert.ok(!src.slice(i,j).includes(w));console.log('r1458 ok');
