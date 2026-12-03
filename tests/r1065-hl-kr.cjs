// R1065: Highlightly KBL/V-League results are used (and do not clash with the api-sports record of the same game)
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
c.NOW=Date.parse('2026-12-03T22:00:00+09:00');run('Date.now=()=>NOW;currentRoundMarket=()=>true');
const m={gmTs:'260143',no:9001,sport:'농구',league:'KBL',date:'2026-12-03',time:'19:00',home:'고양소노 스카이거너스',away:'서울SK 나이츠',marketFamily:'MONEYLINE',marked:true,representativeSelected:true,finalPick:'패',pick:'패',odds:1.6,choices:[{label:'승',odds:2.2},{label:'패',odds:1.6}]};
c.FEED={at:'x',games:[{sp:'bb',lg:'KBL',t:'2026-12-03T10:00:00.000Z',h:'Goyang Sono Skygunners',a:'Seoul SK Knights',st:'2OT?',hs:80,as:85},{sp:'bb',src:'hl',lg:'KBL',t:'2026-12-03T10:00:00.000Z',h:'Goyang',a:'Seoul Knights',st:'FT',hs:80,as:85}]};
run('r633Json=async()=>FEED');c.ST={gmTs:'260143',markets:[m],r662Posts:[]};
(async()=>{const a=await run('r1020Settle(ST,{})');console.log(JSON.stringify({matched:a.matched,settled:a.settled,reasons:a.reasons}));
assert.equal(a.matched,1,'Highlightly 기록으로 채점');assert.equal(m.resultFinal,true);assert.equal(m.hit,true);console.log('r1065 ok');})().catch(e=>{console.error(e);process.exit(1);});
