// R1506: KBL · WKBL · V-리그 season record, recent-form flag and Elo come from Betman's official rounds
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,AbortSignal,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync(__dirname+'/../자동마킹.js','utf8').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const KT='수원KT 소닉붐',SN='고양소노 스카이거너스',DB='원주DB 프로미';
const row=(d,h,a,x,y,l='KBL')=>[d,'14:00',l==='KBL'?'KBL':'배구',l,h,a,x,y,x>y?0:2,null,null];
c.ROWS=[row('2026-12-10',DB,KT,70,80),row('2026-12-12',KT,SN,70,90),row('2026-12-20',DB,KT,82,76),row('2026-12-24',KT,SN,70,85),row('2026-12-26',KT,DB,87,78),row('2026-12-28',DB,KT,75,104),row('2026-12-31',KT,SN,92,90),row('2026-09-20',KT,SN,1,2),row('2026-12-30','KB손해보험 스타즈','OK저축은행 읏맨',3,1,'KOVO남')];
const m={gmTs:'270002',no:9,sport:'농구',league:'KBL',home:KT,away:SN,date:'2027-01-03',time:'14:00',marketFamily:'MONEYLINE',finalPick:'승',choices:[]};c.M=m;
const at=Date.parse('2026-12-24T14:00:00+09:00');
// the old store holds KCC-DB's 101:84 as KT's game and five wins in a row
c.ST={markets:[m,{...m,no:5,date:'2027-01-01',home:DB,away:KT,resultFinal:true,resultScoreText:'88:81'}],performanceModel:{teams:{}}};
run("for(const n of [M.home,M.away])ST.performanceModel.teams[perfTeamKey('농구','KBL',n)]={name:n,games:9,elo:n===M.home?1700:1300,recent:[0,1,2,3,4].map(i=>({at:"+at+"-i*864e5*2,pts:3,gf:101,ga:84,home:true,opp:'x'}))}");
assert.strictEqual(run('r482TeamData(ST,M).home.wins'),5,'before the official rows arrive: the old way');
run("ST.r1506=r1506Build(r1386Build(ROWS),Date.parse('2027-01-02T12:00:00+09:00'))");
const H=run('r482TeamData(ST,M).home');
assert.deepStrictEqual([...H.matches].map(x=>x.date.slice(5)+x.outcome),['01-01패','12-31승','12-28승','12-26승','12-24패','12-20패','12-12패','12-10승'],'official rows, then the newer final of our own round');
assert.strictEqual(H.wins,4);assert(!H.matches.some(x=>x.gf===101));assert.strictEqual(H.scoreUnit,'POINTS');
assert(Math.abs(run('r712EloOf(ST,M)||{d:null}').d||0)<100||run('r712EloOf(ST,M)')===null,'Elo from official games');
const V=run("r1506Rows({markets:[],r1506:ST.r1506},'KOVO남','OK저축은행 읏맨',Date.parse('2027-01-03T14:00:00+09:00'))");assert.deepStrictEqual([V[0].gf,V[0].ga,V[0].outcome],[1,3,'패']);
assert.strictEqual(run("r1506Rows(ST,'NBA','x',Date.now())"),null,'other leagues untouched');
run("ST.r1506.to='2026-12-20'");assert.strictEqual(run('r482TeamData(ST,M).home.matches.some(x=>x.gf===101)'),true,'stale official rows → old way');
run("ST.r1506.to='2027-01-01';R1506.on=false");assert.strictEqual(run('r482TeamData(ST,M).home.wins'),5,'off switch');
console.log('r1506 ok');
