// NBA 추천 bars by type. R1206 set 언오버 55; R1210 (12/19 "1번") moved 언오버 back to 58; R1223 (12/20 "검토해보고 모의검사 해보고 다시 만들어줘") 핸디 from 55. Now: 일반승 58, 핸디 55, 언오버 58
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true');run('R1205.minP=.58;R1205.hP=.55;R1205.ouP=.58');/* R1240 lowers the live bars by 1%p; this test checks the R1206/R1210/R1223 logic at the old bars */
const g={sport:'농구',league:'NBA',date:'2026-12-19',time:'10:00'};
const ml=(gm,home,away,p1,no)=>({...g,gmTs:gm,home,away,no,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.7},{label:'패',odds:2.0}],r507Overseas:{probs:{승:p1,패:1-p1}}});
const tot=(gm,home,away,pu,no)=>({...g,gmTs:gm,home,away,no,marketFamily:'TOTAL',line:225.5,choices:[{label:'언더',odds:1.75},{label:'오버',odds:1.75}],r507Overseas:{probs:{언더:pu,오버:1-pu}}});
const hd=(gm,home,away,p1,no)=>({...g,gmTs:gm,home,away,no,marketFamily:'HANDICAP',line:-4.5,choices:[{label:'승',odds:1.75},{label:'패',odds:1.75}],r507Overseas:{probs:{승:p1,패:1-p1}}});
c.ST={markets:[ml('260151','A','B',.56,1),tot('260151','A','B',.57,2),   // ML 56%, 언더 57% both short → pass
 ml('260152','C','D',.53,3),hd('260152','C','D',.56,4),                   // 핸디 56% clears 55 → 핸디
 ml('260153','E','F',.53,5),hd('260153','E','F',.54,6),tot('260153','E','F',.585,7)]}; // 핸디 54% short, 언더 58.5% clears 58 → 언더
const now=Date.parse('2026-12-19T08:30:00+09:00');run('Date.now=()=>'+now);
const P=run('r1205Pub(ST,'+now+')');
assert.equal(P.next.map(x=>x.home+x.fam).join(','),'CHANDICAP,ETOTAL');assert.equal(P.pass,1,'A-B 패스');
assert.equal(P.minP,.58);assert.equal(P.hP,.55);assert.equal(P.ouP,.58);
assert.ok(src.includes('일반승·언오버는 57% 이상, 핸디는 54% 이상'))/* R1240 */;
console.log('r1206/r1223 ok');
