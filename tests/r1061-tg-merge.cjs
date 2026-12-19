// R1061 (owner 12/2 22:35 "텔레그램 알람 과 클로드픽알람을 따로하지말고 전부 통합해서 결과발표해줘"): one 1-hour message and one result message for site + Claude + 조합
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('const R1227={on:true};','const R1227={on:false};').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
c.NOW=Date.parse('2026-12-03T08:20:00+09:00');run("Date.now=()=>NOW;currentRoundMarket=()=>true;doStorage=()=>null;r569Cfg=async()=>MEM.r569Cfg;r569Save=async()=>{}");
c.SENT=[];run('r569Call=async(t,meth,body)=>{if(meth==="sendMessage")SENT.push(body.text);return {};}');
const g1={gmTs:'260143',sport:'농구',league:'NBA',date:'2026-12-03',time:'09:00',home:'필라델피아 76s',away:'덴버 너게츠'};
const g0={gmTs:'260143',sport:'농구',league:'NBA',date:'2026-12-02',time:'12:00',home:'골든스테이트 워리어스',away:'유타 재즈'};
const mk=[{...g1,no:7132,marketFamily:'MONEYLINE',marked:true,representativeSelected:true,finalPick:'패',pick:'패',odds:1.38,displayGrade:'추천',r554:{ps:.663},choices:[{label:'승',odds:2.35},{label:'패',odds:1.38}]},
 {...g0,no:7012,marketFamily:'MONEYLINE',marked:true,representativeSelected:true,finalPick:'승',pick:'승',odds:1.4,displayGrade:'추천',resultFinal:true,hit:false,score:'110:114',choices:[{label:'승',odds:1.4},{label:'패',odds:2.9}]}];
const post={id:'2026-12-03-a-morning',groups:[{name:'⭐ 추천',picks:[{gmTs:'260143',no:7132,pick:'패',label:'[일반승] 덴버 승',odds:1.38}]}]};
const post0={id:'2026-12-02-a-morning',groups:[{name:'🎯 경기별 메인',picks:[{gmTs:'260143',no:7012,pick:'승',label:'[일반승] 골든스테이트 승',odds:1.4}]}]};
c.ST={gmTs:'260143',markets:mk,r662Posts:[post,post0],r662Res:{'260143:7012:승':{st:'miss',score:'110:114'}},r732Combos:{list:[{id:'2026-12-02|am7:nba',type:'nba',day:'2026-12-02',status:'miss',odds:2.016,legs:[{home:'골든스테이트 워리어스',pick:'승',status:'miss'},{home:'포틀랜드 트레일블레이저스',pick:'승',status:'miss'}]}]}};
run('MEM.state=ST;MEM.r569Cfg={token:"x",chatId:1,setAt:0};MEM.r569Sent={best:{},pre:{},res:{},cpInit:1,cbInit:1,cp:{},cb:{},cand:{[String(ST.markets[0].gmTs)+"|"+gameSeed(ST.markets[0])]:{sig:"7132|패|추천",at:NOW-200000}}};MEM.r569At=0');
(async()=>{const r=await run('r569Tick({})');console.log(JSON.stringify(r));for(const t of c.SENT)console.log('-----\n'+t);
const pre=c.SENT.filter(t=>/1시간 안에 시작/.test(t)),res=c.SENT.filter(t=>/결과/.test(t));
assert.equal(pre.length,1,'1시간 전 알림은 한 통');assert.equal(res.length,1,'결과는 한 통');
assert.ok(/🤖 사이트/.test(pre[0])&&/🧠 클로드/.test(pre[0]),'사이트+클로드 같이');assert.equal((pre[0].match(/덴버/g)||[]).length,2,'같은 경기는 한 덩어리 (제목 1 + 클로드 픽 1)');
assert.ok(/🤖 사이트/.test(res[0])&&/🧠 클로드/.test(res[0])&&/🎫/.test(res[0]),'결과에 사이트+클로드+조합');
assert.ok(!c.SENT.some(t=>/클로드 픽 결과|클로드 픽 · 1시간/.test(t)),'따로 가는 클로드 알림 없음');
console.log('r1061 ok');})().catch(e=>{console.error(e);process.exit(1);});
