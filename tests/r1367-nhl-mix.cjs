// R1367 (형님 12/28 "하키도 쫌 잘해봐"): 하키 추천은 배당 6 : 경기력 4 로 순서를 정함
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
c.T=Date.parse('2026-12-27T20:00:00Z');c.S={r1049Perf:{'000000|시카고|필라델피아':{d:'2026-12-28',t:'2026-12-27T20:00:00Z',rows:[['🥅 득실','시카고 경기당 2.50득점 3.83실점 · 필라델피아 2.77득점 3.15실점']]}}};
run("G={ev:{home_team:'Chicago Blackhawks',away_team:'Philadelphia Flyers'},t:T}".replace('G=','var G='));
let e=run('r1367Ex(S,G)');console.log('시카고-필라델피아 예상',e.map(x=>x.toFixed(2)));assert.ok(e[0]>2&&e[0]<3.1&&e[1]>2.8&&e[1]<3.7);
const P=o=>{c.O=o;return run('r1367P(S,G,O)');};
const u75=P({fam:'TOTAL',pick:'언더',line:7.5,p:.70}),u7=P({fam:'TOTAL',pick:'언더',line:7,p:.70});assert.ok(u75>u7);
const a=P({fam:'HANDICAP',pick:'원정 +1.5',side:'a',line:1.5,p:.7}),h=P({fam:'HANDICAP',pick:'홈 +1.5',side:'h',line:1.5,p:.7});assert.ok(a>h);
c.S.r1049Perf['000000|시카고|필라델피아'].ex=[4.5,4.2];assert.ok(P({fam:'TOTAL',pick:'언더',line:7.5,p:.70})<u75);
c.S={};assert.equal(P({fam:'TOTAL',pick:'언더',line:7.5,p:.70}),.70,'분석이 없으면 배당만');
console.log('r1367 ok');
// 추천픽 만드는 길 전체를 가짜 배당으로 한 번 돌려 봄
(async()=>{const RD=Date,NOW=RD.parse('2026-12-27T19:00:00Z');c.NOW=NOW;run("Date.now=()=>NOW");
const M=[['Chicago Blackhawks','Philadelphia Flyers'],['St Louis Blues','New York Rangers'],['Columbus Blue Jackets','Edmonton Oilers'],['Montreal Canadiens','Dallas Stars']];
const ev=M.map((m,i)=>({id:'e'+i,home_team:m[0],away_team:m[1],commence_time:new RD(NOW+70*60000+i*36e5).toISOString(),bookmakers:[{key:'pinnacle',markets:[{key:'h2h',outcomes:[{name:m[0],price:2.4},{name:m[1],price:1.63}]},{key:'spreads',outcomes:[{name:m[0],point:-1.5,price:3},{name:m[1],point:1.5,price:1.42}]},{key:'totals',outcomes:[{name:'Over',point:6,price:1.95},{name:'Under',point:6,price:1.92}]}]}]}));
const alt={bookmakers:[{key:'pinnacle',markets:[{key:'alternate_totals',outcomes:[{name:'Over',point:5,price:1.4},{name:'Under',point:5,price:3},{name:'Over',point:7.5,price:3.1},{name:'Under',point:7.5,price:1.38}]}]}]};
c.EV=ev;c.ALT=alt;run("r507Get=async(k,p)=>({data:/events$/.test(p)?EV:/events/.test(p)?ALT:EV,usage:{remaining:9999}});r841Settle=async()=>0;r507Opts=()=>({key:'x'});");
c.S2={r1049Perf:{'000000|시카고|필라델피아':{t:'2026-12-27T20:00:00Z',rows:[['🥅 득실','시카고 경기당 2.50득점 3.83실점 · 필라델피아 2.77득점 3.15실점']]}}};const A=await run('r841Refresh(S2,{})');
const p=(c.S2.r841Posts||[])[0];console.log(A.status,p&&p.picks.map(x=>x.hk+' '+x.pick+' '+x.line+' '+x.p));assert.equal(A.status,'POSTED');assert.ok(p.picks.length>=3);console.log('r1367 흐름 ok');})().catch(e=>{console.error(e);process.exit(1);});
