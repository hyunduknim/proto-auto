// R1355 (형님 12/27 "21시부터 진행"): 자동 조합은 2폴더만, 60% 넘는 픽끼리만, 같은 경기는 조합 하나에만
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);

run(`R1458.on=false;R1355.from=0;R1357C.on=false;D=new Date(Date.now()+9*3600e3+86400e3).toISOString().slice(0,10);TT=h=>Date.parse(D+'T00:00:00+09:00')+h*3600e3;
mk=(no,h,p,o)=>({gmTs:'260153',sourceRound:153,no,date:D,time:h,sport:'농구',league:'KBL',home:'H'+no,away:'A'+no,marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:o},{label:'패',odds:2.4}],marked:true,representativeSelected:true,finalPick:'승',finalOdds:o,r554:{ps:p}});
go=(M,h,P)=>{ST=createState();ST.round=153;ST.gmTs='260153';ST.markets=M;ST.r1049Perf=P||{};ST.r732Combos={list:[],tally:{hit:0,miss:0,void:0},slots:{},r995:1,r995b:1,r746:true,r963:2,r965:1,r1314:1};B=r732Step(ST,TT(h));return JSON.stringify(B.list);};`);
const L=()=>JSON.parse(run('JSON.stringify(B.list)')),five="[mk(1,'14:00',.68,1.5),mk(2,'14:30',.65,1.5),mk(3,'16:00',.63,1.55),mk(4,'16:30',.62,1.55),mk(5,'17:00',.57,1.7)]";
run(`go(${five},12)`);assert.equal(run('B.r1314Err'),undefined);
assert.deepEqual(L().map(x=>x.type),['x2','x2']);assert.deepEqual(L().flatMap(x=>x.legs.map(l=>l.no)).sort(),[1,2,3,4],'겹치는 경기 없음, 55%대 없음');assert.ok(L().every(x=>x.p>=.36&&!x.weak));
run('go([mk(1,"14:00",.68,1.5),mk(2,"14:30",.65,1.5),mk(3,"16:00",.63,1.55)],12)');assert.equal(L().length,1,'세 경기면 하나만');
run('go([mk(1,"14:00",.68,1.5),mk(2,"14:30",.57,1.7)],12)');assert.equal(L().length,0,'60% 경기가 모자라면 안 만듦');
run(`go(${five},12)`);run('r732Step(ST,TT(13.7))');const k=L().find(x=>x.locked);assert.ok(k);run('ST.markets.push(mk(6,"17:30",.7,1.5));r732Step(ST,TT(13.8))');const n=L().flatMap(x=>x.legs.map(l=>l.no));assert.equal(new Set(n).size,n.length,'확정된 조합과도 안 겹침');assert.deepEqual(L().find(x=>x.id===k.id).legs,k.legs);assert.ok(n.includes(6));
run(`go([mk(1,"14:00",.68,1.5),mk(2,"14:30",.65,1.5)],12,{['260153|H1|A1']:{d:D,pk:{f:'MONEYLINE',l:'승',ln:null,p:.56}}})`);assert.equal(L().length,0,'같은 픽이면 낮은 확률로 봄');
run("R1355.from=TT(15);go([mk(1,'14:00',.68,1.5),mk(2,'16:00',.65,1.5),mk(3,'16:30',.63,1.55)],12)");assert.deepEqual(L().flatMap(x=>x.legs.map(l=>l.no)).sort(),[2,3],'시작 시각 뒤 경기만');
run("R1355.from=TT(-1);E=new Date(TT(-1)+9*3600e3).toISOString().slice(0,10);go([{...mk(1,'23:00',.65,1.43),date:E},mk(2,'04:00',.61,1.48),mk(3,'01:30',.59,1.6)],-3)");assert.equal(run('B.r1314Err'),undefined);assert.deepEqual(L().map(x=>x.legs.map(l=>l.no)),[[1,2]],'23시 경기와 새벽 경기를 묶음');assert.ok(L()[0].odds>=2.1);
console.log('r1355 ok');
