// R1365 (형님 12/28 "배당분석이 잘 되고있는지 의심이된다"): 축구 2.25·2.75 기준점도 읽고, 농구 핸디는 피나클 핸디 기준으로
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
// 같은 득점 예상에서 기준점이 올라가면 오버 확률은 내려가야 함
const o=run('(()=>{const h=r507Pois(1.7),a=r507Pois(1.1);return [2.5,2.75,3].map(x=>r1365Over(h,a,x))})()');assert.ok(o[0]>o[1]&&o[1]>o[2]);
// 시드니FC 실제 배당: 2.75 오버 1.96 / 언더 1.91 → 2.5 오버는 절반을 넘어야 함
const K=Date.now()+36e5;c.K=K;c.now=Date.now();
const mk=(no,f,line,ch)=>({gmTs:'1',no,marketFamily:f,line,choices:ch.map(([label,odds])=>({label,odds}))});
const go=(sport,league,ms,ev)=>{c.g={key:'k',sport,league,home:'가',away:'나',kick:K,markets:ms};c.ev=ev;c.st=c.st||{markets:{},aliases:{},oddsAt:{}};run("R=r507ApplyEvents(st,{sportKey:'s'},[ev],[{game:g,match:{id:'e',sportKey:'s',score:1,method:'NAME'}}],{weight:.7},now)");return JSON.parse(run('JSON.stringify(st.markets)'));};
run('var R');
const E=(m)=>({id:'e',home_team:'A',away_team:'B',bookmakers:[{key:'pinnacle',markets:m}]});
const ml=(h,a,d)=>({key:'h2h',outcomes:[{name:'A',price:h},{name:'B',price:a},...(d?[{name:'Draw',price:d}]:[])]}),tot=(p,ov,un)=>({key:'totals',outcomes:[{name:'Over',point:p,price:ov},{name:'Under',point:p,price:un}]}),sp=(p,h,a)=>({key:'spreads',outcomes:[{name:'A',point:p,price:h},{name:'B',point:-p,price:a}]});
let r=go('축구','A리그',[mk(1,'MONEYLINE',null,[['승',1.77],['무',3.55],['패',3.45]]),mk(2,'TOTAL',2.5,[['언더',1.99],['오버',1.61]])],E([ml(1.89,4.03,3.83),tot(2.75,1.96,1.91)]));
console.log('시드니 2.5',r['1:2']&&r['1:2'].probs);assert.ok(r['1:2'].probs['오버']>.52&&r['1:2'].probs['오버']<.60);
// 농구: 핸디 배당이 오면 그 기준으로, 다음 번에 빠져도 유지
c.st=null;const nb=[mk(1,'MONEYLINE',null,[['승',1.99],['패',1.61]]),mk(2,'HANDICAP',2.5,[['승',1.75],['패',1.81]])];
const a0=go('농구','NBA',nb,E([ml(2.01,1.88)]))['1:2'].probs['승'];const a1=go('농구','NBA',nb,E([ml(2.01,1.88),sp(1.5,1.93,1.95)]))['1:2'].probs['승'];const a2=go('농구','NBA',nb,E([ml(2.01,1.88)]))['1:2'].probs['승'];
console.log('골든스테이트 +2.5',a0,a1,a2);assert.ok(a1<a0&&a1>.52&&a1<.55);assert.equal(a1,a2);
// 엉뚱한 핸디(차이 4점 초과)는 안 씀
c.st=null;assert.equal(go('농구','NBA',nb,E([ml(2.01,1.88),sp(-15.5,1.93,1.95)]))['1:2'].probs['승'],a0);
console.log('r1365 ok');
