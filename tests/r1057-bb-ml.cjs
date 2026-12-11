// R1057: basketball — a close 일반승 beats a 핸디 (6%p) and a 일반승 is never swapped out for a 핸디/언오버; 메인 픽 record
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
const SRC=fs.readFileSync('자동마킹.js','utf8');
vm.runInContext(SRC.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true');
const now=Date.parse('2026-12-03T07:00:00+09:00');c.NOW=now;run('Date.now=()=>NOW');
const g={gmTs:'260143',sport:'농구',league:'NBA',date:'2026-12-03',time:'10:00',home:'A',away:'B',round:143};
function mk(mlP,hcP,totP){return [
 {...g,no:1,market:'일반승',marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:1.55},{label:'패',odds:2.3}],r507Overseas:{probs:{승:mlP,패:1-mlP}}},
 {...g,no:2,market:'마이너스 핸디캡',marketFamily:'HANDICAP',line:-4.5,choices:[{label:'승',odds:1.75},{label:'패',odds:1.75}],r507Overseas:{probs:{승:hcP,패:1-hcP}}},
 {...g,no:3,market:'언더오버',marketFamily:'TOTAL',line:220.5,choices:[{label:'언더',odds:1.75},{label:'오버',odds:1.75}],r507Overseas:{probs:{언더:totP,오버:1-totP}}}];}
function pick(ms,P){c.PP=P;run('r760Cands=()=>PP');c.ST={gmTs:'260143',round:143,markets:ms};try{run('r771Pick(ST,NOW)');}catch(e){return {err:String(e.stack||e).slice(0,300)};}const m=c.ST.markets.find(x=>x.marked&&x.representativeSelected);return m?{fam:m.marketFamily,pick:m.finalPick,mix:m.r771&&m.r771.mix}:null;}
const a=pick(mk(.60,.66,.50),[{gmTs:'260143',no:1,pick:'승',p:.60},{gmTs:'260143',no:2,pick:'승',p:.66},{gmTs:'260143',no:3,pick:'언더',p:.50}]);console.log('ML .60 vs HC .66 →',JSON.stringify(a));
const b=pick(mk(.62,.50,.60),[{gmTs:'260143',no:1,pick:'승',p:.62},{gmTs:'260143',no:2,pick:'승',p:.50},{gmTs:'260143',no:3,pick:'언더',p:.60}]);const d=pick(mk(.60,.70,.50),[{gmTs:'260143',no:1,pick:'승',p:.60},{gmTs:'260143',no:2,pick:'승',p:.70},{gmTs:'260143',no:3,pick:'언더',p:.50}]);console.log('ML .62 vs 언더 .60 →',JSON.stringify(b));
assert.equal(a.fam,'MONEYLINE','핸디 .66 ≤ 일반승 .60+.06');/* R1084: the pick is chosen directly by the discounted chance, so no swap record */assert.equal(d.fam,'HANDICAP','핸디 .70은 그대로');
assert.equal(b.fam,'MONEYLINE','일반승은 언오버로 안 바뀜');
// record: 메인 / 참고 groups and the back-calculated 메인 픽
const S={r834K:{c:{'260143:1:승':1.5,'260143:2:패':1.8,'260143:3:언더':1.8,'260143:7:승':1.4,'260143:8:언더':1.8},cg:{'260143:1:승':3,'260143:2:패':2,'260143:3:언더':2,'260143:7:승':1,'260143:8:언더':2},cm:{'260143:1:승':{p:.62,f:'MONEYLINE'},'260143:2:패':{p:.6,f:'HANDICAP'},'260143:3:언더':{p:.55,f:'TOTAL'},'260143:7:승':{p:.66,f:'MONEYLINE'},'260143:8:언더':{p:.70,f:'TOTAL'}}},
 r662Res:{'260143:1:승':{st:'hit',sport:'농구',league:'NBA',home:'A',away:'B',date:'2026-12-03'},'260143:2:패':{st:'miss',sport:'농구',league:'NBA',home:'A',away:'B'},'260143:3:언더':{st:'miss',sport:'농구',league:'NBA',home:'A',away:'B'},'260143:7:승':{st:'miss',sport:'농구',league:'KBL',home:'C',away:'D',date:'2026-12-03'},'260143:8:언더':{st:'hit',sport:'농구',league:'KBL',home:'C',away:'D'}}};
c.S2=S;const R=run('r1026Bb(S2)');
assert.equal(R.main.n,2);assert.equal(R.main.hit,1);assert.equal(R.all.n,3,'R1118: NBA 참고 2개는 기록 제외');
assert.equal(R.retro.all.n,2,'경기당 1개');assert.equal(R.retro.all.hit,2,'A: 일반승 .62 (핸디 .60-.05) · C: 언더 .70');assert.equal(R.retro.ml.n,1);
assert.ok(SRC.includes("R1057={on:true,hcPen:.06}"));
console.log('r1057 ok',JSON.stringify(R.main),JSON.stringify(R.retro.all));
