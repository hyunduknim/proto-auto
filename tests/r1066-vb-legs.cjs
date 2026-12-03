// R1066: a women's V-League combo leg never takes the men's score; the 12/3 GS칼텍스 legs are re-graded once
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
c.NOW=Date.parse('2026-12-03T21:30:00+09:00');run('Date.now=()=>NOW;doStorage=()=>null');
const leg={k:'260143:7218',gmTs:'260143',no:7218,date:'2026-12-03',time:'19:00',sport:'배구',league:'KOVO여',home:'GS칼텍스 서울Kixx',away:'IBK기업은행 알토스',marketFamily:'MONEYLINE',line:null,pick:'승',odds:1.32};
c.FEED={games:[{sp:'vb',lg:'Volleyball League',t:'2026-12-03T10:00:00.000Z',h:'KAL Jumbos',a:'Kepco',st:'FT',hs:0,as:3}]};run('r633Json=async()=>FEED');
c.ST={markets:[],r732Combos:{list:[{id:'x',legs:[leg],status:'pre'}]},r993LegRes:{}};
(async()=>{await run('r993Settle(ST,NOW)');assert.ok(!c.ST.r993LegRes['260143:7218|MONEYLINE|'],'남자 경기 점수를 안 줌');
c.FEED.games.push({sp:'vb',src:'hl',lg:'Volleyball League Women',t:'2026-12-03T10:00:00.000Z',h:'GS Caltex Women',a:'IBK Women',st:'FT',hs:3,as:2});run('ST.r993At=0');await run('r993Settle(ST,NOW+200000)');
assert.equal(c.ST.r993LegRes['260143:7218|MONEYLINE|'].outcome,'승','여자 경기 3:2');
// repair
const S2={r732Combos:{tally:{hit:0,miss:1},list:[{id:'d',status:'miss',counted:true,legs:[{k:'260143:7218',score:'0:3',status:'miss'}]}]},r993LegRes:{'260143:7218|MONEYLINE|':{outcome:'패'}}};c.S2=S2;run('r1066Fix(S2)');
assert.equal(S2.r732Combos.tally.miss,0);assert.equal(S2.r732Combos.list[0].legs[0].status,null);assert.ok(!S2.r993LegRes['260143:7218|MONEYLINE|']);
console.log('r1066 ok');})().catch(e=>{console.error(e);process.exit(1);});
