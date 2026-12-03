// R1064: NBA 일반승 = 피나클 80% + StatsHawk 20% from 12/4
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true;r555Form=()=>({flag:"neutral"})');
const g={gmTs:'260144',sport:'농구',league:'NBA',date:'2026-12-04',time:'10:00',home:'A',away:'B',round:144};
const mk=()=>[{...g,no:1,marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:1.5},{label:'패',odds:2.5}]},{...g,no:2,marketFamily:'HANDICAP',line:-4.5,choices:[{label:'승',odds:1.75},{label:'패',odds:1.75}]},{...g,no:3,marketFamily:'TOTAL',line:220.5,choices:[{label:'언더',odds:1.75},{label:'오버',odds:1.75}]}];
run("r760Cands=()=>[{gmTs:'260144',no:1,pick:'승',p:.66},{gmTs:'260144',no:2,pick:'승',p:.5},{gmTs:'260144',no:3,pick:'언더',p:.5}]");run('r797Ctx=()=>({});r797Info=()=>({mg:2,mm:null,fitM:null,fit:null,t:220,ph:111,pa:109,ko:{h:0,a:0},n:[20,20]})');
const P=t=>{c.NOW=Date.parse(t);run('Date.now=()=>NOW');c.ST={gmTs:'260144',round:144,markets:mk()};run('R1064C=null;r771Pick(ST,NOW)');const m=c.ST.markets.find(x=>x.marked)||c.ST.markets[0];return {p:m.r771&&m.r771.p,marked:!!m.marked,af:m.r771&&m.r771.af};};
const before=P('2026-12-03T20:00:00+09:00');const after=P('2026-12-04T08:00:00+09:00');
console.log(JSON.stringify(before),JSON.stringify(after));
const sh=run('r1064Pm({mg:2,mm:null,fitM:null},"MONEYLINE","승",null)');assert.ok(sh>.5&&sh<.66);
assert.ok(after.marked&&before.marked,'둘 다 마킹');assert.ok(Math.abs(after.p-(.66*.8+sh*.2))<.006,'80/20 섞음');assert.ok(Math.abs(before.p-.66)<.006,'12/4 전에는 그대로');
console.log('r1064 ok');
