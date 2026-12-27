// R1345 (형님 12/27 "진행"): 축구 원정팀 일반승은 마킹 안 함, NBA 홈팀 일반승은 52%+ 핸디·언오버가 있으면 그쪽, 없으면 -6%p로 남김
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const C=(lg,fam,pick,p,odds,o={})=>({x:{date:'2026-12-28',time:'09:00',sport:lg==='NBA'?'농구':'축구',league:lg,marketFamily:fam},pick,p,odds,...o});
const K=x=>{c.q=x;return run('r1345Kind(q.x,q.pick)');};
assert.equal(K(C('NBA','MONEYLINE','승',.6,1.5)),'nh');assert.equal(K(C('NBA','MONEYLINE','패',.6,1.5)),'');assert.equal(K(C('EPL','MONEYLINE','패',.6,1.5)),'sa');assert.equal(K(C('EPL','MONEYLINE','승',.6,1.5)),'');assert.equal(K(C('KBL','MONEYLINE','승',.6,1.5)),'');
{const m=C('NBA','MONEYLINE','승',.6,1.5);m.x.date='2026-12-27';assert.equal(K(m),'','12/27 아침 경기는 그대로');}
const S=(b,L)=>{c.b=b;c.L=L;const z=run('r1345Swap(b,L)');return [z[0],z[1]];};
const nh=C('NBA','MONEYLINE','승',.54,1.55),ou=C('NBA','TOTAL','언더',.53,1.76),lo=C('NBA','TOTAL','언더',.50,1.76),aw=C('NBA','MONEYLINE','패',.6,1.5);
assert.deepEqual(S(nh,[nh,ou]),[ou,true]);assert.deepEqual(S(nh,[nh,lo]),[nh,true]);assert.deepEqual(S(lo,[nh,lo]),[nh,true],'게임 수 유지');assert.deepEqual(S(aw,[aw,ou]),[aw,false]);
const weak=C('NBA','MONEYLINE','승',.45,1.9);assert.deepEqual(S(weak,[weak,ou]),[weak,false],'원래 55% 미만이던 경기는 전과 같이');
const big=C('NBA','MONEYLINE','승',.66,1.38);assert.deepEqual(S(big,[big,ou]),[big,false],'1.45 미만 정배 제외 규칙 유지');
// 실제 마킹 함수
run('currentRoundMarket=()=>true;r555Form=()=>({flag:"neutral"});r797Ctx=()=>null;r1261Pen=()=>0');
const T=new Date(Math.max(Date.now(),Date.parse('2026-12-27T13:00:00+09:00'))+20*3600e3+9*3600e3).toISOString(),b={gmTs:'260154',round:154,date:T.slice(0,10),time:T.slice(11,16),home:'가',away:'나',line:null};
const go=(ms,pr,on)=>{c.ms=ms;c.pr=pr;c.st={gmTs:'260154',round:154,markets:ms,settlementLedger:[]};run('R1345.on='+on+';if(typeof R1350!=="undefined")R1350.on=false;R1064C=null;R1269C=null;r760Cands=()=>pr;r771Pick(st,Date.now())');const m=ms.find(x=>x.marked&&x.representativeSelected);return m?[m.marketFamily,m.finalPick,m.r771.p]:null;};
const N={...b,sport:'농구',league:'NBA'},nb=()=>[{...N,no:1,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.5},{label:'패',odds:2.1}]},{...N,no:2,marketFamily:'TOTAL',line:225.5,choices:[{label:'언더',odds:1.76},{label:'오버',odds:1.76}]}];
const np=(h,u)=>[['1','승',h],['1','패',1-h],['2','언더',u],['2','오버',1-u]].map(z=>({gmTs:'260154',no:+z[0],pick:z[1],p:z[2]}));
const a1=go(nb(),np(.61,.53),false),a2=go(nb(),np(.61,.53),true),a3=go(nb(),np(.61,.5),true);console.log(a1,a2,a3);
assert.deepEqual(a1.slice(0,2),['MONEYLINE','승']);assert.deepEqual(a2,['TOTAL','언더',.53]);assert.equal(a3[0]+a3[1],'MONEYLINE승');assert.ok(Math.abs(a3[2]-.55)<.011);
for(const h of [.3,.4,.5,.56,.6,.65,.7])for(const u of [.45,.5,.53,.57,.6])assert.ok(!go(nb(),np(h,u),false)||go(nb(),np(h,u),true),'NBA 경기가 줄면 안 됨 '+h+' '+u);
const E={...b,sport:'축구',league:'EPL'},so=()=>[{...E,no:3,marketFamily:'MONEYLINE',choices:[{label:'승',odds:5},{label:'무',odds:3.9},{label:'패',odds:1.4}]},{...E,no:4,marketFamily:'TOTAL',line:2.5,choices:[{label:'언더',odds:1.55},{label:'오버',odds:1.9}]}];
const sp=o=>[[3,'승',.12],[3,'무',.18],[3,'패',.7],[4,'언더',o],[4,'오버',1-o]].map(z=>({gmTs:'260154',no:z[0],pick:z[1],p:z[2]}));
const s1=go(so(),sp(.63),false),s2=go(so(),sp(.63),true),s3=go(so(),sp(.5),true);console.log(s1,s2,s3);
assert.equal(s1[0]+s1[1],'MONEYLINE패');assert.equal(s2[0]+s2[1],'TOTAL언더');assert.equal(s3,null);
console.log('r1345 ok');
