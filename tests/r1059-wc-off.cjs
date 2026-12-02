// R1059 (owner 12/2 11:18 "농구월드컵은 인제 모두 다 삭제"): World Cup qualifiers off the site (hidden, not deleted); R1049c conclusion found after a round change
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const SRC=fs.readFileSync('자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(SRC.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
assert.equal(run("r1059Wc({league:'남농월예'})"),true);assert.equal(run("r1059Wc({league:'여농월예'})"),true);assert.equal(run("r1059Wc({league:'KBL'})"),false);
const S={r834K:{c:{'260142:1:승':1.5,'260142:2:승':1.5},cg:{},cm:{}},r662Res:{'260142:1:승':{st:'hit',sport:'농구',league:'KBL',home:'A',away:'B'},'260142:2:승':{st:'miss',sport:'농구',league:'남농월예',home:'C',away:'D'}}};
c.S=S;const R=run('r1026Bb(S)');assert.equal(R.all.n,1,'월드컵 예선은 성적에서 빠짐');assert.equal(R.wc.n,0);
// marking skips the qualifier games
run('currentRoundMarket=()=>true');c.NOW=Date.parse('2026-12-03T07:00:00+09:00');run('Date.now=()=>NOW');
const g={gmTs:'260143',sport:'농구',league:'남농월예',date:'2026-12-03',time:'19:00',home:'X',away:'Y'};
c.ST={gmTs:'260143',markets:[{...g,no:1,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.5},{label:'패',odds:2.5}]}]};run("r760Cands=()=>[{gmTs:'260143',no:1,pick:'승',p:.7}]");run('r771Pick(ST,NOW)');assert.ok(!c.ST.markets[0].marked,'마킹 안 함');
// conclusion lookup by teams + date (client code)
assert.ok(SRC.includes("kk.slice(6)===tl&&(!P[kk].d||P[kk].d===m.date)"));assert.ok(!SRC.includes('🌏 월드컵 예선'));
console.log('r1059 ok');
