// R1206 (owner 12/18 22:40 "언오버는 55이상으로", 22:41 "핸디는 58"): NBA 추천 — 언오버 from 55%, 일반승·핸디 stay 58%
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true');
const g={sport:'농구',league:'NBA',date:'2026-12-19',time:'10:00'};
const ml=(gm,home,away,p1,no)=>({...g,gmTs:gm,home,away,no,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.7},{label:'패',odds:2.0}],r507Overseas:{probs:{승:p1,패:1-p1}}});
const tot=(gm,home,away,pu,no)=>({...g,gmTs:gm,home,away,no,marketFamily:'TOTAL',line:225.5,choices:[{label:'언더',odds:1.75},{label:'오버',odds:1.75}],r507Overseas:{probs:{언더:pu,오버:1-pu}}});
const hd=(gm,home,away,p1,no)=>({...g,gmTs:gm,home,away,no,marketFamily:'HANDICAP',line:-4.5,choices:[{label:'승',odds:1.75},{label:'패',odds:1.75}],r507Overseas:{probs:{승:p1,패:1-p1}}});
c.ST={markets:[ml('260151','A','B',.56,1),tot('260151','A','B',.56,2),   // ML 56% short, 언더 56% clears 55 → 언더
 ml('260152','C','D',.53,3),hd('260152','C','D',.57,4),                   // 핸디 57% short of 58 → pass
 ml('260153','E','F',.53,5),tot('260153','E','F',.54,6)]};                 // 언더 54% short → pass
const now=Date.parse('2026-12-19T08:30:00+09:00');run('Date.now=()=>'+now);
const P=run('r1205Pub(ST,'+now+')');
assert.equal(P.next.length,1,'언더 56% 한 픽만');assert.equal(P.next[0].fam,'TOTAL');assert.equal(P.next[0].pick,'언더');assert.equal(P.pass,2,'핸디 57%, 언오버 54% 패스');
assert.equal(P.ouP,.55);assert.equal(P.minP,.58);
assert.ok(src.includes('일반승·핸디는 58% 이상, 언오버는 55% 이상'));
console.log('r1206 ok');
